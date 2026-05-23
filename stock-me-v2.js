/* ──────────────────────────────────────────────
   STOCK DATA
   ────────────────────────────────────────────── */
const STOCKS = {
  googl: {
    mark: 'G',
    name: 'GOOGL',
    full: 'Alphabet Inc.',
    badge: 'หุ้นสหรัฐ',
    exchange: 'NASDAQ · USD',
    color: '#2563eb',
    colorDeep: '#1e3a8a',
    alloc: 39.8,
    holdValue: '$818.58',
    price: '$408.00',
    change: '+32.53%',
    changeUSD: '+$200.93',
    changeDir: 'up',
    todayChange: '−0.8%',
    todayDir: 'down',
    nextEvent: { day: '28', mon: 'ก.ค.', label: 'Earnings Q2 2026' },
    levels: [
      { tag: 'แนวรับ',   cls: 'support', val: '$390' },
      { tag: 'ปัจจุบัน', cls: 'current', val: '$408' },
      { tag: 'แนวต้าน', cls: 'resist',  val: '$428' },
    ],
    signals: [
      { label: 'RSI (14)',  value: 72,  text: '72 · overbought', kind: 'amber' },
      { label: 'MACD',      value: 78,  text: 'Buy ↑',            kind: 'green' },
      { label: 'Momentum',  value: 80,  text: 'Strong',           kind: 'green' },
    ],
    news: [
      { kind: 'bull', tag: 'Cloud',         text: 'Google Cloud รายได้โต 63% YoY ส่งสัญญาณการเปลี่ยนเกมใน AI era' },
      { kind: 'bull', tag: 'Earnings beat', text: 'Q1 2026: EPS เกินคาด +95% · Revenue เกินคาด +2.89%' },
      { kind: 'info', tag: 'CapEx',         text: 'Full-year CapEx เพิ่มเป็น $180–190B · Cloud backlog $462B' },
    ],
    plan: [
      { kind: 'buy',  label: 'ราคาซื้อ',     val: '$380–395' },
      { kind: 'add',  label: 'เพิ่มที่',     val: '$395–405' },
      { kind: 'sell', label: 'ราคาขาย (TP)', val: '$460–515' },
    ],
    planNote: '<strong>คำแนะนำ:</strong> RSI > 70 บ่งชี้ overbought ระยะสั้น ควรรอดูแนวรับก่อนซื้อเพิ่ม · Stop-loss $370',
    events: [
      { day: '28', mon: 'ก.ค.', title: 'Earnings Q2 2026',     desc: 'After-close · Cloud growth ต่อเนื่อง', pill: '74 วัน' },
      { day: 'Q3', mon: '2026',  title: 'TPU Revenue',         desc: 'เริ่มรับรู้รายได้ใน H2 2026',           pill: 'soon' },
    ],
  },

  voo: {
    mark: 'V',
    name: 'VOO',
    full: 'Vanguard S&P 500 ETF',
    badge: 'S&P 500 ETF',
    exchange: 'NYSE Arca',
    color: '#16a34a',
    colorDeep: '#14532d',
    alloc: 25.7,
    holdValue: '$528.69',
    price: '$488.00',
    change: '+16.32%',
    changeUSD: '+$74.19',
    changeDir: 'up',
    todayChange: '−1.2%',
    todayDir: 'down',
    nextEvent: { day: '26', mon: 'มิ.ย.', label: 'Dividend Ex-Date' },
    levels: [
      { tag: 'แนวรับ',     cls: 'support', val: '$470'      },
      { tag: 'ปัจจุบัน',   cls: 'current', val: '$488'      },
      { tag: 'เป้าสิ้นปี', cls: 'resist',  val: '$690–750'  },
    ],
    signals: [
      { label: 'Long-term',  value: 85, text: 'Bullish', kind: 'green' },
      { label: 'Trend',      value: 75, text: 'Up ↑',    kind: 'green' },
      { label: 'Volatility', value: 35, text: 'Low',     kind: 'green' },
    ],
    news: [
      { kind: 'bull', tag: 'Dividend', text: 'ปันผล Q1: $1.8724/unit (จ่ายแล้ว 31 มี.ค.) · ครั้งต่อไป 26 มิ.ย.' },
      { kind: 'info', tag: 'Forecast', text: 'Wall Street คาดเป้า S&P 500 สิ้นปี 2026 ที่ 7,555 จุด' },
      { kind: 'info', tag: 'Holdings', text: 'Top 10 holdings: Apple, NVDA, MSFT, AMZN — ได้ประโยชน์จาก AI boom' },
    ],
    plan: [
      { kind: 'buy',  label: 'ราคาซื้อ', val: '$460–475'   },
      { kind: 'add',  label: 'สะสมได้',  val: 'ทุกจุด · DCA' },
      { kind: 'sell', label: 'Hold ถึง', val: '$690+'      },
    ],
    planNote: '<strong>VOO เหมาะกับ DCA</strong> ทุกเดือน — ไม่ต้องจับ timing · core portfolio ที่ดีมากสำหรับ 10 ปี+',
    events: [
      { day: '26', mon: 'มิ.ย.', title: 'Dividend Ex-Date', desc: 'รับปันผล Q2 · ~$1.80–1.90/unit', pill: '42 วัน' },
    ],
  },

  ufo: {
    mark: 'U',
    name: 'UFO',
    full: 'Procure Space ETF',
    badge: 'Space ETF',
    exchange: 'NASDAQ',
    color: '#7c3aed',
    colorDeep: '#5b21b6',
    alloc: 19.5,
    holdValue: '$401.91',
    price: '$26.10',
    change: '+26.65%',
    changeUSD: '+$84.56',
    changeDir: 'up',
    todayChange: '−2.1%',
    todayDir: 'down',
    nextEvent: { day: '?',  mon: '2026', label: 'SpaceX IPO Watch' },
    levels: [
      { tag: 'แนวรับ',   cls: 'support', val: '$23.5'    },
      { tag: 'ปัจจุบัน', cls: 'current', val: '$26.10'   },
      { tag: 'แนวต้าน', cls: 'resist',  val: '$28–30'   },
    ],
    signals: [
      { label: 'Risk',     value: 80, text: 'สูง',          kind: 'red'   },
      { label: 'Momentum', value: 85, text: 'Very strong',   kind: 'green' },
      { label: 'Catalyst', value: 90, text: 'SpaceX IPO',    kind: 'green' },
    ],
    news: [
      { kind: 'bull', tag: 'Catalyst',    text: 'กระแส SpaceX IPO ดันราคา · Rocket Lab ได้สัญญา SDA $816M' },
      { kind: 'bull', tag: 'Performance', text: 'UFO ขึ้น 31% YTD · เม.ย. 2026 +15.5%' },
      { kind: 'bear', tag: 'Risk',        text: 'Rocket Lab ขาดทุน FY2025 $198M · AST ขาดทุน $342M' },
    ],
    plan: [
      { kind: 'buy',  label: 'ราคาซื้อ',  val: 'On dip'        },
      { kind: 'add',  label: 'Catalyst',  val: 'SpaceX IPO'    },
      { kind: 'sell', label: 'Stop-loss', val: '−10% from high' },
    ],
    planNote: '<strong>UFO เป็น High Risk / High Reward</strong> เหมาะกับน้ำหนัก 15–20% · ระวังราคา overbought',
    events: [
      { day: '?', mon: '2026', title: 'SpaceX IPO Watch', desc: 'Catalyst สำคัญของกอง · ยังไม่มีกำหนดชัดเจน', pill: 'ติดตาม' },
    ],
  },

  nvda: {
    mark: 'N',
    name: 'NVDA',
    full: 'NVIDIA Corp.',
    badge: 'AI Chip',
    exchange: 'NASDAQ',
    color: '#65a30d',
    colorDeep: '#3f6212',
    alloc: 14.9,
    holdValue: '$307.33',
    price: '$225.83',
    change: '−0.15%',
    changeUSD: '−$0.45',
    changeDir: 'down',
    todayChange: '+1.4%',
    todayDir: 'up',
    nextEvent: { day: '13', mon: 'ก.ค.', label: 'Board Change' },
    levels: [
      { tag: 'แนวรับ',   cls: 'support', val: '$213.87' },
      { tag: 'ปัจจุบัน', cls: 'current', val: '$225.83' },
      { tag: 'เป้า Avg', cls: 'resist',  val: '$271.46' },
    ],
    signals: [
      { label: 'Bullish',  value: 100, text: '26/26 ✓', kind: 'green' },
      { label: 'MA Trend', value: 90,  text: 'Bullish',  kind: 'green' },
      { label: '52W high', value: 97,  text: 'Near high', kind: 'green' },
    ],
    news: [
      { kind: 'info', tag: 'Earnings · 20 พ.ค.', text: 'Q1 FY27 ผ่านไปแล้ว · กด อัปเดต เพื่อรับผลจริงและบทวิเคราะห์ล่าสุด' },
      { kind: 'bull', tag: 'Partnership',         text: 'จับมือ Corning ขยาย US manufacturing · IREN partnership เร่ง AI infra' },
      { kind: 'bull', tag: 'Momentum',            text: 'ขึ้นติดต่อกัน 6 วัน · Cantor เพิ่มเป้า $350 · Raymond James $323' },
    ],
    plan: [
      { kind: 'buy',  label: 'ราคาซื้อ',     val: '$200–210' },
      { kind: 'add',  label: 'แนวรับ S2',   val: '$195.72'  },
      { kind: 'sell', label: 'ราคาขาย (TP)', val: '$290–350' },
    ],
    planNote: '<strong>Post-Earnings (20 พ.ค.):</strong> Earnings Q1 FY27 ผ่านแล้ว · กด อัปเดต เพื่อรับ trade plan ล่าสุด · stop-loss $190',
    events: [
      { day: '20', mon: 'พ.ค.', title: 'Earnings Q1 FY27', desc: 'ผ่านไปแล้ว · กดอัปเดตเพื่อดูผลจริง', pill: 'ผ่านแล้ว' },
      { day: '13', mon: 'ก.ค.', title: 'Board Change',     desc: 'Suzanne Nora Johnson เข้าร่วม BoD',     pill: 'อีก 51 วัน' },
    ],
  },
};

