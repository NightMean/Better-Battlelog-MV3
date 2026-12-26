<div align="center">
  <img src="shared/img/icon128.png" alt="Better Battlelog icon" width="110">
  <h1>Better Battlelog MV3</h1>
  <p>The Better Battlelog (BBLog) browser extension for current Chrome versions, based on BBLog 5.3.2. It adds true player counts, server filters, weapon data, themes and plugins to Battlelog for Battlefield 3, Battlefield 4 and Battlefield Hardline.</p>
  <p>
    <a href="https://github.com/NightMean/Better-Battlelog-MV3/releases/latest"><img src="https://img.shields.io/github/v/release/NightMean/Better-Battlelog-MV3?style=flat" alt="GitHub Release"></a>
    <a href="https://github.com/NightMean/Better-Battlelog-MV3/releases"><img src="https://img.shields.io/github/downloads/NightMean/Better-Battlelog-MV3/total?style=flat" alt="Downloads"></a>
    <a href="manifest.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FNightMean%2FBetter-Battlelog-MV3%2Fmain%2Fmanifest.json&query=%24.manifest_version&prefix=V&label=manifest&color=4285F4" alt="Manifest V3"></a>
    <a href="#requirements"><img src="https://img.shields.io/badge/chrome-95%2B-4285F4?logo=googlechrome&logoColor=white" alt="Chrome 95 or later"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/NightMean/Better-Battlelog-MV3" alt="License"></a>
  </p>
</div>

<p align="center">
  <img src="assets/screenshots/server-browser.jpg" width="32%" alt="Battlefield 4 server browser with true player counts in green">
  <img src="assets/screenshots/settings.jpg" width="32%" alt="Better Battlelog settings menu">
  <img src="assets/screenshots/plugin-gallery.jpg" width="32%" alt="Plugin gallery">
</p>

## Requirements

- Chrome 95 or later, or another Chromium browser that loads Manifest V3 extensions
- A [Battlelog](https://battlelog.battlefield.com/) account. BBLog starts only after you log in.

## Install

1. Download the ZIP file of the [latest release](https://github.com/NightMean/Better-Battlelog-MV3/releases/latest) and extract it, or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Select **Load unpacked** and choose the extracted folder that contains `manifest.json`.
4. Reload any open Battlelog page.

Keep the folder. Chrome loads the extension from it each time it starts.

## Move from the Manifest V2 version

The two versions store their settings separately, so move them once:

1. On Battlelog, open the **Better Battlelog** tab at the left edge and export the settings.
2. Turn off the old extension. Two active copies add everything twice.
3. Install this version, open the same tab and import the file.

## Differences from the Manifest V2 version

- The features are the same. The BF3 weapon charts are now drawn locally, because Google closed the service that supplied them.
- Four Battlefield 3 assignments (Real Teammate, One Man Army, Allrounder and Win Win Win) start again at zero, because the server that counted them is gone. The extension now counts them from your soldier totals. Load the assignments after each round.
- All players can turn on the damage and spread estimates in the Battlefield 4 settings. The Manifest V2 version showed these options only to 14 listed players.
- The extension looks for a new version in this repository once a day. It reads only the version number in `manifest.json`.
- Settings are in `chrome.storage.local`. There is no background script.
- The Google Charts loader is included. It still downloads the chart library from Google.

The gallery, its plugins and themes, and the code editor are part of the extension. They cannot change without a new version of the extension, and the gallery no longer sends your soldier ID. These gallery plugins are not included, because they need code or data from other sites: Add Twitter Feed, Custom Teamspeak and Has PBBans.

BBLog still loads these items from other sites:

- The extended weapon information from `irussao.github.io`. It opens in a frame that cannot read or change the Battlelog page.
- Pictures and fonts that some themes use.
- Plugins and themes that you add by link. Add only plugins from people that you trust. A plugin runs with your Battlelog login, and its owner can change it at any time.

## Support this project

<p align="center">
  <a href="https://github.com/sponsors/NightMean"><img src="https://raw.githubusercontent.com/NightMean/NightMean/main/assets/sponsors/sponsor-github.png" width="184" height="37" alt="Sponsor NightMean on GitHub"></a>
  <a href="https://www.buymeacoffee.com/nightmean"><img src="https://raw.githubusercontent.com/NightMean/NightMean/main/assets/sponsors/sponsor-buy-me-a-coffee.png" width="132" height="37" alt="Buy me a coffee"></a>
  <a href="https://ko-fi.com/nightmean"><img src="https://raw.githubusercontent.com/NightMean/NightMean/main/assets/sponsors/sponsor-ko-fi.png" width="184" height="37" alt="Support me on Ko-fi"></a>
</p>

To thank the original author, [BrainFooLong](https://github.com/brainfoolong), use [PayPal](https://www.paypal.me/brainfoolong) or [GitHub Sponsors](https://github.com/sponsors/brainfoolong).

## History and credits

This is a fork of a fork of a fork, built on the work of these projects:

1. [brainfoolong/better-battlelog](https://github.com/brainfoolong/better-battlelog): the original extension, developed from December 2011 to May 2018. The repository is archived.
2. [Razer2015/better-battlelog](https://github.com/Razer2015/better-battlelog): HTTPS fixes and true player counts.
3. [irussao/BBLogPlugins](https://github.com/irussao/BBLogPlugins): version 5.3.2 and the extended weapon information.
4. [yakisova41/better-battlelog-mv3](https://github.com/yakisova41/better-battlelog-mv3): the first Manifest V3 port of 5.3.2, and the base of this repository.

The community made most of the plugins and themes, and helped with translations, tests and moderation for more than six years.

### Legacy website and forums

- [getbblog.com](https://getbblog.com): the last website of the original project, with the people behind it
- [Forums](https://getbblog.com/forums/sitemap.html): all old discussions, read-only
- [Plugins](https://github.com/brainfoolong/better-battlelog/tree/master/plugins) and [themes](https://github.com/brainfoolong/better-battlelog/tree/master/themes): the original files
- [Old versions](https://github.com/brainfoolong/better-battlelog/tree/master/versions): all releases of the original extension

## Questions and problems

Open an [issue in this repository](https://github.com/NightMean/Better-Battlelog-MV3/issues). The original repository is archived and does not accept new issues.

If you made one of the included plugins or themes and want it removed, open an issue too.

## License

See [LICENSE](LICENSE). The code editor has its own [license](shared/ace/LICENSE). Plugins and themes that name a license in their file keep that license. Some of these licenses do not permit commercial use or changes.
