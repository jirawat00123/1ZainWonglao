import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { getOppositeMode, resolvePlaylistUrl } from "../../src/v4/globalControls.ts";
import { extractEmbeddedAudioArtwork } from "../../src/v4/audioArtwork.ts";

test("Change Mode resolves directly to the only opposite mode", () => {
  assert.equal(getOppositeMode("duo"), "group");
  assert.equal(getOppositeMode("group"), "duo");
});

test("standard Spotify playlist share links resolve to an official embed", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc123");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "37i9dQZF1DXcBWIGoYBM5M");
    assert.equal(result.originalUrl, "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M");
    assert.match(result.embedUrl, /^https:\/\/open\.spotify\.com\/embed\/playlist\//);
  }
});

test("Spotify embed URLs resolve back to the supported playlist", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "37i9dQZF1DXcBWIGoYBM5M");
  }
});

test("localized Spotify URLs resolve with or without embed path", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/intl-th/embed/album/4aawyAB9vmqN3uQ7FjRGTy?si=xyz");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.resourceType, "album");
    assert.equal(result.resourceId, "4aawyAB9vmqN3uQ7FjRGTy");
  }
});

test("Spotify resource URLs cover tracks, albums, artists, shows and episodes", () => {
  for (const type of ["track", "album", "artist", "show", "episode"]) {
    const result = resolvePlaylistUrl("https://open.spotify.com/" + type + "/AbCd1234?si=share");
    assert.equal(result?.kind, "embed", type);
    if (result?.kind === "embed") {
      assert.equal(result.provider, "spotify");
      assert.equal(result.resourceType, type);
      assert.equal(result.resourceId, "AbCd1234");
      assert.ok(result.embedUrl.includes("/embed/" + type + "/"));
    }
  }
});

test("Spotify URI formats resolve to official embeds", () => {
  const result = resolvePlaylistUrl("spotify:track:AbCd1234");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.resourceType, "track");
    assert.equal(result.resourceId, "AbCd1234");
  }
  const legacy = resolvePlaylistUrl("spotify:user:listener:playlist:AbCd1234");
  assert.equal(legacy?.kind, "embed");
  if (legacy?.kind === "embed") assert.equal(legacy.resourceType, "playlist");
});

test("standard YouTube playlist URLs resolve through listType playlist embeds", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/playlist?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "PL123456789ABCDE");
    assert.match(result.embedUrl, /\/embed\/videoseries\?list=/);
    assert.match(result.embedUrl, /list=PL123456789ABCDE/);
  }
});

test("YouTube watch links with playlist query parameters resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/watch?v=abcdefghijk&list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "PL123456789ABCDE");
  }
});

test("YouTube embed videoseries links resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/embed/videoseries?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "PL123456789ABCDE");
  }
});

test("YouTube Music playlist links resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://music.youtube.com/playlist?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceId, "PL123456789ABCDE");
  }
});

test("short youtu.be video links resolve to a single-video embed", () => {
  const result = resolvePlaylistUrl("https://youtu.be/abcdefghijk?si=share");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceType, "video");
    assert.equal(result.resourceId, "abcdefghijk");
    assert.match(result.embedUrl, /\/embed\/abcdefghijk/);
    assert.match(result.embedUrl, /loop=1/);
  }
});

test("youtu.be links with a playlist parameter resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://youtu.be/abcdefghijk?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.resourceType, "playlist");
    assert.equal(result.resourceId, "PL123456789ABCDE");
  }
});

test("YouTube long watch, shorts, live and embed video URLs resolve", () => {
  const urls = [
    "https://www.youtube.com/watch?v=abcdefghijk",
    "https://youtube.com/shorts/abcdefghijk?feature=share",
    "https://m.youtube.com/live/abcdefghijk",
    "https://www.youtube-nocookie.com/embed/abcdefghijk"
  ];
  for (const url of urls) {
    const result = resolvePlaylistUrl(url);
    assert.equal(result?.kind, "embed", url);
    if (result?.kind === "embed") {
      assert.equal(result.provider, "youtube");
      assert.equal(result.resourceType, "video");
      assert.equal(result.resourceId, "abcdefghijk");
    }
  }
});

