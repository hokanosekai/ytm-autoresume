<p align="center">
  <img src="icons/icon-128.png" alt="Auto Resume for YouTube Music logo" width="128" height="128">
</p>

# Auto Resume for YouTube Music

Firefox extension. YouTube Music pauses playback after a while and asks "Video paused. Continue watching?". This extension clicks "Yes" for you.

## How it works

- Runs only on `music.youtube.com`.
- Watches the page for the `ytmusic-you-there-renderer` dialog and clicks its confirm button once the dialog is visible.
- Matches the dialog by its structure, not its text: works in any interface language.
- A 5 s fallback check covers the rare case where a DOM change slips through.

No permissions, no network requests, no data collected. The whole thing is `content.js` (about 40 lines).

## Install

From [addons.mozilla.org](https://addons.mozilla.org/) (link once published), or temporarily for testing:

1. Open `about:debugging#/runtime/this-firefox`
2. "Load Temporary Add-on…" and pick `manifest.json`

Requires Firefox 142 or later. Not tested on Firefox for Android.

## Build

```sh
bunx web-ext lint
bunx web-ext build --overwrite-dest
```

The zip lands in `web-ext-artifacts/`.

## Not affiliated

Not affiliated with or endorsed by YouTube or Google. YouTube Music is a trademark of Google LLC.

## License

MIT
