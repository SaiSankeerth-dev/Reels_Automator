import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\06-maybe-youre-the-robot";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Traffic lights... easy. Does the tip count? It counts." },
  { id: "L02", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "It's PART of the traffic light!" },
  { id: "L03", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Let's see... crosswalks." },
  { id: "L04", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "That tiny corner too? What evil genius makes these?" },
  { id: "L05", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Is that an L... or a one... or a capital I?" },
  { id: "L06", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "One." },
  { id: "L07", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Okay." },
  { id: "L08", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "Verify... okay, one more." },
  { id: "L09", speaker: "tariq",  voice: "am_michael", speed: 1.08, text: "That's one wheel, the rest is behind the bus." },
  { id: "L10", speaker: "tariq",  voice: "am_michael", speed: 1.18, text: "It's OBVIOUSLY a bicycle!" },
  { id: "L11", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "Mannequin? No. Poster? No. A person behind the glass? Yes. Arm? Yes." },
  { id: "L12", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Last one. This time it'll work, I'm sure." },
  { id: "L13", speaker: "tariq",  voice: "am_michael", speed: 1.15, text: "I've been human my whole life! I know what a human looks like!" },
  { id: "L14", speaker: "claude", voice: "af_nova",   speed: 1.08, text: "Want me to try?" },
  { id: "L15", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Go ahead." },
  { id: "L16", speaker: "claude", voice: "af_nova",   speed: 1.10, text: "Done. You're verified." },
  { id: "L17", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "It took you two seconds! They were easy?" },
  { id: "L18", speaker: "claude", voice: "af_nova",   speed: 1.05, text: "Maybe... you're the robot." },
  { id: "L19", speaker: "tariq",  voice: "am_michael", speed: 0.95, text: "...Am I?" }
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