/* Order around pie clockwise from top: largest → smallest */
const PIE_ORDER = ['googl', 'voo', 'ufo', 'nvda'];

/* ──────────────────────────────────────────────
   RECOMMENDATIONS
   ────────────────────────────────────────────── */
const RECS = [
  { key: 'tsm', tick: 'TSM', name: 'Taiwan Semiconductor', cat: 'AI Chip · Foundry', color: '#0891b2',
    thesis: 'ผู้ผลิตชิป AI ให้ทั้ง NVDA, AAPL, AMD — ไม่มีใครแข่งขันได้ในระยะ 5–7 ปี · AI chip demand ดัน capacity สูงสุดในประวัติศาสตร์',
    tags: ['Revenue $200B+', 'Monopoly', 'Geopolitical risk'] },
  { key: 'avgo', tick: 'AVGO', name: 'Broadcom', cat: 'AI · Custom Silicon', color: '#6366f1',
    thesis: 'Custom AI chips สำหรับ Google, Meta, Apple · Revenue +29% YoY · AI segment คาดโต +47% YoY (analyst est.) · Diversified semiconductor + software (VMware)',
    tags: ['+47% AI seg. est.', 'Custom AI', 'Dividend growth'] },
  { key: 'mu', tick: 'MU', name: 'Micron Technology', cat: 'AI · HBM Memory', color: '#ea580c',
    thesis: 'AI memory chips (HBM) — สำคัญมากสำหรับ AI training และ inference · Morgan Stanley เลือกเป็น top pick · คาด EPS growth +48%/ปี (consensus est.)',
    tags: ['+48% EPS est.', 'HBM', 'MS top pick'] },
  { key: 'msft', tick: 'MSFT', name: 'Microsoft', cat: 'Cloud · AI', color: '#0078d4',
    thesis: 'Azure +33% YoY · Copilot AI integration ทั่วทุกผลิตภัณฑ์ · OpenAI partnership · Enterprise AI adoption เพิ่งเริ่ม · Recurring revenue มั่นคง',
    tags: ['Azure +33%', 'OpenAI', 'Stable dividend'] },
  { key: 'alab', tick: 'ALAB', name: 'Astera Labs', cat: 'AI · Connectivity', color: '#c026d3',
    thesis: 'Under-the-radar AI connectivity — ทำ PCIe switch, CXL controller ที่จำเป็นสำหรับ AI data center · ยังไม่ crowded · High growth potential',
    tags: ['Hidden gem', 'AI connectivity', 'High R/R'] },
  { key: 'amzn', tick: 'AMZN', name: 'Amazon.com', cat: 'Cloud · E-commerce', color: '#f59e0b',
    thesis: 'AWS ยังเติบโต 2 หลัก/ปี + AI Bedrock platform · E-commerce profitability สูงขึ้น · Advertising revenue เพิ่ง unlock เต็มที่',
    tags: ['AWS #1', 'AI Bedrock', 'Ads upside'] },
];

