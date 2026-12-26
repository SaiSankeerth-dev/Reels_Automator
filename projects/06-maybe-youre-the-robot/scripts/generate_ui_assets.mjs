import { writeFileSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\06-maybe-youre-the-robot\\project\\hyperframes\\assets";

// 1. MASTER SVGs FOR SEAMLESS 3x3 TILES
const masterTrafficSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'>
  <rect width='600' height='400' fill='%231e293b'/>
  <!-- City Skyline -->
  <rect x='30' y='140' width='100' height='260' fill='%230f172a' opacity='0.75'/>
  <rect x='150' y='90' width='90' height='310' fill='%23090e17' opacity='0.85'/>
  <rect x='360' y='110' width='100' height='290' fill='%230f172a' opacity='0.75'/>
  <rect x='480' y='160' width='90' height='240' fill='%23090e17' opacity='0.85'/>
  <!-- Street Asphalt & Curb -->
  <rect y='400' width='600' height='200' fill='%230b0f19'/>
  <rect y='380' width='600' height='20' fill='%23334155'/>
  <line x1='0' y1='380' x2='600' y2='380' stroke='%2364748b' stroke-width='3'/>
  <!-- Road Lane Markings -->
  <line x1='0' y1='490' x2='600' y2='490' stroke='%23f8fafc' stroke-width='6' stroke-dasharray='45,45'/>
  <!-- Traffic Light Assembly Centered on Column 2 (x = 300) -->
  <!-- Top Housing in Tile 2 (y = 50 to 200) -->
  <rect x='272' y='55' width='56' height='140' rx='12' fill='%23111827' stroke='%23374151' stroke-width='3'/>
  <!-- Red glowing light -->
  <circle cx='300' cy='85' r='18' fill='%23ef4444'/>
  <circle cx='300' cy='85' r='8' fill='%23fca5a5'/>
  <!-- Amber light off -->
  <circle cx='300' cy='125' r='18' fill='%23334155'/>
  <!-- Green light off -->
  <circle cx='300' cy='165' r='18' fill='%23334155'/>
  <!-- Pole running through Tile 5 (y = 195 to 400) -->
  <rect x='293' y='195' width='14' height='190' fill='%23475569'/>
  <rect x='288' y='385' width='24' height='15' fill='%231e293b'/>
  <!-- Street Name Sign on Pole (Tile 5) -->
  <rect x='225' y='235' width='70' height='22' rx='4' fill='%23059669'/>
  <text x='260' y='250' font-family='sans-serif' font-size='11' font-weight='bold' fill='%23ffffff' text-anchor='middle'>MAIN ST</text>
</svg>`;

const masterCrosswalkSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'>
  <rect width='600' height='600' fill='%230f172a'/>
  <!-- Top Sidewalk in row 1 -->
  <rect width='600' height='100' fill='%23334155'/>
  <line x1='0' y1='100' x2='600' y2='100' stroke='%2364748b' stroke-width='4'/>
  <!-- Sidewalk seams -->
  <line x1='100' y1='0' x2='100' y2='100' stroke='%23475569' stroke-width='2'/>
  <line x1='300' y1='0' x2='300' y2='100' stroke='%23475569' stroke-width='2'/>
  <line x1='500' y1='0' x2='500' y2='100' stroke='%23475569' stroke-width='2'/>
  <!-- Perspective Zebra Stripes Running from Top to Bottom Across Tiles 4, 7, 8, 9 -->
  <polygon points='35,130 80,130 135,560 80,560' fill='%23f8fafc'/>
  <polygon points='125,130 170,130 245,560 190,560' fill='%23f8fafc'/>
  <polygon points='215,130 260,130 355,560 300,560' fill='%23f8fafc'/>
  <polygon points='305,130 350,130 465,560 410,560' fill='%23f8fafc'/>
  <!-- Corner Sliver in Tile 9 -->
  <polygon points='395,130 440,130 575,560 520,560' fill='%23f8fafc'/>
  <!-- Right Curb cutting into Tile 9 -->
  <polygon points='540,100 600,100 600,600 580,600' fill='%23475569' opacity='0.75'/>
</svg>`;

// Distinct centered vector SVGs for Bicycle and Human tiles
const bikeSvg1 = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><circle cx='28' cy='65' r='18' stroke='%2338bdf8' stroke-width='4' fill='none'/><circle cx='72' cy='65' r='18' stroke='%2338bdf8' stroke-width='4' fill='none'/><path d='M28,65 L48,65 L60,45 L40,45 Z M48,65 L55,42 M55,42 L72,65' stroke='%23f8fafc' stroke-width='3.5' fill='none'/><line x1='52' y1='38' x2='64' y2='38' stroke='%2338bdf8' stroke-width='4'/></svg>`;
const treeSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><rect x='45' y='55' width='10' height='35' fill='%2378350f'/><circle cx='50' cy='42' r='26' fill='%2315803d'/><circle cx='40' cy='36' r='16' fill='%2316a34a'/><circle cx='60' cy='38' r='14' fill='%2322c55e'/></svg>`;
const carSvgRed = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><path d='M15,65 L22,48 L42,42 L68,42 L80,52 L88,65 Z' fill='%23ef4444'/><circle cx='32' cy='68' r='10' fill='%230f172a' stroke='%2394a3b8' stroke-width='2'/><circle cx='70' cy='68' r='10' fill='%230f172a' stroke='%2394a3b8' stroke-width='2'/><rect x='42' y='46' width='22' height='12' fill='%23bae6fd'/></svg>`;
const hydrantSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><rect x='38' y='35' width='24' height='45' rx='6' fill='%23dc2626'/><circle cx='50' cy='30' r='10' fill='%23ef4444'/><rect x='28' y='48' width='10' height='10' fill='%23991b1b'/><rect x='62' y='48' width='10' height='10' fill='%23991b1b'/><rect x='32' y='80' width='36' height='8' fill='%23475569'/></svg>`;
const busBikeSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><rect x='10' y='25' width='70' height='42' rx='4' fill='%23eab308'/><rect x='15' y='32' width='18' height='14' fill='%230f172a'/><rect x='38' y='32' width='18' height='14' fill='%230f172a'/><circle cx='28' cy='68' r='8' fill='%231e293b'/><circle cx='62' cy='68' r='8' fill='%231e293b'/><circle cx='78' cy='65' r='12' stroke='%2338bdf8' stroke-width='3' fill='none'/><line x1='78' y1='65' x2='90' y2='52' stroke='%23f8fafc' stroke-width='3'/></svg>`;
const carSvgBlue = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><path d='M15,65 L22,48 L42,42 L68,42 L80,52 L88,65 Z' fill='%232563eb'/><circle cx='32' cy='68' r='10' fill='%230f172a' stroke='%2394a3b8' stroke-width='2'/><circle cx='70' cy='68' r='10' fill='%230f172a' stroke='%2394a3b8' stroke-width='2'/></svg>`;
const busYellow = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><rect x='15' y='30' width='70' height='40' rx='5' fill='%23f59e0b'/><rect x='22' y='36' width='15' height='12' fill='%231e293b'/><rect x='42' y='36' width='15' height='12' fill='%231e293b'/><rect x='62' y='36' width='15' height='12' fill='%231e293b'/><circle cx='32' cy='70' r='8' fill='%23111827'/><circle cx='68' cy='70' r='8' fill='%23111827'/></svg>`;

// Humans
const humanStickSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><circle cx='50' cy='28' r='10' fill='%23f8fafc'/><rect x='46' y='40' width='8' height='30' rx='3' fill='%23f8fafc'/><line x1='32' y1='48' x2='68' y2='48' stroke='%23f8fafc' stroke-width='5' stroke-linecap='round'/><line x1='50' y1='68' x2='38' y2='90' stroke='%23f8fafc' stroke-width='5' stroke-linecap='round'/><line x1='50' y1='68' x2='62' y2='90' stroke='%23f8fafc' stroke-width='5' stroke-linecap='round'/></svg>`;
const mannequinSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><rect x='15' y='15' width='70' height='70' fill='%23334155' rx='6' stroke='%2364748b' stroke-width='2'/><circle cx='50' cy='36' r='10' fill='%23cbd5e1'/><path d='M42,48 L58,48 L55,70 L45,70 Z' fill='%2394a3b8'/><rect x='26' y='74' width='48' height='6' fill='%23f8fafc'/><text x='50' y='79' font-size='6.5' font-weight='bold' fill='%230f172a' text-anchor='middle'>LIVE FRIDAY</text></svg>`;
const glassHumanSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><rect x='10' y='10' width='80' height='80' fill='%2338bdf8' opacity='0.25' stroke='%230284c7' stroke-width='3'/><circle cx='50' cy='36' r='11' fill='%2394a3b8' opacity='0.6'/><path d='M35,55 C35,46 65,46 65,55 L65,85 L35,85 Z' fill='%2364748b' opacity='0.6'/></svg>`;
const armSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231e293b'/><rect x='10' y='38' width='55' height='24' rx='4' fill='%231d4ed8'/><circle cx='75' cy='50' r='12' fill='%23fbcfe8'/></svg>`;
const jeansSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230f172a'/><path d='M30,30 L70,30 L66,85 L52,85 L50,45 L48,85 L34,85 Z' fill='%231e40af' stroke='%233b82f6' stroke-width='2'/></svg>`;

function encodeSvg(svg) {
  return "data:image/svg+xml;utf8," + svg.replace(/"/g, "'").replace(/\n/g, "");
}

// 2. STYLES.CSS
const stylesCss = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body, html {
  width: 1080px;
  height: 1920px;
  overflow: hidden;
  background-color: #070a11;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
}

#root {
  position: relative;
  width: 1080px;
  height: 1920px;
  overflow: hidden;
}

/* 3D Canvas Stage */
#stage3d {
  position: absolute;
  top: 0;
  left: 0;
  width: 1080px;
  height: 1920px;
  z-index: 1;
}

