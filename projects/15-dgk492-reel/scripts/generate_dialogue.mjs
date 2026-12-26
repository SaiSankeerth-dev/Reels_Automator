import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\15-dgk492-reel";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.22, text: "Never let Claude rewrite 400 lines without you." },
  { id: "L02", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.14, text: "One Accept All click at 2 AM ruins your whole Monday." },
  { id: "L03", speaker: "claude", role: "claude",       voice: "af_nova",    speed: 1.12, text: "He can't hear you. I checked twice." },
  { id: "L04", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.12, text: "Watch this sign." },
  { id: "L05", speaker: "tariq",  role: "past_tariq",   voice: "am_michael", speed: 1.22, text: "Wait, Claude can summarize all 400 of these lines way faster." },
  { id: "L06", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.14, text: "Don't! That's the wrong lesson!" },
  { id: "L07", speaker: "claude", role: "claude",       voice: "af_nova",    speed: 1.10, text: "I ship fast." },
  { id: "L08", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.14, text: "You aren't helping! Please don't click!" },
  { id: "L09", speaker: "claude", role: "claude",       voice: "af_nova",    speed: 1.12, text: "He clicked it. Prod threw 500 errors." },
  { id: "L10", speaker: "claude", role: "claude",       voice: "af_nova",    speed: 1.12, text: "Bright side, that's how you met me." },
  { id: "L11", speaker: "tariq",  role: "future_tariq", voice: "am_michael", speed: 1.10, text: "You're the guy I warned me about." },
  { id: "L12", speaker: "claude", role: "claude",       voice: "af_nova",    speed: 1.12, text: "Comment DIFF before Claude rewrites your 400 lines." }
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
console.log(`DONE! Synthesized ${meta.length} clips for Project 15.`);
