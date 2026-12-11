import test from "node:test";
import assert from "node:assert/strict";
import { compileShotPrompt, buildStoryboard } from "./calc.mjs";

test("clamps duration to model max and appends audio for Veo 3", () => {
  const out = compileShotPrompt({ model: "veo3", durationSec: 20, subject: "neon Tokyo alley", audio: "rain pattering on asphalt" });
  assert.equal(out.clampedDurationSec, 8);
  assert.ok(out.prompt.includes("Audio: rain pattering on asphalt."));
});

test("omits audio clause for silent models like Kling 2.0", () => {
  const out = compileShotPrompt({ model: "kling2", durationSec: 6, audio: "ignored sound" });
  assert.ok(!out.prompt.includes("Audio:"));
});

test("builds multi-shot storyboard with total runtime and Markdown", () => {
  const sb = buildStoryboard([{ model: "veo3", durationSec: 5 }, { model: "runway4", durationSec: 8 }]);
  assert.equal(sb.shotCount, 2);
  assert.equal(sb.totalSec, 13);
  assert.ok(sb.markdown.includes("Shot 2 (8s"));
});
