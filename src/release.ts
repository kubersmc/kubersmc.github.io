// The releases of kubers and what is in them, for the build and for the browser.
export const REPOSITORY = 'https://github.com/kubersmc/project-kubers';
export const LATEST = 'https://api.github.com/repos/kubersmc/project-kubers/releases/latest';
export const ALL = 'https://api.github.com/repos/kubersmc/project-kubers/releases?per_page=100';

export type System = 'windows' | 'macos' | 'linux';
export type Processor = 'x86' | 'arm';
export type File = { name: string; url: string; size: number };
export type Release = { version: string; files: File[] };

/** The kinds of files there are for each system, the one for most people first. They are told
    by the ends of their names, as kubers-update does. */
export const KINDS: Record<System, { kind: string; ends: Record<Processor, string> }[]> = {
  windows: [
    { kind: 'setup', ends: { x86: '-x86_64-setup.exe', arm: '-arm64-setup.exe' } },
    { kind: 'msi', ends: { x86: '-x86_64.msi', arm: '-arm64.msi' } },
    { kind: 'zip', ends: { x86: '-x86_64-windows.zip', arm: '-arm64-windows.zip' } },
  ],
  macos: [
    { kind: 'pkg', ends: { x86: '-x86_64-macos.pkg', arm: '-aarch64-macos.pkg' } },
    { kind: 'dmg', ends: { x86: '-x86_64-macos.dmg', arm: '-aarch64-macos.dmg' } },
  ],
  linux: [
    { kind: 'deb', ends: { x86: '_amd64.deb', arm: '_arm64.deb' } },
    { kind: 'rpm', ends: { x86: '.x86_64.rpm', arm: '.aarch64.rpm' } },
    { kind: 'pacman', ends: { x86: '-x86_64.pkg.tar.zst', arm: '-aarch64.pkg.tar.zst' } },
    { kind: 'appimage', ends: { x86: '-x86_64.AppImage', arm: '-aarch64.AppImage' } },
    { kind: 'archive', ends: { x86: '-x86_64-linux.tar.gz', arm: '-aarch64-linux.tar.gz' } },
  ],
};

export const NAMES: Record<System, string> = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };

export const PROCESSORS: Record<System, [Processor, string][]> = {
  windows: [['x86', 'x86-64'], ['arm', 'ARM']],
  macos: [['arm', 'Apple'], ['x86', 'Intel']],
  linux: [['x86', 'x86-64'], ['arm', 'ARM']],
};

export const KIND_NAMES: Record<'en' | 'pt', Record<string, string>> = {
  en: {
    setup: 'Installer', msi: '.msi, for all users', zip: '.zip, does not update itself',
    pkg: 'Installer', dmg: '.dmg, to drag to Applications',
    appimage: 'Any other (AppImage)', deb: 'Debian, Ubuntu, Mint', rpm: 'Fedora, openSUSE', pacman: 'Arch, Manjaro', archive: '.tar.gz',
  },
  pt: {
    setup: 'Instalador', msi: '.msi, para todos os usuários', zip: '.zip, não se atualiza sozinho',
    pkg: 'Instalador', dmg: '.dmg, para arrastar até Aplicativos',
    appimage: 'Qualquer outro (AppImage)', deb: 'Debian, Ubuntu, Mint', rpm: 'Fedora, openSUSE', pacman: 'Arch, Manjaro', archive: '.tar.gz',
  },
};

/** Makes a release of what GitHub answers. */
export function readRelease(answer: any): Release {
  return {
    version: answer.tag_name.replace(/^v/, ''),
    files: answer.assets.map((file: any) => ({ name: file.name, url: file.browser_download_url, size: file.size })),
  };
}

export const findFile = (release: Release | null, end: string) =>
  release?.files.find((file) => file.name.endsWith(end));