/* ──────────────────────────────────────────────
   SVG helpers
   ────────────────────────────────────────────── */
function logoSVG(mark) {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><text x="50" y="78" text-anchor="middle" font-size="86" font-weight="800" fill="currentColor" font-family="'Plus Jakarta Sans', system-ui, sans-serif" letter-spacing="-3">${mark}</text></svg>`;
}

function polarToCart(r, deg) {
  // 0deg = top (north), clockwise
  const rad = (deg - 90) * Math.PI / 180;
  return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
}

function arcPath(startDeg, endDeg, r = 50, innerR = 0) {
  const s = polarToCart(r, startDeg);
  const e = polarToCart(r, endDeg);
  const largeArc = (endDeg - startDeg) > 180 ? 1 : 0;
  if (innerR === 0) {
    return `M 0 0 L ${s.x.toFixed(3)} ${s.y.toFixed(3)} A ${r} ${r} 0 ${largeArc} 1 ${e.x.toFixed(3)} ${e.y.toFixed(3)} Z`;
  }
  const si = polarToCart(innerR, startDeg);
  const ei = polarToCart(innerR, endDeg);
  return `M ${s.x.toFixed(3)} ${s.y.toFixed(3)} A ${r} ${r} 0 ${largeArc} 1 ${e.x.toFixed(3)} ${e.y.toFixed(3)} L ${ei.x.toFixed(3)} ${ei.y.toFixed(3)} A ${innerR} ${innerR} 0 ${largeArc} 0 ${si.x.toFixed(3)} ${si.y.toFixed(3)} Z`;
}

/* ──────────────────────────────────────────────
   Render pie chart
   ────────────────────────────────────────────── */
function renderPie() {
  const slicesG = document.getElementById('slices');
  const labelsG = document.getElementById('pie-labels');
  let cursor = 0;
  let slicesHTML = '';
  let labelsHTML = '';

  PIE_ORDER.forEach(key => {
    const s = STOCKS[key];
    const sweep = s.alloc * 3.6;
    const start = cursor;
    const end   = cursor + sweep;
    const path  = arcPath(start, end, 50);

    slicesHTML += `<g class="pie-slice" data-key="${key}">
      <path d="${path}" fill="${s.color}" />
    </g>`;

    // Stack ticker on TOP, percent on BOTTOM at each slice centroid (r=35)
    const midDeg = (start + end) / 2;
    const centroid = polarToCart(35, midDeg);

    // Always use the full ticker
    labelsHTML += `
      <text class="pie-label-tick" x="${centroid.x.toFixed(2)}" y="${(centroid.y - 1.4).toFixed(2)}">${s.name}</text>
      <text class="pie-label-pct"  x="${centroid.x.toFixed(2)}" y="${(centroid.y + 4.2).toFixed(2)}">${s.alloc.toFixed(1)}%</text>
    `;

    cursor = end;
  });

  slicesG.innerHTML = slicesHTML;
  labelsG.innerHTML = labelsHTML;

  // Slice click handlers
  document.querySelectorAll('.pie-slice').forEach(el => {
    el.addEventListener('click', () => focusStock(el.dataset.key));
  });
}

/* ──────────────────────────────────────────────
   Render info zones (4 around the pie)
   ────────────────────────────────────────────── */
function renderZones() {
  document.querySelectorAll('.zone').forEach(z => {
    const s = STOCKS[z.dataset.key];
    if (!s) return;
    z.innerHTML = `
      <div class="z-header">
        <div class="z-tick">${s.name}</div>
        <div class="z-alloc mono">${s.alloc.toFixed(1)}%</div>
      </div>
      <div class="z-name">${s.full}</div>

      <div class="z-metrics">
        <div class="z-metric">
          <div class="z-m-label">ถือ</div>
          <div class="z-m-val">${s.holdValue}</div>
        </div>
        <div class="z-metric">
          <div class="z-m-label">P/L</div>
          <div class="z-m-val ${s.changeDir}">${s.change}</div>
        </div>
      </div>

      <div class="z-levels">
        ${s.levels.map(l => `
          <div class="z-level">
            <div class="z-l-tag">${l.tag}</div>
            <div class="z-l-val">${l.val}</div>
          </div>
        `).join('')}
      </div>

      <div class="z-event">
        <span class="z-e-date mono">${s.nextEvent.day} ${s.nextEvent.mon}</span>
        <span class="z-e-text">${s.nextEvent.label}</span>
      </div>

      <div class="z-cta">
        <span>คลิกเพื่อดูรายละเอียด</span>
        <span class="z-cta-arrow">→</span>
      </div>
    `;
    z.addEventListener('click', () => focusStock(z.dataset.key));
  });
}

/* ──────────────────────────────────────────────
   Focus disk + detail panel
   ────────────────────────────────────────────── */
function focusStock(key) {
  const s = STOCKS[key];
  if (!s) return;

  // Set focus color
  document.body.style.setProperty('--focus-color', s.color);
  document.body.setAttribute('data-view', 'detail');

  // Focus disk
  document.getElementById('fd-logo').innerHTML = logoSVG(s.mark);
  document.getElementById('fd-tick').textContent = s.name;
  document.getElementById('fd-pct').textContent  = s.alloc.toFixed(1) + '%';
  const pl = document.getElementById('fd-pl');
  pl.textContent = `${s.changeDir === 'up' ? '▲' : '▼'} ${s.change}`;

  // Detail head
  document.getElementById('dh-name').textContent     = s.name;
  document.getElementById('dh-fullname').textContent = s.full;
  document.getElementById('dh-price').textContent    = s.price;
  const ch = document.getElementById('dh-change');
  ch.textContent = `${s.change} · ${s.changeUSD}`;
  ch.className = 'dh-change mono ' + s.changeDir;

  // Technical
  document.getElementById('dp-tech').innerHTML = `
    <div class="levels-mini">
      ${s.levels.map(l => `
        <div class="lev-mini ${l.cls}">
          <div class="lev-mini-tag">${l.tag}</div>
          <div class="lev-mini-val">${l.val}</div>
        </div>
      `).join('')}
    </div>
    <div class="sig-mini">
      ${s.signals.map(sig => `
        <div class="sig-mini-row">
          <div class="sig-mini-label">${sig.label}</div>
          <div class="sig-mini-track"><div class="sig-mini-fill" data-val="${sig.value}" data-kind="${sig.kind}" style="width:0%;"></div></div>
          <div class="sig-mini-val ${sig.kind}">${sig.text}</div>
        </div>
      `).join('')}
    </div>
  `;
  // Animate fills after a tick
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll('#dp-tech .sig-mini-fill').forEach(f => {
        const kind = f.dataset.kind;
        const color = kind === 'green' ? 'var(--up)' : kind === 'amber' ? 'var(--warn)' : kind === 'red' ? 'var(--down)' : s.color;
        f.style.background = color;
        f.style.width = f.dataset.val + '%';
      });
    }, 500);
  });

  // News
  document.getElementById('dp-news').innerHTML = `
    <div class="news-mini">
      ${s.news.map(n => `
        <div class="news-mini-row ${n.kind}">
          <div class="news-mini-tag">${n.tag}</div>
          <div class="news-mini-text">${n.text}</div>
        </div>
      `).join('')}
    </div>
  `;

  // Plan
  document.getElementById('dp-plan').innerHTML = `
    <div class="plan-mini">
      ${s.plan.map(p => `
        <div class="plan-mini-row ${p.kind}">
          <div class="plan-label">${p.label}</div>
          <div class="plan-val">${p.val}</div>
        </div>
      `).join('')}
    </div>
    <div class="plan-note-mini">${s.planNote}</div>
  `;

  // Events
  document.getElementById('dp-events').innerHTML = `
    <div class="events-mini">
      ${s.events.map(ev => `
        <div class="ev-mini-row ${ev.urgent ? 'urgent' : ''}">
          <div class="ev-mini-date">
            <div class="ev-mini-day">${ev.day}</div>
            <div class="ev-mini-month">${ev.mon}</div>
          </div>
          <div>
            <div class="ev-mini-title">${ev.title}</div>
            <div class="ev-mini-desc">${ev.desc}</div>
          </div>
          <div class="ev-mini-pill ${ev.urgent ? 'urgent' : ''}">${ev.pill}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function backToGrid() {
  document.body.setAttribute('data-view', 'grid');
}

/* ──────────────────────────────────────────────
   Recommendations
   ────────────────────────────────────────────── */
function renderRecs() {
  const grid = document.getElementById('recs-grid');
  grid.innerHTML = RECS.map(r => `
    <div class="rec-card" data-key="${r.key}" style="--rc:${r.color};">
      <div class="rec-head">
        <div class="rec-tick">${r.tick}</div>
        <div class="rec-cat">${r.cat}</div>
      </div>
      <div class="rec-name">${r.name}</div>
      <div class="rec-thesis">${r.thesis}</div>
      <div class="rec-tags">
        ${r.tags.map(t => `<span class="rec-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.rec-card').forEach(card => {
    card.addEventListener('click', () => openRecDetail(card.dataset.key));
  });
}

function openRecDetail(key) {
  const r = RECS.find(x => x.key === key);
  if (!r) return;
  const modal = document.getElementById('rec-detail');
  const body  = document.getElementById('rec-detail-body');
  body.innerHTML = `
    <div class="rdc-tick" style="color:${r.color};">${r.tick}</div>
    <div class="rdc-name">${r.name} · ${r.cat}</div>
    <div class="rdc-thesis">${r.thesis}</div>
    <div class="rdc-tags">
      ${r.tags.map(t => `<span class="rdc-tag">${t}</span>`).join('')}
    </div>
  `;
  modal.style.setProperty('--rc', r.color);
  modal.classList.add('is-open');
}

function closeRecDetail() {
  document.getElementById('rec-detail').classList.remove('is-open');
}

/* ──────────────────────────────────────────────
   Wire up
   ────────────────────────────────────────────── */
renderPie();
renderZones();
renderRecs();

document.getElementById('btn-back').addEventListener('click', backToGrid);
document.getElementById('btn-recs').addEventListener('click', () => {
  const v = document.body.getAttribute('data-view');
  document.body.setAttribute('data-view', v === 'recs' ? 'grid' : 'recs');
});
document.getElementById('rec-detail-close').addEventListener('click', closeRecDetail);
document.getElementById('rec-detail').addEventListener('click', (e) => {
  if (e.target.id === 'rec-detail') closeRecDetail();
});

// Esc to go back
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const modal = document.getElementById('rec-detail');
  if (modal.classList.contains('is-open')) { closeRecDetail(); return; }
  const v = document.body.getAttribute('data-view');
  if (v === 'detail' || v === 'recs') backToGrid();
});

// Update topbar button label
function updateBackBtn() {
  const v = document.body.getAttribute('data-view');
  const back = document.getElementById('btn-back');
  back.style.display = (v === 'detail' || v === 'recs') ? 'inline-flex' : 'none';
  const recsBtn = document.getElementById('btn-recs');
  recsBtn.textContent = v === 'recs' ? '× ปิด' : '⭐ หุ้นแนะนำ';
}
const observer = new MutationObserver(updateBackBtn);
observer.observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
updateBackBtn();

/* ──────────────────────────────────────────────
   COLOR PALETTE for auto-assigning new tickers
   ────────────────────────────────────────────── */
const COLOR_PALETTE = [
  { color: '#3b82f6', deep: '#1e3a8a' }, // blue
  { color: '#22c55e', deep: '#14532d' }, // green
  { color: '#a855f7', deep: '#5b21b6' }, // purple
  { color: '#84cc16', deep: '#3f6212' }, // lime
  { color: '#f97316', deep: '#9a3412' }, // orange
  { color: '#06b6d4', deep: '#155e75' }, // cyan
  { color: '#ec4899', deep: '#9f1239' }, // pink
  { color: '#eab308', deep: '#854d0e' }, // yellow
  { color: '#ef4444', deep: '#7f1d1d' }, // red
  { color: '#14b8a6', deep: '#134e4a' }, // teal
  { color: '#8b5cf6', deep: '#4c1d95' }, // violet
  { color: '#f43f5e', deep: '#881337' }, // rose
];

/* ──────────────────────────────────────────────
   Apply dynamic conic-gradient to body
   ────────────────────────────────────────────── */
/* Darken a hex color by mixing it with black (factor 0..1) */
function darken(hex, amount = 0.55) {
  const m = /^#?([a-f0-9]{6})$/i.exec(hex);
  if (!m) return hex;
  const num = parseInt(m[1], 16);
  const r = Math.round(((num >> 16) & 255) * (1 - amount));
  const g = Math.round(((num >> 8) & 255)  * (1 - amount));
  const b = Math.round((num & 255)         * (1 - amount));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function applyBodyGradient() {
  let cursor = 0;
  const stops = [];
  PIE_ORDER.forEach(key => {
    const s = STOCKS[key];
    if (!s) return;
    const sweep = s.alloc * 3.6;
    const deep = s.colorDeep || (s.color ? darken(s.color, 0.55) : '#1e3a8a');
    stops.push(`${deep} ${cursor.toFixed(2)}deg`);
    cursor += sweep;
    stops.push(`${deep} ${cursor.toFixed(2)}deg`);
  });
  document.body.style.background =
    `conic-gradient(from 0deg at 50% 50%, ${stops.join(', ')}), #0b0c10`;
}

/* ──────────────────────────────────────────────
   Position dynamically-added zones around the pie
   (Used after a new upload; original 4-stock layout
   uses hardcoded CSS classes and is left alone.)
   ────────────────────────────────────────────── */
function positionDynamicZones() {
  const board = document.getElementById('board');
  if (!board) return;
  const w = board.offsetWidth;
  const h = board.offsetHeight;
  const pieCx = w / 2;
  const pieCy = h / 2 - 30;

  const zoneH = 190, zoneW = 260, pad = 14;
  const zHalf = zoneH / 2, zwHalf = zoneW / 2;

  // 1) compute mid-angles
  const items = [];
  let cursor = 0;
  PIE_ORDER.forEach(key => {
    const s = STOCKS[key];
    if (!s) return;
    const sweep = s.alloc * 3.6;
    items.push({ key, deg: cursor + sweep / 2 });
    cursor += sweep;
  });

  // 2) angular spreading — keep zones at least minGap apart
  const minGap = Math.min(60, 360 / items.length * 0.85);
  for (let iter = 0; iter < 8; iter++) {
    for (let i = 0; i < items.length; i++) {
      const j = (i + 1) % items.length;
      let gap = items[j].deg - items[i].deg;
      while (gap < 0)   gap += 360;
      while (gap >= 360) gap -= 360;
      if (gap < minGap) {
        const push = (minGap - gap) / 2;
        items[i].deg = (items[i].deg - push + 360) % 360;
        items[j].deg = (items[j].deg + push) % 360;
      }
    }
  }

  // 3) place each zone at constant orbital distance
  const availTop = pieCy - zHalf - pad;
  const availBot = h - pieCy - zHalf - pad;
  const availL   = pieCx - zwHalf - pad;
  const availR   = w - pieCx - zwHalf - pad;
  const distance = Math.max(180, Math.min(availTop, availBot, availL, availR));

  items.forEach(({ key, deg }) => {
    const zone = document.querySelector(`.zone[data-key="${key}"]`);
    if (!zone) return;

    const rad = (deg - 90) * Math.PI / 180;
    let cx = pieCx + distance * Math.cos(rad);
    let cy = pieCy + distance * Math.sin(rad);

    cx = Math.max(zwHalf + pad, Math.min(cx, w - zwHalf - pad));
    cy = Math.max(zHalf + pad, Math.min(cy, h - zHalf - pad));

    zone.style.left = cx + 'px';
    zone.style.top  = cy + 'px';
    zone.style.transform = 'translate(-50%, -50%)';

    const off = cx - pieCx;
    if (Math.abs(off) > 90) {
      zone.style.textAlign = off > 0 ? 'right' : 'left';
    } else {
      zone.style.textAlign = 'center';
    }
  });

  // resize pie to fit comfortably inside the orbital ring
  const pieR = Math.max(100, distance - zHalf - 18);
  const pieWrap = document.getElementById('pie-wrap');
  const pieSvg  = pieWrap?.querySelector('.pie-svg');
  if (pieSvg) pieSvg.style.width = (pieR * 2) + 'px';
}

/* ──────────────────────────────────────────────
   Apply a new portfolio (from screenshot or manual)
   Replaces STOCKS data, regenerates DOM, repositions.
   ────────────────────────────────────────────── */
function applyPortfolio(parsedStocks) {
  if (!Array.isArray(parsedStocks) || parsedStocks.length === 0) {
    throw new Error('No stocks found in portfolio.');
  }

  // Normalize percentages so they sum to 100
  let total = parsedStocks.reduce((sum, s) => sum + (Number(s.allocation) || 0), 0);
  if (total <= 0) total = 100; // fallback so we don't divide by zero

  // Build new STOCKS object
  const newStocks = {};
  const newOrder  = [];
  parsedStocks.forEach((s, i) => {
    const ticker = String(s.ticker || `STOCK${i+1}`).toUpperCase();
    const key = ticker.toLowerCase().replace(/[^a-z0-9]/g, '') || `s${i}`;
    const palette = COLOR_PALETTE[i % COLOR_PALETTE.length];
    const alloc = (Number(s.allocation) || 0) / total * 100;
    const changePct = Number(s.changePercent) || 0;
    const changeUSD = Number(s.changeUSD) || 0;
    const dir = changePct >= 0 ? 'up' : 'down';
    const fmtPct = (changePct >= 0 ? '+' : '') + changePct.toFixed(2) + '%';
    const fmtUSD = (changeUSD >= 0 ? '+$' : '−$') + Math.abs(changeUSD).toFixed(2);
    const fmtVal = '$' + (Number(s.holdingValue) || 0).toFixed(2);

    newStocks[key] = {
      mark: ticker.charAt(0),
      name: ticker,
      full: s.fullName || ticker,
      badge: s.exchange || 'STOCK',
      exchange: s.exchange || '',
      color: palette.color,
      colorDeep: palette.deep,
      alloc: Math.round(alloc * 10) / 10,
      holdValue: fmtVal,
      price: s.currentPrice ? '$' + Number(s.currentPrice).toFixed(2) : fmtVal,
      change: fmtPct,
      changeUSD: fmtUSD,
      changeDir: dir,
      todayChange: '',
      todayDir: dir,
      nextEvent: { day: '?', mon: '—', label: 'อัปเดตจาก screenshot · กรุณาเพิ่มข้อมูลเพิ่มเติม' },
      levels: [
        { tag: 'แนวรับ',   cls: 'support', val: '—' },
        { tag: 'ปัจจุบัน', cls: 'current', val: s.currentPrice ? '$' + Number(s.currentPrice).toFixed(2) : '—' },
        { tag: 'แนวต้าน', cls: 'resist',  val: '—' },
      ],
      signals: [
        { label: 'Allocation', value: Math.min(100, alloc * 2), text: alloc.toFixed(1) + '%', kind: 'green' },
        { label: 'P/L',        value: Math.min(100, Math.abs(changePct) * 2), text: fmtPct, kind: dir === 'up' ? 'green' : 'red' },
      ],
      news: [
        { kind: 'info', tag: 'อัปโหลด', text: 'ข้อมูลจาก screenshot · เพิ่มข่าวและบทวิเคราะห์ได้ใน STOCKS object' },
      ],
      plan: [
        { kind: 'add',  label: 'สัดส่วน', val: alloc.toFixed(1) + '%' },
      ],
      planNote: '<strong>หุ้น ' + ticker + '</strong> ถูกอ่านจาก screenshot โดยอัตโนมัติ — กรุณาเพิ่ม trade plan ใน <code>STOCKS.' + key + '.plan</code>',
      events: [],
    };
    newOrder.push(key);
  });

  // Replace globals
  Object.keys(STOCKS).forEach(k => delete STOCKS[k]);
  Object.assign(STOCKS, newStocks);
  PIE_ORDER.length = 0;
  PIE_ORDER.push(...newOrder);

  // Regenerate zone DOM (drop the hardcoded zone-* classes)
  const container = document.getElementById('zones-container');
  if (container) {
    container.innerHTML = PIE_ORDER.map(k => `<div class="zone" data-key="${k}"></div>`).join('');
  }

  // Re-render
  renderPie();
  renderZones();
  applyBodyGradient();
  positionDynamicZones();

  // Update top-bar KPI
  const totalVal = parsedStocks.reduce((sum, s) => sum + (Number(s.holdingValue) || 0), 0);
  const totalPL  = parsedStocks.reduce((sum, s) => sum + (Number(s.changeUSD) || 0), 0);
  const totalKpi = document.querySelector('.topbar-meta .kpi-mini:nth-of-type(1) .kpi-val');
  const plKpi    = document.querySelector('.topbar-meta .kpi-mini:nth-of-type(2) .kpi-val');
  if (totalKpi) totalKpi.textContent = '$' + totalVal.toFixed(2);
  if (plKpi) {
    const plPct = totalVal > 0 ? (totalPL / (totalVal - totalPL) * 100) : 0;
    plKpi.textContent = (plPct >= 0 ? '+' : '') + plPct.toFixed(2) + '%';
    plKpi.className = 'kpi-val mono ' + (plPct >= 0 ? 'up' : 'down');
  }
  const pieCenterVal = document.querySelector('.pc-val');
  if (pieCenterVal) pieCenterVal.textContent = '$' + Math.round(totalVal).toLocaleString();
}

/* ──────────────────────────────────────────────
   Toast feedback
   ────────────────────────────────────────────── */
function showToast(state, title, sub, autoHideMs) {
  const toast = document.getElementById('upload-toast');
  if (!toast) return;
  toast.setAttribute('data-state', state);
  if (title !== undefined) document.getElementById('toast-title').textContent = title;
  if (sub !== undefined)   document.getElementById('toast-sub').textContent   = sub;
  if (autoHideMs) {
    setTimeout(() => toast.setAttribute('data-state', 'hidden'), autoHideMs);
  }
}

/* ──────────────────────────────────────────────
   Anthropic API wrapper (works in any browser)
   ────────────────────────────────────────────── */
function getApiKey() {
  return localStorage.getItem('stockme_api_key') || '';
}

async function callClaude(messages) {
  const key = getApiKey();
  if (!key) throw new Error('ยังไม่ได้ตั้ง API Key — กดปุ่ม 🔑 เพื่อใส่ key');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 2048,
      messages,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Anthropic API error ${res.status}`);
  }
  const data = await res.json();
  return data.content[0].text;
}

/* ──────────────────────────────────────────────
   Handle uploaded screenshot via Claude vision
   ────────────────────────────────────────────── */
async function handleScreenshot(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('error', 'ไฟล์ไม่รองรับ', 'กรุณาเลือกไฟล์รูปภาพ (PNG, JPG)', 4000);
    return;
  }
  if (!getApiKey()) {
    showToast('error', 'ยังไม่มี API Key', 'กดปุ่ม 🔑 เพื่อใส่ Anthropic API Key ก่อนใช้งาน', 5000);
    return;
  }
  showToast('loading', 'กำลังวิเคราะห์ screenshot…', 'Claude AI กำลังอ่านข้อมูลหุ้น');

  try {
    // Read as base64
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload  = () => resolve(reader.result.split(',')[1]);
      reader.onerror = () => reject(new Error('อ่านไฟล์ไม่ได้'));
      reader.readAsDataURL(file);
    });

    const prompt = `You are analyzing a screenshot from the Dime investment app (a Thai stock-trading app) showing a user's portfolio of US/Thai stocks.

Extract EVERY stock holding visible. Read carefully — tickers, allocation percentages, holding values, and P/L if shown.

Return ONLY a valid JSON object — no markdown fences, no commentary, no explanation — in this exact shape:

{
  "stocks": [
    {
      "ticker": "GOOGL",
      "fullName": "Alphabet Inc.",
      "exchange": "NASDAQ",
      "allocation": 39.8,
      "holdingValue": 818.58,
      "currentPrice": 408.00,
      "changePercent": 32.53,
      "changeUSD": 200.93
    }
  ]
}

Rules:
- allocation is the % of total portfolio (0-100), as a number not a string
- holdingValue is the USD value held (positive number)
- changePercent is the gain/loss percent, signed (positive for gain, negative for loss)
- changeUSD is the gain/loss in USD, signed
- If a field is not visible, omit it or use 0
- Return only valid JSON, parseable by JSON.parse()`;

    const response = await callClaude([{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: file.type, data: base64 } },
        { type: 'text', text: prompt },
      ],
    }]);

    // Strip any markdown fences, locate the JSON block
    const cleaned = String(response).replace(/```json|```/g, '').trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('ไม่พบ JSON ใน response');
    const parsed = JSON.parse(match[0]);
    if (!parsed.stocks || !parsed.stocks.length) {
      throw new Error('ไม่พบข้อมูลหุ้นใน screenshot');
    }

    applyPortfolio(parsed.stocks);
    showToast('success', `อัปเดต ${parsed.stocks.length} หุ้นเรียบร้อย`, parsed.stocks.map(s => s.ticker).join(' · '), 4000);
  } catch (err) {
    console.error(err);
    showToast('error', 'วิเคราะห์ screenshot ไม่ได้', err.message || 'ลองอีกครั้ง', 6000);
  }
}

/* ──────────────────────────────────────────────
   Wire up upload UI
   ────────────────────────────────────────────── */
const uploadBtn   = document.getElementById('btn-upload');
const fileInput   = document.getElementById('screenshot-input');
const toastClose  = document.getElementById('toast-close');

if (uploadBtn && fileInput) {
  uploadBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) handleScreenshot(f);
    e.target.value = '';
  });
}
if (toastClose) {
  toastClose.addEventListener('click', () =>
    document.getElementById('upload-toast').setAttribute('data-state', 'hidden')
  );
}

// Drag-and-drop anywhere on the page
['dragenter', 'dragover'].forEach(ev =>
  window.addEventListener(ev, (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; })
);
window.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = e.dataTransfer.files && e.dataTransfer.files[0];
  if (f) handleScreenshot(f);
});

// Reflow zones on resize after dynamic upload
window.addEventListener('resize', () => {
  const anyDynamic = document.querySelector('.zone[style*="left:"]');
  if (anyDynamic) positionDynamicZones();
});

/* ──────────────────────────────────────────────
   Refresh stock data via Claude (technical + news + recs)
   ────────────────────────────────────────────── */
/* ──────────────────────────────────────────────
   Real-time price via Yahoo Finance + CORS proxy
   Falls back gracefully if both proxies fail.
   ────────────────────────────────────────────── */
async function fetchRealPrice(ticker) {
  const yfUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&range=1d`;
  const proxies = [
    `https://corsproxy.io/?${encodeURIComponent(yfUrl)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(yfUrl)}`,
  ];
  for (const url of proxies) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) continue;
      const data = await res.json();
      const meta = data?.chart?.result?.[0]?.meta;
      if (!meta?.regularMarketPrice) continue;
      const price = meta.regularMarketPrice;
      const prev  = meta.previousClose || meta.chartPreviousClose || price;
      const chg   = price - prev;
      const chgPct = prev ? (chg / prev) * 100 : 0;
      return {
        price:       '$' + price.toFixed(2),
        todayChange: (chgPct >= 0 ? '+' : '') + chgPct.toFixed(2) + '%',
        todayDir:    chgPct >= 0 ? 'up' : 'down',
      };
    } catch { /* try next proxy */ }
  }
  return null; // real price unavailable — Claude will estimate
}

async function refreshOneStock(key, liveData = null) {
  const s = STOCKS[key];
  if (!s) return null;
  const today = new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
  const livePriceNote = liveData
    ? `\nLIVE MARKET DATA (fetched right now from Yahoo Finance): price = ${liveData.price}, today's change = ${liveData.todayChange}.\nYou MUST use ${liveData.price} as the "price" field and as levels[1] (ปัจจุบัน) value. Set support/resistance levels relative to this real price.`
    : '';
  const prompt =
`You are a stock analyst. Provide technical & fundamental snapshot for ${s.name} (${s.full}) as of ${today}.${livePriceNote}

Return ONLY a valid JSON object (no markdown fences, no commentary) with this exact shape:
{
  "price": "$XXX.XX",
  "change": "+X.XX% or -X.XX%",
  "changeUSD": "+$XX.XX or -$XX.XX",
  "changeDir": "up or down",
  "todayChange": "+X.XX%",
  "todayDir": "up or down",
  "levels": [
    { "tag": "แนวรับ",   "cls": "support", "val": "$..." },
    { "tag": "ปัจจุบัน", "cls": "current", "val": "$..." },
    { "tag": "แนวต้าน", "cls": "resist",  "val": "$..." }
  ],
  "signals": [
    { "label": "RSI (14)",  "value": 60, "text": "60 · neutral", "kind": "amber" },
    { "label": "MACD",       "value": 75, "text": "Buy ↑",         "kind": "green" },
    { "label": "Trend",      "value": 80, "text": "Strong up",     "kind": "green" }
  ],
  "news": [
    { "kind": "bull", "tag": "Tag", "text": "Thai-language news headline ~15-25 words" },
    { "kind": "info", "tag": "Tag", "text": "..." },
    { "kind": "bull", "tag": "Tag", "text": "..." }
  ],
  "plan": [
    { "kind": "buy",  "label": "ราคาซื้อ",     "val": "$X–Y" },
    { "kind": "add",  "label": "เพิ่มที่",     "val": "$X–Y" },
    { "kind": "sell", "label": "ราคาขาย (TP)", "val": "$X–Y" }
  ],
  "planNote": "<strong>Strategy:</strong> Thai-language trade plan note ~20-30 words",
  "events": [
    { "day": "DD", "mon": "ม.ค.", "title": "Earnings Q?", "desc": "Thai desc", "pill": "X วัน" }
  ],
  "nextEvent": { "day": "DD", "mon": "ม.ค.", "label": "Next event Thai label" }
}

Rules:
- Use Thai language for tags, news, plan labels, descriptions
- Thai month abbreviations: ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.
- news[].kind: "bull" | "bear" | "info" | "warn"
- plan[].kind: "buy" | "add" | "sell"
- signal kind: "green" | "amber" | "red"
- signal value: 0-100 number
- todayChange: today's price change % with sign, e.g. "+1.4%" or "-2.1%"
- todayDir: "up" if todayChange positive, "down" if negative
- Provide 3 news items, 3 plan rows, 1-2 events`;

  const response = await callClaude([{ role: 'user', content: prompt }]);
  const cleaned = String(response).replace(/```json|```/g, '').trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return JSON.parse(match[0]); }
  catch { return null; }
}

