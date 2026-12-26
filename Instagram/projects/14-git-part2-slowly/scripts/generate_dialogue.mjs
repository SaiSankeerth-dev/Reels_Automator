import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\14-git-part2-slowly";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "claude", voice: "af_nova",    speed: 1.08, text: "Okay. Git. Slowly. A commit is a save point. Like in a game." },
  { id: "L02", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "So my three hundred commits..." },
  { id: "L03", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "Three hundred save points. All named 'fix'. Imagine a save file called 'stuff', three hundred times." },
  { id: "L04", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Okay... what's a branch?" },
  { id: "L05", speaker: "claude", voice: "af_nova",    speed: 1.13, text: "A copy of the whole game. Where you can die safely. You have thirty-one copies." },
  { id: "L06", speaker: "tariq",  voice: "am_michael", speed: 1.14, text: "And merge?" },
  { id: "L07", speaker: "claude", voice: "af_nova",    speed: 1.13, text: "Taking the copy's progress back into the real game. That's all merge is." },
  { id: "L08", speaker: "tariq",  voice: "am_michael", speed: 1.14, text: "Push?" },
  { id: "L09", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "Uploading your save to the cloud. GitHub. Pull is downloading it." },
  { id: "L10", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Wait. That's... it? I feared this for a year?" },
  { id: "L11", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "You feared five words for a year." },
  { id: "L12", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "So I'm basically a senior engineer now." },
  { id: "L13", speaker: "claude", voice: "af_nova",    speed: 1.12, text: "You still have thirty-one branches named 'please-work'." },
  { id: "L14", speaker: "claude", voice: "af_nova",    speed: 1.10, text: "Comment MERGE and I'll show him a merge conflict." },
  { id: "L15", speaker: "tariq",  voice: "am_michael", speed: 1.00, text: "Is a merge conflict... scary?" },
  { id: "L16", speaker: "claude", voice: "af_nova",    speed: 1.06, text: "For you? Terrifying." }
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
console.log(`DONE! Synthesized ${meta.length} clips for Part 2.`);
