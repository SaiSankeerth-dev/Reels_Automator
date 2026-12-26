import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = "E:/AI_Videos/Instagram/projects/08-server-in-romania";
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

  // Normalize and apply smooth envelope decay
  const env = [];
  let prev = 0;
  for (let i = 0; i < raw.length; i++) {
    const norm = Math.min(1, raw[i] / (maxRms * 0.85));
    // Soft attack, gentle decay
    const smooth = norm > prev ? norm : prev * 0.72 + norm * 0.28;
    prev = smooth;
    env.push(Number(smooth.toFixed(3)));
  }
  return env;
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

// Exact planned starts for each dialogue line
const lineStarts = {
  L01: 0.30,   // Tariq: "Claude, why is a server in Romania..."
  L02: 5.30,   // Claude: "There was an alert about that."
  L03: 7.20,   // Tariq: "When?"
  L04: 8.00,   // Claude: "Last night. Somewhere between alert four thousand..."
  L05: 12.20,  // Tariq: "Nobody reads five thousand alerts!"
  L06: 14.80,  // Claude: "I know. That's why I muted them at two a.m..."
  L07: 18.20,  // Tariq: "Block it. Now!"
  L08: 19.60,  // Claude: "Blocked, rotating every key..."
  L09: 23.60,  // Tariq: "A what?"
  L10: 24.50,  // Claude: "An open-source security operations center..."
  L11: 32.80,  // Tariq: "An AI... investigating my AI."
  L12: 35.80,  // Claude: "Every step it takes goes into a ledger..."
  L13: 41.80,  // Tariq: "Does it send our logs somewhere?"
  L14: 43.60,  // Claude: "No. It runs a small model on your own machine..."
  L15: 48.60,  // Tariq: "Install it. Replay last night."
  L16: 51.00,  // Claude: "Five thousand alerts. Three incidents. One is Romania."
  L17: 54.50,  // Tariq: "And the others?"
  L18: 55.60,  // Claude: "Someone logged in as root from a beach in Goa at four a.m."
  L19: 59.40,  // Tariq: "That was me."
  L20: 60.80,  // Claude: "With the password 'password123'."
  L21: 63.80,  // Tariq: "Mute that one."
  L22: 65.20,  // Claude: "Can't. It's in the ledger."
};

const linesWithEnvelopes = [];
for (const item of manifest) {
  const wavPath = path.join(VOICE_DIR, `${item.id}.wav`);
  const env = readWavEnvelope30Fps(wavPath);
  const start = lineStarts[item.id] || 0;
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

// 18 Storyboard Shots spanning 0.00 to 70.00s
const SHOTS = [
  { id: 1,  start: 0.00,  end: 5.10,  cam: "dev_cu",       desc: "Tariq discovers Romania breach",           activeCard: null },
  { id: 2,  start: 5.10,  end: 7.00,  cam: "claude_mcu",   desc: "Claude admits there was an alert",          activeCard: null },
  { id: 3,  start: 7.00,  end: 7.80,  cam: "dev_ecu",      desc: "Tariq asks When?",                          activeCard: null },
  { id: 4,  start: 7.80,  end: 12.00, cam: "claude_ui",    desc: "Claude explains 4,000-5,000 alert tsunami", activeCard: "card-alerts" },
  { id: 5,  start: 12.00, end: 14.60, cam: "dev_cu",       desc: "Tariq: Nobody reads 5000 alerts!",          activeCard: null },
  { id: 6,  start: 14.60, end: 18.00, cam: "claude_mcu",   desc: "Claude: Muted at 2am, noisy",               activeCard: null },
  { id: 7,  start: 18.00, end: 19.40, cam: "dev_ecu",      desc: "Tariq: Block it now!",                      activeCard: null },
  { id: 8,  start: 19.40, end: 23.40, cam: "claude_mcu",   desc: "Blocked! Keys rotated + Intro AI-SOC",      activeCard: null },
  { id: 9,  start: 23.40, end: 32.60, cam: "two_shot",     desc: "What is AI-SOC? Clusters alerts & AI agent", activeCard: "card-funnel" },
  { id: 10, start: 32.60, end: 35.60, cam: "dev_cu",       desc: "Tariq: An AI investigating my AI",         activeCard: null },
  { id: 11, start: 35.60, end: 41.60, cam: "claude_ui",    desc: "Decision ledger & human approval gates",     activeCard: "card-ledger" },
  { id: 12, start: 41.60, end: 43.40, cam: "dev_cu",       desc: "Tariq: Does it send logs somewhere?",       activeCard: null },
  { id: 13, start: 43.40, end: 48.40, cam: "claude_ui",    desc: "Runs locally! No API keys, free OSS",       activeCard: "card-local" },
  { id: 14, start: 48.40, end: 50.80, cam: "master_wide",  desc: "Tariq: Install it, replay last night",      activeCard: null },
  { id: 15, start: 50.80, end: 55.40, cam: "claude_ui",    desc: "Replay triage: Romania incident",           activeCard: "card-replay" },
  { id: 16, start: 55.40, end: 60.60, cam: "two_shot",     desc: "Root login from Goa beach at 4am",          activeCard: "card-replay" },
  { id: 17, start: 60.60, end: 63.60, cam: "claude_mcu",   desc: "Password: password123",                     activeCard: "card-replay" },
  { id: 18, start: 63.60, end: 70.00, cam: "final_two",    desc: "Mute that one! Can't, it's in the ledger",  activeCard: null },
];

const TOTAL_DURATION = 70.00;

// Export JavaScript module
const jsContent = `/**
 * Timeline & Audio Sync Data — Project 08 ("Server in Romania")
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

// Generate SRT Subtitles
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