async function refreshRecs() {
  const existing = Object.values(STOCKS).map(s => s.name).join(', ');
  const today = new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
  const prompt =
`As of ${today}, suggest 6 currently-attractive US growth stocks for a long-term (10-year) portfolio.
Do NOT recommend any of these (already held): ${existing}.

Return ONLY a valid JSON array (no markdown, no commentary) with this shape:
[
  {
    "key": "lowercase-ticker",
    "tick": "TICKER",
    "name": "Full company name",
    "cat": "Sector · Theme (English ok)",
    "color": "#hexcode",
    "thesis": "Thai-language thesis 30-50 words explaining why this is a strong long-term growth pick. Mention specifics like revenue growth, AI/cloud/biotech/etc.",
    "tags": ["Short tag 1", "Short tag 2", "Short tag 3"]
  }
]

Rules:
- 6 entries
- key is lowercase ticker
- thesis is in Thai
- tags can be Thai or English, 2-4 words each
- color: distinct hex per entry, use varied tones (cyan, indigo, orange, magenta, amber, teal)
- Focus on different sectors (AI semis, cloud, biotech, fintech, energy transition, robotics, etc)`;

  const response = await callClaude([{ role: 'user', content: prompt }]);
  const cleaned = String(response).replace(/```json|```/g, '').trim();
  const match = cleaned.match(/\[[\s\S]*\]/);
  if (!match) return null;
  try { return JSON.parse(match[0]); }
  catch { return null; }
}

