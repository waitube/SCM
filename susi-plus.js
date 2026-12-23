/* ============================================================
   susi-plus.js — 와이튜브 수시매칭 v2 엔진
   -------------------------------------------------------------
   기존 saju-core.js / saju-university-map.js 는 그대로 쓰고, 그 위에
   ① 희망 계열·학과 필터  ② 3개년 입결 추이·합격 가능성(참고지표)
   ③ 수시 6장 자동 조합  ④ 입시운(대운·세운·월운) 을 얹는 모듈입니다.
   로드 순서: saju-core.js → universities-data.js → saju-university-map.js
              → susi-data.min.js → (이 파일)
   ============================================================ */
(function (root) {
  const C = () => root.SajuCore;
  const M = () => root.SajuUnivMap;

  const STAGE_TIER = { 장생:'강', 관대:'강', 건록:'강', 제왕:'강', 목욕:'보통', 쇠:'보통', 병:'보통', 사:'약', 묘:'약', 절:'약', 태:'약', 양:'약' };
  const BANDS = ['하향', '안정', '적정', '소신', '상향', '극상향'];

  /* ---------- 전형 자격 분류 ---------- */
  // 특별전형(자격 필요): 기본 결과에서는 빼고, 사용자가 켜면 포함
  const SPECIAL_RE = /농어촌|목회자|가톨릭지도자|기독|불교|선교|신학|재림|저소득|기회균형|기균|고른기회|보훈|다문화|사회통합|고운사회|선원자녀|사회배려|특성화|재직자|만학|북한|장애|서해/;
  // 지역인재 계열 (지역균형=학교장추천이라 제외)
  const REGIONAL_RE = /지역(?!균형)/;
  const KWON = {
    서울: '수도권', 인천: '수도권', 경기: '수도권', 경기북부: '수도권', 경기남부: '수도권',
    대전: '충청권', 세종: '충청권', 충남: '충청권', 충북: '충청권',
    광주: '호남권', 전남: '호남권', 전북: '호남권',
    대구: '대경권', 경북: '대경권', 부산: '부울경권', 울산: '부울경권', 경남: '부울경권',
    강원: '강원권', 제주: '제주권',
  };
  function univKwons(u) {
    return new Set(String(u.region || '').split(' ')[0].split('·').map(p => KWON[p]).filter(Boolean));
  }

  /* ---------- 데이터 풀기 ---------- */
  let ROWS = null;
  function rows() {
    if (ROWS) return ROWS;
    const D = root.SUSI_DATA;
    ROWS = D.rows.map(r => ({
      university: D.univs[r[0]], department: r[1], admissionType: r[2],
      kind: r[2].startsWith('종합') ? '종합' : '교과',
      special: SPECIAL_RE.test(r[2]), regional: REGIONAL_RE.test(r[2]),
      medTop: /의예|의학과|치의|한의|약학|수의/.test(r[1]),
      cut: r[3], cut5: r[4], cut50: r[5], recruit: r[6], year: r[7],
      cat: D.cats[r[8]], history: (r[9] && r[9].length ? r[9] : [[r[7], r[3]]]),
    }));
    return ROWS;
  }

  /* ---------- 9등급 ↔ 5등급 변환 (데이터에 쓰인 변환표 기준, 구간 보간) ---------- */
  function interp(table, x, from, to) {
    const t = table;
    if (x <= t[0][from]) return t[0][to];
    for (let i = 1; i < t.length; i++) {
      if (x <= t[i][from]) {
        const a = t[i - 1], b = t[i];
        const span = b[from] - a[from];
        return span === 0 ? b[to] : a[to] + (b[to] - a[to]) * (x - a[from]) / span;
      }
    }
    return t[t.length - 1][to];
  }
  const to5 = g9 => +interp(root.SUSI_DATA.conv95, g9, 0, 1).toFixed(2);
  const to9 = g5 => +interp(root.SUSI_DATA.conv95, g5, 1, 0).toFixed(2);

  /* ---------- 합격 가능성 (참고지표) ---------- */
  function normCdf(z) { // Abramowitz-Stegun 근사
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }
  function analyzeRow(row, g9) {
    const h = row.history;
    let sw = 0, s = 0;
    h.forEach((x, i) => { const w = i + 1; sw += w; s += w * x[1]; });
    const pred = s / sw;
    const mean = h.reduce((a, x) => a + x[1], 0) / h.length;
    const sd = Math.sqrt(h.reduce((a, x) => a + (x[1] - mean) ** 2, 0) / h.length);
    const sigma = 0.22 + sd * 0.8 + (row.kind === '종합' ? 0.35 : 0.08) + (h.length === 1 ? 0.2 : 0);
    let p = normCdf((pred + 0.1 - g9) / sigma);
    // 의·치·한·약·수의: 수능최저·면접 변수가 커서 내신 기준 확률을 25% 낮추고 70%를 넘겨 보지 않음
    if (row.medTop) p = Math.min(p * 0.75, 0.7);
    p = Math.min(0.97, Math.max(0.03, p));
    const trendVal = h.length > 1 ? h[h.length - 1][1] - h[0][1] : 0;
    const trend = h.length < 2 ? '자료 1개년' : trendVal <= -0.3 ? '입결 상승(어려워짐)' : trendVal >= 0.3 ? '입결 하락(쉬워짐)' : '입결 유지';
    const band = p >= 0.9 ? '하향' : p >= 0.75 ? '안정' : p >= 0.55 ? '적정' : p >= 0.4 ? '소신' : p >= 0.2 ? '상향' : '극상향';
    return { pred: +pred.toFixed(2), sd: +sd.toFixed(2), prob: Math.round(p * 100), band, trend, trendVal: +trendVal.toFixed(2) };
  }

  /* ---------- 사주 → 대학 역할(용신·희신·관성) ---------- */
  function roleMap(ys, gwanElem, gender) {
    const list = [{ element: ys.yongsin, role: '용신', priority: 1 }];
    if (ys.huisin && ys.huisin !== ys.yongsin) list.push({ element: ys.huisin, role: '희신', priority: 2 });
    const map = new Map();
    const res = M().matchByRoleList(root.UNIVERSITIES_DATA, list, { gender }).recommended;
    res.forEach(u => map.set(u.name, u));
    // 관성 대학 (용신·희신과 겹치면 표시만 추가)
    M().matchByRoleList(root.UNIVERSITIES_DATA, [{ element: gwanElem, role: '관성', priority: 3 }], { gender }).recommended
      .forEach(u => {
        if (map.has(u.name)) { const x = map.get(u.name); x.role = x.role + '·관성'; }
        else map.set(u.name, u);
      });
    return map;
  }

  /**
   * 후보 생성
   * @param {Object} o { ys, gwanElem, gender, grade, scale(9|5), cats[], keyword, kinds[], roles[] }
   */
  function buildCandidates(o) {
    const g9 = o.scale === 5 ? to9(o.grade) : o.grade;
    const umap = roleMap(o.ys, o.gwanElem, o.gender);
    const kw = (o.keyword || '').split(/[,\s]+/).filter(Boolean);
    const cats = o.cats && o.cats.length ? new Set(o.cats) : null;
    const kinds = o.kinds && o.kinds.length ? new Set(o.kinds) : null;
    const out = [];
    const myKwon = KWON[o.region] || null;
    rows().forEach(r => {
      const u = umap.get(r.university);
      if (!u) return;
      if (r.special && !o.includeSpecial) return;
      if (r.regional && !(myKwon && myKwon !== '수도권' && univKwons(u).has(myKwon))) return;
      if (cats && !cats.has(r.cat)) return;
      if (kinds && !kinds.has(r.kind)) return;
      if (kw.length && !kw.some(k => r.department.includes(k))) return;
      if (Math.abs(r.cut - g9) > 1.8) return;
      const a = analyzeRow(r, g9);
      out.push(Object.assign({}, r, a, {
        element: u.element, role: u.role, priority: u.priority, tierV1: u.tier,
        tierV2: M().classifyTierV2(u), key: r.university + '|' + r.department + '|' + r.admissionType,
      }));
    });
    return { list: out, g9 };
  }

  /* ---------- 수시 6장 자동 조합 ---------- */
  const STRATEGY = {
    공격형: ['상향', '상향', '상향', '소신', '적정', '안정'],
    균형형: ['상향', '상향', '적정', '적정', '안정', '안정'],
    안정형: ['상향', '적정', '적정', '안정', '안정', '안정'],
  };
  const SLOT = {
    상향: { lo: 18, hi: 45, target: 32 },
    소신: { lo: 38, hi: 60, target: 48 },
    적정: { lo: 50, hi: 78, target: 63 },
    안정: { lo: 72, hi: 95, target: 84 },
  };
  function slotScore(c, slot) {
    const s = SLOT[slot];
    const rolePen = c.role.startsWith('용신') ? 0 : c.role.startsWith('희신') ? 4 : 6;
    const tierIdx = M().TIER_ORDER_V2.indexOf(c.tierV2);
    return rolePen + Math.abs(c.prob - s.target) * 0.4 + tierIdx * (slot === '상향' ? 2.5 : 1.2) - Math.min(c.recruit, 40) / 20;
  }
  function pickSix(cands, strategy) {
    const slots = STRATEGY[strategy] || STRATEGY.균형형;
    const usedUniv = new Set();
    return slots.map(slot => {
      const s = SLOT[slot];
      let pool = cands.filter(c => c.prob >= s.lo && c.prob <= s.hi && !usedUniv.has(c.university));
      if (!pool.length) pool = cands.filter(c => c.prob >= s.lo - 12 && c.prob <= s.hi + 8 && !usedUniv.has(c.university));
      pool.sort((a, b) => slotScore(a, slot) - slotScore(b, slot));
      const pick = pool[0] || null;
      if (pick) usedUniv.add(pick.university);
      // 교체용 대안: 같은 구간, 다른 대학 우선
      const alts = pool.slice(1).filter((c, i, arr) => arr.findIndex(x => x.university === c.university) === i).slice(0, 8);
      return { slot, pick, alts };
    });
  }

  /* ---------- 입시운: 대운·세운·월운 ---------- */
  const MONTH_EVENT = {
    3: '고3 1학기 시작 · 목표 계열 확정', 4: '1학기 중간고사', 5: '학생부 활동·탐구 마무리', 6: '6월 모의평가',
    7: '1학기 기말 · 학생부 마감', 8: '지원 대학 최종 압축', 9: '9월 모평 · 수시 원서접수',
    10: '면접 · 논술(1차)', 11: '수능 · 면접(2차)', 12: '수시 합격발표 · 충원',
  };
  const GROUP_ADVICE = {
    비겁: '경쟁심·자기주도력이 올라오는 시기 — 혼자 몰입하는 공부에 유리하지만, 고집으로 조언을 흘려듣지 않도록',
    식상: '표현력이 살아나는 시기 — 면접·논술·발표 연습 효율이 좋고, 말실수·감정 표현은 조심',
    재성: '결과·실속을 챙기는 시기 — 지원 전략 정리, 점수 계산, 원서 마감 체크에 적합',
    관성: '평가·규칙의 기운 — 시험·면접 같은 공식 평가에 긴장이 커지니 생활 리듬·준비물 점검',
    인성: '흡수·문서의 기운 — 개념 복습, 학생부·서류 정리에 좋고, 생각이 많아 실행이 늦어질 수 있음',
  };
  function luckOfBranch(dayStem, branch, ys) {
    const S = C();
    const elem = S.BRANCH_ELEM[branch];
    const god10 = S.tenGod10(dayStem, elem, S.branchIsYang(branch));
    const group5 = S.GROUP5[god10];
    const stage = S.twelveStage(dayStem, branch);
    const tier = STAGE_TIER[stage];
    let align = '중립', score = { 강: 2, 보통: 1, 약: 0 }[tier];
    if (elem === ys.yongsin || (ys.huisin && elem === ys.huisin)) { align = '길(용신·희신)'; score += 2; }
    else if (elem === ys.gisin) { align = '주의(병신)'; score -= 2; }
    return { elem, god10, group5, stage, tier, align, score };
  }
  function examLuck(saju, ys, examYear) { // examYear = 수시 지원하는 달력 연도 (학년도 - 1)
    const S = C();
    const sw = S.analyzeSewoonFlow(saju, ys, examYear - 1, 2);
    const cur = sw[1], prev = sw[0];
    const narrative = S.buildYearNarrative(cur, prev, ys);
    const age = examYear - saju.birthYear + 1;
    const dws = S.analyzeDaewoonCareer(saju, ys).rows;
    let dw = dws[0];
    dws.forEach(r => { if (r.startAge <= age) dw = r; });
    const sy = ((examYear - 4) % 60 + 60) % 60;
    const inStem = ((sy % 10) % 5 * 2 + 2) % 10;
    const months = [];
    for (let m = 3; m <= 12; m++) {
      const branch = m % 12;
      const stem = (inStem + (branch - 2 + 12) % 12) % 10;
      const L = luckOfBranch(saju.day.stem, branch, ys);
      months.push(Object.assign({ month: m, gzText: S.STEMS[stem] + S.BRANCHES[branch], event: MONTH_EVENT[m], advice: GROUP_ADVICE[L.group5] }, L));
    }
    const yearScore = luckOfBranch(saju.day.stem, cur.branch, ys).score;
    return { examYear, age, sewoon: cur, narrative, daewoon: dw, months, yearScore, advice: GROUP_ADVICE[cur.group5] };
  }

  /** 대학 오행과 입시년 세운 지지 오행의 관계 한 줄 (6장 카드 코멘트용) */
  function univLuckNote(univElem, sewoonElem) {
    const S = C();
    if (univElem === sewoonElem) return '입시년 기운과 같은 오행 — 흐름을 타기 쉬움';
    if (S.GENERATES[sewoonElem] === univElem) return '입시년 기운이 이 대학 오행을 생(生)해 줌';
    if (S.CONTROLS[sewoonElem] === univElem) return '입시년 기운이 이 대학 오행을 극(剋) — 준비를 더 단단히';
    return '';
  }

  root.WaitubeSusi = { rows, to5, to9, analyzeRow, buildCandidates, pickSix, STRATEGY, examLuck, univLuckNote, BANDS, MONTH_EVENT };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.WaitubeSusi;
})(typeof window !== 'undefined' ? window : globalThis);
