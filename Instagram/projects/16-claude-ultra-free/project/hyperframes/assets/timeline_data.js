/**
 * Timeline & Subtitle Script — Project 16: "Claude Ultra 6 Months Free"
 * Exact Reconstruction of DgSYV3TGbEE (34.28s)
 * Signature Character: Sai Sankeerth (Personal Identity 2D Pop-Art Avatar)
 */

export const TOTAL_DURATION = 34.28;

export const SHOTS = [
  // Shot 1 (0.00 - 1.83s): Hook: Anthropic is giving away...
  { id: 1, start: 0.00, end: 1.83, card: 'card_claude_free', bg: 'terracotta', pose: 'pose_01_point_up', sub: 'giving away' },
  // Shot 2 (1.83 - 3.50s): ...six months of Claude Ultra for free
  { id: 2, start: 1.83, end: 3.50, card: 'card_claude_free', bg: 'terracotta', pose: 'pose_01_point_up', sub: 'for free.' },
  // Shot 3 (3.50 - 5.65s): and almost nobody's talking about it
  { id: 3, start: 3.50, end: 5.65, card: 'card_imessage', bg: 'terracotta', pose: 'pose_02_shrug_both', sub: 'about it.' },
  // Shot 4 (5.65 - 7.38s): That's their $200 plan...
  { id: 4, start: 5.65, end: 7.38, card: 'card_invoice', bg: 'terracotta', pose: 'pose_03_thumbs_up', sub: 'so it\'s worth about' },
  // Shot 5 (7.38 - 9.87s): ...so it's worth about $1200
  { id: 5, start: 7.38, end: 9.87, card: 'card_invoice_total', bg: 'terracotta', pose: 'pose_03_thumbs_up', sub: '$1,200' },
  // Shot 6 (9.87 - 11.57s): Ultra is the top plan
  { id: 6, start: 9.87, end: 11.57, card: 'card_5hr_limit', bg: 'dark', pose: 'pose_06_thinking', sub: 'There\'s no' },
  // Shot 7 (11.57 - 12.90s): There's no five-hour limit
  { id: 7, start: 11.57, end: 12.90, card: 'card_5hr_limit_strike', bg: 'dark', pose: 'pose_06_thinking', sub: '5-hour limit' },
  // Shot 8 (12.90 - 15.27s): You get 10 times the weekly usage of Pro
  { id: 8, start: 12.90, end: 15.27, card: 'card_usage_tiers', bg: 'dark', pose: 'pose_04_present_side', sub: 'the weekly usage' },
  // Shot 9 (15.27 - 17.20s): and Fable is included
  { id: 9, start: 15.27, end: 17.20, card: 'card_fable_model', bg: 'dark', pose: 'pose_01_point_up', sub: 'and Fable' },
  // Shot 10 (17.20 - 19.50s): It's called Claude for Open Source
  { id: 10, start: 17.20, end: 19.50, card: 'card_claude_oss', bg: 'light', pose: 'pose_01_point_up', sub: 'Claude for Open Source' },
  // Shot 11 (19.50 - 21.87s): If you maintain a package other people build on...
  { id: 11, start: 19.50, end: 21.87, card: 'card_npm_package', bg: 'dark', pose: 'pose_04_present_side', sub: 'a package' },
  // Shot 12 (21.87 - 26.08s): ...or you've had 100 pull requests merged into other people's repos...
  { id: 12, start: 21.87, end: 26.08, card: 'card_github_prs', bg: 'dark', pose: 'pose_04_present_side', sub: 'a hundred other people\'s repos' },
  // Shot 13 (26.08 - 27.05s): ...in the last year, you qualify
  { id: 13, start: 26.08, end: 27.05, card: 'card_eligible_badge', bg: 'dark', pose: 'pose_03_thumbs_up', sub: 'you qualify.' },
  // Shot 14 (27.05 - 30.62s): And if you don't quite fit, Anthropic literally says...
  { id: 14, start: 27.05, end: 30.62, card: 'card_apply_anyway_quote', bg: 'terracotta', pose: 'pose_06_thinking', sub: 'Anthropic literally says:' },
  // Shot 15 (30.62 - 31.38s): ...apply anyway
  { id: 15, start: 30.62, end: 31.38, card: 'card_apply_anyway_bold', bg: 'terracotta', pose: 'pose_01_point_up', sub: 'apply anyway.' },
  // Shot 16 (31.38 - 32.90s): Comment Ultra, and I'll send you the link
  { id: 16, start: 31.38, end: 32.90, card: 'card_ios_lockscreen', bg: 'dark', pose: 'pose_05_wave_hello', sub: 'you the link.' },
  // Shot 17 (32.90 - 34.28s): Outro hold & loop to Frame 1
  { id: 17, start: 32.90, end: 34.28, card: 'card_ios_lockscreen', bg: 'dark', pose: 'pose_05_wave_hello', sub: 'COMMENT ULTRA' }
];

export function getShotAt(t) {
  const clampT = Math.max(0, Math.min(t, TOTAL_DURATION));
  for (let i = 0; i < SHOTS.length; i++) {
    if (clampT >= SHOTS[i].start && clampT < SHOTS[i].end) {
      return SHOTS[i];
    }
  }
  return SHOTS[SHOTS.length - 1];
}