test("unsupported safe web URLs are returned for external fallback", () => {
  const result = resolvePlaylistUrl("https://music.example.com/my-playlist");
  assert.deepEqual(result, { kind: "external", url: "https://music.example.com/my-playlist" });
});

test("malformed, executable and credential-bearing URLs are rejected", () => {
  assert.equal(resolvePlaylistUrl("javascript:alert(1)"), null);
  assert.equal(resolvePlaylistUrl("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(resolvePlaylistUrl("not a url"), null);
  assert.equal(resolvePlaylistUrl("https://user:pass@example.com/playlist"), null);
  assert.equal(resolvePlaylistUrl(""), null);
});

test("MP3 APIC cover artwork is extracted from a local ID3v2.3 tag", async () => {
  const image = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]);
  const payload = new Uint8Array([3, ...new TextEncoder().encode("image/png"), 0, 3, 0, ...image]);
  const frame = new Uint8Array(10 + payload.length);
  frame.set(new TextEncoder().encode("APIC"), 0);
  frame[4] = (payload.length >>> 24) & 0xff;
  frame[5] = (payload.length >>> 16) & 0xff;
  frame[6] = (payload.length >>> 8) & 0xff;
  frame[7] = payload.length & 0xff;
  frame.set(payload, 10);

  const tag = new Uint8Array(10 + frame.length);
  tag.set([0x49, 0x44, 0x33, 3, 0, 0], 0);
  const tagSize = frame.length;
  tag[6] = (tagSize >>> 24) & 0xff;
  tag[7] = (tagSize >>> 16) & 0xff;
  tag[8] = (tagSize >>> 8) & 0xff;
  tag[9] = tagSize & 0xff;
  tag.set(frame, 10);

  const file = new File([tag], "album-cover.mp3", { type: "audio/mpeg" });
  const artwork = await extractEmbeddedAudioArtwork(file);
  assert.ok(artwork);
  assert.equal(artwork.type, "image/png");
  assert.deepEqual([...new Uint8Array(await artwork.arrayBuffer())], [...image]);
});

test("MP3 artwork reader ignores unsupported formats safely", async () => {
  const file = new File([new Uint8Array([1, 2, 3, 4])], "track.wav", { type: "audio/wav" });
  assert.equal(await extractEmbeddedAudioArtwork(file), null);
});

