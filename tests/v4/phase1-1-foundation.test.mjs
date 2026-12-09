import assert from "node:assert/strict";
import { test } from "node:test";
import { getOppositeMode, resolvePlaylistUrl } from "../../src/v4/globalControls.ts";

test("Change Mode resolves directly to the only opposite mode", () => {
  assert.equal(getOppositeMode("duo"), "group");
  assert.equal(getOppositeMode("group"), "duo");
});

test("Spotify playlist URLs resolve to an official embed URL", () => {
  const result = resolvePlaylistUrl("https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "spotify");
    assert.equal(result.playlistId, "37i9dQZF1DXcBWIGoYBM5M");
    assert.match(result.embedUrl, /^https:\/\/open\.spotify\.com\/embed\/playlist\//);
  }
});

test("YouTube playlist URLs resolve using the documented playlist parameters", () => {
  const result = resolvePlaylistUrl("https://www.youtube.com/playlist?list=PL123456789ABCDE");
  assert.equal(result?.kind, "embed");
  if (result?.kind === "embed") {
    assert.equal(result.provider, "youtube");
    assert.equal(result.playlistId, "PL123456789ABCDE");
    assert.match(result.embedUrl, /listType=playlist/);
    assert.match(result.embedUrl, /list=PL123456789ABCDE/);
  }
});

test("Unsupported safe web playlist URLs are returned for external fallback", () => {
  const result = resolvePlaylistUrl("https://music.example.com/my-playlist");
  assert.deepEqual(result, { kind: "external", url: "https://music.example.com/my-playlist" });
});

test("Executable and malformed playlist URLs are rejected", () => {
  assert.equal(resolvePlaylistUrl("javascript:alert(1)"), null);
  assert.equal(resolvePlaylistUrl("not a url"), null);
  assert.equal(resolvePlaylistUrl("https://user:pass@example.com/playlist"), null);
});
