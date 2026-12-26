import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\06-maybe-youre-the-robot";
const manifestPath = join(baseDir, "assets\\audio\\dialogue_manifest.json");
const items = JSON.parse(readFileSync(manifestPath, "utf8"));

const starts = {
  L01: 0.60,
  L02: 6.20,
  L03: 8.90,
  L04: 12.70,
  L05: 18.10,
  L06: 24.20,
  L07: 25.30,
  L08: 26.80,
  L09: 31.00,
  L10: 36.40,
  L11: 43.00,
  L12: 52.40,
  L13: 58.00,
  L14: 63.70,
  L15: 65.70,
  L16: 69.30,
  L17: 71.50,
  L18: 75.30,
  L19: 80.40,
};

const audioTags = items.map((item) => {
  const st = starts[item.id];
  const dur = item.duration;
  return `      <audio id="aud-${item.id}" src="assets/voice/${item.id}.wav" class="clip" data-start="${st.toFixed(2)}" data-duration="${dur.toFixed(3)}" data-volume="1.0" data-track-index="1"></audio>`;
}).join("\n");

const sfxTags = [
  '      <audio id="sfx-click1" src="assets/sfx/click.mp3" class="clip" data-start="2.40" data-duration="0.35" data-volume="0.40" data-track-index="3"></audio>',
  '      <audio id="sfx-err1" src="assets/sfx/error.mp3" class="clip" data-start="5.90" data-duration="0.80" data-volume="0.45" data-track-index="3"></audio>',
  '      <audio id="sfx-click2" src="assets/sfx/click.mp3" class="clip" data-start="10.50" data-duration="0.35" data-volume="0.40" data-track-index="3"></audio>',
  '      <audio id="sfx-type1" src="assets/sfx/key-press.mp3" class="clip" data-start="24.10" data-duration="0.25" data-volume="0.35" data-track-index="3"></audio>',
  '      <audio id="sfx-type2" src="assets/sfx/typing.mp3" class="clip" data-start="25.30" data-duration="0.60" data-volume="0.35" data-track-index="3"></audio>',
  '      <audio id="sfx-err2" src="assets/sfx/error.mp3" class="clip" data-start="36.00" data-duration="0.80" data-volume="0.45" data-track-index="3"></audio>',
  '      <audio id="sfx-click3" src="assets/sfx/click.mp3" class="clip" data-start="46.00" data-duration="0.35" data-volume="0.40" data-track-index="3"></audio>',
  '      <audio id="sfx-err3" src="assets/sfx/error.mp3" class="clip" data-start="52.20" data-duration="0.80" data-volume="0.45" data-track-index="3"></audio>',
  '      <audio id="sfx-chime" src="assets/sfx/chime.mp3" class="clip" data-start="68.80" data-duration="1.50" data-volume="0.50" data-track-index="3"></audio>'
].join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920, initial-scale=1.0" />
    <title>Maybe You're The Robot</title>
    <link rel="stylesheet" href="assets/styles.css" />
    <script src="lib/three.module.min.js" type="module"></script>
    <script src="lib/gsap.min.js"></script>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="83.20" data-width="1080" data-height="1920" data-fps="30">
      <!-- 3D Canvas Stage -->
      <canvas id="stage3d" width="1080" height="1920"></canvas>

      <!-- Upper Subtitles HUD -->
      <div id="subtitle-hud">
        <div class="sub-pill" id="sub-pill" style="opacity: 0;">
          <span class="speaker-badge" id="sub-badge">[TARIQ]</span>
          <span class="sub-text" id="sub-body"></span>
        </div>
      </div>

      <!-- Holographic Interactive CAPTCHA Card -->
      <div id="captcha-mount"></div>

      <!-- Cinematic Blackout Vignette -->
      <div id="vignette-blackout"></div>

      <!-- Audio Track 1: Dialogue (48kHz) -->
${audioTags}

      <!-- Audio Track 2: BGM (-22 LUFS) -->
      <audio id="aud-bgm" src="assets/music/bgm.mp3" class="clip" data-start="0.00" data-duration="83.20" data-volume="0.30" data-track-index="2"></audio>

      <!-- Audio Track 3: SFX -->
