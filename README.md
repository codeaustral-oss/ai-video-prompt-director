# AI Video Prompt Director

[![CI](https://github.com/codeaustral-oss/ai-video-prompt-director/actions/workflows/ci.yml/badge.svg)](https://github.com/codeaustral-oss/ai-video-prompt-director/actions/workflows/ci.yml)

Structured **AI video storyboard & camera/lens/lighting prompt compiler** for **Google Veo 3, OpenAI Sora 2, Kling 2.0, Runway Gen-4, and Wan 2.1**.

- **Live App:** https://codeaustral-oss.github.io/ai-video-prompt-director/
- **Companion Video Studio:** [Kublaro](https://kublaro.com/)

## Usage (Node ESM)

```js
import { compileShotPrompt, buildStoryboard } from "./calc.mjs";

const shot = compileShotPrompt({
  model: "veo3",
  shotType: "Macro product detail",
  cameraMove: "slow dolly push-in",
  lens: "100mm macro",
  durationSec: 6,
  subject: "ceramic espresso cup on dark slate",
  audio: "soft espresso extraction hiss"
});
console.log(shot.prompt);
```

## License

MIT — CodeAustral LLC
