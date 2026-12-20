// 錄影用點擊圓圈：網址加 ?touch 才啟用（例如 ?touch 或 ?dev&touch），一般使用者看不到
// 手指按下出現圓圈、滑動時跟著走、放開後淡出；不擋點擊、不影響原本的操作

/* ===== 數值設定 ===== */
const SIZE = 56;          // 圓圈直徑（px）
const FADE_MS = 400;      // 放開後淡出多久
const RING = 'rgba(255, 255, 255, 0.95)';   // 外框顏色
const FILL = 'rgba(255, 255, 255, 0.28)';   // 內部顏色
const SHADOW = 'rgba(0, 0, 0, 0.35)';       // 外圍陰影（淺色畫面上也看得到）

if (new URLSearchParams(location.search).has('touch')) {
  const style = document.createElement('style');
  style.textContent = `
    .touch-dot {
      position: fixed;
      left: 0;
      top: 0;
      width: ${SIZE}px;
      height: ${SIZE}px;
      margin: ${-SIZE / 2}px 0 0 ${-SIZE / 2}px;
      border: 3px solid ${RING};
      border-radius: 50%;
      background: ${FILL};
      box-shadow: 0 0 0 2px ${SHADOW}, 0 2px 8px ${SHADOW};
      pointer-events: none;
      z-index: 2147483647;
      animation: touch-dot-in 120ms ease-out;
    }
    .touch-dot.out {
      transition: opacity ${FADE_MS}ms ease-out, transform ${FADE_MS}ms ease-out;
      opacity: 0;
    }
    @keyframes touch-dot-in { from { opacity: 0; scale: 0.5; } to { opacity: 1; scale: 1; } }
  `;
  document.head.append(style);

  const dots = new Map(); // 每根手指一個圓圈（key → 元素）
  const place = (dot, x, y, extra = '') => {
    dot.style.transform = `translate(${x}px, ${y}px)${extra}`;
  };
  const down = (key, x, y) => {
    const dot = document.createElement('div');
    dot.className = 'touch-dot';
    place(dot, x, y);
    document.body.append(dot);
    dots.set(key, dot);
  };
  const move = (key, x, y) => { const dot = dots.get(key); if (dot) place(dot, x, y); };
  const up = (key, x, y) => {
    const dot = dots.get(key);
    if (!dot) return;
    dots.delete(key);
    requestAnimationFrame(() => {
      dot.classList.add('out');
      place(dot, x, y, ' scale(1.5)'); // 放開時往外擴散並淡出
    });
    setTimeout(() => dot.remove(), FADE_MS + 50);
  };
  const opt = { capture: true, passive: true }; // 捕獲階段：地圖或按鈕擋掉事件傳遞也照樣顯示

  // 手機、平板：用 touch 事件（滑動頁面時 Safari 會提早結束 pointer 事件，touch 會一路跟到手指放開）
  const eachTouch = (fn) => (e) => { for (const t of e.changedTouches) fn('t' + t.identifier, t.clientX, t.clientY); };
  window.addEventListener('touchstart', eachTouch(down), opt);
  window.addEventListener('touchmove', eachTouch(move), opt);
  window.addEventListener('touchend', eachTouch(up), opt);
  window.addEventListener('touchcancel', eachTouch(up), opt);

  // 電腦（滑鼠、觸控筆）：用 pointer 事件；觸控已由上面處理
  const mouse = (fn) => (e) => { if (e.pointerType !== 'touch') fn('p' + e.pointerId, e.clientX, e.clientY); };
  window.addEventListener('pointerdown', mouse(down), opt);
  window.addEventListener('pointermove', mouse(move), opt);
  window.addEventListener('pointerup', mouse(up), opt);
  window.addEventListener('pointercancel', mouse(up), opt);
}
