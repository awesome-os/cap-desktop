# awesome-os/cap-desktop

Awesome-OS Desktop Shell Capability (`io.github.awesome-os.cap-desktop`) — starting with clean **Windows 3.11 parity** and evolving toward **Liquid Glass**.

Live GitHub Pages portal: **https://awesome-os.github.io/cap-desktop/**

## Features

- Zero npm dependencies, `erasableSyntaxOnly` TypeScript (`.mts`).
- **Program Manager** with 4 groups: Main, Accessories, Everyday Guides, and Forensic & Security.
- **Window Manager chrome**: drag titlebar to move, drag bottom-right corner to resize, Minimize (`_`), Maximize (`□`), Restore, Close (`×`), click to focus, `Alt+Tab` cycle, `Alt+F4` close, and minimized icons docked at the bottom edge.
- **File Manager** & **Notepad** sharing a persistent `localStorage` virtual filesystem.
- **Terminal (Prompt)** supporting `help`, `ls`, `cat`, `mkdir`, `write`, `rm`, `date`, `version`, `clear`, and `whoami`.
- **Control Panel** with live theme switching (`win311-classic`, `sunrise-mist`, `high-contrast`), shell mode preview badge, and font size slider.
- **Calculator** (4-function) and **Clock** (digital + SVG analog).
- **Help / Everyday Guides** with links to [`cap-notebook`](https://awesome-os.github.io/cap-notebook/) and the [Awesome-OS Installer](https://awesome-os.github.io/installer/).

## Commands

```sh
npm run build:prebuilt
npm run build:pages
npm test
```

## License

Apache-2.0
