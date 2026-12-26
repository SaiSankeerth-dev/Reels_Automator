import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = "E:/AI_Videos/Instagram/projects/14-git-part2-slowly";
const MANIFEST_PATH = path.join(PROJECT_ROOT, "assets/audio/dialogue_manifest.json");
const VOICE_DIR = path.join(PROJECT_ROOT, "project/hyperframes/assets/voice");
const OUT_JS = path.join(PROJECT_ROOT, "project/hyperframes/assets/timeline_data.js");
const OUT_SRT = path.join(PROJECT_ROOT, "subtitles/final_subtitles.srt");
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

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

const lineStarts = {
  L01: 0.25,
  L02: 4.15,
  L03: 6.20,
  L04: 12.10,
  L05: 13.80,
  L06: 18.25,
  L07: 19.35,
  L08: 23.60,
  L09: 24.45,
  L10: 28.30,
  L11: 31.10,
  L12: 33.45,
  L13: 36.30,
  L14: 39.40,
  L15: 42.40,
  L16: 44.70,
};

const linesWithEnvelopes = [];
for (const item of manifest) {
  const wavPath = path.join(VOICE_DIR, `${item.id}.wav`);
  const env = readWavEnvelope30Fps(wavPath);
  const start = lineStarts[item.id] ?? 0;
  linesWithEnvelopes.push({
    id: item.id,
    speaker: item.speaker,
    start: Number(start.toFixed(2)),
    duration: item.duration,
    end: Number((start + item.duration).toFixed(2)),
    text: item.text,
    env,
  });
}

const SHOTS = [
  { id: 1,  start: 0.00,  end: 4.05,  cam: "claude_hook_cu",   desc: "Hook + Claude: commit = save point" },
  { id: 2,  start: 4.05,  end: 6.10,  cam: "tariq_cu",         desc: "Tariq: So my 300 commits..." },
  { id: 3,  start: 6.10,  end: 8.70,  cam: "claude_mcu",       desc: "Claude: 300 save points all named fix" },
  { id: 4,  start: 8.70,  end: 11.95, cam: "wide_log",         desc: "Wide callback: git log 'fix'/'stuff' x300" },
  { id: 5,  start: 11.95, end: 13.65, cam: "tariq_cu",         desc: "Tariq: Okay... what's a branch?" },
  { id: 6,  start: 13.65, end: 18.10, cam: "wide_branch",      desc: "Wide visual: BRANCH = SAFE COPY (31)" },
  { id: 7,  start: 18.10, end: 19.20, cam: "tariq_cu",         desc: "Tariq: And merge?" },
  { id: 8,  start: 19.20, end: 23.45, cam: "wide_merge",       desc: "Wide visual: MERGE = COPY -> MAIN" },
  { id: 9,  start: 23.45, end: 24.30, cam: "tariq_cu",         desc: "Tariq: Push?" },
  { id: 10, start: 24.30, end: 28.10, cam: "wide_push_pull",   desc: "Wide visual: PUSH & PULL GitHub cloud" },
  { id: 11, start: 28.10, end: 30.90, cam: "tariq_warm_cu",    desc: "Tariq stunned relief: feared for a YEAR?" },
  { id: 12, start: 30.90, end: 33.25, cam: "wide_five_words",  desc: "Wide recap: 5 words = all of Git" },
  { id: 13, start: 33.25, end: 36.10, cam: "tariq_smug_cu",    desc: "Tariq smug: basically a senior engineer now" },
  { id: 14, start: 36.10, end: 39.20, cam: "claude_mcu",       desc: "Claude deadpan: 31 branches named pls-work" },
  { id: 15, start: 39.20, end: 42.25, cam: "claude_cta_cu",    desc: "Claude 4th-wall CTA: Comment MERGE" },
  { id: 16, start: 42.25, end: 44.55, cam: "tariq_scared_cu",  desc: "Tariq scared: Is merge conflict scary?" },
  { id: 17, start: 44.55, end: 46.80, cam: "claude_ominous",   desc: "Claude ominous push: For you? Terrifying." },
];

const TOTAL_DURATION = 46.80;

const jsContent = `/**
 * Timeline & Audio Sync Data — Project 14 ("Claude Explains Git. Slowly." Part 2)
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

fs.writeFileSync(OUT_JS, jsContent);
console.log(`Saved Part 2 timeline data to ${OUT_JS}`);

function formatSrtTime(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  const ms = Math.floor((secs % 1) * 1000);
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

fs.writeFileSync(OUT_SRT, srtLines.join("\n"));
console.log(`Saved Part 2 SRT subtitles to ${OUT_SRT}`);
