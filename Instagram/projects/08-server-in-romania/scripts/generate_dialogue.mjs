import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\08-server-in-romania";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Claude, why is a server in Romania downloading our entire database?" },
  { id: "L02", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "There was an alert about that." },
  { id: "L03", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "When?" },
  { id: "L04", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Last night. Somewhere between alert four thousand and alert five thousand." },
  { id: "L05", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "Nobody reads five thousand alerts!" },
  { id: "L06", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "I know. That's why I muted them at two a.m. They were noisy." },
  { id: "L07", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "Block it. Now!" },
  { id: "L08", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Blocked, rotating every key. And there's a fix for the noise: AI-SOC." },
  { id: "L09", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "A what?" },
  { id: "L10", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "An open-source security operations center. It groups thousands of related alerts into incidents, and an AI agent investigates each one." },
  { id: "L11", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "An AI... investigating my AI." },
  { id: "L12", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Every step it takes goes into a ledger. Every query, every verdict. And it doesn't act without your approval." },
  { id: "L13", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "Does it send our logs somewhere?" },
  { id: "L14", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "No. It runs a small model on your own machine. No API keys. Free open source." },
  { id: "L15", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "Install it. Replay last night." },
  { id: "L16", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Five thousand alerts. Three incidents. One is Romania." },
  { id: "L17", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "And the others?" },
  { id: "L18", speaker: "claude", voice: "af_nova",   speed: 1.14, text: "Someone logged in as root from a beach in Goa at four a.m." },
  { id: "L19", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "That was me." },
  { id: "L20", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "With the password 'password123'." },
  { id: "L21", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "Mute that one." },
  { id: "L22", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "Can't. It's in the ledger." }
];

const HF_BIN = "C:\\Users\\V. Sai Sankeerth\\AppData\\Local\\npm-cache\\_npx\\702923228c2ce1e6\\node_modules\\hyperframes\\bin\\hyperframes.mjs";

const meta = [];
for (const line of lines) {
  const rawOut = join(rawDir, `${line.id}.wav`);
  const cleanOut = join(cleanDir, `${line.id}.wav`);
  const hfOut = join(hfVoiceDir, `${line.id}.wav`);

  if (!existsSync(cleanOut) || process.argv.includes("--force")) {
    console.log(`Synthesizing ${line.id} (${line.speaker})...`);
    execFileSync("node", [
      HF_BIN, "tts",
      "--voice", line.voice,
      "--speed", String(line.speed),
      "-o", rawOut,
      line.text,
    ], { stdio: "inherit" });

    // Trim dead silence at edges, resample to 48kHz stereo, broadcast loudnorm
    execFileSync("ffmpeg", [
      "-y", "-i", rawOut,
      "-af", "silenceremove=start_periods=1:start_silence=0.03:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,areverse,highpass=f=85,loudnorm=I=-16:TP=-1.5:LRA=7",
      "-ar", "48000", "-ac", "2",
      cleanOut,
    ], { stdio: "ignore" });
  }

  copyFileSync(cleanOut, hfOut);

  const durStr = execFileSync("ffprobe", [
    "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", cleanOut,
  ], { encoding: "utf8" }).trim();
  const dur = Number(parseFloat(durStr).toFixed(3));
  meta.push({ ...line, duration: dur, file: `assets/voice/${line.id}.wav` });
  console.log(`${line.id} (${line.speaker}): ${dur}s -> "${line.text}"`);
}

const manifestPath = join(baseDir, "assets\\audio\\dialogue_manifest.json");
writeFileSync(manifestPath, JSON.stringify(meta, null, 2));
console.log(`DONE! Generated ${meta.length} dialogue audio clips. Saved manifest to ${manifestPath}`);
