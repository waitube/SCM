/* ============================================================
   susi-ui.js — 와이튜브 수시매칭 v2 화면
   ============================================================ */
(function () {
  const S = window.SajuCore, W = window.WaitubeSusi, $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ELC = { 목: 'var(--mok)', 화: 'var(--hwa)', 토: 'var(--to)', 금: 'var(--geum)', 수: 'var(--su)' };
  const BANDC = { 극상향: 'var(--b-up)', 상향: 'var(--b-up)', 소신: 'var(--b-so)', 적정: 'var(--b-fit)', 안정: 'var(--b-safe)', 하향: 'var(--b-down)' };
  const SLOTC = { 상향: 'var(--b-up)', 소신: 'var(--b-so)', 적정: 'var(--b-fit)', 안정: 'var(--b-safe)' };
  let state = null;

  /* ---------- 폼 위젯 ---------- */
  function chipGroup(id, multi) {
    $(id).addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      if (multi) c.classList.toggle('on');
      else { $(id).querySelectorAll('.chip').forEach(x => x.classList.remove('on')); c.classList.add('on'); }
      if (id === 'scale') updateScaleUI();
    });
  }
  chipGroup('gender'); chipGroup('scale'); chipGroup('cats', true); chipGroup('kinds', true);
  $('strategy').addEventListener('click', e => {
    const o = e.target.closest('.opt'); if (!o) return;
    $('strategy').querySelectorAll('.opt').forEach(x => x.classList.remove('on')); o.classList.add('on');
    if (state) { state.input.strategy = o.dataset.v; rebuildSix(); }
  });
  const getOne = id => ($(id).querySelector('.on') || {}).dataset?.v;
  const getMany = id => [...$(id).querySelectorAll('.chip.on')].map(c => c.dataset.v);
  const setOne = (id, v) => $(id).querySelectorAll('.chip,.opt').forEach(c => c.classList.toggle('on', c.dataset.v === String(v)));
  const setMany = (id, arr) => $(id).querySelectorAll('.chip').forEach(c => c.classList.toggle('on', arr.includes(c.dataset.v)));

  for (let y = 2027; y <= 2034; y++) $('examYear').insertAdjacentHTML('beforeend', `<option value="${y}">${y}학년도</option>`);
  $('examYear').value = '2028';
  $('bdate').addEventListener('change', () => {
    const y = +($('bdate').value || '').slice(0, 4);
    if (y) { const ey = Math.min(2034, Math.max(2027, y + 19)); $('examYear').value = ey; setOne('scale', ey >= 2028 ? 5 : 9); updateScaleUI(); }
  });
  $('examYear').addEventListener('change', () => { setOne('scale', +$('examYear').value >= 2028 ? 5 : 9); updateScaleUI(); });
  function updateScaleUI() {
    const sc = +getOne('scale');
    $('gradeRange').textContent = sc === 5 ? '(1.0~5.0)' : '(1.0~9.0)';
    $('grade').max = sc;
    $('scaleHint').textContent = sc === 5
      ? '5등급제: 입결(9등급 자료)을 5등급으로 환산해 비교합니다. 2028학년도(현 고2)부터 적용.'
      : '9등급제: 2027학년도까지(현 고3) 적용되는 등급입니다.';
  }
  updateScaleUI();
  $('timeUnknown').addEventListener('change', e => { $('btime').disabled = e.target.checked; if (e.target.checked) $('btime').value = ''; });

  /* ---------- 입력 수집 / 공유 링크 ---------- */
  function readForm() {
    return {
      name: $('name').value.trim(), bdate: $('bdate').value, btime: $('timeUnknown').checked ? '' : $('btime').value,
      gender: getOne('gender'), region: $('region').value, examYear: +$('examYear').value, scale: +getOne('scale'),
      grade: parseFloat($('grade').value), cats: getMany('cats'), keyword: $('keyword').value.trim(),
      kinds: getMany('kinds'), special: $('special').checked, strategy: getOne('strategy'),
    };
  }
  function writeForm(i) {
    $('name').value = i.name || ''; $('bdate').value = i.bdate || ''; $('btime').value = i.btime || '';
    $('timeUnknown').checked = !i.btime; $('btime').disabled = !i.btime;
    setOne('gender', i.gender || 'M'); $('region').value = i.region || '충남'; $('examYear').value = i.examYear || 2028;
    setOne('scale', i.scale || 5); updateScaleUI(); $('grade').value = i.grade || '';
    setMany('cats', i.cats || []); $('keyword').value = i.keyword || ''; setMany('kinds', i.kinds && i.kinds.length ? i.kinds : ['교과', '종합']);
    $('special').checked = !!i.special; setOne('strategy', i.strategy || '균형형');
  }
  function toHash(i) {
    const p = new URLSearchParams({ n: i.name, b: i.bdate, t: i.btime, g: i.gender, r: i.region, y: i.examYear, s: i.scale, gr: i.grade, c: i.cats.join(','), k: i.keyword, kd: i.kinds.join(','), sp: i.special ? 1 : 0, st: i.strategy });
    return '#' + p.toString();
  }
  function fromHash() {
    if (location.hash.length < 3) return null;
    const p = new URLSearchParams(location.hash.slice(1));
    if (!p.get('b') || !p.get('gr')) return null;
    return { name: p.get('n') || '', bdate: p.get('b'), btime: p.get('t') || '', gender: p.get('g') || 'M', region: p.get('r') || '충남',
      examYear: +p.get('y') || 2028, scale: +p.get('s') || 5, grade: parseFloat(p.get('gr')), cats: (p.get('c') || '').split(',').filter(Boolean),
      keyword: p.get('k') || '', kinds: (p.get('kd') || '').split(',').filter(Boolean), special: p.get('sp') === '1', strategy: p.get('st') || '균형형' };
  }

  /* ---------- 계산 ---------- */
  function compute(i) {
    const [y, m, d] = i.bdate.split('-').map(Number);
    const hasTime = !!i.btime;
    let hh = 12, mm = 0;
    if (hasTime) [hh, mm] = i.btime.split(':').map(Number);
    const saju = S.computeSaju(y, m, d, hh, mm, hasTime, i.gender, 'unified');
    const ys = S.computeYongsin(saju, hasTime);
    const dayElem = S.STEM_ELEM[saju.day.stem];
    const gwanElem = Object.keys(S.CONTROLS).find(k => S.CONTROLS[k] === dayElem);
    const { list, g9 } = W.buildCandidates({ ys, gwanElem, gender: i.gender, grade: i.grade, scale: i.scale, cats: i.cats, keyword: i.keyword, kinds: i.kinds, includeSpecial: i.special, region: i.region });
    const luck = W.examLuck(saju, ys, i.examYear - 1);
    return { input: i, saju, ys, hasTime, dayElem, gwanElem, list, g9, luck, six: W.pickSix(list, i.strategy) };
  }

  /* ---------- 표시 도우미 ---------- */
  const fmtG = g9 => state.input.scale === 5 ? W.to5(g9).toFixed(2) : (+g9).toFixed(2);
  const unit = () => state.input.scale === 5 ? '5등급' : '9등급';
  function spark(c) {
    const h = c.history, w = 96, ht = 30, me = state.g9;
    const vals = h.map(x => x[1]).concat([me]);
    const lo = Math.min(...vals) - 0.15, hi = Math.max(...vals) + 0.15;
    const X = i => h.length === 1 ? w / 2 : 6 + i * (w - 12) / (h.length - 1);
    const Y = v => 4 + (v - lo) / (hi - lo) * (ht - 8); // 숫자가 작을수록(어려울수록) 위
    const pts = h.map((x, i) => `${X(i).toFixed(1)},${Y(x[1]).toFixed(1)}`).join(' ');
    return `<svg width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}" aria-hidden="true">
      <line x1="0" x2="${w}" y1="${Y(me)}" y2="${Y(me)}" stroke="#F2B705" stroke-dasharray="3 3" stroke-width="1.5"/>
      <polyline points="${pts}" fill="none" stroke="#2D3B36" stroke-width="2"/>
      ${h.map((x, i) => `<circle cx="${X(i)}" cy="${Y(x[1])}" r="2.8" fill="#2D3B36"/>`).join('')}</svg>`;
  }
  const histText = c => c.history.map(x => `${String(x[0]).slice(2)}학년도 ${fmtG(x[1])}`).join(' → ');
  function tagsHTML(c) {
    return `<div class="tags">
      <span class="tag el" style="background:${ELC[c.element]}">${esc(c.role)} · ${c.element}</span>
      <span class="tag">${esc(c.tierV2)}</span><span class="tag">${esc(c.cat)}</span>
      ${c.regional ? '<span class="tag reg">지역인재</span>' : ''}${c.special ? '<span class="tag reg">특별전형</span>' : ''}
      ${c.recruit ? `<span class="tag">모집 ${c.recruit}명</span>` : ''}</div>`;
  }

  /* ---------- 요약 카드 ---------- */
  function renderSummary() {
    const { saju, ys, input: i, hasTime, gwanElem, dayElem } = state;
    const P = (lbl, p) => p ? `<div class="pillar"><div class="lbl">${lbl}</div><div class="gz"><span style="color:${ELC[S.STEM_ELEM[p.stem]]}">${S.STEMS[p.stem]}</span><span style="color:${ELC[S.BRANCH_ELEM[p.branch]]}">${S.BRANCHES[p.branch]}</span></div></div>`
      : `<div class="pillar"><div class="lbl">${lbl}</div><div class="gz" style="color:#bbb"><span>?</span><span>?</span></div></div>`;
    $('summaryCard').innerHTML = `
      <div class="summary-line"><b style="color:var(--ink)">${esc(i.name || '학생')}</b> · ${i.gender === 'M' ? '남' : '여'} · ${esc(i.region)} · ${i.examYear}학년도 · 내신 ${i.grade}(${unit()})${i.cats.length ? ' · ' + i.cats.join('/') : ''}${i.keyword ? ' · "' + esc(i.keyword) + '"' : ''}</div>
      <div class="pillars">${P('시주', hasTime ? saju.hour : null)}${P('일주', saju.day)}${P('월주', saju.month)}${P('년주', saju.year)}</div>
      <div class="elems">
        <span class="echip" style="background:${ELC[dayElem]}">일간 ${S.STEMS[saju.day.stem]}(${dayElem})</span>
        <span class="echip" style="background:${ELC[ys.yongsin]}">용신 ${ys.yongsin}</span>
        <span class="echip" style="background:${ELC[ys.huisin]}">희신 ${ys.huisin || '없음'}</span>
        <span class="echip" style="background:${ELC[gwanElem]}">관성 ${gwanElem}</span>
        <span class="echip" style="background:#999">병신 ${ys.gisin}</span>
      </div>`;
  }

  /* ---------- 수시 6장 ---------- */
  function rebuildSix() { state.six = W.pickSix(state.list, state.input.strategy); state.input.strategy && history.replaceState(null, '', toHash(state.input)); renderSix(); }
  function renderSix() {
    const six = state.six, filled = six.filter(s => s.pick);
    if (!filled.length) { $('sixBox').innerHTML = `<div class="empty">조건에 맞는 학과가 없어요. 희망 계열·키워드를 넓히거나 전형을 둘 다 선택해 보세요.</div>`; return; }
    const avg = Math.round(filled.reduce((a, s) => a + s.pick.prob, 0) / filled.length);
    const cnt = b => filled.filter(s => s.slot === b).length;
    const sewElem = state.luck.sewoon.branchElem;
    $('sixBox').innerHTML = `
      <div class="summary-line">${esc(state.input.strategy)} · 후보 ${state.list.length.toLocaleString()}개 학과 중에서 골랐어요. 상향 ${cnt('상향') + cnt('소신')} · 적정 ${cnt('적정')} · 안정 ${cnt('안정')}장 · 평균 가능성 <b>${avg}%</b></div>
      <div class="mixbar">${six.map(s => `<i style="flex:1;background:${s.pick ? BANDC[s.pick.band] : '#ddd'}"></i>`).join('')}</div>
      <div class="hint" style="margin-bottom:12px">점선 = 학생 내신 · 실선 = 3개년 70% 컷 (위로 갈수록 높은 성적)</div>
      <div class="six">${six.map((s, idx) => {
        const c = s.pick;
        if (!c) return `<div class="scard" style="--bc:#bbb"><div class="no">${idx + 1}번 · ${s.slot}</div><div class="empty">이 구간에 맞는 학과가 없어요</div></div>`;
        const note = W.univLuckNote(c.element, sewElem);
        return `<div class="scard" style="--bc:${BANDC[c.band]}">
          <div class="head"><div><div class="no">${idx + 1}번 카드 · ${s.slot} 자리</div><div class="uni">${esc(c.university)}</div>
            <div class="dep">${esc(c.department)}</div><div class="typ">${esc(c.admissionType)}</div></div>
            <div class="pbox"><div class="pct">${c.prob}%</div><div class="band">${c.band}</div></div></div>
          <div class="pbar"><i style="width:${c.prob}%"></i></div>
          <div class="spark">${spark(c)}<div>${histText(c)}<br><b>${esc(c.trend)}</b> · 예상컷 ${fmtG(c.pred)}</div></div>
          ${tagsHTML(c)}
          ${note ? `<div class="luckline">☯ ${note}</div>` : ''}
          ${s.alts.length ? `<button class="swap no-print" data-i="${idx}" type="button">↻ 같은 구간 다른 학과로 바꾸기 (${s.alts.length})</button>` : ''}
        </div>`;
      }).join('')}</div>`;
    $('sixBox').querySelectorAll('.swap').forEach(b => b.addEventListener('click', () => {
      const s = state.six[+b.dataset.i];
      const used = new Set(state.six.filter((x, j) => j !== +b.dataset.i && x.pick).map(x => x.pick.university));
      const ring = [s.pick, ...s.alts];
      for (let k = 1; k <= ring.length; k++) {
        const nx = ring[k % ring.length];
        if (!used.has(nx.university)) { s.alts = ring.slice(k + 1).concat(ring.slice(0, k)).filter(x => x !== nx); s.pick = nx; break; }
      }
      renderSix();
    }));
  }

  /* ---------- 전체 추천 ---------- */
  let allOpt = { bands: ['상향', '소신', '적정', '안정', '하향'], sort: 'tier', shown: {} };
  function renderAll() {
    const bandsAll = ['극상향', '상향', '소신', '적정', '안정', '하향'];
    const list = state.list.filter(c => allOpt.bands.includes(c.band));
    const sorters = { tier: (a, b) => b.prob - a.prob, prob: (a, b) => b.prob - a.prob, recruit: (a, b) => b.recruit - a.recruit };
    list.sort(sorters[allOpt.sort]);
    let groups;
    if (allOpt.sort === 'tier') {
      groups = window.SajuUnivMap.TIER_ORDER_V2.map(t => [t, list.filter(c => c.tierV2 === t)]).filter(g => g[1].length);
      const gj = groups.find(g => g[0] === '지방거점국립');
      if (gj) gj[1].sort((a, b) => (window.SajuUnivMap.geojeomProximityRank(a.university, state.input.region) - window.SajuUnivMap.geojeomProximityRank(b.university, state.input.region)) || b.prob - a.prob);
    } else groups = [['전체', list]];
    $('allBox').innerHTML = `
      <div class="toolbar">
        <div class="chips" id="bandFilter">${bandsAll.map(b => `<div class="chip ${allOpt.bands.includes(b) ? 'on' : ''}" data-v="${b}">${b}</div>`).join('')}</div>
        <select id="sortSel"><option value="tier">지역 그룹별</option><option value="prob">가능성 높은 순</option><option value="recruit">모집인원 많은 순</option></select>
      </div>
      <div class="summary-line">${list.length.toLocaleString()}개 학과 · 줄을 누르면 3개년 입결이 보여요</div>
      ${groups.length ? groups.map(([t, arr]) => {
        const n = allOpt.shown[t] || 25;
        return `<div class="group-h">${esc(t)} <span>${arr.length}개</span></div>
          ${arr.slice(0, n).map(c => `<div class="lrow" data-k="${esc(c.key)}">
            <div><div class="u">${esc(c.university)} <span style="font-weight:400;font-size:11px;color:${ELC[c.element]}">${esc(c.role)}</span></div>
            <div class="d">${esc(c.department)} · ${esc(c.admissionType)}${c.regional ? ' · 지역인재' : ''}</div></div>
            <div class="r"><b style="color:${BANDC[c.band]}">${c.prob}%</b><br><span class="mini-band" style="background:${BANDC[c.band]}">${c.band}</span></div>
          </div>`).join('')}
          ${arr.length > n ? `<button class="btn ghost more" style="width:auto;padding:8px 16px;font-size:13px" data-t="${esc(t)}" type="button">더 보기 (${arr.length - n}개 남음)</button>` : ''}`;
      }).join('') : '<div class="empty">선택한 구간에 해당하는 학과가 없어요.</div>'}`;
    $('sortSel').value = allOpt.sort;
    $('sortSel').addEventListener('change', e => { allOpt.sort = e.target.value; allOpt.shown = {}; renderAll(); });
    $('bandFilter').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; const v = c.dataset.v; allOpt.bands = allOpt.bands.includes(v) ? allOpt.bands.filter(x => x !== v) : allOpt.bands.concat(v); renderAll(); });
    $('allBox').querySelectorAll('.more').forEach(b => b.addEventListener('click', () => { allOpt.shown[b.dataset.t] = (allOpt.shown[b.dataset.t] || 25) + 50; renderAll(); }));
    $('allBox').querySelectorAll('.lrow').forEach(r => r.addEventListener('click', () => {
      const ex = r.querySelector('.ldetail'); if (ex) { ex.remove(); return; }
      const c = state.list.find(x => x.key === r.dataset.k);
      r.insertAdjacentHTML('beforeend', `<div class="ldetail"><div class="spark">${spark(c)}<div>${histText(c)}<br><b>${esc(c.trend)}</b> · 예상컷 ${fmtG(c.pred)}${c.cut50 ? ` · 최근 50%컷 ${fmtG(c.cut50)}` : ''}</div></div>${tagsHTML(c)}</div>`);
    }));
  }

  /* ---------- 입시운 ---------- */
  function renderLuck() {
    const L = state.luck, sw = L.sewoon, i = state.input;
    const dots = n => `<div class="dots">${[0, 1, 2, 3].map(k => `<i class="${k < Math.max(0, n) ? 'f' : ''}"></i>`).join('')}</div>`;
    const best = L.months.slice().sort((a, b) => b.score - a.score)[0];
    const sep = L.months.find(m => m.month === 9), nov = L.months.find(m => m.month === 11);
    const dw = L.daewoon;
    $('luckBox').innerHTML = `
      <div class="luck-hero">
        <div class="y">${L.examYear}년 수시 지원 (${i.examYear}학년도) · 만 ${L.age - 1}세</div>
        <div class="gz">${sw.gzText}년</div>
        <div class="kv"><div>십신<b>${sw.god10}</b></div><div>12운성<b>${sw.stage}</b></div><div>용신 구조<b>${sw.alignment.replace(/\(.*\)/, '')}</b></div></div>
        <p>${esc(L.narrative)}</p>
        <p><b style="color:var(--yellow)">입시 조언</b> — ${esc(L.advice)}</p>
      </div>
      <div class="card" style="margin:12px 0 0;box-shadow:none">
        <b>대운</b> ${dw.gzText}(${dw.startAge}세~) · ${dw.god10}(${dw.group5}) · ${dw.stage} · ${esc(dw.alignment)}
        <div class="note" style="margin-top:4px">10년 단위로 깔린 큰 흐름입니다. ${dw.alignment.startsWith('길') ? '입시 시기 전체가 용신·희신 운 위에 있어 노력한 만큼 결과로 이어지기 쉬운 편이에요.' : dw.alignment.startsWith('주의') ? '병신 운 위에 있어 컨디션·멘탈 관리가 성적만큼 중요합니다. 무리한 상향보다 안정 카드를 단단히.' : '큰 흐름은 중립이라, 해마다·달마다의 운과 본인 준비가 결과를 좌우합니다.'}</div>
      </div>
      <div class="summary-line" style="margin-top:14px">가장 힘이 실리는 달: <b>${best.month}월(${best.gzText})</b> · 원서접수 9월 ${sep.align.startsWith('길') ? '길' : sep.align.startsWith('주의') ? '주의' : '보통'} · 수능 11월 ${nov.align.startsWith('길') ? '길' : nov.align.startsWith('주의') ? '주의' : '보통'}</div>
      <div class="months">${L.months.map(m => `
        <div class="mrow ${m.score >= 3 ? 'good' : ''} ${m.align.startsWith('주의') ? 'warn' : ''}">
          <div class="m">${m.month}월<small>${m.gzText}</small></div>
          <div><div class="ev">${esc(m.event)}</div><div class="ad">${m.god10}·${m.stage} — ${esc(m.advice)}</div></div>
          ${dots(m.score)}
        </div>`).join('')}</div>
      <div class="note" style="margin-top:10px">● 개수 = 12운성 강도 + 용신·희신(+2) / 병신(−2). 월운은 절기 기준이라 각 달 초(4~8일) 전후로 바뀝니다.</div>`;
  }

  /* ---------- 사주·직업 ---------- */
  function renderSaju() {
    const { saju, ys } = state;
    const ilju = S.STEMS[saju.day.stem] + S.BRANCHES[saju.day.branch];
    const J = window.ILJU_JOBS && window.ILJU_JOBS[ilju];
    const cnt = ys.counts || {};
    $('sajuBox').innerHTML = `
      <div class="note" style="font-size:13px;color:var(--ink)">${esc(S.buildOverviewNarrative(saju, ys))}</div>
      <div class="elems" style="margin:12px 0">${['목', '화', '토', '금', '수'].map(e => `<span class="echip" style="background:${ELC[e]}">${e} ${cnt[e] ?? '-'}</span>`).join('')}</div>
      <div class="note">용신 판단 근거: ${esc(ys.reason || '-')}</div>
      <h3 style="font-size:15px;margin:18px 0 6px">${ilju}(日柱) 일주가 잘 맞는 직업</h3>
      ${J ? `<div class="note">핵심: ${esc((J.core || '-').replace(/\*\*/g, ''))}</div>
        <div class="jobs">${J.jobs.slice(0, 16).map(j => `<span class="tag">${esc(j.split(',')[0].split('(')[0].replace(/\*\*/g, '').trim())}</span>`).join('')}</div>
        <div class="note">${esc((J.summary || '').replace(/\*\*/g, ''))}</div>` : '<div class="empty">일주 직업 자료가 없습니다.</div>'}
      ${futureHTML()}`;
  }

  /* ---------- 미래 직업 (WAI 리포트와 같은 계산) ---------- */
  function futureHTML() {
    if (!window.FutureJobs) return '';
    const by = +state.input.bdate.slice(0, 4);
    const F = window.FutureJobs(state.saju, state.ys, state.hasTime, by, new Date().getFullYear());
    return `<h3 style="font-size:15px;margin:22px 0 6px">10~15년 후 미래 직업 TOP 5</h3>
      <div class="note">용신 ${F.field} 기운의 ${esc(window.FutureJobs.FIELD[F.field])} 분야를 중심으로, 미래 직업 50개를 사주와 구성학으로 점수를 매긴 순서입니다.</div>
      ${F.ranked.slice(0, 5).map((j, i) => `<div style="padding:10px 0;border-bottom:1px solid #EDEAE0">
        <b>${i + 1}. ${esc(j.job)}</b>
        <div class="tags"><span class="tag el" style="background:${ELC[j.elem]}">${j.elem}</span><span class="tag">${esc(j.group)}</span><span class="tag">AI 대체 위험 ${esc(j.risk)}</span></div>
        <div class="note" style="margin-top:4px">${esc(j.role)}<br>맞는 이유: ${esc(j.why.join(' · ') || '전체 점수')}<br>관련 학과: ${esc(j.majors)}</div></div>`).join('')}
      <div class="note" style="margin-top:8px">심리검사와 지문 결과까지 더한 순위는 WAI 종합성향 리포트에서 볼 수 있습니다. 직업을 정해 주는 결과가 아니라 진로를 넓게 살펴보는 참고 자료입니다.</div>`;
  }

  /* ---------- 탭 / 실행 ---------- */
  $('tabs').addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t) return;
    $('tabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('hidden', p.dataset.p !== t.dataset.t));
  });
  function run(i) {
    state = compute(i);
    allOpt.shown = {};
    renderSummary(); renderSix(); renderAll(); renderLuck(); renderSaju();
    $('result').classList.remove('hidden');
    $('formCard').classList.add('hidden');
    history.replaceState(null, '', toHash(i));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('formCard').addEventListener('submit', e => {
    e.preventDefault();
    const i = readForm();
    if (!i.bdate) return alert('생년월일을 입력해 주세요.');
    if (!(i.grade >= 1 && i.grade <= i.scale)) return alert(`내신 등급을 1.0~${i.scale}.0 사이로 입력해 주세요.`);
    if (!i.kinds.length) return alert('전형을 하나 이상 선택해 주세요.');
    run(i);
  });
  $('editBtn').addEventListener('click', () => { $('formCard').classList.remove('hidden'); $('result').classList.add('hidden'); window.scrollTo({ top: 0 }); });
  $('resetBtn').addEventListener('click', e => { e.preventDefault(); history.replaceState(null, '', location.pathname); location.reload(); });
  $('pdfBtn').addEventListener('click', () => window.print());
  $('shareBtn').addEventListener('click', async () => {
    const url = location.origin + location.pathname + toHash(state.input);
    const top = state.six.filter(s => s.pick).slice(0, 3).map(s => s.pick.university).join(', ');
    const text = `와이튜브 수시매칭 결과 — ${state.input.name || '학생'} (${state.input.examYear}학년도) 6장 중: ${top} 외`;
    try {
      if (navigator.share) await navigator.share({ title: '와이튜브 수시매칭', text, url });
      else { await navigator.clipboard.writeText(text + '\n' + url); alert('결과 링크를 복사했어요. 카톡에 붙여 넣으면 같은 결과가 열립니다.\n(링크에 생년월일이 들어 있으니 꼭 필요한 분께만 보내 주세요)'); }
    } catch (_) {}
  });

  const pre = fromHash();
  if (pre) { writeForm(pre); try { run(pre); } catch (err) { console.error(err); } }
})();
