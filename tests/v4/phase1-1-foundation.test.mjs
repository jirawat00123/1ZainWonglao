import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { getOppositeMode, resolvePlaylistUrl } from "../../src/v4/globalControls.ts";

test("Change Mode resolves directly to the only opposite mode", () => {
  assert.equal(getOppositeMode("duo"), "group");
  assert.equal(getOppositeMode("group"), "duo");
});

test("standard Spotify playlist share links resolve to an official embed", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc123");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.playlistId, "37i9dQZF1DXcBWIGoYBM5M");
    assert.equal(result.originalUrl, "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M");
    assert.match(result.embedUrl, /^https:\/\/open\.spotify\.com\/embed\/playlist\//);
  }
});

test("Spotify embed URLs resolve back to the supported playlist", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.playlistId, "37i9dQZF1DXcBWIGoYBM5M");
  }
});

test("localized Spotify playlist URLs resolve to the supported playlist", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/intl-th/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc123");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.playlistId, "37i9dQZF1DXcBWIGoYBM5M");
  }
});

test("Spotify playlist URI input resolves without treating it as an unsafe URL", () => {
  const result = resolvePlaylistUrl("spotify:playlist:37i9dQZF1DXcBWIGoYBM5M");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.playlistId, "37i9dQZF1DXcBWIGoYBM5M");
  }
});

test("standard YouTube playlist URLs resolve through listType playlist embeds", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/playlist?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
    assert.match(result.embedUrl, /\/embed\/videoseries\?list=/);
    assert.match(result.embedUrl, /list=PL123456789ABCDE/);
  }
});

test("YouTube watch links with playlist query parameters resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/watch?v=abcdefghijk&list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
  }
});

test("YouTube embed videoseries links resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/embed/videoseries?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
  }
});

test("YouTube Music playlist links resolve to the playlist", () => {
  const result = resolvePlaylistUrl("https://music.youtube.com/playlist?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
  }
});

test("supported youtu.be links retain a playlist query parameter", () => {
  const result = resolvePlaylistUrl("https://youtu.be/abcdefghijk?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
  }
});

test("unsupported safe web playlist URLs are returned for external fallback", () => {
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


test("Fullscreen stylesheet paints the V4 theme and fullscreen backdrop", async () => {
  const css = await readFile(new URL("../../src/v4/styles.css", import.meta.url), "utf8");
  assert.match(css, /\.v4-app:fullscreen\s*\{/);
  assert.match(css, /\.v4-app:fullscreen::backdrop\s*\{/);
  assert.match(css, /background-image:\s*radial-gradient/);
});

test("Global music control is an icon trigger and the audio runtime remains mounted", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  assert.match(component, /v4-music-icon-button/);
  assert.match(component, /aria-expanded=\{expanded\}/);
  assert.match(component, /className="v4-local-audio-runtime"/);
  assert.match(component, /loop/);
  assert.match(component, /setExpanded\(false\)/);
});

test("Playlist API waits for ready events and sizes providers correctly", async () => {
  const component = await readFile(new URL("../../src/v4/GlobalControlBar.tsx", import.meta.url), "utf8");
  assert.match(component, /controller\.addListener\("ready"/);
  assert.match(component, /height: 352/);
  assert.match(component, /Math\.max\(200, Math\.floor\(mountNode\.clientWidth/);
  assert.match(component, /event\.target\.destroy\(\)/);
});
