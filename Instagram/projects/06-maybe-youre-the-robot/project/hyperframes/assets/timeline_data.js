export const TOTAL_DURATION = 83.20;

export const SHOTS = [
  { shot: 1,  start: 0.00,  end: 5.90,  duration: 5.90, cam: "captcha_front", speaker: "tariq",  voiceStart: 0.60,  line: "L01", text: "Traffic lights... easy. Does the tip count? It counts.", captchaState: "traffic" },
  { shot: 2,  start: 5.90,  end: 8.80,  duration: 2.90, cam: "dev_cu",        speaker: "tariq",  voiceStart: 6.20,  line: "L02", text: "It's PART of the traffic light!", captchaState: "none" },
  { shot: 3,  start: 8.80,  end: 12.40, duration: 3.60, cam: "captcha_front", speaker: "tariq",  voiceStart: 8.90,  line: "L03", text: "Let's see... crosswalks.", captchaState: "crosswalk" },
  { shot: 4,  start: 12.40, end: 17.80, duration: 5.40, cam: "dev_cu",        speaker: "tariq",  voiceStart: 12.70, line: "L04", text: "That tiny corner too? What evil genius makes these?", captchaState: "none" },
  { shot: 5,  start: 17.80, end: 23.80, duration: 6.00, cam: "captcha_front", speaker: "tariq",  voiceStart: 18.10, line: "L05", text: "Is that an L... or a one... or a capital I?", captchaState: "text_puzzle" },
  { shot: 6,  start: 23.80, end: 25.30, duration: 1.50, cam: "captcha_front", speaker: "tariq",  voiceStart: 24.20, line: "L06", text: "One.", captchaState: "text_type_1" },
  { shot: 7,  start: 25.30, end: 26.70, duration: 1.40, cam: "captcha_front", speaker: "tariq",  voiceStart: 25.30, line: "L07", text: "Okay.", captchaState: "text_type_2" },
  { shot: 8,  start: 26.70, end: 30.60, duration: 3.90, cam: "dev_desk",      speaker: "tariq",  voiceStart: 26.80, line: "L08", text: "Verify... okay, one more.", captchaState: "none" },
  { shot: 9,  start: 30.60, end: 36.00, duration: 5.40, cam: "captcha_front", speaker: "tariq",  voiceStart: 31.00, line: "L09", text: "That's one wheel, the rest is behind the bus.", captchaState: "bicycle" },
  { shot: 10, start: 36.00, end: 42.50, duration: 6.50, cam: "dev_ecu",       speaker: "tariq",  voiceStart: 36.40, line: "L10", text: "It's OBVIOUSLY a bicycle!", captchaState: "none" },
  { shot: 11, start: 42.50, end: 52.20, duration: 9.70, cam: "captcha_front", speaker: "tariq",  voiceStart: 43.00, line: "L11", text: "Mannequin? No. Poster? No. A person behind the glass? Yes. Arm? Yes.", captchaState: "humans" },
  { shot: 12, start: 52.20, end: 57.50, duration: 5.30, cam: "dev_cu",        speaker: "tariq",  voiceStart: 52.40, line: "L12", text: "Last one. This time it'll work, I'm sure.", captchaState: "none" },
  { shot: 13, start: 57.50, end: 63.40, duration: 5.90, cam: "studio_wide",   speaker: "tariq",  voiceStart: 58.00, line: "L13", text: "I've been human my whole life! I know what a human looks like!", captchaState: "none" },
  { shot: 14, start: 63.40, end: 65.60, duration: 2.20, cam: "claude_cu",     speaker: "claude", voiceStart: 63.70, line: "L14", text: "Want me to try?", captchaState: "none" },
  { shot: 15, start: 65.60, end: 68.80, duration: 3.20, cam: "twoshot",       speaker: "tariq",  voiceStart: 65.70, line: "L15", text: "Go ahead.", captchaState: "none" },
  { shot: 16, start: 68.80, end: 71.40, duration: 2.60, cam: "captcha_front", speaker: "claude", voiceStart: 69.30, line: "L16", text: "Done. You're verified.", captchaState: "success" },
  { shot: 17, start: 71.40, end: 75.20, duration: 3.80, cam: "dev_cu",        speaker: "tariq",  voiceStart: 71.50, line: "L17", text: "It took you two seconds! They were easy?", captchaState: "none" },
  { shot: 18, start: 75.20, end: 78.50, duration: 3.30, cam: "claude_cu",     speaker: "claude", voiceStart: 75.30, line: "L18", text: "Maybe... you're the robot.", captchaState: "none" },
  { shot: 19, start: 78.50, end: 83.20, duration: 4.70, cam: "dev_cu_push",   speaker: "tariq",  voiceStart: 80.40, line: "L19", text: "...Am I?", captchaState: "none" }
];

export function getShotAt(t) {
  for (let i = SHOTS.length - 1; i >= 0; i--) {
    if (t >= SHOTS[i].start) return SHOTS[i];
  }
  return SHOTS[0];
}

export function getSubtitleAt(t) {
  for (const s of SHOTS) {
    if (t >= s.voiceStart && t < s.voiceStart + (s.duration || 3.0)) {
      return { speaker: s.speaker, text: s.text };
    }
  }
  return null;
}
