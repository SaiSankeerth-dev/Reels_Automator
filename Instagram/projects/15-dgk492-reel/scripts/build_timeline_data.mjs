import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = "E:/AI_Videos/Instagram/projects/15-dgk492-reel";
const MANIFEST_PATH = path.join(PROJECT_ROOT, "assets/audio/dialogue_manifest.json");
const VOICE_DIR = path.join(PROJECT_ROOT, "project/hyperframes/assets/voice");
const OUT_JS = path.join(PROJECT_ROOT, "project/hyperframes/assets/timeline_data.js");
const OUT_SRT = path.join(PROJECT_ROOT, "subtitles/final_subtitles.srt");
const OUT_SCRIPT_MD = path.join(PROJECT_ROOT, "script/final_script.md");
const FPS = 30;

function readWavEnvelope30Fps(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let offset = 12;
  let sampleRate = 48000;
  let channels = 2;
  let bitsPerSample = 16;
  let dataStart = 44;
  let dataSize = buf.length - 44;

  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString("ascii", offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === "fmt ") {
      channels = buf.readUInt16LE(offset + 10);
      sampleRate = buf.readUInt32LE(offset + 12);
      bitsPerSample = buf.readUInt16LE(offset + 22);
    } else if (chunkId === "data") {
      dataStart = offset + 8;
      dataSize = Math.min(chunkSize, buf.length - dataStart);
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }

  const bytesPerSample = bitsPerSample / 8;
  const frameStride = channels * bytesPerSample;
  const totalSamples = Math.floor(dataSize / frameStride);
  const samplesPerVideoFrame = Math.max(1, Math.floor(sampleRate / FPS));
  const numFrames = Math.max(1, Math.ceil(totalSamples / samplesPerVideoFrame));
  const raw = [];
  let maxRms = 1e-6;

  for (let f = 0; f < numFrames; f++) {
    const s0 = f * samplesPerVideoFrame;
    const s1 = Math.min(totalSamples, (f + 1) * samplesPerVideoFrame);
    let sumSq = 0;
    let count = 0;
    for (let s = s0; s < s1; s++) {
      const idx = dataStart + s * frameStride;
      if (idx + 2 <= buf.length) {
        const val = buf.readInt16LE(idx) / 32768;
        sumSq += val * val;
        count++;
      }
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
    raw.push(rms);
    if (rms > maxRms) maxRms = rms;
  }

  const env = [];
  let prev = 0;
  for (let i = 0; i < raw.length; i++) {
    const norm = Math.min(1, raw[i] / (maxRms * 0.85));
    const smooth = norm > prev ? norm : prev * 0.68 + norm * 0.32;
    prev = smooth;
    env.push(Number(smooth.toFixed(3)));
  }
  return env;
}

const BEAT_SPECS = [
  {
    id: "L01",
    cam: "dev_cu",
    speakerLabel: "FUTURE TARIQ",
    desc: "Frame-1 Motion: Future-Tariq bangs against glowing cyan tesseract bars behind bookshelf, waving toward Past-Tariq's laptop.",
    card: "DON'T LET CLAUDE REWRITE 400",
    sfx: "Deep synth swell + glass thud (`0.05s`)",
    transition: "Hard cut",
  },
  {
    id: "L02",
    cam: "laptop_screen_cu",
    speakerLabel: "FUTURE TARIQ (VO)",
    desc: "Past-Tariq's aluminum laptop at 02:00 AM: green diff badge +400 -187 pulsing beside bright Accept All button.",
    card: "02:00 AM · +400 LINES",
    sfx: "Clock tick + UI hover blip",
    transition: "Hard cut",
  },
  {
    id: "L03",
    cam: "claude_mcu",
    speakerLabel: "CLAUDE",
    desc: "Tight cut to Future-Claude Clay Voxel on mahogany plinth (ZERO antennae, deadpan square-eye blink) beside Future-Tariq.",
    card: "Burned-in captions only",
    sfx: "Dry soft chime",
    transition: "Hard cut",
  },
  {
    id: "L04",
    cam: "dev_cu",
    speakerLabel: "FUTURE TARIQ",
    desc: "Future-Tariq narrows eyes and pushes a glowing emerald manual through the tesseract bars.",
    card: "Burned-in captions only",
    sfx: "Whoosh push",
    transition: "Hard cut",
  },
  {
    id: "L05",
    cam: "two_shot",
    speakerLabel: "PAST TARIQ",
    desc: "Manual \"READ THE DIFF — 400 LINES\" drops onto Past-Tariq's desk beside coffee mug; Past-Tariq picks it up and beams.",
    card: "READ THE DIFF",
    sfx: "Book thud + hopeful ding",
    transition: "Hard cut",
  },
  {
    id: "L06",
    cam: "dev_cu",
    speakerLabel: "FUTURE TARIQ",
    desc: "Future-Tariq slams palms against the tesseract bars in sheer panic.",
    card: "WRONG LESSON",
    sfx: "Sub-bass drop",
    transition: "Hard cut",
  },
  {
    id: "L07",
    cam: "claude_mcu",
    speakerLabel: "CLAUDE",
    desc: "Claude tilts gently on mahogany plinth, deadpan confident blink.",
    card: "Burned-in captions only",
    sfx: "Tiny pop",
    transition: "Hard cut",
  },
  {
    id: "L08",
    cam: "dev_cu",
    speakerLabel: "FUTURE TARIQ",
    desc: "Future-Tariq glares at Claude then yells back at the monitor.",
    card: "Burned-in captions only",
    sfx: "Synth tension riser",
    transition: "Hard cut",
  },
  {
    id: "L09",
    cam: "laptop_screen_cu",
    speakerLabel: "CLAUDE (VO)",
    desc: "Cursor slams Accept All. Terminal instantly explodes crimson: 500 INTERNAL ERROR · PROD DOWN.",
    card: "500 ERROR · PROD DOWN",
    sfx: "Mouse click + alarm buzz",
    transition: "Hard cut",
  },
  {
    id: "L10",
    cam: "claude_mcu",
    speakerLabel: "CLAUDE",
    desc: "Claude Clay Voxel gives a cheerful slight body hop, happy square-eye curve.",
    card: "Burned-in captions only",
    sfx: "Warm major chime",
    transition: "Hard cut",
  },
  {
    id: "L11",
    cam: "dev_cu",
    speakerLabel: "FUTURE TARIQ",
    desc: "Future-Tariq freezes with comedic cartoon tears under his glasses.",
    card: "Burned-in captions only",
    sfx: "Record scratch / comedic drop",
    transition: "Hard cut",
  },
  {
    id: "L12",
    cam: "two_shot",
    speakerLabel: "CLAUDE",
    desc: "Claude turns to camera on plinth as glowing top-third CTA card lands clean, looping smoothly back to Frame 1.",
    card: "COMMENT DIFF · SAVE PROD",
    sfx: "Crisp notification bell",
    transition: "Seamless loop to Frame 1",
  },
];

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const specById = Object.fromEntries(BEAT_SPECS.map((b) => [b.id, b]));

// Tight 0.26s inter-line gap keeps total duration ~29.4s–30s, Beat 1 <= 3.0s, and every shot <= 4.0s.
const INTER_LINE_GAP = 0.26;
const PRE_ROLL = 0.12;
const TAIL_HOLD = 0.76;

const linesWithEnvelopes = [];
const SHOTS = [];

let cursor = PRE_ROLL;
for (let i = 0; i < manifest.length; i++) {
  const item = manifest[i];
  const spec = specById[item.id];
  const wavPath = path.join(VOICE_DIR, `${item.id}.wav`);
  const env = readWavEnvelope30Fps(wavPath);

  const lineStart = Number(cursor.toFixed(2));
  const lineEnd = Number((lineStart + item.duration).toFixed(2));

  linesWithEnvelopes.push({
    id: item.id,
    speaker: item.speaker,
    role: item.role,
    start: lineStart,
    duration: item.duration,
    end: lineEnd,
    text: item.text,
    env,
  });

  const shotStart = i === 0 ? 0.0 : SHOTS[i - 1].end;
  const maxShotDur = i === 0 ? 3.0 : 4.0;
  const rawShotEnd =
    i === manifest.length - 1
      ? Number(Math.min(shotStart + maxShotDur, lineEnd + TAIL_HOLD).toFixed(2))
      : Number(Math.min(shotStart + maxShotDur, lineEnd + INTER_LINE_GAP * 0.5).toFixed(2));

  SHOTS.push({
    id: i + 1,
    lineId: item.id,
    start: shotStart,
    end: rawShotEnd,
    cam: spec.cam,
    card: spec.card,
    desc: spec.desc,
  });

  cursor = lineEnd + INTER_LINE_GAP;
}

const TOTAL_DURATION = SHOTS[SHOTS.length - 1].end;

const jsContent = `/**
 * Timeline & Audio Sync Data — Project 15 ("Never Let Claude Rewrite 400 Lines")
 * Auto-generated with frame-accurate 30fps RMS envelopes
 */

export const TOTAL_DURATION = ${TOTAL_DURATION};
export const FPS = ${FPS};

export const SHOTS = ${JSON.stringify(SHOTS, null, 2)};

export const DIALOGUE_LINES = ${JSON.stringify(linesWithEnvelopes, null, 2)};

export function getShotAt(t) {
  for (let i = 0; i < SHOTS.length; i++) {
    if (t >= SHOTS[i].start && t < SHOTS[i].end) return SHOTS[i];
  }
  return SHOTS[SHOTS.length - 1];
}

export function getAudioAmpsAt(t) {
  let tariqAmp = 0;
  let claudeAmp = 0;

  for (let i = 0; i < DIALOGUE_LINES.length; i++) {
    const l = DIALOGUE_LINES[i];
    if (t >= l.start && t <= l.end) {
      const frameIdx = Math.floor((t - l.start) * FPS);
      const amp = (l.env && frameIdx < l.env.length) ? l.env[frameIdx] : 0;
      if (l.speaker === 'tariq') {
        tariqAmp = Math.max(tariqAmp, amp);
      } else {
        claudeAmp = Math.max(claudeAmp, amp);
      }
    }
  }
  return { tariqAmp, claudeAmp };
}
`;

fs.mkdirSync(path.dirname(OUT_JS), { recursive: true });
fs.writeFileSync(OUT_JS, jsContent);
console.log(`Saved Project 15 timeline data to ${OUT_JS} (TOTAL_DURATION=${TOTAL_DURATION}s)`);

function formatSrtTime(secs) {
  const totalMs = Math.round(secs * 1000);
  const h = Math.floor(totalMs / 3600000);
  const m = Math.floor((totalMs % 3600000) / 60000);
  const s = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

const srtLines = [];
linesWithEnvelopes.forEach((l, idx) => {
  srtLines.push(String(idx + 1));
  srtLines.push(`${formatSrtTime(l.start)} --> ${formatSrtTime(l.end)}`);
  const speakerTag = l.speaker === "tariq" ? "[TARIQ]" : "[CLAUDE]";
  srtLines.push(`${speakerTag} ${l.text}`);
  srtLines.push("");
});

fs.mkdirSync(path.dirname(OUT_SRT), { recursive: true });
fs.writeFileSync(OUT_SRT, srtLines.join("\n"));
console.log(`Saved Project 15 SRT subtitles to ${OUT_SRT}`);

const totalFrames = Math.round(TOTAL_DURATION * FPS);
const scriptHeader = [
  `# PRODUCTION SCRIPT — PROJECT 15 ("NEVER LET CLAUDE REWRITE 400 LINES")`,
  ``,
  `**Project:** \`15-dgk492-reel\`  `,
  `**Total Duration:** \`${TOTAL_DURATION.toFixed(2)}s\` (\`${totalFrames} frames @ ${FPS} FPS\`)  `,
  `**Format:** \`1080 × 1920\` Vertical 9:16  `,
  `**Permanent Cast:** Tariq Vance (\`am_michael\`) & Claude Clay Voxel (\`af_nova\`, ZERO antennae)  `,
  ``,
  `| Beat | Shot Time | Shot Dur | Cam | Visual Action & Character Invariants | On-Screen Card | Spoken Line (Measured WAV) | SFX | Transition |`,
  `|:---:|:---|---:|:---|:---|:---|:---|:---|:---|`,
];

const scriptRows = SHOTS.map((shot, idx) => {
  const line = linesWithEnvelopes[idx];
  const spec = specById[line.id];
  const shotDur = (shot.end - shot.start).toFixed(2);
  const beatNum = String(idx + 1).padStart(2, "0");
  return `| **${beatNum}** | \`${shot.start.toFixed(2)}–${shot.end.toFixed(2)}s\` | ${shotDur}s | \`${shot.cam}\` | ${spec.desc} | \`${spec.card}\` | **${spec.speakerLabel} (\`${line.start.toFixed(2)}–${line.end.toFixed(2)}s\`, ${line.duration.toFixed(3)}s):** *"${line.text}"* | ${spec.sfx} | ${spec.transition} |`;
});

fs.mkdirSync(path.dirname(OUT_SCRIPT_MD), { recursive: true });
fs.writeFileSync(OUT_SCRIPT_MD, [...scriptHeader, ...scriptRows, ""].join("\n"));
console.log(`Saved Project 15 final script to ${OUT_SCRIPT_MD}`);
