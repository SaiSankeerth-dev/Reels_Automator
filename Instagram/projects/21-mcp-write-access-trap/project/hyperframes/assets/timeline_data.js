export const TOTAL_DURATION = 20.64;

export const BEATS = [
  {
    id: 1, start: 0.000, end: 2.578, mode: 'danger', pose: 'pose_02_shrug_both',
    card: '47 EMAILS GONE',
    visual: 'hero_coffee',
    sub: 'My agent deleted <span class="hl-danger">47 emails</span> over&nbsp;coffee.'
  },
  {
    id: 2, start: 2.578, end: 3.305, mode: 'danger', pose: 'pose_05_thinking',
    card: 'TRUE STORY',
    visual: 'hero_coffee_zoom',
    sub: '<span class="hl-danger">True&nbsp;story.</span>'
  },
  {
    id: 3, start: 3.305, end: 6.586, mode: 'danger', pose: 'pose_01_point_up',
    card: 'FULL MCP WRITE = 4s',
    visual: 'terminal_wipe',
    sub: 'With full <span class="hl-danger">MCP write access</span>, it wiped Gmail in&nbsp;<span class="hl-danger">4&nbsp;seconds.</span>'
  },
  {
    id: 4, start: 6.586, end: 7.362, mode: 'danger', pose: 'pose_02_shrug_both',
    card: 'NO UNDO',
    visual: 'panic_flash',
    sub: '<span class="hl-danger">I&nbsp;panicked.</span>'
  },
  {
    id: 5, start: 7.362, end: 9.198, mode: 'danger', pose: 'pose_04_present_side',
    card: 'NO KEYS ON DAY 1',
    visual: 'hero_intern',
    sub: 'You wouldn\'t hand an intern your&nbsp;<span class="hl-warn">Stripe&nbsp;keys.</span>'
  },
  {
    id: 6, start: 9.198, end: 10.485, mode: 'safe', pose: 'pose_06_point_forward',
    card: 'READ-ONLY FIRST',
    visual: 'toggle_readonly',
    sub: 'Flip <span class="hl-safe">read-only</span> on&nbsp;first.'
  },
  {
    id: 7, start: 10.485, end: 13.938, mode: 'safe', pose: 'pose_01_point_up',
    card: 'READ / SORT / DRAFT',
    visual: 'badges_stack',
    sub: 'Let it read, sort, and draft replies inside Gmail&nbsp;all&nbsp;day.'
  },
  {
    id: 8, start: 13.938, end: 17.581, mode: 'safe', pose: 'pose_04_present_side',
    card: 'APPROVE EVERY WRITE',
    visual: 'hero_padlock',
    sub: 'Then lock every <span class="hl-safe">delete, send, or charge</span> behind a&nbsp;<span class="hl-safe">manual&nbsp;yes.</span>'
  },
  {
    id: 9, start: 17.581, end: 19.744, mode: 'safe', pose: 'pose_03_thumbs_up',
    card: 'COMMENT "SAFE"',
    visual: 'sheet_endcard',
    sub: 'Comment <span class="hl-safe">SAFE</span> for my 1-page&nbsp;<span class="hl-safe">MCP&nbsp;sheet.</span>'
  },
  {
    id: 10, start: 19.744, end: 20.640, mode: 'safe', pose: 'pose_03_thumbs_up',
    card: 'BACK TO COFFEE',
    visual: 'coffee_loop',
    sub: '<span class="hl-safe">Grab&nbsp;coffee.</span>'
  }
];

export function getBeatAt(t) {
  for (let i = 0; i < BEATS.length; i++) {
    const b = BEATS[i];
    if (t >= b.start && (t < b.end || i === BEATS.length - 1)) {
      return b;
    }
  }
  return BEATS[0];
}