async function refreshAllData() {
  const keys = Object.keys(STOCKS);
  if (keys.length === 0) {
    showToast('error', 'ไม่มีหุ้นในพอร์ต', 'อัปโหลด screenshot เพื่อเริ่มต้น', 4000);
    return;
  }
  if (!getApiKey()) {
    showToast('error', 'ยังไม่มี API Key', 'กดปุ่ม 🔑 เพื่อใส่ Anthropic API Key ก่อนอัปเดต', 5000);
    return;
  }

  showToast('loading', 'กำลังอัปเดตข้อมูล…', `ดึงราคาจริง Yahoo Finance → วิเคราะห์ด้วย Claude AI`);

  const refreshBtn = document.getElementById('btn-refresh');
  if (refreshBtn) refreshBtn.disabled = true;

  try {
    // Per stock: fetch real price first → Claude analysis with real price context → merge
    // All stocks run in parallel; within each stock, price fetch then Claude are sequential
    const stockPromises = keys.map(async k => {
      const liveData = await fetchRealPrice(STOCKS[k].name);
      const claudeUpdate = await refreshOneStock(k, liveData);
      // Real price always overrides Claude's price guess
      if (claudeUpdate && liveData) {
        // Also fix the ปัจจุบัน level to match real price, in case Claude missed it
        if (claudeUpdate.levels) {
          const cur = claudeUpdate.levels.find(l => l.cls === 'current');
          if (cur) cur.val = liveData.price;
        }
        return { ...claudeUpdate, ...liveData };
      }
      return claudeUpdate || liveData;
    });
    const recsPromise = refreshRecs();
    const results = await Promise.all([...stockPromises, recsPromise]);

    // Merge stock updates
    let updated = 0;
    keys.forEach((k, i) => {
      const update = results[i];
      if (update && typeof update === 'object') {
        Object.assign(STOCKS[k], update);
        updated++;
      }
    });

    // Update recs
    const newRecs = results[results.length - 1];
    let recsCount = 0;
    if (Array.isArray(newRecs) && newRecs.length > 0) {
      RECS.length = 0;
      RECS.push(...newRecs);
      recsCount = newRecs.length;
    }

    // Re-render everything
    renderPie();
    renderZones();
    applyBodyGradient();
    renderRecs();
    if (document.querySelector('.zone[style*="left:"]')) positionDynamicZones();

    // Update "Today" KPI in topbar (weighted average of todayChange across holdings)
    const todayKpi = document.querySelector('.topbar-meta .kpi-mini:nth-of-type(3) .kpi-val');
    if (todayKpi) {
      let weightedToday = 0;
      PIE_ORDER.forEach(k => {
        const s = STOCKS[k];
        if (!s || !s.todayChange) return;
        const pct = parseFloat(String(s.todayChange).replace('−', '-').replace('+', '').replace('%', '')) || 0;
        weightedToday += (s.alloc / 100) * pct;
      });
      todayKpi.textContent = (weightedToday >= 0 ? '+' : '') + weightedToday.toFixed(2) + '%';
      todayKpi.className = 'kpi-val mono ' + (weightedToday >= 0 ? 'up' : 'down');
    }

    showToast(
      'success',
      `อัปเดต ${updated}/${keys.length} หุ้น เรียบร้อย`,
      `+ หุ้นแนะนำใหม่ ${recsCount} ตัว · Today อัปเดตแล้ว · Total/P/L ต้องอัปโหลด screenshot ใหม่`,
      6000
    );
  } catch (err) {
    console.error(err);
    showToast('error', 'อัปเดตไม่สำเร็จ', err.message || 'ลองอีกครั้ง', 5000);
  } finally {
    if (refreshBtn) refreshBtn.disabled = false;
  }
}

