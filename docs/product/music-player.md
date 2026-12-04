# Music Player — approved feature scope

- **Status:** Approved for implementation
- **Branch:** \`feature/music-player-local-audio\`
- **Product:** 1ZainWonglao

## Purpose

Provide optional music playback while a group uses the party-game application. Music is an independent convenience feature and does not change game/session rules.

## Local audio

- Allow the user to select multiple MP3 files from the current device.
- Allow the user to select a folder; import MP3 files from that folder and its nested subfolders where the browser supports directory selection.
- Play files directly in the browser using object URLs and the browser audio element.
- Provide play/pause, previous/next, seek, volume, shuffle, repeat-all, and repeat-one controls.
- Allow individual tracks to be removed and the in-memory playlist to be cleared.
- Do not upload audio bytes, filenames, or file metadata to an application backend.
- Do not persist file bytes or object URLs to localStorage/IndexedDB. The user selects files again after a page reload.
- Revoke object URLs when tracks are removed, the list is cleared, or the player unmounts.
- Remember the latest volume, shuffle, and repeat mode in localStorage as lightweight playback preferences.
- Do not persist local file bytes, object URLs, or the selected file/folder contents.

## Playlist links

- Accept HTTPS URLs supplied by the user.
- Embed supported YouTube playlist/video, Spotify playlist/album/track, and SoundCloud links using their provider embed URLs.
- For valid HTTPS links that are not supported for embedding, provide an external link rather than attempting to load an arbitrary iframe URL.
- Provider playback and availability remain subject to the provider's own settings, regional availability, authentication, and embed permissions.

## Device and privacy boundary

- Local audio plays only on the device/browser that selected the files.
- Local audio is not broadcast to other people or devices in a group.
- The player is client-only and does not add a backend, account, room, or synchronization requirement.
- No copyrighted music files are bundled in the repository.

## Acceptance checks

1. Select one MP3 and play, pause, seek, and adjust volume.
2. Select multiple MP3 files and switch between tracks.
3. Select a music folder containing MP3 files in nested subfolders; verify all MP3 files are imported and non-MP3 files are skipped.
4. Verify shuffle, repeat-one, and repeat-all.
5. Change volume, shuffle, and repeat mode; refresh the app and verify those three preferences are restored.
6. Remove the current and non-current track; clear the playlist.
7. Close the player panel while music is playing; playback continues.
8. Refresh the page; local files are no longer loaded and must be selected again.
9. Add supported provider links and verify the provider embed appears.
10. Add a valid but unsupported HTTPS URL and verify only an external link is shown.
11. Confirm no audio file is sent to a server and no audio file is added to Git.
12. Confirm playback from local files is not audible on another device.

## Implementation note

The feature is implemented as a React component mounted at the app shell, so it is available from every application page. All local file playback is handled by the browser.
