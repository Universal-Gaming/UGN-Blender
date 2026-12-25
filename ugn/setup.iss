; SPDX-License-Identifier: GPL-3.0-or-later
[Setup]
AppId=UGNStudios.UGNBlender.Preview1
AppName=UGN Model Engine
AppVersion=Preview 1
AppPublisher=UGN Studios
DefaultDirName={localappdata}\Programs\UGN Model Engine Preview 1
DefaultGroupName=UGN Model Engine Preview 1
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\out
OutputBaseFilename=UGN-Model-Engine-Preview-1-Windows-x64-Setup
SetupIconFile=art\app.ico
WizardImageFile=art\installer.bmp
UninstallDisplayIcon={app}\blender.exe
ChangesAssociations=yes
Compression=lzma2
SolidCompression=yes
[Tasks]
Name: desktop; Description: "Create a desktop shortcut"; Flags: unchecked
Name: association; Description: "Add UGN Model Engine to Open With for .blend files"; Flags: unchecked
[Files]
Source: "..\install\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion
[Icons]
Name: "{group}\UGN Model Engine"; Filename: "{app}\blender.exe"
Name: "{autodesktop}\UGN Model Engine"; Filename: "{app}\blender.exe"; Tasks: desktop
[Registry]
Root: HKCU; Subkey: "Software\Classes\.blend\OpenWithProgids"; ValueType: none; ValueName: "UGNBlender.Preview1"; Tasks: association; Flags: uninsdeletevalue
Root: HKCU; Subkey: "Software\Classes\UGNBlender.Preview1"; ValueType: string; ValueData: "UGN Model Engine Project"; Tasks: association; Flags: uninsdeletekey
Root: HKCU; Subkey: "Software\Classes\UGNBlender.Preview1\DefaultIcon"; ValueType: string; ValueData: """{app}\blender.exe"",0"; Tasks: association
Root: HKCU; Subkey: "Software\Classes\UGNBlender.Preview1\shell\open\command"; ValueType: string; ValueData: """{app}\blender.exe"" ""%1"""; Tasks: association
