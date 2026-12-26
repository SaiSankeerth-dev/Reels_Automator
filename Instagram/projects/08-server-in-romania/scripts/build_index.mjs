import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = "E:/AI_Videos/Instagram/projects/08-server-in-romania";
const MANIFEST_PATH = path.join(PROJECT_ROOT, "assets/audio/dialogue_manifest.json");
const OUT_HTML = path.join(PROJECT_ROOT, "project/hyperframes/index.html");

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

const lineStarts = {
  L01: 0.30,
  L02: 5.30,
  L03: 7.20,
  L04: 8.00,
  L05: 12.20,
  L06: 14.80,
  L07: 18.20,
  L08: 19.60,
  L09: 23.60,
  L10: 24.50,
  L11: 32.80,
  L12: 35.80,
  L13: 41.80,
  L14: 43.60,
  L15: 48.60,
  L16: 51.00,
  L17: 54.50,
  L18: 55.60,
  L19: 59.40,
  L20: 60.80,
  L21: 63.80,
  L22: 65.20,
};

const audioTags = manifest.map((item) => {
  const st = lineStarts[item.id] || 0;
  const dur = item.duration;
  return `      <audio id="aud-${item.id}" src="assets/voice/${item.id}.wav" class="clip" data-start="${st.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-volume="0.98" data-track-index="4"></audio>`;
}).join("\n");

const sfxTags = [
  '      <audio id="sfx-drone" src="assets/sfx/impact-bass-1.mp3" class="clip" data-start="0.10" data-duration="1.80" data-volume="0.30" data-track-index="5"></audio>',
  '      <audio id="sfx-chime1" src="assets/sfx/chime.mp3" class="clip" data-start="5.25" data-duration="1.00" data-volume="0.35" data-track-index="6"></audio>',
  '      <audio id="sfx-whoosh1" src="assets/sfx/whoosh.mp3" class="clip" data-start="7.80" data-duration="0.60" data-volume="0.30" data-track-index="5"></audio>',
  '      <audio id="sfx-click1" src="assets/sfx/click.mp3" class="clip" data-start="19.50" data-duration="0.40" data-volume="0.35" data-track-index="6"></audio>',
  '      <audio id="sfx-ping1" src="assets/sfx/ping.mp3" class="clip" data-start="24.40" data-duration="0.80" data-volume="0.35" data-track-index="5"></audio>',
  '      <audio id="sfx-click2" src="assets/sfx/click-soft.mp3" class="clip" data-start="35.70" data-duration="0.40" data-volume="0.30" data-track-index="6"></audio>',
  '      <audio id="sfx-chime2" src="assets/sfx/chime.mp3" class="clip" data-start="43.50" data-duration="1.00" data-volume="0.32" data-track-index="5"></audio>',
  '      <audio id="sfx-type" src="assets/sfx/typing.mp3" class="clip" data-start="48.50" data-duration="1.80" data-volume="0.35" data-track-index="6"></audio>',
  '      <audio id="sfx-scratch" src="assets/sfx/error.mp3" class="clip" data-start="59.30" data-duration="0.80" data-volume="0.40" data-track-index="5"></audio>',
  '      <audio id="sfx-final" src="assets/sfx/sparkle.mp3" class="clip" data-start="65.20" data-duration="1.50" data-volume="0.45" data-track-index="6"></audio>',
].join("\n");

