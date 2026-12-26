import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = "E:/AI_Videos/Instagram/projects/13-what-actually-is-git";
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
  L02: 3.80,
  L03: 6.45,
  L04: 8.70,
  L05: 11.15,
  L06: 13.50,
  L07: 16.00,
  L08: 17.45,
  L09: 19.45,
  L10: 21.30,
  L11: 23.55,
  L12: 26.40,
  L13: 29.45,
  L14: 32.10,
  L15: 33.05,
  L16: 35.60,
  L17: 38.10,
  L18: 40.20,
  L19: 43.80,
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
  { id: 1,  start: 0.00,  end: 3.65,  cam: "ots_tariq",        desc: "Hook overlay + Tariq Git confession" },
  { id: 2,  start: 3.65,  end: 6.30,  cam: "claude_mcu",       desc: "Claude: four production apps live" },
  { id: 3,  start: 6.30,  end: 8.55,  cam: "ots_tariq",        desc: "Tariq: over 300 commits" },
  { id: 4,  start: 8.55,  end: 9.80,  cam: "claude_mcu",       desc: "Claude: I wrote those" },
  { id: 5,  start: 9.80,  end: 11.00, cam: "wide_stage",       desc: "Wide reveal: commit 'fix' x300" },
  { id: 6,  start: 11.00, end: 13.35, cam: "tariq_cu",         desc: "Tariq: what's a branch?" },
  { id: 7,  start: 13.35, end: 15.85, cam: "claude_mcu",       desc: "Claude explains safe timeline" },
  { id: 8,  start: 15.85, end: 17.30, cam: "tariq_cu",         desc: "Tariq: why would I have one?" },
  { id: 9,  start: 17.30, end: 19.25, cam: "claude_mcu",       desc: "Claude: you currently have 31" },
  { id: 10, start: 19.25, end: 21.15, cam: "wide_branches_ui", desc: "Wide giant branch dropdown + localhost Q" },
  { id: 11, start: 21.15, end: 23.40, cam: "claude_mcu",       desc: "Claude: literally your own laptop" },
  { id: 12, start: 23.40, end: 25.30, cam: "tariq_cu",         desc: "Tariq: wait I thought that was you" },
  { id: 13, start: 25.30, end: 26.25, cam: "claude_stare",     desc: "Claude silent comedic stare" },
  { id: 14, start: 26.25, end: 29.30, cam: "tariq_warm_cu",    desc: "Tariq sincere senior engineer dread" },
  { id: 15, start: 29.30, end: 31.95, cam: "claude_mcu",       desc: "Claude: ship faster than most of them" },
  { id: 16, start: 31.95, end: 32.90, cam: "tariq_cu",         desc: "Tariq: really?" },
  { id: 17, start: 32.90, end: 35.45, cam: "claude_mcu",       desc: "Claude: still arguing in the docs" },
  { id: 18, start: 35.45, end: 37.85, cam: "ots_tariq",        desc: "Tariq: alright explain Git quietly" },
  { id: 19, start: 37.85, end: 40.05, cam: "ending_wide",      desc: "Wide Great question! beat" },
  { id: 20, start: 40.05, end: 43.65, cam: "claude_cta_cu",    desc: "Claude 4th-wall CTA: Comment GIT slowly" },
  { id: 21, start: 43.65, end: 45.60, cam: "tariq_scared_cu",  desc: "Tariq scared: ...slowly? + Part 2 tomorrow" },
];

const TOTAL_DURATION = 45.60;

const jsContent = `/**
 * Timeline & Audio Sync Data — Project 13 ("What Actually Is Git?")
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
console.log(`Saved timeline data to ${OUT_JS}`);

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
console.log(`Saved subtitles to ${OUT_SRT}`);