/* ------------------------------------------------------------------ */
/* Upper HUD Subtitles (Mobile Safe Zone: y = 175px)                  */
/* ------------------------------------------------------------------ */
#subtitle-hud {
  position: absolute;
  top: 175px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  pointer-events: none;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 920px;
}

.sub-pill {
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(20px);
  border: 1.5px solid rgba(148, 163, 184, 0.28);
  border-radius: 9999px;
  padding: 16px 36px;
  box-shadow: 0 16px 36px -8px rgba(0, 0, 0, 0.65), 0 0 24px rgba(56, 189, 248, 0.15);
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 900px;
}

.speaker-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.speaker-tariq {
  color: #38bdf8;
}

.speaker-claude {
  color: #fb923c;
}

.sub-text {
  color: #f8fafc;
  font-size: 27px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

/* ------------------------------------------------------------------ */
/* Interactive Holographic CAPTCHA Card                               */
/* ------------------------------------------------------------------ */
#captcha-mount {
  position: absolute;
  top: 410px;
  left: 50%;
  transform: translateX(-50%);
  width: 680px;
  z-index: 15;
  pointer-events: none;
  display: none; /* STRICT VISIBILITY: Only visible during UI shots */
}

.attempt-banner {
  text-align: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  font-weight: 800;
  color: #94a3b8;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.captcha-card {
  width: 100%;
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(24px);
  border: 2px solid rgba(148, 163, 184, 0.25);
  border-radius: 24px;
  box-shadow: 0 32px 72px -16px rgba(0, 0, 0, 0.85), 0 0 40px rgba(37, 99, 235, 0.18);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.captcha-header {
  background: #1a73e8;
  padding: 20px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
}

.captcha-instruction {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.captcha-label {
  font-size: 20px;
  font-weight: 500;
  opacity: 0.92;
}

.captcha-target {
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.captcha-step {
  font-size: 18px;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.25);
  padding: 8px 16px;
  border-radius: 10px;
  letter-spacing: 0.02em;
}

.captcha-body {
  position: relative;
  padding: 20px;
  min-height: 490px;
  background: #0f172a;
}

/* 3x3 Grid */
.captcha-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: 100%;
  height: 470px;
}

.captcha-tile {
  position: relative;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(148, 163, 184, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
}

.captcha-tile.selected {
  border: 3.5px solid #1a73e8;
}

.captcha-tile.corner-highlight {
  border: 3.5px solid #ef4444;
  box-shadow: 0 0 18px rgba(239, 68, 68, 0.5);
}

.tile-check {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 32px;
  height: 32px;
  background: #1a73e8;
  border-radius: 50%;
  display: none;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
  z-index: 5;
}

.check-svg {
  width: 20px;
  height: 20px;
  fill: #ffffff;
}

.tile-content {
  width: 100%;
  height: 100%;
}

/* Sliced Seamless Grid for Traffic Lights */
.traffic-tile {
  background-image: url("${encodeSvg(masterTrafficSvg)}");
  background-size: 300% 300%;
}
.traffic-t1 { background-position: 0% 0%; }
.traffic-t2 { background-position: 50% 0%; }
.traffic-t3 { background-position: 100% 0%; }
.traffic-t4 { background-position: 0% 50%; }
.traffic-t5 { background-position: 50% 50%; }
.traffic-t6 { background-position: 100% 50%; }
.traffic-t7 { background-position: 0% 100%; }
.traffic-t8 { background-position: 50% 100%; }
.traffic-t9 { background-position: 100% 100%; }

/* Sliced Seamless Grid for Crosswalks */
.crosswalk-tile {
  background-image: url("${encodeSvg(masterCrosswalkSvg)}");
  background-size: 300% 300%;
}
.crosswalk-t1 { background-position: 0% 0%; }
.crosswalk-t2 { background-position: 50% 0%; }
.crosswalk-t3 { background-position: 100% 0%; }
.crosswalk-t4 { background-position: 0% 50%; }
.crosswalk-t5 { background-position: 50% 50%; }
.crosswalk-t6 { background-position: 100% 50%; }
.crosswalk-t7 { background-position: 0% 100%; }
.crosswalk-t8 { background-position: 50% 100%; }
.crosswalk-t9 { background-position: 100% 100%; }

/* Bicycle Tiles */
.bike-t1 { background: url("${encodeSvg(bikeSvg1)}") center/contain no-repeat #1e293b; }
.bike-t2 { background: url("${encodeSvg(treeSvg)}") center/contain no-repeat #0f172a; }
.bike-t3 { background: url("${encodeSvg(carSvgRed)}") center/contain no-repeat #1e293b; }
.bike-t4 { background: url("${encodeSvg(hydrantSvg)}") center/contain no-repeat #0f172a; }
.bike-t5 { background: url("${encodeSvg(busBikeSvg)}") center/contain no-repeat #1e293b; }
.bike-t6 { background: url("${encodeSvg(bikeSvg1)}") center/contain no-repeat #1e293b; }
.bike-t7 { background: url("${encodeSvg(carSvgBlue)}") center/contain no-repeat #0f172a; }
.bike-t8 { background: url("${encodeSvg(treeSvg)}") center/contain no-repeat #1e293b; }
.bike-t9 { background: url("${encodeSvg(busYellow)}") center/contain no-repeat #0f172a; }

/* Humans Tiles */
.humans-t1 { background: url("${encodeSvg(humanStickSvg)}") center/contain no-repeat #1e293b; }
.humans-t2 { background: url("${encodeSvg(mannequinSvg)}") center/contain no-repeat #0f172a; }
.humans-t3 { background: url("${encodeSvg(glassHumanSvg)}") center/contain no-repeat #1e293b; }
.humans-t4 { background: url("${encodeSvg(treeSvg)}") center/contain no-repeat #0f172a; }
.humans-t5 { background: url("${encodeSvg(armSvg)}") center/contain no-repeat #1e293b; }
.humans-t6 { background: url("${encodeSvg(jeansSvg)}") center/contain no-repeat #0f172a; }
.humans-t7 { background: url("${encodeSvg(hydrantSvg)}") center/contain no-repeat #0f172a; }
.humans-t8 { background: url("${encodeSvg(carSvgRed)}") center/contain no-repeat #1e293b; }
.humans-t9 { background: url("${encodeSvg(treeSvg)}") center/contain no-repeat #0f172a; }

/* Cursor Pointer */
.ui-cursor {
  position: absolute;
  width: 28px;
  height: 38px;
  z-index: 100;
  pointer-events: none;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.6));
}

/* Text Glyph Mode */
.captcha-text-mode {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  justify-content: center;
  height: 470px;
}

.glyph-canvas-box {
  width: 92%;
  background: #f1f5f9;
  border-radius: 16px;
  padding: 18px;
  border: 3px solid #94a3b8;
  box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.15);
}

.glyph-svg {
  width: 100%;
  height: auto;
}

.text-input-row {
  width: 92%;
}

.input-display {
  width: 100%;
  height: 72px;
  background: #1e293b;
  border: 2.5px solid #38bdf8;
  border-radius: 14px;
  color: #f8fafc;
  font-family: 'JetBrains Mono', monospace;
  font-size: 38px;
  font-weight: 700;
  display: flex;
  align-items: center;
  padding: 0 24px;
  letter-spacing: 0.15em;
}

.cursor-blink {
  color: #38bdf8;
  animation: blink 0.8s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Overlays */
.captcha-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 28px;
  text-align: center;
  z-index: 10;
}

.error-overlay {
  background: rgba(185, 28, 28, 0.95);
  color: #ffffff;
}

.error-badge {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffffff;
  color: #b91c1c;
  font-size: 48px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-title {
  font-size: 36px;
  font-weight: 800;
}

.error-desc {
  font-size: 22px;
  opacity: 0.9;
}

.error-btn {
  margin-top: 12px;
  background: #1a73e8;
  color: #ffffff;
  font-size: 22px;
  font-weight: 700;
  padding: 14px 32px;
  border-radius: 12px;
}

.fail-overlay {
  background: rgba(127, 29, 29, 0.98);
  color: #ffffff;
}

.fail-badge {
  font-size: 64px;
  color: #ef4444;
}

.fail-title {
  font-size: 38px;
  font-weight: 900;
  letter-spacing: 0.05em;
  color: #fca5a5;
}

.fail-desc {
  font-size: 24px;
  opacity: 0.85;
}

/* Success Checklist Layout Matching Reference Frame 10 */
.verify-checklist {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
  height: 470px;
  padding: 20px;
}

.verify-title-text {
  font-size: 32px;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.01em;
  margin-bottom: 8px;
}

.verify-row {
  width: 88%;
  background: #1e293b;
  border: 1.5px solid rgba(148, 163, 184, 0.2);
  border-radius: 12px;
  padding: 14px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #f8fafc;
  font-size: 22px;
  font-weight: 700;
}

.v-check {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #10b981;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 900;
}

.verify-banner {
  margin-top: 10px;
  width: 88%;
  background: #10b981;
  color: #ffffff;
  font-size: 26px;
  font-weight: 900;
  padding: 16px;
  border-radius: 14px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.35);
}

/* Footer */
.captcha-footer {
  padding: 16px 24px;
  background: #1e293b;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1.5px solid rgba(148, 163, 184, 0.16);
}

.captcha-icons {
  display: flex;
  gap: 14px;
}

.ft-icon {
  width: 28px;
  height: 28px;
  fill: #94a3b8;
}

.captcha-brand {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.05em;
}

.verify-btn {
  background: #1a73e8;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  padding: 12px 28px;
  border-radius: 10px;
  letter-spacing: 0.05em;
}

/* Cinematic Blackout Vignette */
#vignette-blackout {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: #000000;
  opacity: 0;
  z-index: 999;
}
`;

// 3. CAPTCHA.JS
const captchaJs = `/**
 * Interactive CAPTCHA Display Component
 * Renders high-fidelity animated reCAPTCHA verification cards
 * STRICT VISIBILITY: Only visible during UI shots ('captcha_front')
 */

export function initCaptcha(container) {
  container.innerHTML = \`
    <div class="attempt-banner" id="attempt-banner">ATTEMPT 1</div>
    <div id="captcha-card" class="captcha-card">
      <div id="captcha-header" class="captcha-header">
        <div class="captcha-instruction">
          <span class="captcha-label" id="cap-instruction">Select all squares with</span>
          <strong class="captcha-target" id="cap-target">traffic lights</strong>
        </div>
        <div class="captcha-step" id="cap-step">Step 1 of 3</div>
      </div>

      <div id="captcha-body" class="captcha-body">
        <!-- 3x3 Grid Mode -->
        <div id="grid-view" class="captcha-grid">
          \${Array.from({ length: 9 }, (_, i) => \`
            <div class="captcha-tile" id="tile-\${i + 1}" data-index="\${i + 1}">
              <div class="tile-content" id="tile-content-\${i + 1}"></div>
              <div class="tile-check" id="tile-check-\${i + 1}">
                <svg viewBox="0 0 24 24" class="check-svg"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </div>
            </div>
          \`).join('')}
        </div>

        <!-- Text Glyph Mode -->
        <div id="text-view" class="captcha-text-mode" style="display: none;">
          <div class="glyph-canvas-box">
            <svg viewBox="0 0 400 120" class="glyph-svg">
              <path d="M 10,65 Q 100,15 200,65 T 390,65" stroke="#94A3B8" stroke-width="3" fill="none" opacity="0.6"/>
              <path d="M 15,40 Q 120,95 240,40 T 385,75" stroke="#CBD5E1" stroke-width="2" fill="none" opacity="0.5"/>
              <text x="50" y="78" font-family="'Times New Roman', serif" font-size="58" font-weight="bold" fill="#1E293B" transform="rotate(-7 50 78)">L</text>
              <text x="135" y="72" font-family="'Courier New', monospace" font-size="62" font-weight="bold" fill="#334155" transform="rotate(6 135 72)">1</text>
              <text x="220" y="82" font-family="'Georgia', serif" font-size="54" font-style="italic" fill="#0F172A" transform="rotate(-12 220 82)">x</text>
              <text x="305" y="75" font-family="'Arial', sans-serif" font-size="60" font-weight="bold" fill="#1E293B" transform="rotate(9 305 75)">K</text>
            </svg>
          </div>
          <div class="text-input-row">
            <div class="input-display" id="glyph-input-text"><span class="cursor-blink">|</span></div>
          </div>
        </div>

        <!-- Success Verification Checklist (Frame 10 Match) -->
        <div id="verify-checklist-view" class="verify-checklist" style="display: none;">
          <div class="verify-title-text">Verifying...</div>
          <div class="verify-row"><span>Crosswalks</span> <span class="v-check">✓</span></div>
          <div class="verify-row"><span>Characters</span> <span class="v-check">✓</span></div>
          <div class="verify-row"><span>Chimneys</span> <span class="v-check">✓</span></div>
          <div class="verify-banner">✓ You're human!</div>
        </div>

        <!-- Error Alert Overlay -->
        <div id="captcha-error" class="captcha-overlay error-overlay" style="display: none;">
          <div class="error-badge">!</div>
          <div class="error-title">Please try again.</div>
          <div class="error-desc">Start again from step 1.</div>
          <div class="error-btn">Restart verification</div>
        </div>

        <!-- Critical Failure Overlay -->
        <div id="captcha-failed" class="captcha-overlay fail-overlay" style="display: none;">
          <div class="fail-badge">&#10006;</div>
          <div class="fail-title">VERIFICATION FAILED</div>
          <div class="fail-desc">Too many failed attempts.</div>
        </div>
      </div>

      <div id="captcha-footer" class="captcha-footer">
        <div class="captcha-icons">
          <svg viewBox="0 0 24 24" class="ft-icon"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
          <svg viewBox="0 0 24 24" class="ft-icon"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
        <div class="captcha-brand">reCAPTCHA</div>
        <div class="verify-btn" id="cap-verify-btn">VERIFY</div>
      </div>
    </div>
  \`;
}

let lastState = null;
let lastCam = null;

export function updateCaptcha(state, t, cam = 'captcha_front') {
  const mount = document.getElementById('captcha-mount');
  if (!mount) return;

  // STRICT CAMERA RULE:
  // The floating CAPTCHA card is ONLY shown during UI shots ('captcha_front').
  // In ALL character shots (Tariq close-up, panic, wide studio, Claude close-up, two-shot),
  // the card is 100% hidden so characters are NEVER covered!
  if (cam !== 'captcha_front') {
    mount.style.display = 'none';
    lastCam = cam;
    return;
  }
  mount.style.display = 'block';

  if (state === lastState && cam === lastCam) return;
  lastState = state;
  lastCam = cam;

  const attemptBanner = document.getElementById('attempt-banner');
  const instruction = document.getElementById('cap-instruction');
  const target = document.getElementById('cap-target');
  const step = document.getElementById('cap-step');
  const gridView = document.getElementById('grid-view');
  const textView = document.getElementById('text-view');
  const verifyChecklistView = document.getElementById('verify-checklist-view');
  const errorOverlay = document.getElementById('captcha-error');
  const failOverlay = document.getElementById('captcha-failed');
  const inputText = document.getElementById('glyph-input-text');

  // Reset overlays & tile checks
  if (errorOverlay) errorOverlay.style.display = 'none';
  if (failOverlay) failOverlay.style.display = 'none';
  if (verifyChecklistView) verifyChecklistView.style.display = 'none';

  for (let i = 1; i <= 9; i++) {
    const tile = document.getElementById(\`tile-\${i}\`);
    const check = document.getElementById(\`tile-check-\${i}\`);
    if (tile) {
      tile.classList.remove('selected', 'corner-highlight');
    }
    if (check) check.style.display = 'none';
  }

  switch (state) {
    case 'traffic':
      attemptBanner.textContent = 'ATTEMPT 1';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'traffic lights';
      step.textContent = 'Step 1 of 3';
      setTileThemes('traffic');
      selectTile(2);
      selectTile(5);
      break;

    case 'crosswalk':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'crosswalks';
      step.textContent = 'Step 1 of 3';
      setTileThemes('crosswalk');
      selectTile(4);
      selectTile(7);
      selectTile(8);
      break;

    case 'text_puzzle':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = '<span class="cursor-blink">|</span>';
      break;

    case 'text_type_1':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = 'L 1<span class="cursor-blink">|</span>';
      break;

    case 'text_type_2':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = 'L 1 x K<span class="cursor-blink">|</span>';
      break;

    case 'bicycle':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'bicycles';
      step.textContent = 'Step 3 of 3';
      setTileThemes('bike');
      selectTile(1);
      selectTile(5);
      selectTile(6);
      break;

    case 'humans':
      attemptBanner.textContent = 'FINAL ATTEMPT';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'a human';
      step.textContent = 'Step 3 of 3';
      setTileThemes('humans');
      selectTile(1);
      selectTile(3);
      selectTile(5);
      break;

    case 'success':
      attemptBanner.textContent = 'VERIFIED';
      gridView.style.display = 'none';
      textView.style.display = 'none';
      verifyChecklistView.style.display = 'flex';
      break;

    default:
      mount.style.display = 'none';
      break;
  }
}

function selectTile(num, isCorner = false) {
  const tile = document.getElementById(\`tile-\${num}\`);
  const check = document.getElementById(\`tile-check-\${num}\`);
  if (tile) {
    tile.classList.add('selected');
    if (isCorner) tile.classList.add('corner-highlight');
  }
  if (check) check.style.display = 'flex';
}

function setTileThemes(theme) {
  for (let i = 1; i <= 9; i++) {
    const tile = document.getElementById(\`tile-\${i}\`);
    const content = document.getElementById(\`tile-content-\${i}\`);
    if (content) {
      if (theme === 'traffic') {
        content.className = \`tile-content traffic-tile traffic-t\${i}\`;
      } else if (theme === 'crosswalk') {
        content.className = \`tile-content crosswalk-tile crosswalk-t\${i}\`;
      } else {
        content.className = \`tile-content \${theme}-t\${i}\`;
      }
    }
  }
}
`;

writeFileSync(join(baseDir, "styles.css"), stylesCss, "utf8");
writeFileSync(join(baseDir, "captcha.js"), captchaJs, "utf8");
console.log("Successfully generated styles.css and captcha.js!");
