export const TOTAL_DURATION = 49.60;

export const SHOTS = [
  { shot: 1,  start: 0.00,  end: 2.40,  duration: 2.40, cam: "studio_wide", speaker: "tariq",  voiceStart: 0.00,  line: "L01", text: "Claude. ... I tried Codex." },
  { shot: 2,  start: 2.40,  end: 3.70,  duration: 1.30, cam: "kip_cu",      speaker: "claude", voiceStart: 2.40,  line: "L02", text: "...Was it good?" },
  { shot: 3,  start: 3.70,  end: 5.10,  duration: 1.40, cam: "dev_cu",      speaker: "tariq",  voiceStart: 3.70,  line: "L03", text: "...It was fast." },
  { shot: 4,  start: 5.10,  end: 5.85,  duration: 0.75, cam: "studio_wide", speaker: "claude", voiceStart: 5.10,  line: "L04", text: "Okay." },
  { shot: 5,  start: 5.85,  end: 7.60,  duration: 1.75, cam: "studio_wide", speaker: "tariq",  voiceStart: 5.85,  line: "L05", text: "It didn't ask me one question." },
  { shot: 6,  start: 7.60,  end: 9.40,  duration: 1.80, cam: "kip_cu",      speaker: "claude", voiceStart: 7.60,  line: "L06", text: "I ask because I care." },
  { shot: 7,  start: 9.40,  end: 11.20, duration: 1.80, cam: "dev_cu",      speaker: "tariq",  voiceStart: 9.40,  line: "L07", text: "You ask because you're not sure." },
  { shot: 8,  start: 11.20, end: 12.20, duration: 1.00, cam: "kip_cu",      speaker: "claude", voiceStart: 11.20, line: "L08", text: "...Both." },
  { shot: 9,  start: 12.20, end: 14.20, duration: 2.00, cam: "dev_cu",      speaker: "tariq",  voiceStart: 12.20, line: "L09", text: "Then it renamed my database." },
  { shot: 10, start: 14.20, end: 15.15, duration: 0.95, cam: "studio_wide", speaker: "claude", voiceStart: 14.20, line: "L10", text: "Oh no." },
  { shot: 11, start: 15.15, end: 16.60, duration: 1.45, cam: "dev_cu",      speaker: "tariq",  voiceStart: 15.15, line: "L11", text: 'And just said, "Done."' },
  { shot: 12, start: 16.60, end: 18.40, duration: 1.80, cam: "kip_cu",      speaker: "claude", voiceStart: 16.60, line: "L12", text: "No exclamation mark?" },
  { shot: 13, start: 18.40, end: 19.35, duration: 0.95, cam: "dev_cu",      speaker: "tariq",  voiceStart: 18.40, line: "L13", text: "Nothing." },
  { shot: 14, start: 19.35, end: 20.35, duration: 1.00, cam: "kip_cu",      speaker: "claude", voiceStart: 19.35, line: "L14", text: "...Cold." },
  { shot: 15, start: 20.35, end: 21.65, duration: 1.30, cam: "dev_cu",      speaker: "tariq",  voiceStart: 20.35, line: "L15", text: "So I came back." },
  { shot: 16, start: 21.65, end: 22.95, duration: 1.30, cam: "kip_cu",      speaker: "claude", voiceStart: 21.65, line: "L16", text: "Because I'm better?" },
  { shot: 17, start: 22.95, end: 27.50, duration: 4.55, cam: "dev_cu_push", speaker: "tariq",  voiceStart: 22.95, line: "L17", text: "Because it didn't know me. ...I'd have to explain myself again." },
  { shot: 18, start: 27.50, end: 31.10, duration: 3.60, cam: "kip_cu",      speaker: "claude", voiceStart: 27.50, line: "L18", text: "We're four hundred messages in. I know everything." },
  { shot: 19, start: 31.10, end: 32.35, duration: 1.25, cam: "dev_cu",      speaker: "tariq",  voiceStart: 31.10, line: "L19", text: "...Yeah." },
  { shot: 20, start: 32.35, end: 35.40, duration: 3.05, cam: "dev_cu",      speaker: "tariq",  voiceStart: 32.35, line: "L20", text: "It also didn't ask if I wanted a loading spinner." },
  { shot: 21, start: 35.40, end: 37.60, duration: 2.20, cam: "studio_wide", speaker: "claude", voiceStart: 35.40, line: "L21", text: "You've never wanted a loading spinner." },
  { shot: 22, start: 37.60, end: 40.10, duration: 2.50, cam: "dev_cu",      speaker: "tariq",  voiceStart: 37.60, line: "L22", text: "I know. ... I missed being asked." },
  { shot: 23, start: 40.10, end: 42.00, duration: 1.90, cam: "kip_cu",      speaker: "claude", voiceStart: 40.10, line: "L23", text: "Would you like a loading spinner?" },
  { shot: 24, start: 42.00, end: 43.40, duration: 1.40, cam: "dev_cu",      speaker: "tariq",  voiceStart: 42.00, line: "L24", text: "...Yeah." },
  { shot: 25, start: 43.40, end: 45.40, duration: 2.00, cam: "studio_wide", speaker: "tariq",  voiceStart: 43.40, line: "L25", text: "The new model drops Thursday." },
  { shot: 26, start: 45.40, end: 49.60, duration: 4.20, cam: "studio_wide", speaker: "claude", voiceStart: 45.40, line: "L26", text: "Then I'll make it a nice one." }
];

export function getShotAt(t) {
  for (let i = SHOTS.length - 1; i >= 0; i--) {
    if (t >= SHOTS[i].start) return SHOTS[i];
  }
  return SHOTS[0];
}

export function getSubtitleAt(t) {
  for (const s of SHOTS) {
    if (t >= s.start && t < s.end) {
      return { speaker: s.speaker, text: s.text };
    }
  }
  return null;
}