const TOTAL_DURATION = 70.00;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Server in Romania · AI-SOC</title>
    <link rel="stylesheet" href="assets/styles.css" />
    <script src="lib/gsap.min.js"></script>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${TOTAL_DURATION.toFixed(2)}"
      data-width="1080"
      data-height="1920"
      data-fps="30"
    >
      <!-- 3D WEBGL STAGE -->
      <canvas id="stage3d" width="1080" height="1920" class="clip" data-start="0" data-duration="${TOTAL_DURATION.toFixed(2)}" data-track-index="0"></canvas>

      <!-- FLOATING HOLOGRAPHIC UI CARDS -->
      <div id="card-layer" class="clip" data-start="0" data-duration="${TOTAL_DURATION.toFixed(2)}" data-track-index="1">
        <!-- Card 1: Alerts Table -->
        <div id="card-alerts" class="ui-card">
          <div class="card-header">
            <span class="card-title">alerts.log</span>
            <span class="badge-amber">4,468 MUTED</span>
          </div>
          <div class="alert-row"><span class="alert-num">#4,468</span><span class="alert-msg">TLS cert expiring</span><span class="alert-tag-muted">muted</span></div>
          <div class="alert-row"><span class="alert-num">#4,467</span><span class="alert-msg">failed login x12</span><span class="alert-tag-muted">muted</span></div>
          <div class="alert-row"><span class="alert-num">#4,466</span><span class="alert-msg">disk 91% full</span><span class="alert-tag-muted">muted</span></div>
          <div class="alert-row"><span class="alert-num">#4,465</span><span class="alert-msg">port scan detected</span><span class="alert-tag-muted">muted</span></div>
          <div class="alert-row"><span class="alert-num">#4,464</span><span class="alert-msg">new geo login (RO)</span><span class="alert-tag-muted">muted</span></div>
          <div class="alert-row"><span class="alert-num">#4,463</span><span class="alert-msg">large egress: postgres</span><span class="alert-tag-muted">muted</span></div>
        </div>

        <!-- Card 2: AI-SOC Funnel -->
        <div id="card-funnel" class="ui-card">
          <div class="card-header">
            <span class="card-title">AI-SOC Intelligent Triage</span>
            <span class="badge-green">Autonomous</span>
          </div>
          <div class="funnel-hero">
            <div class="funnel-num">5,000 Alerts</div>
            <div class="funnel-arrow">➔</div>
            <div class="funnel-result">3 Incidents</div>
          </div>
          <div class="funnel-desc">Groups massive alert storms into correlated security incidents. Autonomous AI agent investigates root causes.</div>
        </div>

        <!-- Card 3: Decision Ledger -->
        <div id="card-ledger" class="ui-card">
          <div class="card-header">
            <span class="card-title">decision ledger — incident #1</span>
            <span class="badge-amber">Approval Required</span>
          </div>
          <div class="ledger-step"><span class="step-time">02:30</span><span class="step-action">query:</span><span class="step-detail">logins from new geo · last 24h</span></div>
          <div class="ledger-step"><span class="step-time">02:31</span><span class="step-action">tool:</span><span class="step-detail">geoip(185.220.x.x) ➔ RO</span></div>
          <div class="ledger-step"><span class="step-time">02:32</span><span class="step-action">tool:</span><span class="step-detail">graph: who touched users table</span></div>
          <div class="ledger-step"><span class="step-time">02:34</span><span class="step-action">verdict:</span><span class="step-detail" style="color:#f87171; font-weight:700;">malicious · data exfiltration</span></div>
          <div class="ledger-actions">
            <span class="action-label">Proposed: block 185.220.x.x</span>
            <div class="btn-group">
              <span class="btn-approve">Approve</span>
              <span class="btn-reject">Reject</span>
            </div>
          </div>
        </div>

        <!-- Card 4: Local Model -->
        <div id="card-local" class="ui-card">
          <div class="card-header">
            <span class="card-title">runs on this machine</span>
            <span class="badge-green">Local Sovereign</span>
          </div>
          <div class="spec-row"><span class="spec-key">Model:</span><span class="spec-val">llama3.2 · 3B · local</span></div>
          <div class="spec-row"><span class="spec-key">API Keys:</span><span class="spec-val">none (0 cloud egress)</span></div>
          <div class="spec-row"><span class="spec-key">License:</span><span class="spec-val">Free Open Source</span></div>
        </div>

        <!-- Card 5: Replay Incidents -->
        <div id="card-replay" class="ui-card">
          <div class="card-header">
            <span class="card-title">replay · last night</span>
            <span class="badge-green">3 Incidents</span>
          </div>
          <div class="incident-box">
            <div class="incident-title">#1 · data export — RO</div>
            <div class="incident-detail">✓ blocked · keys rotated</div>
          </div>
          <div class="incident-box highlight">
            <div class="incident-title">#2 · root login — Anjuna Beach, Goa (04:00 AM)</div>
            <div class="incident-detail">auth: password123 [IMMUTABLE LEDGER]</div>
          </div>
        </div>
      </div>

      <!-- UPPER SUBTITLES HUD -->
      <div id="sub-layer" class="clip" data-start="0" data-duration="${TOTAL_DURATION.toFixed(2)}" data-track-index="2">
        <div id="sub-box" style="display: none;">
          <span id="sub-speaker"></span>
          <span id="sub-text"></span>
        </div>
      </div>

      <!-- FOOTER WATERMARK -->
      <div id="watermark-footer">
        <span>✦</span>
        <span>aitools.shikharjaiswal.in</span>
        <span>✦</span>
      </div>

      <!-- AUDIO TRACKS -->
      <!-- BGM TRACK (-22 LUFS ducked) -->
      <audio id="aud-bgm" src="assets/music/bgm.mp3" class="clip" data-start="0" data-duration="${TOTAL_DURATION.toFixed(2)}" data-volume="0.16" data-fade-in="0.6" data-fade-out="0.6" data-timeline-role="music" data-track-index="3"></audio>

      <!-- VOICE TRACKS (22 tracks, normalized to -16 LUFS) -->
