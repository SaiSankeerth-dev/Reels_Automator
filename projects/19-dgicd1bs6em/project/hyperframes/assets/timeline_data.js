/**
 * Timeline & Subtitle Script — Project 19: "4-Line Cold Email for Internships (Hinglish)"
 * Reconstruction of DgICD1bS6em (37.63s)
 * Signature Character: Sai Sankeerth (Selected 2D Pop-Art Character)
 */

export const TOTAL_DURATION = 37.63;

export const SHOTS = [
  { id: 1,  start: 0.00,  end: 2.93,  card: 'card_50_mail',      pose: 'pose_02_shrug_both',    pill: '50 MAIL · 0 REPLY?', bg: 'warm' },
  { id: 2,  start: 2.93,  end: 7.93,  card: 'card_problem_email', pose: 'pose_01_point_up',     pill: '4 LINES TO SAVE',    bg: 'warm' },
  { id: 3,  start: 7.93,  end: 11.53, card: 'card_email_step1',  pose: 'pose_05_thinking',      pill: 'LINES 0/4',          bg: 'warm' },
  { id: 4,  start: 11.53, end: 12.83, card: 'card_grid_4',       pose: 'pose_01_point_up',      pill: 'LINES 1/4',          bg: 'warm' },
  { id: 5,  start: 12.83, end: 16.37, card: 'card_email_step2',  pose: 'pose_04_present_side',  pill: 'LINES 1/4',          bg: 'warm' },
  { id: 6,  start: 16.37, end: 17.27, card: 'card_grid_4',       pose: 'pose_01_point_up',      pill: 'LINES 2/4',          bg: 'warm' },
  { id: 7,  start: 17.27, end: 21.13, card: 'card_email_step3',  pose: 'pose_03_thumbs_up',     pill: 'LINES 2/4',          bg: 'warm' },
  { id: 8,  start: 21.13, end: 22.17, card: 'card_grid_4',       pose: 'pose_01_point_up',      pill: 'LINES 3/4',          bg: 'warm' },
  { id: 9,  start: 22.17, end: 29.07, card: 'card_email_step4',  pose: 'pose_06_point_forward', pill: 'LINES 4/4 ✓',        bg: 'warm' },
  { id: 10, start: 29.07, end: 32.33, card: 'card_dm_friend',    pose: 'pose_04_present_side',  pill: 'SHARE THIS',         bg: 'warm' },
  { id: 11, start: 32.33, end: 37.63, card: 'card_outro_cta',    pose: 'pose_03_thumbs_up',     pill: 'FOLLOW FOR MORE',    bg: 'emerald' }
];

export const SUBTITLES = [
  { start: 0.00,  end: 2.93,  text: "Internship ke liye 50 mail bheje, ek bhi reply nahi?", hl: "50 mail" },
  { start: 2.93,  end: 5.50,  text: "Problem resume mein nahi, email mein hai.", hl: "email mein" },
  { start: 5.50,  end: 7.93,  text: "Ye chaar lines save kar lo.", hl: "chaar lines" },
  { start: 7.93,  end: 11.53, text: "1. Naam se shuru karo. Dear Sir se nahi.", hl: "Dear Sir se nahi." },
  { start: 11.53, end: 12.83, text: "2. Unka koi kaam mention karo.", hl: "kaam mention" },
  { start: 12.83, end: 16.37, text: "Isse dikhta hai tumne research ki, copy-paste nahi.", hl: "research ki," },
  { start: 16.37, end: 17.27, text: "3. Proof ka link do.", hl: "Proof ka link" },
  { start: 17.27, end: 21.13, text: "'Hardworking hoon' sab likhte hain, proof koi nahi deta.", hl: "proof koi nahi" },
  { start: 21.13, end: 22.17, text: "4. Chhoti maang:", hl: "Chhoti maang:" },
  { start: 22.17, end: 26.50, text: "Kya 10 minute call ho sakti hai? Haan bolna aasaan hai.", hl: "10 minute call" },
  { start: 26.50, end: 29.07, text: "Reply nahi aaya? Teen din baad ek follow-up.", hl: "Teen din baad" },
  { start: 29.07, end: 32.33, text: "Ye reel us dost ko bhejo jo bolta hai internship nahi mil raha.", hl: "us dost ko" },
  { start: 32.33, end: 37.63, text: "Follow karo, kyunki yahan wo sab milega jo school ne nahi sikhaya.", hl: "Follow karo," }
];

export function getShotAt(t) {
  const clampT = Math.max(0, Math.min(t, TOTAL_DURATION));
  for (let i = 0; i < SHOTS.length; i++) {
    if (clampT >= SHOTS[i].start && clampT < SHOTS[i].end) return SHOTS[i];
  }
  return SHOTS[SHOTS.length - 1];
}

export function getSubtitleAt(t) {
  const clampT = Math.max(0, Math.min(t, TOTAL_DURATION));
  for (let i = 0; i < SUBTITLES.length; i++) {
    if (clampT >= SUBTITLES[i].start && clampT < SUBTITLES[i].end) {
      const s = SUBTITLES[i];
      if (s.hl && s.text.includes(s.hl)) {
        return s.text.replace(s.hl, `<span class="hl">${s.hl}</span>`);
      }
      return s.text;
    }
  }
  return '';
}