${sfxTags}
    </div>

    <script type="module">
      import { initStudioStage } from './assets/scene3d.js';
      import { initCaptcha, updateCaptcha } from './assets/captcha.js';
      import { TOTAL_DURATION, SHOTS, getShotAt, getSubtitleAt } from './assets/timeline_data.js';

      const canvas = document.getElementById('stage3d');
      const captchaMount = document.getElementById('captcha-mount');
      const subPill = document.getElementById('sub-pill');
      const subBadge = document.getElementById('sub-badge');
      const subBody = document.getElementById('sub-body');

      const sceneEngine = initStudioStage(canvas, { width: 1080, height: 1920 });
      initCaptcha(captchaMount);

      let lastRenderedTime = -1;

      function renderFrame(rawTime) {
        const t = Math.max(0, Math.min(TOTAL_DURATION, Number(rawTime) || 0));
        if (Math.abs(t - lastRenderedTime) < 1e-5) return;
        lastRenderedTime = t;

        const currentShot = getShotAt(t);
        const sub = getSubtitleAt(t);

        // Update Subtitles
        if (sub) {
          subPill.style.opacity = '1';
          const isClaude = sub.speaker === 'claude';
          subBadge.textContent = isClaude ? '[CLAUDE]' : '[TARIQ]';
          subBadge.className = 'speaker-badge ' + (isClaude ? 'speaker-claude' : 'speaker-tariq');
          subBody.textContent = sub.text;
        } else {
          subPill.style.opacity = '0';
        }

        // Update CAPTCHA state
        updateCaptcha(currentShot.captchaState || 'traffic', t, currentShot.cam);

        // Calculate speech amplitude for natural lip sync
        let tariqAmp = 0;
        let claudeAmp = 0;
        if (sub) {
          const isClaude = sub.speaker === 'claude';
          // Smooth bell-shaped syllable curve at conversational 13 Hz speech rhythm
          const rawCycle = Math.sin(t * 13.0) * 0.5 + 0.5;
          const mouthCycle = Math.pow(rawCycle, 1.4);
          if (isClaude) claudeAmp = mouthCycle * 0.75;
          else tariqAmp = mouthCycle * 0.70;
        }

        // Action States
        const isTyping = (t >= 23.5 && t <= 27.0) || (t >= 4.0 && t <= 5.5);
        const isPanicking = (currentShot.cam === 'dev_ecu') || (t >= 57.5 && t <= 63.4);
        const isPunchline = (t >= 75.2 && t <= 78.5);

        // Smooth cinematic blackout vignette
        const vignette = document.getElementById('vignette-blackout');
        if (vignette) {
          if (t >= 81.0) {
            const vFade = Math.min((t - 81.0) / 2.1, 1.0);
            vignette.style.opacity = vFade.toFixed(3);
          } else {
            vignette.style.opacity = '0';
          }
        }

        // Shot progress
        const shotDur = Math.max(0.1, currentShot.end - currentShot.start);
        const shotProg = Math.max(0, Math.min(1, (t - currentShot.start) / shotDur));

        // Render 3D Scene
        sceneEngine.renderAt(t, {
          cam: currentShot.cam,
          shotProgress: shotProg,
          pushZoom: 1.0,
          tariqAmp,
          claudeAmp,
          isTyping,
          isPanicking,
          isPunchline,
          tariqTurn: currentShot.cam === 'studio_wide' ? 0.35 : 0.15,
          claudeTilt: currentShot.speaker === 'claude' ? 0.08 : 0,
        });
      }

      // GSAP Timeline Registration for HyperFrames Renderer
      window.__timelines = window.__timelines || {};
      const clock = { t: 0 };
      const mainTl = gsap.timeline({ paused: true });
      mainTl.to(
        clock,
        {
          t: TOTAL_DURATION,
          duration: TOTAL_DURATION,
          ease: 'none',
          onUpdate: () => renderFrame(clock.t),
        },
        0
      );
      window.__timelines['main'] = mainTl;

      window.addEventListener('hf-seek', (e) => {
        if (e && e.detail && typeof e.detail.time === 'number') {
          renderFrame(e.detail.time);
        }
      });

      renderFrame(0);
    </script>
  </body>
</html>
`;

const outPath = join(baseDir, "project\\hyperframes\\index.html");
writeFileSync(outPath, html, "utf8");
console.log(`Successfully generated index.html at ${outPath} with duration 83.20s`);
