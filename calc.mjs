// Structured camera/lens/lighting prompt compiler for Veo 3, Sora 2, Kling 2.0, Runway Gen-4, and Wan 2.1.
export const MODELS = {
  veo3: { label: "Google Veo 3", maxSec: 8, style: "cinematic natural language + explicit audio cue", supportsAudio: true },
  sora2: { label: "OpenAI Sora 2", maxSec: 15, style: "physical continuity + beat-by-beat motion", supportsAudio: true },
  kling2: { label: "Kling 2.0", maxSec: 10, style: "concise camera vector + subject physics", supportsAudio: false },
  runway4: { label: "Runway Gen-4", maxSec: 10, style: "single clear camera move + lighting key", supportsAudio: false },
  wan21: { label: "Wan 2.1 (Open)", maxSec: 5, style: "clean subject-first visual clause", supportsAudio: false },
};

export function compileShotPrompt(shot) {
  const model = MODELS[shot.model] || MODELS.veo3;
  const duration = Math.min(model.maxSec, Math.max(2, Number(shot.durationSec) || 5));
  const parts = [
    `${shot.shotType || "Medium close-up"}, ${shot.cameraMove || "slow dolly push-in"} on ${shot.lens || "50mm anamorphic"} lens (${shot.aspect || "16:9"}).`,
    `Subject: ${shot.subject || "artisan pour-over coffee blooming in warm morning light"}.`,
    `Action: ${shot.action || "gentle steam rises in slow motion as water spirals cleanly over dark roast grounds"}.`,
    `Lighting & Palette: ${shot.lighting || "soft directional window key light, warm amber highlights, shallow depth of field"}.`,
    `Pacing: ${duration}s continuous single take, crisp 24fps film motion, zero morphing artifacts.`,
  ];
  if (model.supportsAudio && shot.audio) parts.push(`Audio: ${shot.audio}.`);
  return {
    model: model.label,
    clampedDurationSec: duration,
    aspect: shot.aspect || "16:9",
    prompt: parts.join(" "),
    estimatedTokens: Math.ceil(parts.join(" ").split(/\s+/).length * 1.35),
  };
}

export function buildStoryboard(shots) {
  const compiled = shots.map((s, idx) => ({ shotNumber: idx + 1, ...compileShotPrompt(s) }));
  const totalSec = compiled.reduce((a, b) => a + b.clampedDurationSec, 0);
  const markdown = [
    `# AI Video Shot List (${compiled.length} shots · ${totalSec}s total)`,
    "",
    ...compiled.map(s => `## Shot ${s.shotNumber} (${s.clampedDurationSec}s · ${s.aspect} · ${s.model})\n\n${s.prompt}\n`),
  ].join("\n");
  return { totalSec, shotCount: compiled.length, shots: compiled, markdown };
}