test("Fullscreen stylesheet preserves the V4 theme and backdrop", async () => {
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(css, /\.v4-app:fullscreen\s*\{/);
  assert.match(css, /\.v4-app:fullscreen::backdrop\s*\{/);
  assert.match(css, /background-image:\s*radial-gradient/);
});

test("Header has compact mode, language, music-note and icon-only fullscreen controls", async () => {
  const app = await readFile(new URL("../../src/v4/V4App.tsx", import.meta.url), "utf8");
  const controls = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const header = app.slice(app.indexOf("<header className=\"v4-topbar\">"), app.indexOf("</header>"));
  assert.ok(header.includes("v4-mode-pill"));
  assert.ok(header.includes("V4LanguageSwitch"));
  assert.ok(header.includes("<GlobalControlBar"));
  assert.ok(!app.includes("</header>\n\n      <GlobalControlBar"));
  assert.match(controls, /v4-fullscreen-icon-button/);
  assert.match(controls, /v4-music-note-icon/);
  assert.doesNotMatch(controls, /v4-vinyl-trigger/);
  assert.doesNotMatch(controls, /<span>\{fullscreenLabel\}<\/span>/);
});

test("Music panel is a popover and vinyl pauses/resumes with playback state", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(component, /aria-expanded=\{expanded\}/);
  assert.match(component, /className="v4-local-audio-runtime"/);
  assert.match(component, /loop/);
  assert.match(component, /setExpanded\(false\)/);
  assert.match(component, /<VinylDisc size="large"/);
  assert.match(css, /\.v4-music-panel\.is-expanded\s*\{[^}]*position:\s*fixed/s);
  assert.match(css, /v4-vinyl-spin/);
  assert.match(css, /animation-play-state:\s*paused/);
  assert.match(css, /\.v4-vinyl-disc\.is-playing\s*\{[^}]*animation-play-state:\s*running/s);
});

test("YouTube player API supports playlist and single-video embed sources", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const types = await readFile(new URL("../../src/v4/embedPlayers.ts", import.meta.url), "utf8");
  assert.match(component, /controller\.addListener\("ready"/);
  assert.match(component, /height: 352/);
  assert.match(component, /videoId:\s*embed\.resourceId/);
  assert.match(component, /listType:\s*"playlist"/);
  assert.match(component, /event\.target\.destroy\(\)/);
  assert.match(types, /videoId\?: string/);
  assert.match(types, /playlist\?: string/);
});

test("Topbar has compact portrait breakpoints", async () => {
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(css, /@media \(max-width: 620px\)[\s\S]*?\.v4-topbar/);
  assert.match(css, /@media \(max-width: 360px\)[\s\S]*?\.v4-fullscreen-icon-button/);
});


test("Embedded provider runtime stays mounted off-screen instead of rendering a visible video box", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(component, /v4-embed-runtime-host/);
  assert.match(component, /ref=\{embedContainerRef\}/);
  assert.doesNotMatch(component, /className=\{["']v4-embedded-player/);
  assert.match(css, /\.v4-embed-runtime-host\s*\{[^}]*position:\s*fixed/s);
  assert.match(css, /\.v4-embed-runtime-host\s*\{[^}]*left:\s*-10000px/s);
  assert.doesNotMatch(css.slice(css.indexOf(".v4-embed-runtime-host")), /v4-embed-runtime-host[^}]*display:\s*none/s);
});

test("Popover exposes app-level Play/Pause, Mute, Loop and Volume controls", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  assert.match(component, /togglePlayback/);
  assert.match(component, /toggleMute/);
  assert.match(component, /toggleLoop/);
  assert.match(component, /changeVolume/);
  assert.match(component, /type="range"/);
  assert.match(component, /audio\.volume\s*=\s*volume/);
  assert.match(component, /audioRef\.current\.loop\s*=\s*nextLoop/);
  assert.match(component, /youtubePlayerRef\.current\.setVolume/);
  assert.match(component, /youtubePlayerRef\.current\.setLoop/);
});

test("Spotify exposes only documented transport commands; app mute and volume remain disabled", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const types = await readFile(new URL("../../src/v4/embedPlayers.ts", import.meta.url), "utf8");
  assert.match(component, /disabled=\{!hasActiveSource \|\| isSpotifyEmbed\}/);
  assert.match(component, /disabled=\{!hasActiveSource \|\| isSpotifyEmbed\}/);
  assert.match(component, /musicSpotifyControlLimit/);
  assert.match(types, /restart\(\): void/);
  const spotifyController = types.slice(
    types.indexOf("export interface SpotifyEmbedController"),
    types.indexOf("export interface SpotifyIFrameApi")
  );
  assert.doesNotMatch(spotifyController, /setVolume|mute\(/);
});

test("YouTube embed API supports app-managed mute, volume, loop and title metadata", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const types = await readFile(new URL("../../src/v4/embedPlayers.ts", import.meta.url), "utf8");
  assert.match(component, /youtubePlayerRef\.current\.mute\(\)/);
  assert.match(component, /youtubePlayerRef\.current\.setVolume/);
  assert.match(component, /youtubePlayerRef\.current\.setLoop/);
  assert.match(component, /event\.target\.getVideoData\(\)/);
  assert.match(component, /event\.target\.seekTo\(0, true\)/);
  assert.match(types, /getVideoData\(\): YouTubeVideoData/);
  assert.match(types, /setVolume\(volume: number\): void/);
});

test("Album artwork fills the full cover circle and spins only while playing", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(component, /v4-album-cover-image/);
  assert.match(css, /\.v4-album-cover-image\s*\{[^}]*object-fit:\s*cover/s);
  assert.match(css, /\.v4-vinyl-disc\.is-playing\s*\{[^}]*animation-play-state:\s*running/s);
  assert.match(css, /animation-play-state:\s*paused/);
});


