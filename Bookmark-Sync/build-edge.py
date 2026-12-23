#!/usr/bin/env python3
"""Build Edge from the canonical published userscript and native source template."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent


def build(output: Path) -> tuple[Path, str]:
    script = (ROOT / 'Bookmark-Sync.user.js').read_bytes()
    text = script.decode('utf-8')
    matches = re.findall(r'^//\s*@version\s+(\d+\.\d+\.\d+(?:\.\d+)?)\s*$', text, re.M)
    if len(matches) != 1 or any(int(x) > 65535 for x in matches[0].split('.')):
        raise ValueError('Expected one numeric extension-compatible @version')
    version = matches[0]
    if 'const nativePage = location.protocol' not in text or '/manager/index.html' not in text:
        raise ValueError('Canonical script no longer supports the Edge extension manager')
    native = ROOT / 'edge'
    if native.is_dir():
        files = {p.relative_to(native).as_posix(): p.read_text(encoding='utf-8') for p in sorted(native.rglob('*')) if p.is_file()}
    else:
        bundle = json.loads((ROOT / 'edge-template.json').read_text(encoding='utf-8'))
        if bundle.get('format') != 1 or not isinstance(bundle.get('files'), dict):
            raise ValueError('Invalid native source template')
        files = bundle['files']
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='bookmark-sync-edge-') as temp:
        stage = Path(temp)
        for name, body in files.items():
            path = PurePosixPath(name)
            if path.is_absolute() or '..' in path.parts or '\\' in name or not path.parts or not isinstance(body, str):
                raise ValueError(f'Unsafe template entry: {name}')
            if name == 'manager/unified.js':
                raise ValueError('The manager must come from the canonical userscript')
            target = stage.joinpath(*path.parts)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(body, encoding='utf-8', newline='\n')
        manager = stage / 'manager/unified.js'
        manager.parent.mkdir(parents=True, exist_ok=True)
        manager.write_bytes(script)

        # Generate consistent raster icons from the geometric brand mark (stdlib only).
        import struct, zlib
        def icon_png(n):
            def inside(x,y):
                x,y=x*128/n,y*128/n
                dx=max(28-x,0,x-100);dy=max(28-y,0,y-100)
                if dx*dx+dy*dy>28*28:return (0,0,0,0)
                blue=(52,103,236,255);white=(255,255,255,255)
                if not (38<=x<=90 and 26<=y<=82+abs(x-64)*16/26):return blue
                def near(ax,ay,bx,by):
                    vx,vy=bx-ax,by-ay;t=max(0,min(1,((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy)))
                    return (x-ax-t*vx)**2+(y-ay-t*vy)**2<=9
                return blue if any(near(*v) for v in [(49,51,78,51),(78,51,71,44),(79,69,50,69),(50,69,57,76)]) else white
            raw=b''.join(b'\x00'+b''.join(bytes(inside(x+.5,y+.5)) for x in range(n)) for y in range(n))
            def chunk(k,v):return struct.pack('>I',len(v))+k+v+struct.pack('>I',zlib.crc32(k+v)&0xffffffff)
            return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
        icons=stage/'icons';icons.mkdir(exist_ok=True)
        for n in (16,32,48,128):
            png=icon_png(n)
            assert png[:8]==bytes([137,80,78,71,13,10,26,10]), 'Invalid PNG signature'
            pos=8; data=[]; ended=False
            while pos<len(png):
                size=struct.unpack_from('>I',png,pos)[0]
                kind=png[pos+4:pos+8]; payload=png[pos+8:pos+8+size]
                assert zlib.crc32(kind+payload)&0xffffffff==struct.unpack_from('>I',png,pos+8+size)[0], 'Invalid PNG CRC'
                if kind==b'IHDR':assert struct.unpack('>IIBBBBB',payload)==(n,n,8,6,0,0,0)
                if kind==b'IDAT':data.append(payload)
                pos+=12+size
                if kind==b'IEND':ended=True;break
            pixels=zlib.decompress(b''.join(data))
            assert ended and pos==len(png) and len(pixels)==n*(1+4*n) and all(pixels[i]==0 for i in range(0,len(pixels),1+4*n)), 'Invalid PNG image data'
            (icons/f'icon-{n}.png').write_bytes(png)
        mf = stage / 'manifest.json'
        manifest = json.loads(mf.read_text(encoding='utf-8'))
        manifest.update(name='Bookmark Sync', version=version)
        manifest['action']['default_title'] = 'Bookmark Sync'
        if manifest.get('manifest_version') != 3 or 'bookmarks' not in manifest.get('permissions', []):
            raise ValueError('Invalid Edge manifest or missing bookmarks permission')
        for key in [manifest['background']['service_worker'], manifest['action']['default_popup'], manifest['options_page'], 'manager/index.html']:
            if not (stage / key).is_file():
                raise ValueError(f'Missing extension entrypoint: {key}')
        mf.write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        if not shutil.which('node'):
            raise RuntimeError('Node.js is required to validate JavaScript')
        for file in sorted(stage.rglob('*.js')) + sorted(stage.rglob('*.mjs')):
            subprocess.run(['node', '--check', str(file)], check=True)
        assert manager.read_bytes() == script
        readme = stage / 'INSTALL.txt'
        readme.write_text(f'''Bookmark Sync Edge {version}\n\n解压到固定目录，在 edge://extensions 开启开发人员模式并加载包含 manifest.json 的目录。\n升级时覆盖原目录文件并点击扩展卡片“重新加载”，不要先卸载旧扩展；保持原目录与扩展 ID。\n首次使用前导出备份 Edge 原生书签。打开插件设置，选择 OneDrive 或百度网盘，完成授权并设置至少八位同步密码。\n管理器使用同一份 Stay 用户脚本，但原生书签后台与管理器仍分别通过云端同步。管理器修改上传后可在扩展弹窗点击立即同步。\nOneDrive 和百度网盘为可选同步服务；设备配对请使用旧设备生成的加密二维码。iCloud 使用密文手动备份。\n本包为解压加载扩展，不是商店签名 CRX，不支持静默自动安装更新。\n''', encoding='utf-8')
        archive = output / f'Bookmark-Sync-Edge-v{version}.zip'
        temp_archive = archive.with_suffix('.tmp')
        with zipfile.ZipFile(temp_archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for file in sorted(stage.rglob('*')):
                if file.is_file():
                    z.write(file, file.relative_to(stage).as_posix())
        with zipfile.ZipFile(temp_archive) as z:
            if z.testzip() is not None or z.read('manager/unified.js') != script:
                raise ValueError('ZIP validation failed')
            if json.loads(z.read('manifest.json'))['version'] != version:
                raise ValueError('ZIP version mismatch')
        temp_archive.replace(archive)
    checksum = hashlib.sha256(archive.read_bytes()).hexdigest()
    (output / (archive.name + '.sha256')).write_text(f'{checksum}  {archive.name}\n', encoding='ascii')
    print(f'Built {archive} (version {version})\nSHA-256: {checksum}')
    return archive, version


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', type=Path, default=ROOT / 'dist')
    args = parser.parse_args()
    build(args.output.resolve())
