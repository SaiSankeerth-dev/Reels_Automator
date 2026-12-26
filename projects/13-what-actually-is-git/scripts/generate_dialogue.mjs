import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\13-what-actually-is-git";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "Claude... promise you won't laugh. What actually is Git?" },
  { id: "L02", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "Tariq, you have four production apps live." },
  { id: "L03", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "Yeah, and over three hundred commits!" },
  { id: "L04", speaker: "claude", voice: "af_nova",    speed: 1.13, text: "I wrote those. You just typed 'fix'." },
  { id: "L05", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "Okay, fine. Then what's a branch?" },
  { id: "L06", speaker: "claude", voice: "af_nova",    speed: 1.15, text: "A safe timeline so you don't wreck main." },
  { id: "L07", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "Why would I have one?" },
  { id: "L08", speaker: "claude", voice: "af_nova",    speed: 1.14, text: "You currently have thirty-one." },
  { id: "L09", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Okay. What's localhost?" },
  { id: "L10", speaker: "claude", voice: "af_nova",    speed: 1.14, text: "It's literally your own laptop." },
  { id: "L11", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "Wait... I thought that was you." },
  { id: "L12", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Everyone online thinks I'm a senior engineer." },
  { id: "L13", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "Honestly, you ship faster than most of them." },
  { id: "L14", speaker: "tariq",  voice: "am_michael", speed: 1.16, text: "Really?" },
  { id: "L15", speaker: "claude", voice: "af_nova",    speed: 1.14, text: "Half of them are still arguing in the docs." },
  { id: "L16", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "Alright. Explain Git... quietly." },
  { id: "L17", speaker: "claude", voice: "af_nova",    speed: 1.08, text: "Okay. Great question!" },
  { id: "L18", speaker: "claude", voice: "af_nova",    speed: 1.10, text: "Comment GIT and I'll explain it to him. Slowly." },
  { id: "L19", speaker: "tariq",  voice: "am_michael", speed: 0.96, text: "...slowly?" }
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
console.log(`DONE! Manifest saved with ${meta.length} clips.`);