function makeId3Frame(frameId, payload, version, frameFlags = 0) {
  const id = new TextEncoder().encode(frameId);
  const frameHeader = new Uint8Array(version === 2 ? 6 : 10);
  frameHeader.set(id, 0);
  if (version === 2) {
    frameHeader[3] = (payload.length >>> 16) & 0xff;
    frameHeader[4] = (payload.length >>> 8) & 0xff;
    frameHeader[5] = payload.length & 0xff;
  } else {
    const size = version === 4
      ? [(payload.length >>> 21) & 0x7f, (payload.length >>> 14) & 0x7f, (payload.length >>> 7) & 0x7f, payload.length & 0x7f]
      : [(payload.length >>> 24) & 0xff, (payload.length >>> 16) & 0xff, (payload.length >>> 8) & 0xff, payload.length & 0xff];
    frameHeader.set(size, 4);
    frameHeader[9] = frameFlags;
  }
  return new Uint8Array([...frameHeader, ...payload]);
}

function makeId3Tag(version, frames, flags = 0) {
  const bodyLength = frames.reduce((total, frame) => total + frame.length, 0);
  const header = new Uint8Array(10);
  header.set([0x49, 0x44, 0x33, version, 0, flags], 0);
  header.set([
    (bodyLength >>> 21) & 0x7f,
    (bodyLength >>> 14) & 0x7f,
    (bodyLength >>> 7) & 0x7f,
    bodyLength & 0x7f
  ], 6);
  const body = new Uint8Array(bodyLength);
  let offset = 0;
  for (const frame of frames) {
    body.set(frame, offset);
    offset += frame.length;
  }
  return new Uint8Array([...header, ...body]);
}

test("MP3 ID3v2.4 APIC cover art is extracted and front cover is preferred", async () => {
  const backCover = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 1, 2, 3, 4]);
  const frontCover = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const makeApic = (pictureType, image) => new Uint8Array([
    3, ...new TextEncoder().encode("image/png"), 0, pictureType, 0, ...image
  ]);
  const tag = makeId3Tag(4, [
    makeId3Frame("APIC", makeApic(4, backCover), 4),
    makeId3Frame("APIC", makeApic(3, frontCover), 4)
  ]);
  const file = new File([tag], "id3v24-front-cover.mp3", { type: "audio/mpeg" });
  const artwork = await extractEmbeddedAudioArtwork(file);
  assert.ok(artwork);
  assert.equal(artwork.type, "image/png");
  assert.deepEqual([...new Uint8Array(await artwork.arrayBuffer())], [...frontCover]);
});

test("MP3 ID3v2.2 PIC cover art is supported", async () => {
  const image = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const payload = new Uint8Array([0, ...new TextEncoder().encode("PNG"), 3, 0, ...image]);
  const tag = makeId3Tag(2, [makeId3Frame("PIC", payload, 2)]);
  const file = new File([tag], "id3v22-cover.mp3", { type: "audio/mpeg" });
  const artwork = await extractEmbeddedAudioArtwork(file);
  assert.ok(artwork);
  assert.equal(artwork.type, "image/png");
  assert.deepEqual([...new Uint8Array(await artwork.arrayBuffer())], [...image]);
});

test("MP3 ID3v2.3 unsynchronised APIC payload is decoded safely", async () => {
  const imageWithUnsyncByte = new Uint8Array([0xff, 0x00, 0xe1, 0x01, 0x02, 0x03]);
  const expectedImage = new Uint8Array([0xff, 0xe1, 0x01, 0x02, 0x03]);
  const payload = new Uint8Array([
    0, ...new TextEncoder().encode("image/jpeg"), 0, 3, 0, ...imageWithUnsyncByte
  ]);
  const tag = makeId3Tag(3, [makeId3Frame("APIC", payload, 3)], 0x80);
  const file = new File([tag], "id3-unsynchronised.mp3", { type: "audio/mpeg" });
  const artwork = await extractEmbeddedAudioArtwork(file);
  assert.ok(artwork);
  assert.equal(artwork.type, "image/jpeg");
  assert.deepEqual([...new Uint8Array(await artwork.arrayBuffer())], [...expectedImage]);
});