const refreshBtn = document.getElementById('btn-refresh');
if (refreshBtn) refreshBtn.addEventListener('click', refreshAllData);

/* ──────────────────────────────────────────────
   API Key Modal
   ────────────────────────────────────────────── */
function updateKeyIndicator() {
  const btn = document.getElementById('btn-apikey');
  if (!btn) return;
  const hasKey = !!getApiKey();
  btn.style.color = hasKey ? 'var(--up)' : '';
  btn.title = hasKey ? 'API Key ตั้งแล้ว ✓ · กดเพื่อเปลี่ยน' : 'ตั้ง Anthropic API Key';
}

const apikeyModal = document.getElementById('apikey-modal');
const apikeyInput = document.getElementById('apikey-input');

document.getElementById('btn-apikey').addEventListener('click', () => {
  apikeyInput.value = getApiKey();
  apikeyModal.classList.add('is-open');
  setTimeout(() => apikeyInput.focus(), 120);
});
document.getElementById('apikey-close').addEventListener('click', () =>
  apikeyModal.classList.remove('is-open')
);
document.getElementById('apikey-save').addEventListener('click', () => {
  const val = apikeyInput.value.trim();
  if (!val) return;
  localStorage.setItem('stockme_api_key', val);
  apikeyModal.classList.remove('is-open');
  showToast('success', 'บันทึก API Key แล้ว', 'พร้อมใช้งานปุ่ม อัปเดต และ อัปโหลด', 3000);
  updateKeyIndicator();
});
document.getElementById('apikey-clear').addEventListener('click', () => {
  localStorage.removeItem('stockme_api_key');
  apikeyInput.value = '';
  updateKeyIndicator();
});
apikeyModal.addEventListener('click', (e) => {
  if (e.target === apikeyModal) apikeyModal.classList.remove('is-open');
});
apikeyInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('apikey-save').click();
});

updateKeyIndicator();