${audioTags}

      <!-- SFX TRACKS -->
${sfxTags}
    </div>

    <!-- RUNTIME LOGIC -->
    <script type="module">
      import { initStudioStage } from './assets/scene3d.js';
      import { SHOTS, DIALOGUE_LINES, TOTAL_DURATION } from './assets/timeline_data.js';

      const canvas = document.getElementById('stage3d');
      const stage = initStudioStage(canvas, { width: 1080, height: 1920 });

      const subBox = document.getElementById('sub-box');
      const subSpeaker = document.getElementById('sub-speaker');
      const subText = document.getElementById('sub-text');

      const allCards = {
        'card-alerts': document.getElementById('card-alerts'),
        'card-funnel': document.getElementById('card-funnel'),
        'card-ledger': document.getElementById('card-ledger'),
        'card-local': document.getElementById('card-local'),
        'card-replay': document.getElementById('card-replay'),
      };

      function updateAtTime(t) {
        const currentTime = Math.max(0, Math.min(TOTAL_DURATION, t));

        // 1. Update 3D Stage (Characters, Lights, Camera)
        stage.renderAtTime(currentTime);

        // 2. Update Subtitles
        let activeLine = null;
        for (let i = 0; i < DIALOGUE_LINES.length; i++) {
          const l = DIALOGUE_LINES[i];
          if (currentTime >= l.start && currentTime <= (l.start + l.duration)) {
            activeLine = l;
            break;
          }
        }

        if (activeLine) {
          subBox.style.display = 'flex';
          subSpeaker.textContent = activeLine.speaker === 'tariq' ? 'TARIQ' : 'CLAUDE';
          subSpeaker.className = activeLine.speaker === 'tariq' ? 'speaker-tariq' : 'speaker-claude';
          subText.textContent = activeLine.text;
        } else {
          subBox.style.display = 'none';
        }

        // 3. Update Active UI Card (Strict camera-gated visibility so cards never block characters)
        let activeCardId = null;
        for (let i = 0; i < SHOTS.length; i++) {
          const s = SHOTS[i];
          if (currentTime >= s.start && currentTime < s.end) {
            activeCardId = s.activeCard;
            break;
          }
        }

        for (const [id, el] of Object.entries(allCards)) {
          if (el) {
            el.style.display = (id === activeCardId) ? 'block' : 'none';
          }
        }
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
          onUpdate: () => updateAtTime(clock.t),
        },
        0
      );
      window.__timelines['main'] = mainTl;

      // Event-based seeking hooks
      window.__renderAtTime = updateAtTime;
      window.seek = (t) => updateAtTime(t);
      window.addEventListener('hf-seek', (e) => {
        if (e && e.detail && typeof e.detail.time === 'number') {
          updateAtTime(e.detail.time);
        }
      });

      // Initial frame render
      updateAtTime(0);
    </script>
  </body>
</html>
`;

fs.writeFileSync(OUT_HTML, html);
console.log(`Generated index.html with GSAP timeline contract at ${OUT_HTML}`);
