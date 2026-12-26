/**
 * Interactive CAPTCHA Display Component
 * Renders high-fidelity animated reCAPTCHA verification cards
 * STRICT VISIBILITY: Only visible during UI shots ('captcha_front')
 */

export function initCaptcha(container) {
  container.innerHTML = `
    <div class="attempt-banner" id="attempt-banner">ATTEMPT 1</div>
    <div id="captcha-card" class="captcha-card">
      <div id="captcha-header" class="captcha-header">
        <div class="captcha-instruction">
          <span class="captcha-label" id="cap-instruction">Select all squares with</span>
          <strong class="captcha-target" id="cap-target">traffic lights</strong>
        </div>
        <div class="captcha-step" id="cap-step">Step 1 of 3</div>
      </div>

      <div id="captcha-body" class="captcha-body">
        <!-- 3x3 Grid Mode -->
        <div id="grid-view" class="captcha-grid">
          ${Array.from({ length: 9 }, (_, i) => `
            <div class="captcha-tile" id="tile-${i + 1}" data-index="${i + 1}">
              <div class="tile-content" id="tile-content-${i + 1}"></div>
              <div class="tile-check" id="tile-check-${i + 1}">
                <svg viewBox="0 0 24 24" class="check-svg"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Text Glyph Mode -->
        <div id="text-view" class="captcha-text-mode" style="display: none;">
          <div class="glyph-canvas-box">
            <svg viewBox="0 0 400 120" class="glyph-svg">
              <path d="M 10,65 Q 100,15 200,65 T 390,65" stroke="#94A3B8" stroke-width="3" fill="none" opacity="0.6"/>
              <path d="M 15,40 Q 120,95 240,40 T 385,75" stroke="#CBD5E1" stroke-width="2" fill="none" opacity="0.5"/>
              <text x="50" y="78" font-family="'Times New Roman', serif" font-size="58" font-weight="bold" fill="#1E293B" transform="rotate(-7 50 78)">L</text>
              <text x="135" y="72" font-family="'Courier New', monospace" font-size="62" font-weight="bold" fill="#334155" transform="rotate(6 135 72)">1</text>
              <text x="220" y="82" font-family="'Georgia', serif" font-size="54" font-style="italic" fill="#0F172A" transform="rotate(-12 220 82)">x</text>
              <text x="305" y="75" font-family="'Arial', sans-serif" font-size="60" font-weight="bold" fill="#1E293B" transform="rotate(9 305 75)">K</text>
            </svg>
          </div>
          <div class="text-input-row">
            <div class="input-display" id="glyph-input-text"><span class="cursor-blink">|</span></div>
          </div>
        </div>

        <!-- Success Verification Checklist (Frame 10 Match) -->
        <div id="verify-checklist-view" class="verify-checklist" style="display: none;">
          <div class="verify-title-text">Verifying...</div>
          <div class="verify-row"><span>Crosswalks</span> <span class="v-check">✓</span></div>
          <div class="verify-row"><span>Characters</span> <span class="v-check">✓</span></div>
          <div class="verify-row"><span>Chimneys</span> <span class="v-check">✓</span></div>
          <div class="verify-banner">✓ You're human!</div>
        </div>

        <!-- Error Alert Overlay -->
        <div id="captcha-error" class="captcha-overlay error-overlay" style="display: none;">
          <div class="error-badge">!</div>
          <div class="error-title">Please try again.</div>
          <div class="error-desc">Start again from step 1.</div>
          <div class="error-btn">Restart verification</div>
        </div>

        <!-- Critical Failure Overlay -->
        <div id="captcha-failed" class="captcha-overlay fail-overlay" style="display: none;">
          <div class="fail-badge">&#10006;</div>
          <div class="fail-title">VERIFICATION FAILED</div>
          <div class="fail-desc">Too many failed attempts.</div>
        </div>
      </div>

      <div id="captcha-footer" class="captcha-footer">
        <div class="captcha-icons">
          <svg viewBox="0 0 24 24" class="ft-icon"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
          <svg viewBox="0 0 24 24" class="ft-icon"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
        <div class="captcha-brand">reCAPTCHA</div>
        <div class="verify-btn" id="cap-verify-btn">VERIFY</div>
      </div>
    </div>
  `;
}

let lastState = null;
let lastCam = null;

export function updateCaptcha(state, t, cam = 'captcha_front') {
  const mount = document.getElementById('captcha-mount');
  if (!mount) return;

  // STRICT CAMERA RULE:
  // The floating CAPTCHA card is ONLY shown during UI shots ('captcha_front').
  // In ALL character shots (Tariq close-up, panic, wide studio, Claude close-up, two-shot),
  // the card is 100% hidden so characters are NEVER covered!
  if (cam !== 'captcha_front') {
    mount.style.display = 'none';
    lastCam = cam;
    return;
  }
  mount.style.display = 'block';

  if (state === lastState && cam === lastCam) return;
  lastState = state;
  lastCam = cam;

  const attemptBanner = document.getElementById('attempt-banner');
  const captchaHeader = document.getElementById('captcha-header');
  const captchaFooter = document.getElementById('captcha-footer');
  const instruction = document.getElementById('cap-instruction');
  const target = document.getElementById('cap-target');
  const step = document.getElementById('cap-step');
  const gridView = document.getElementById('grid-view');
  const textView = document.getElementById('text-view');
  const verifyChecklistView = document.getElementById('verify-checklist-view');
  const errorOverlay = document.getElementById('captcha-error');
  const failOverlay = document.getElementById('captcha-failed');
  const inputText = document.getElementById('glyph-input-text');

  // Reset headers, footers & overlays
  if (captchaHeader) captchaHeader.style.display = 'flex';
  if (captchaFooter) captchaFooter.style.display = 'flex';
  if (errorOverlay) errorOverlay.style.display = 'none';
  if (failOverlay) failOverlay.style.display = 'none';
  if (verifyChecklistView) verifyChecklistView.style.display = 'none';

  for (let i = 1; i <= 9; i++) {
    const tile = document.getElementById(`tile-${i}`);
    const check = document.getElementById(`tile-check-${i}`);
    if (tile) {
      tile.classList.remove('selected', 'corner-highlight');
    }
    if (check) check.style.display = 'none';
  }

  switch (state) {
    case 'traffic':
      attemptBanner.textContent = 'ATTEMPT 1';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'traffic lights';
      step.textContent = 'Step 1 of 3';
      setTileThemes('traffic');
      selectTile(2);
      selectTile(5);
      break;

    case 'crosswalk':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'crosswalks';
      step.textContent = 'Step 1 of 3';
      setTileThemes('crosswalk');
      selectTile(4);
      selectTile(7);
      selectTile(8);
      break;

    case 'text_puzzle':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = '<span class="cursor-blink">|</span>';
      break;

    case 'text_type_1':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = 'L 1<span class="cursor-blink">|</span>';
      break;

    case 'text_type_2':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'none';
      textView.style.display = 'flex';
      instruction.textContent = 'Type the characters';
      target.textContent = 'you see below';
      step.textContent = 'Step 2 of 3';
      inputText.innerHTML = 'L 1 x K<span class="cursor-blink">|</span>';
      break;

    case 'bicycle':
      attemptBanner.textContent = 'ATTEMPT 2';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'bicycles';
      step.textContent = 'Step 3 of 3';
      setTileThemes('bike');
      selectTile(1);
      selectTile(5);
      selectTile(6);
      break;

    case 'humans':
      attemptBanner.textContent = 'FINAL ATTEMPT';
      gridView.style.display = 'grid';
      textView.style.display = 'none';
      instruction.textContent = 'Select all squares with';
      target.textContent = 'a human';
      step.textContent = 'Step 3 of 3';
      setTileThemes('humans');
      selectTile(1);
      selectTile(3);
      selectTile(5);
      break;

    case 'success':
      attemptBanner.textContent = 'VERIFIED';
      if (captchaHeader) captchaHeader.style.display = 'none';
      if (captchaFooter) captchaFooter.style.display = 'none';
      gridView.style.display = 'none';
      textView.style.display = 'none';
      verifyChecklistView.style.display = 'flex';
      break;

    default:
      mount.style.display = 'none';
      break;
  }
}

function selectTile(num, isCorner = false) {
  const tile = document.getElementById(`tile-${num}`);
  const check = document.getElementById(`tile-check-${num}`);
  if (tile) {
    tile.classList.add('selected');
    if (isCorner) tile.classList.add('corner-highlight');
  }
  if (check) check.style.display = 'flex';
}

function setTileThemes(theme) {
  for (let i = 1; i <= 9; i++) {
    const tile = document.getElementById(`tile-${i}`);
    const content = document.getElementById(`tile-content-${i}`);
    if (content) {
      if (theme === 'traffic') {
        content.className = `tile-content traffic-tile traffic-t${i}`;
      } else if (theme === 'crosswalk') {
        content.className = `tile-content crosswalk-tile crosswalk-t${i}`;
      } else {
        content.className = `tile-content ${theme}-t${i}`;
      }
    }
  }
}
