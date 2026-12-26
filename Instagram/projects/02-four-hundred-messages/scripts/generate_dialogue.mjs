import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const baseDir = "E:\\AI_Videos\\Instagram\\projects\\02-four-hundred-messages";
const rawDir = join(baseDir, "assets\\audio\\dialogue_raw");
const cleanDir = join(baseDir, "assets\\audio\\dialogue");
const hfVoiceDir = join(baseDir, "project\\hyperframes\\assets\\voice");

mkdirSync(rawDir, { recursive: true });
mkdirSync(cleanDir, { recursive: true });
mkdirSync(hfVoiceDir, { recursive: true });

const lines = [
  { id: "L01", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Claude. ... I tried Codex." },
  { id: "L02", speaker: "claude", voice: "af_nova",   speed: 1.10, text: "...Was it good?" },
  { id: "L03", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "...It was fast." },
  { id: "L04", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Okay." },
  { id: "L05", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "It didn't ask me one question." },
  { id: "L06", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "I ask because I care." },
  { id: "L07", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "You ask because you're not sure." },
  { id: "L08", speaker: "claude", voice: "af_nova",   speed: 1.10, text: "...Both." },
  { id: "L09", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "Then it renamed my database." },
  { id: "L10", speaker: "claude", voice: "af_nova",   speed: 1.15, text: "Oh no." },
  { id: "L11", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: 'And just said, "Done."' },
  { id: "L12", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "No exclamation mark?" },
  { id: "L13", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Nothing." },
  { id: "L14", speaker: "claude", voice: "af_nova",   speed: 1.10, text: "...Cold." },
  { id: "L15", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "So I came back." },
  { id: "L16", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "Because I'm better?" },
  { id: "L17", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "Because it didn't know me. ...I'd have to explain myself again." },
  { id: "L18", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "We're four hundred messages in. I know everything." },
  { id: "L19", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "...Yeah." },
  { id: "L20", speaker: "tariq",  voice: "am_michael", speed: 1.12, text: "It also didn't ask if I wanted a loading spinner." },
  { id: "L21", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "You've never wanted a loading spinner." },
  { id: "L22", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "I know. ... I missed being asked." },
  { id: "L23", speaker: "claude", voice: "af_nova",   speed: 1.10, text: "Would you like a loading spinner?" },
  { id: "L24", speaker: "tariq",  voice: "am_michael", speed: 1.05, text: "...Yeah." },
  { id: "L25", speaker: "tariq",  voice: "am_michael", speed: 1.10, text: "The new model drops Thursday." },
  { id: "L26", speaker: "claude", voice: "af_nova",   speed: 1.12, text: "Then I'll make it a nice one." }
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
