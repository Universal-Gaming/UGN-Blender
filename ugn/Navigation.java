// SPDX-License-Identifier: GPL-3.0-or-later
package org.blender.blender;

import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import org.libsdl.app.SDLActivity;

/** Finger-only navigation. Leave stylus, physical mouse and keyboard events with SDL. */
public final class Navigation {
    private int fingers;
    private boolean dragging, zooming, suppress;
    private float x, y, span;

    public void release() {
        if (dragging) {
            SDLActivity.onNativeMouse(0, MotionEvent.ACTION_UP, x, y, false);
            if (fingers == 3) SDLActivity.onNativeKeyUp(KeyEvent.KEYCODE_SHIFT_LEFT);
        }
        dragging = zooming = false;
        fingers = 0;
    }

    public boolean handle(View view, MotionEvent event) {
        if (event.getToolType(0) != MotionEvent.TOOL_TYPE_FINGER) return false;
        int action = event.getActionMasked();
        int count = event.getPointerCount();
        if (action == MotionEvent.ACTION_DOWN) {
            suppress = false;
            return false;
        }
        if (action == MotionEvent.ACTION_CANCEL || action == MotionEvent.ACTION_UP) {
            release();
            return suppress;
        }
        if (action == MotionEvent.ACTION_POINTER_UP) {
            release();
            return suppress;
        }
        if (action == MotionEvent.ACTION_POINTER_DOWN) {
            if (!suppress) {
                // End the initial SDL touch before changing to middle mouse navigation.
                SDLActivity.onNativeTouch(event.getDeviceId(), event.getPointerId(0),
                    MotionEvent.ACTION_UP, event.getX(0) / Math.max(1, view.getWidth()-1),
                    event.getY(0) / Math.max(1, view.getHeight()-1), 0);
            }
            release();
            suppress = true;
            if (count > 3) return true;
            fingers = count;
        }
        if (!suppress || fingers != count) return suppress;
        float cx = 0, cy = 0;
        for (int i = 0; i < count; ++i) {
            cx += event.getX(i) / count;
            cy += event.getY(i) / count;
        }
        float distance = Math.max(1f, (float)Math.hypot(event.getX(1)-event.getX(0),
                                                       event.getY(1)-event.getY(0)));
        if (action == MotionEvent.ACTION_POINTER_DOWN) {
            x = cx;
            y = cy;
            span = distance;
            return true;
        }
        if (!dragging && !zooming) {
            int threshold = ViewConfiguration.get(view.getContext()).getScaledTouchSlop();
            if (count == 2 && Math.abs(distance-span) > threshold) {
                zooming = true;
                SDLActivity.onNativeMouse(0, MotionEvent.ACTION_HOVER_MOVE, x, y, false);
            } else if (Math.hypot(cx-x, cy-y) > threshold) {
                dragging = true;
                if (count == 3) SDLActivity.onNativeKeyDown(KeyEvent.KEYCODE_SHIFT_LEFT);
                SDLActivity.onNativeMouse(MotionEvent.BUTTON_TERTIARY, MotionEvent.ACTION_DOWN, x, y, false);
            }
        }
        if (zooming) {
            int ticks = (int)(Math.log(distance/span) / Math.log(1.12));
            if (ticks != 0) {
                SDLActivity.onNativeMouse(0, MotionEvent.ACTION_SCROLL, 0, ticks, false);
                span *= Math.pow(1.12, ticks);
            }
        } else if (dragging) {
            x = cx;
            y = cy;
            SDLActivity.onNativeMouse(MotionEvent.BUTTON_TERTIARY, MotionEvent.ACTION_MOVE, x, y, false);
        }
        return true;
    }
}