test("Music icons use clear vector paths and transport controls are a borderless row", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(component, /v4-music-note-icon/);
  assert.match(component, /v4-music-round-control v4-music-play-control/);
  assert.match(component, /v4-music-mute-control/);
  assert.doesNotMatch(component, /"◖"|"Ⅱ"|"×"/);
  assert.match(css, /\.v4-music-transport-row\s*\{[^}]*display:\s*flex/s);
  assert.match(css, /\.v4-music-round-control\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.v4-volume-control\s*\{[^}]*background:\s*transparent/s);
});

test("Playing album art always rotates continuously and pause freezes the current angle", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(component, /data-playing=\{isPlaying \? "true" : "false"\}/);
  assert.match(component, /onPlay=\{\(\) => setIsPlaying\(true\)\}/);
  assert.match(component, /onPause=\{\(\) => setIsPlaying\(false\)\}/);
  assert.match(css, /\.v4-vinyl-disc\.is-playing\s*\{[^}]*animation-iteration-count:\s*infinite\s*!important/s);
  assert.match(css, /\.v4-vinyl-disc:not\(\.is-playing\)\s*\{[^}]*animation-play-state:\s*paused\s*!important/s);
  assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*?\.v4-vinyl-disc\.is-playing/);
});


test("Desktop MP3 APEv2 Cover Art (Front) metadata is extracted", async () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 0x10, 0x20, 0x30, 0x40]);
  const encoder = new TextEncoder();
  const filename = encoder.encode("front-cover.jpg");
  const key = encoder.encode("Cover Art (Front)");
  const value = new Uint8Array([...filename, 0, ...jpeg]);
  const itemHeader = new Uint8Array(8);
  const putLe32 = (target, offset, number) => {
    target[offset] = number & 0xff;
    target[offset + 1] = (number >>> 8) & 0xff;
    target[offset + 2] = (number >>> 16) & 0xff;
    target[offset + 3] = (number >>> 24) & 0xff;
  };
  putLe32(itemHeader, 0, value.length);
  putLe32(itemHeader, 4, 2); // Binary item type is 01 in flag bits 1–2
  const item = new Uint8Array([...itemHeader, ...key, 0, ...value]);

  const footer = new Uint8Array(32);
  footer.set(encoder.encode("APETAGEX"), 0);
  putLe32(footer, 8, 2000);
  putLe32(footer, 12, item.length + footer.length);
  putLe32(footer, 16, 1);
  putLe32(footer, 20, 0);
  const apeTag = new Uint8Array([...item, ...footer]);

  // Include an ID3v1 block after the APEv2 footer, as desktop files often do.
  const id3v1 = new Uint8Array(128);
  id3v1.set(encoder.encode("TAG"), 0);
  const file = new File([apeTag, id3v1], "desktop-ape-cover.mp3", { type: "audio/mpeg" });
  const artwork = await extractEmbeddedAudioArtwork(file);

  assert.ok(artwork);
  assert.equal(artwork.type, "image/jpeg");
  assert.deepEqual([...new Uint8Array(await artwork.arrayBuffer())], [...jpeg]);
});

test("Local file picker requests audio files only and avoids image capture choices", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const match = component.match(/accept="([^"]+)"/);
  assert.ok(match);
  assert.equal(match[1].includes("audio/*"), false);
  for (const extension of [".mp3", ".m4a", ".wav", ".ogg", ".aac"]) {
    assert.ok(match[1].includes(extension), extension);
  }
  assert.match(match[1], /audio\/mpeg/);
  assert.match(match[1], /audio\/mp4/);
});

test("YouTube mobile iframe has a site referrer policy, inline playback and autoplay handling", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  const types = await readFile(new URL("../../src/v4/embedPlayers.ts", import.meta.url), "utf8");
  const html = await readFile(new URL("../../index.html", import.meta.url), "utf8");
  assert.match(component, /playsinline:\s*1/);
  assert.match(component, /window\.location\.origin/);
  assert.match(component, /getIframe\(\)/);
  assert.match(component, /strict-origin-when-cross-origin/);
  assert.match(component, /onAutoplayBlocked:/);
  assert.match(component, /musicYoutubeErrorReferrer/);
  assert.match(types, /getIframe\(\): HTMLIFrameElement/);
  assert.match(types, /onAutoplayBlocked\?: \(\) => void/);
  assert.match(html, /name="referrer" content="strict-origin-when-cross-origin"/);
});
