"""Builds oddlatch-chrome.zip from the src folder, for Chrome, Edge and Brave.

The code is the same as in Firefox. Only the manifest differs: Chrome runs the background
script as a service worker, and it needs PNG icons.
"""
import json
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SIZES = (16, 32, 48, 128)


def chrome_manifest(manifest):
    manifest = dict(manifest)
    del manifest['browser_specific_settings']
    icons = {str(size): f'icon-{size}.png' for size in SIZES}
    manifest['minimum_chrome_version'] = '121'
    manifest['icons'] = icons
    manifest['action'] = {**manifest['action'], 'default_icon': {size: icons[size] for size in ('16', '32')}}
    manifest['background'] = {'service_worker': manifest['background']['scripts'][0]}
    return manifest


def build(target):
    source = ROOT / 'src'
    manifest = json.loads((source / 'manifest.json').read_text())
    assert len(manifest['background']['scripts']) == 1, 'Chrome takes one background script'
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as package:
        # Everything goes in one folder, because Chrome loads a folder and not a zip.
        package.writestr('oddlatch-chrome/manifest.json', json.dumps(chrome_manifest(manifest), indent=2) + '\n')
        for file in sorted(source.iterdir()):
            if file.name != 'manifest.json':
                package.write(file, f'oddlatch-chrome/{file.name}')
        for size in SIZES:
            package.write(ROOT / 'chrome' / f'icon-{size}.png', f'oddlatch-chrome/icon-{size}.png')


if __name__ == '__main__':
    build(ROOT / 'oddlatch-chrome.zip')
