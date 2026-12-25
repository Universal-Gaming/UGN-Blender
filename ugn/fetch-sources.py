# SPDX-License-Identifier: GPL-3.0-or-later
"""Recover the matching library source archives from Blender's Git LFS mirror."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('mirror', type=Path, help='Local clone of blender/lib-source with full history')
parser.add_argument('indexes', type=Path, nargs='+', help='dependency-sources.json files from source kits')
parser.add_argument('--save',type=Path,help='Keep verified archives in this directory')
args = parser.parse_args()
entries = {}
for index in args.indexes:
    for entry in json.loads(index.read_text())['dependencies']:
        name = entry['archive']
        if not re.fullmatch(r'[A-Za-z0-9_+.-]+',name) or name in ('.','..'):
            raise ValueError(name)
        if not re.fullmatch('[a-f0-9]{40}',entry['revision']) or not re.fullmatch('[a-f0-9]{64}',entry['sha256']):
            raise ValueError('Invalid source reference')
        if name in entries and entries[name]['sha256'] != entry['sha256']:
            raise ValueError('Conflicting sources for '+name)
        entries[name] = entry
if args.save:
    args.save.mkdir(parents=True,exist_ok=True)
for revision in sorted(set(d['revision'] for d in entries.values())):
    names = [n for n,d in entries.items() if d['revision']==revision]
    for start in range(0,len(names),6):
        batch = names[start:start+6]
        with tempfile.TemporaryDirectory() as folder:
            subprocess.run(['git','-C',args.mirror,'-c','lfs.storage='+folder,'lfs','fetch',
                            '--include='+','.join(batch),'origin',revision],check=True)
            for name in batch:
                d=entries[name]
                sha=d['sha256']
                src=Path(folder)/'objects'/sha[:2]/sha[2:4]/sha
                algo,expected=d['checksum'].lower().split(':')
                with src.open('rb') as stream:
                    if hashlib.file_digest(stream,'sha256').hexdigest()!=sha:
                        raise ValueError('LFS checksum mismatch for '+name)
                    stream.seek(0)
                    if hashlib.file_digest(stream,algo).hexdigest()!=expected:
                        raise ValueError('Build checksum mismatch for '+name)
                if args.save:
                    shutil.copyfile(src,args.save/name)
                print('Verified',name,sha,flush=True)
print('Verified',len(entries),'distinct source archives')
