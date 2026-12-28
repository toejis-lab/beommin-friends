/* 범민 프렌즈 · 공통 부분 (회원 화면 index.html 과 관리 화면 admin.html 이 함께 씀)
   ▸ 버전·변경 이력, 저장(서버 또는 연습 모드)을 한곳에 둠
   ▸ 연습 모드 : 주소에 ?demo=1 이 있거나 내 컴퓨터(localhost)에서 열면 서버에 연결하지 않고
                 이 브라우저 안에만 저장함. (내 컴퓨터에서 진짜 서버로 보려면 ?live=1) */
const APP_VERSION = '0.4.6';
const CHANGELOG = [
  { v: '0.4.6', d: '2026-12-28', items: [
    '관리 화면 : 관리자 본인의 로그인 비밀번호를 바꿀 수 있음 (메뉴의 「비밀번호 바꾸기」 — 지금 비밀번호 확인 뒤 새 비밀번호 두 번 입력)'
  ] },
  { v: '0.4.5', d: '2026-12-28', items: [
    '관리 화면 회원 목록 : 길게 스크롤하지 않도록 페이지로 나눠 보기 (목록 아래 「이전 · 1 · 2 · 3 · 다음」)',
    '한 페이지에 20명·50명·100명씩 고르기 — 처음 값은 핸드폰 20명, 컴퓨터 50명이고 고른 값은 그 기기에 기억됨'
  ] },
  { v: '0.4.4', d: '2026-12-28', items: [
    '관리 화면 회원 목록 : 성의 첫 자음(ㄱ·ㄴ·ㄷ…) 단추로 골라 보기, 고른 자음 안에서 성(김·강·권…)으로 한 번 더 좁히기',
    '이름·휴대폰 번호로 찾기는 그대로 있고, 단추와 함께 쓸 수 있음'
  ] },
  { v: '0.4.3', d: '2026-12-28', items: [
    '관리 화면 : 회원·협약 업체·행사 목록에서 줄을 누르면 내용을 보는 창이 뜸 (고치려면 창 아래 「수정」)',
    '업체 창에는 이번 달 할인 확인 건수, 회원 창에는 올해 할인 확인 내역이 함께 보임'
  ] },
  { v: '0.4.2', d: '2026-12-27', items: [
    '관리 화면을 따로 된 주소의 앱으로 옮김 — 회원 앱이 설치된 핸드폰에도 「범민 관리」를 따로 설치할 수 있음',
    '예전 관리 화면 주소로 들어오면 새 주소로 자동으로 넘어감'
  ] },
  { v: '0.4.1', d: '2026-12-27', items: [
    '관리 화면을 회원 앱과 따로 설치할 수 있게 함 (핸드폰 홈 화면에 「범민 관리」 아이콘)'
  ] },
  { v: '0.4.0', d: '2026-12-27', items: [
    '할인 확인 : 회원증에 4자리 확인 숫자가 나오고, 업체 담당자가 그 숫자를 넣으면 이용 1건으로 기록',
    '업체 담당자 화면 : 「할인 확인하기」와 이번 달 확인 건수',
    '회원 화면 「내 정보」 : 올해 이용 횟수와 이용한 업체·날짜',
    '관리 화면 통계 : 업체가 확인한 할인을 업체별·회원별 순위로 보기'
  ] },
  { v: '0.3.1', d: '2026-12-25', items: [
    '다가오는 행사를 로그인 화면, 회원 첫 화면, 업체 담당자 화면에서 바로 보이게 함'
  ] },
  { v: '0.3.0', d: '2026-12-25', items: [
    '3단계 : 행사 안내 (글·사진 5장까지·기간·장소). 로그인하지 않아도 볼 수 있고, 끝난 행사는 옅게 「종료」로 표시',
    '관리 화면 : 「행사」 메뉴에서 올리기·고치기·숨기기·삭제',
    '관리 화면 : 회원 명단을 엑셀과 대조 (엑셀에만 있는 사람·앱에만 있는 사람·내용이 다른 사람), 3개월이 지나면 안내'
  ] },
  { v: '0.2.1', d: '2026-12-25', items: [
    '업체 고치기 화면 : 「뒤로」 단추가 화면을 내려도 항상 보임, 「취소」 단추 추가',
    '바뀐 내용 없이 저장을 누르면 앞 화면으로 돌아감'
  ] },
  { v: '0.2.0', d: '2026-12-25', items: [
    '2단계 : 협약 업체 담당자가 자기 업체의 혜택·영업시간·전화·소개 글·사진을 직접 고침',
    '관리 화면 : 업체 담당자 등록, 「최근 수정됨」 표시와 바뀌기 전·후 보기, 수정 이력',
    '관리 화면 : 통계(월·업체·종류·지역·성별·연령대별, 기간 선택, 엑셀 내려받기)',
    '업체 소개 글 칸 추가, 이용 기록에 연령대 저장'
  ] },
  { v: '0.1.1', d: '2026-12-25', items: [
    '삭제되었거나 비밀번호가 초기화된 회원은 앱을 켜 둔 상태에서도 바로 로그아웃되게 고침',
    '앱으로 돌아올 때마다 회원 상태(혜택 중지 등)를 다시 확인'
  ] },
  { v: '0.1.0', d: '2026-12-24', items: [
    '1단계 첫 버전 (내부 점검용)',
    '회원 화면 : 로그인, 처음 비밀번호 바꾸기, 협약 업체 찾기(종류·지역·동), 회원증 보여주기',
    '관리 화면 : 회원 등록·엑셀 올리기·삭제·혜택 끄기·비밀번호 초기화, 협약 업체 등록'
  ] }
];

const BF = (() => {
  const CFG = window.BF_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const isLocal = ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname);
  const DEMO = qs.has('demo') || !CFG.firebase || !CFG.firebase.apiKey || (isLocal && !qs.has('live'));

  const CATS = ['음식점', '카페', '숙박시설', '기타'];
  const CITIES = ['여수', '순천', '광양', '그 외'];

  /* ───── 작은 도구 ───── */
  const digits = s => String(s == null ? '' : s).replace(/\D/g, '');
  const fmtPhone = p => {
    p = digits(p);
    if (p.length === 11) return p.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    if (p.length === 10) return p.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return p;
  };
  const validPhone = p => /^01\d{8,9}$/.test(digits(p));
  const pad = n => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const cmpVer = (a, b) => {
    const x = String(a || '0').split('.').map(Number), y = String(b || '0').split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; }
    return 0;
  };
  const fail = msg => { const e = new Error(msg); e.friendly = true; return e; };
  const friendly = e => {
    if (e && e.friendly) return e;
    const c = (e && e.code) || '';
    if (c === 'auth/too-many-requests') return fail('잠시 뒤에 다시 해 주세요. (짧은 시간에 여러 번 시도했습니다)');
    if (c === 'auth/network-request-failed' || c === 'unavailable') return fail('인터넷 연결을 확인해 주세요.');
    if (c === 'auth/weak-password') return fail('비밀번호는 6자 이상이어야 합니다.');
    if (c === 'auth/wrong-password' || c === 'auth/invalid-credential' || c === 'auth/invalid-login-credentials' || c === 'auth/user-not-found')
      return fail('비밀번호가 맞지 않습니다.');
    if (c === 'permission-denied') return fail('권한이 없습니다. (보안 규칙을 확인해 주세요)');
    return fail('처리하지 못했습니다. ' + ((e && e.message) || ''));
  };
  const cleanMember = m => ({
    phone: m.phone, name: m.name || '', gender: m.gender || '', birth6: m.birth6 || '', joinDate: m.joinDate || '',
    active: m.active !== false, mustChange: m.mustChange !== false, accountReady: !!m.accountReady,
    gen: m.gen || 0, uid: m.uid || '', oldUids: m.oldUids || [], memo: m.memo || ''
  });
  // 할인 확인 : 회원증에 뜨는 4자리 숫자(10분) · 업체에 보여 줄 가운데를 가린 이름
  const CODE_MS = 10 * 60 * 1000;
  const newCode = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  const maskName = n => { n = String(n || '').trim(); return n.length <= 1 ? n : n.length === 2 ? n[0] + '○' : n[0] + '○'.repeat(n.length - 2) + n[n.length - 1]; };
  const ymdNow = () => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }; };
  const visitId = (muid, pid, t) => muid + '_' + pid + '_' + (t.y * 10000 + t.m * 100 + t.d);
  const CODE_MSG = { none: '맞는 숫자가 없습니다. 회원증의 숫자를 다시 확인해 주세요.', old: '시간이 지난 숫자입니다. 회원증을 다시 열어 새 숫자를 받아 주세요.', used: '이미 확인에 쓴 숫자입니다. 회원증을 다시 열어 새 숫자를 받아 주세요.', self: '본인 회원증은 본인 업체에서 확인할 수 없습니다.' };

  // 업체 담당자 (linked: 'member' = 회원 계정을 함께 씀, 'own' = 담당자만의 계정)
  const cleanMgr = g => ({
    phone: g.phone, name: g.name || '', partnerIds: g.partnerIds || [], linked: g.linked === 'member' ? 'member' : 'own',
    mustChange: g.linked === 'member' ? false : g.mustChange !== false, gen: g.gen || 0, uid: g.uid || ''
  });
  // 연령대 : 생년월일 6자리에서 '40대' 같은 값만 뽑는다 (이용 기록에는 이 값만 남김)
  const AGES = ['10대 이하', '20대', '30대', '40대', '50대', '60대', '70대 이상'];
  const ageBand = b => {
    if (!/^\d{6}$/.test(b || '')) return '';
    const now = new Date().getFullYear(); let y = 2000 + (+b.slice(0, 2));
    if (y > now || now - y < 14) y -= 100;
    const a = now - y;
    return a < 20 ? AGES[0] : a >= 70 ? AGES[6] : AGES[Math.floor(a / 10) - 1];
  };
  // 행사 : 끝났는지, 상태 표시, 보여 줄 순서 (진행 중·다가오는 행사는 기간이 빠른 것부터, 끝난 행사는 그 아래에 최근 것부터)
  const evEnded = e => (e.end || e.start || '') < today();
  const evState = e => {
    const t = today(); if (evEnded(e)) return { k: 'end', label: '종료' };
    if ((e.start || '') <= t) return { k: 'live', label: '진행 중' };
    const d = Math.round((new Date(e.start + 'T00:00:00') - new Date(t + 'T00:00:00')) / 864e5);
    return { k: 'soon', label: 'D-' + d };
  };
  const sortEvents = list => [
    ...list.filter(e => !evEnded(e)).sort((a, b) => (a.start || '').localeCompare(b.start || '') || (a.end || '').localeCompare(b.end || '')),
    ...list.filter(evEnded).sort((a, b) => (b.end || b.start || '').localeCompare(a.end || a.start || ''))
  ];
  const DOW = ['일', '월', '화', '수', '목', '금', '토'];
  const fmtDay = (d, short) => { if (!d) return ''; const x = new Date(d + 'T00:00:00'); return (short ? '' : d.slice(0, 4) + '.') + d.slice(5, 7) + '.' + d.slice(8, 10) + '(' + DOW[x.getDay()] + ')'; };
  const fmtPeriod = (a, b) => !a ? '' : (!b || b === a) ? fmtDay(a) : fmtDay(a) + ' ~ ' + fmtDay(b, a.slice(0, 4) === b.slice(0, 4));
  // 업체 담당자가 고칠 수 있는 칸
  const EDIT_KEYS = { benefit: '회원 혜택', hours: '영업시간', phone: '전화', desc: '소개 글' };
  const diffPartner = (p, d) => Object.keys(EDIT_KEYS).filter(k => (p[k] || '') !== (d[k] || '')).map(k => ({ k, label: EDIT_KEYS[k], before: p[k] || '', after: d[k] || '' }));
  // 사진을 줄여서 큰 사진·작은 사진 두 장으로 만든다
  const readPhoto = file => new Promise((ok, no) => {
    const img = new Image(), url = URL.createObjectURL(file);
    const shrink = (max, q) => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', q);
    };
    img.onload = () => { try { ok({ photo: shrink(1100, .72), thumb: shrink(260, .7) }); } catch (e) { no(fail('이 사진은 읽을 수 없습니다.')); } URL.revokeObjectURL(url); };
    img.onerror = () => { URL.revokeObjectURL(url); no(fail('이 사진은 읽을 수 없습니다. 다른 사진을 골라 주세요.')); };
    img.src = url;
  });

  /* ═════════════ 연습 모드 (이 브라우저 안에만 저장) ═════════════ */
  const DKEY = 'bf_demo_v3';
  const demoSeed = () => {
    const P = (id, name, category, city, dong, address, phone, benefit, hours) =>
      ({ id, name, category, city, dong, address, phone, benefit, hours, desc: '', visible: true, thumb: '', mgrUid: '', unseen: false, updatedAt: Date.now() });
    const s = demoSeed0(P);
    // 연습용 업체 담당자 2명, 수정 이력 1건, 통계용 이용 기록
    s.managers = {
      '01077778888': { phone: '01077778888', name: '최사장', partnerIds: ['p1'], linked: 'own', uid: 'demoM1', gen: 0, mustChange: true, _pw: 'shop12' },
      '01033334444': { phone: '01033334444', name: '이여수', partnerIds: ['p3'], linked: 'member', uid: 'demo2', gen: 0 }
    };
    s.partners.p1.mgrUid = 'demoM1'; s.partners.p3.mgrUid = 'demo2'; s.partners.p3.unseen = true;
    s.edits = [{ id: 'e1', partnerId: 'p3', partnerName: s.partners.p3.name, at: Date.now() - 864e5, seen: false, photoChanged: false, changes: [{ k: 'benefit', label: '회원 혜택', before: '모든 음료 500원 할인', after: '모든 음료 1,000원 할인' }] }];
    s.photosOld = {};
    // 연습용 행사 4건 (진행 중 1 · 다가오는 것 2 · 끝난 것 1)
    const dd = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    const E = (id, title, a, b, place, body, ago) => ({ id, title, start: dd(a), end: dd(b), place, body, thumb: '', photoCount: 0, visible: true, createdAt: Date.now() - ago * 864e5, updatedAt: Date.now() });
    s.events = {
      ev1: E('ev1', '(예시) 여수 ECO 국제음악제', -1, 2, '여수 예울마루 대극장', '바다와 음악이 만나는 사흘.\n범민 프렌즈 회원은 전 공연 20% 할인으로 예매하실 수 있습니다.', 20),
      ev2: E('ev2', '(예시) 하우스콘서트 · 겨울 이야기', 9, 9, '범민문화재단 1층 홀', '저녁 7시 30분에 시작합니다. 좌석이 40석이라 먼저 오시는 순서대로 앉습니다.', 3),
      ev3: E('ev3', '(예시) 여수 와인&스피릿 페스타', 40, 42, '여수 엑스포 컨벤션센터', '국내외 와이너리 60곳이 함께합니다.', 1),
      ev4: E('ev4', '(예시) 토크콘서트 · 음악가의 서재', -30, -30, '범민문화재단 1층 홀', '지난달에 열린 토크콘서트입니다.', 50)
    };
    s.eventPhotos = {};
    let r = 20261225; const rnd = n => (r = (r * 16807) % 2147483647) % n; const ps = Object.values(s.partners);
    for (let i = 0; i < 140; i++) {
      const d = new Date(); d.setDate(d.getDate() - rnd(110)); const day = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      const p = ps[rnd(ps.length) % (1 + rnd(ps.length))], n = rnd(40), member = '01090000' + String(n).padStart(3, '0');
      s.usage[member + '_' + p.id + '_' + day.replace(/-/g, '')] = { member, partnerId: p.id, partnerName: p.name, category: p.category, city: p.city, dong: p.dong, gender: n % 2 ? '여' : '남', age: AGES[1 + n % 6], day, ym: day.slice(0, 7), at: d.getTime() };
    }
    return s;
  };
  const demoSeed0 = P => {
    return {
      members: {
        '01011112222': { phone: '01011112222', name: '김범민', gender: '남', birth6: '800101', joinDate: '2022-03-24', active: true, mustChange: true, accountReady: true, gen: 0, uid: 'demo1', _pw: '800101' },
        '01033334444': { phone: '01033334444', name: '이여수', gender: '여', birth6: '750505', joinDate: '2023-06-10', active: true, mustChange: false, accountReady: true, gen: 0, uid: 'demo2', _pw: 'test1234' },
        '01055556666': { phone: '01055556666', name: '박순천', gender: '남', birth6: '680912', joinDate: '2021-11-02', active: false, mustChange: false, accountReady: true, gen: 0, uid: 'demo3', _pw: 'test1234' }
      },
      partners: {
        p1: P('p1', '(예시) 바다한상', '음식점', '여수', '학동', '전남 여수시 시청로 1', '061-000-0001', '식사 금액 10% 할인', '매일 11:00 ~ 21:00 (월요일 휴무)'),
        p2: P('p2', '(예시) 돌산 갓김치 밥상', '음식점', '여수', '돌산읍', '전남 여수시 돌산읍 돌산로 100', '061-000-0002', '4인 이상 방문 시 해물파전 서비스', '매일 10:30 ~ 20:30'),
        p3: P('p3', '(예시) 카페 오동도', '카페', '여수', '수정동', '전남 여수시 오동도로 222', '061-000-0003', '모든 음료 1,000원 할인', '매일 09:00 ~ 22:00'),
        p4: P('p4', '(예시) 로스터리 여서', '카페', '여수', '여서동', '전남 여수시 여서로 50', '061-000-0004', '원두 구매 시 15% 할인', '화~일 10:00 ~ 20:00'),
        p5: P('p5', '(예시) 스테이 가막만', '숙박시설', '여수', '소호동', '전남 여수시 소호로 300', '061-000-0005', '주중 숙박 요금 20% 할인', '입실 15:00 · 퇴실 11:00'),
        p6: P('p6', '(예시) 순천만 정원 식당', '음식점', '순천', '오천동', '전남 순천시 국가정원1호길 10', '061-000-0006', '점심 특선 2,000원 할인', '매일 11:00 ~ 15:00'),
        p7: P('p7', '(예시) 광양 매화 호텔', '숙박시설', '광양', '중동', '전남 광양시 중마중앙로 77', '061-000-0007', '객실 요금 10% 할인 + 조식 1인 무료', '입실 15:00 · 퇴실 11:00')
      },
      photos: {}, usage: {}, meta: { maxGen: 0, appVersion: APP_VERSION }
    };
  };
  const dLoad = () => { try { const s = JSON.parse(localStorage.getItem(DKEY)); if (s && s.members && s.managers && s.events) return s; } catch (e) { } const s = demoSeed(); dSave(s); return s; };
  const dSave = s => localStorage.setItem(DKEY, JSON.stringify(s));
  const wait = (v, ms) => new Promise(r => setTimeout(() => r(v), ms == null ? 120 : ms));
  // 연습 모드의 로그인 상태 : 번호(bf_demo_member)와 계정 표시(bf_demo_uid)
  const dSess = s => {
    const ph = localStorage.getItem('bf_demo_member'), uid = localStorage.getItem('bf_demo_uid'); if (!ph || !uid) return null;
    const m = s.members[ph], g = s.managers[ph];
    const member = m && m.uid === uid ? cleanMember(m) : null, mgr = g && g.uid === uid ? cleanMgr(g) : null;
    return member || mgr ? { member, mgr } : null;
  };
  const dDenied = () => { const e = fail('로그인이 풀렸습니다.'); e.code = 'permission-denied'; return e; };
  // 회원 계정이 새로 생기면, 같은 번호의 업체 담당자도 그 계정을 쓰게 연결한다
  const dRelink = (s, ph) => {
    const m = s.members[ph], g = s.managers[ph]; if (!m || !g || !m.uid) return;
    g.uid = m.uid; g.gen = m.gen; g.linked = 'member'; delete g._pw; g.partnerIds.forEach(id => { if (s.partners[id]) s.partners[id].mgrUid = m.uid; });
  };

  const demo = {
    async init() { },
    onAuth(role, cb) {
      const s = dLoad();
      if (role === 'admin') { cb(sessionStorage.getItem('bf_demo_admin') ? { role: 'admin', email: sessionStorage.getItem('bf_demo_admin') } : null); return; }
      const se = dSess(s); cb(se ? { role: 'member', ...se } : null);
    },
    async memberLogin(phone, pw) {
      await wait(); const s = dLoad(), ph = digits(phone), m = s.members[ph], g = s.managers[ph];
      const uid = m && m.accountReady && m._pw === pw ? m.uid : (g && g.linked !== 'member' && g._pw === pw ? g.uid : '');
      if (!uid) throw fail('휴대폰 번호 또는 비밀번호가 맞지 않습니다.');
      localStorage.setItem('bf_demo_member', ph); localStorage.setItem('bf_demo_uid', uid); return dSess(s);
    },
    async refreshMe() { const se = dSess(dLoad()); if (!se) throw dDenied(); return se; },
    async changePassword(curPw, newPw) {
      await wait(); const s = dLoad(), se = dSess(s); if (!se) throw fail('로그인이 풀렸습니다.');
      const ph = localStorage.getItem('bf_demo_member'), t = se.member ? s.members[ph] : s.managers[ph];
      if (curPw != null && t._pw !== curPw) throw fail('지금 비밀번호가 맞지 않습니다.');
      t._pw = newPw; t.mustChange = false; dSave(s);
    },
    async adminChangePassword(curPw, newPw) { await wait(); if (!sessionStorage.getItem('bf_demo_admin')) throw fail('로그인이 풀렸습니다. 다시 로그인해 주세요.'); },   // 연습 모드 : 실제로 바뀌지 않음
    async adminLogin(email) { await wait(); sessionStorage.setItem('bf_demo_admin', email || '연습용 관리자'); return { role: 'admin', email: email || '연습용 관리자' }; },
    async logout(role) { if (role === 'admin') sessionStorage.removeItem('bf_demo_admin'); else { localStorage.removeItem('bf_demo_member'); localStorage.removeItem('bf_demo_uid'); } },

    async listMembers() { await wait(); return Object.values(dLoad().members).map(cleanMember); },
    async addMember(d) {
      const s = dLoad(); const ph = digits(d.phone);
      if (s.members[ph]) throw fail('이미 등록된 휴대폰 번호입니다.');
      const ok = /^\d{6}$/.test(d.birth6 || '');
      s.members[ph] = { ...cleanMember({ ...d, phone: ph }), active: true, mustChange: true, accountReady: ok, gen: 0, uid: ok ? 'demo' + Date.now() : '', _pw: ok ? d.birth6 : '' };
      if (ok) dRelink(s, ph);
      dSave(s); return cleanMember(s.members[ph]);
    },
    async updateMember(phone, d) {
      const s = dLoad(); const m = s.members[phone]; if (!m) throw fail('회원을 찾지 못했습니다.');
      Object.assign(m, { name: d.name, gender: d.gender, birth6: d.birth6, joinDate: d.joinDate, memo: d.memo || '' }); dSave(s); return cleanMember(m);
    },
    async deleteMember(phone) {
      const s = dLoad(), m = s.members[phone], g = s.managers[phone];
      if (m && g && g.linked === 'member') { g.linked = 'own'; g.mustChange = false; g._pw = m._pw; }     // 회원에서 빠져도 업체 담당자로는 남는다
      delete s.members[phone]; dSave(s);
    },
    async setActive(phone, on) { const s = dLoad(); if (s.members[phone]) { s.members[phone].active = !!on; dSave(s); } },
    async makeAccount(phone) {
      await wait(null, 60); const s = dLoad(); const m = s.members[phone];
      if (!m) throw fail('회원을 찾지 못했습니다.');
      if (!/^\d{6}$/.test(m.birth6 || '')) throw fail('생년월일 6자리가 없습니다.');
      if (m.uid) m.oldUids = [...(m.oldUids || []), m.uid];      // 초기화 전 계정으로 남긴 이용 기록도 이 회원 것으로 세기 위해
      m.gen = m.accountReady ? (m.gen || 0) + 1 : (m.gen || 0); m.accountReady = true; m.mustChange = true; m._pw = m.birth6; m.uid = 'demo' + Date.now();
      dRelink(s, phone);
      dSave(s); return cleanMember(m);
    },
    async importMembers(rows) {
      const s = dLoad(); let added = 0;
      rows.forEach(r => {
        const ph = digits(r.phone); if (s.members[ph]) return;
        s.members[ph] = { ...cleanMember({ ...r, phone: ph }), active: true, mustChange: true, accountReady: false, gen: 0, uid: '', _pw: '' }; added++;
      });
      dSave(s); return added;
    },

    async listPartners(all) { await wait(); return Object.values(dLoad().partners).filter(p => all || p.visible !== false); },
    async getPhoto(id) { return dLoad().photos[id] || ''; },
    async savePartner(d, photo) {
      const s = dLoad(); const id = d.id || 'p' + Date.now();
      s.partners[id] = { ...(s.partners[id] || {}), ...d, id, updatedAt: Date.now() };
      if (photo !== undefined) { if (photo) s.photos[id] = photo; else delete s.photos[id]; }
      try { dSave(s); } catch (e) { throw fail('연습 모드 저장 공간이 가득 찼습니다. 사진을 줄여 주세요.'); }
      return s.partners[id];
    },
    async deletePartner(id) {
      const s = dLoad(); delete s.partners[id]; delete s.photos[id]; delete s.photosOld[id]; s.edits = s.edits.filter(e => e.partnerId !== id);
      Object.values(s.managers).forEach(g => { g.partnerIds = g.partnerIds.filter(x => x !== id); if (!g.partnerIds.length) delete s.managers[g.phone]; });
      dSave(s);
    },

    /* 업체 담당자 (관리 화면) */
    async listManagers() { return Object.values(dLoad().managers).map(cleanMgr); },
    async setManager(partnerId, phone, name, initPw) {
      await wait(null, 60); const s = dLoad(), p = s.partners[partnerId]; if (!p) throw fail('업체를 찾지 못했습니다.');
      phone = digits(phone); name = (name || '').trim();
      const cur = Object.values(s.managers).find(g => g.partnerIds.includes(partnerId));
      if (cur && cur.phone === phone) { if (name) cur.name = name; dSave(s); return { kind: 'same' }; }
      if (phone && !validPhone(phone)) throw fail('담당자 휴대폰 번호를 정확히 입력해 주세요.');
      let g = phone ? s.managers[phone] : null, kind = 'none';
      if (phone && !g) {
        const m = s.members[phone];
        if (m && m.accountReady) { g = { phone, name: name || m.name, partnerIds: [], linked: 'member', uid: m.uid, gen: m.gen }; kind = 'member'; }
        else { if (!initPw || initPw.length < 6) throw fail('처음 비밀번호를 6자 이상으로 정해 주세요.'); g = { phone, name, partnerIds: [], linked: 'own', uid: 'demoM' + Date.now(), gen: 0, mustChange: true, _pw: initPw }; kind = 'new'; }
      } else if (g) { kind = 'existing'; if (name) g.name = name; }
      if (cur) { cur.partnerIds = cur.partnerIds.filter(x => x !== partnerId); if (!cur.partnerIds.length) delete s.managers[cur.phone]; }
      if (g) { g.partnerIds.push(partnerId); s.managers[phone] = g; }
      p.mgrUid = g ? g.uid : ''; dSave(s);
      return { kind, phone, name: g ? g.name : '' };
    },
    async resetManager(phone, initPw) {
      await wait(null, 60); const s = dLoad(), g = s.managers[phone]; if (!g) throw fail('담당자를 찾지 못했습니다.');
      if (g.linked === 'member') throw fail('재단 회원이기도 한 담당자입니다. 「회원」 메뉴에서 비밀번호 초기화를 해 주세요.');
      if (!initPw || initPw.length < 6) throw fail('처음 비밀번호를 6자 이상으로 정해 주세요.');
      g.gen = (g.gen || 0) + 1; g.uid = 'demoM' + Date.now(); g.mustChange = true; g._pw = initPw;
      g.partnerIds.forEach(id => { if (s.partners[id]) s.partners[id].mgrUid = g.uid; }); dSave(s);
    },
    /* 업체 담당자 (업체 화면) */
    async myPartners(ids) { const s = dLoad(), uid = localStorage.getItem('bf_demo_uid'); return (ids || []).map(id => s.partners[id]).filter(p => p && p.mgrUid === uid); },
    async managerSave(id, d, photo) {
      await wait(); const s = dLoad(), p = s.partners[id], uid = localStorage.getItem('bf_demo_uid');
      if (!p || p.mgrUid !== uid) throw dDenied();
      const changes = diffPartner(p, d), photoChanged = photo !== undefined;
      if (!changes.length && !photoChanged) return { changed: false };
      changes.forEach(c => { p[c.k] = c.after; });
      if (photoChanged) { s.photosOld[id] = { data: s.photos[id] || '', thumb: p.thumb || '' }; if (photo) s.photos[id] = photo; else delete s.photos[id]; p.thumb = d.thumb || ''; }
      p.updatedAt = p.editedAt = Date.now(); p.unseen = true;
      s.edits.push({ id: 'e' + Date.now(), partnerId: id, partnerName: p.name, at: Date.now(), seen: false, photoChanged, changes });
      try { dSave(s); } catch (e) { throw fail('연습 모드 저장 공간이 가득 찼습니다. 사진을 줄여 주세요.'); }
      return { changed: true, partner: p };
    },
    /* 수정 이력 (관리 화면) */
    async listEdits() { return dLoad().edits.slice().sort((a, b) => b.at - a.at); },
    async markSeen(partnerId) { const s = dLoad(); s.edits.forEach(e => { if (e.partnerId === partnerId) e.seen = true; }); if (s.partners[partnerId]) s.partners[partnerId].unseen = false; dSave(s); },
    async getOldPhoto(id) { return dLoad().photosOld[id] || null; },

    /* 행사 안내 */
    async listEvents(all) { await wait(null, 60); return Object.values(dLoad().events).filter(e => all || e.visible !== false); },
    async getEventPhotos(id) { return dLoad().eventPhotos[id] || []; },
    async saveEvent(d, photos) {
      const s = dLoad(), id = d.id || 'ev' + Date.now();
      s.events[id] = { ...(s.events[id] || { createdAt: Date.now() }), ...d, id, updatedAt: Date.now() };
      if (photos !== undefined) { if (photos.length) s.eventPhotos[id] = photos; else delete s.eventPhotos[id]; }
      try { dSave(s); } catch (e) { throw fail('연습 모드 저장 공간이 가득 찼습니다. 사진 수를 줄여 주세요.'); }
      return s.events[id];
    },
    async deleteEvent(id) { const s = dLoad(); delete s.events[id]; delete s.eventPhotos[id]; dSave(s); },
    /* 엑셀 대조를 마지막으로 한 날 */
    async getCompareAt() { return dLoad().meta.compareAt || ''; },
    async setCompareAt(day) { const s = dLoad(); s.meta.compareAt = day; dSave(s); },

    /* 할인 확인 */
    async issueCode(me) {
      const s = dLoad(), uid = localStorage.getItem('bf_demo_uid'), m = s.members[me.phone]; s.codes = s.codes || {};
      if (!m || m.uid !== uid || !m.active) throw dDenied();
      Object.keys(s.codes).forEach(k => { if (s.codes[k].uid === uid || s.codes[k].exp < Date.now()) delete s.codes[k]; });
      let code; do { code = newCode(); } while (s.codes[code]);
      s.codes[code] = { uid, name: maskName(m.name), gender: m.gender || '', age: ageBand(m.birth6), exp: Date.now() + CODE_MS, used: false };
      dSave(s); return { code, exp: s.codes[code].exp };
    },
    watchCode(code, cb) { const t = setInterval(() => cb((dLoad().codes || {})[code] || null), 1000); return () => clearInterval(t); },
    async confirmCode(code, p) {
      await wait(); const s = dLoad(), uid = localStorage.getItem('bf_demo_uid'), sp = s.partners[p.id]; s.codes = s.codes || {}; s.visits = s.visits || {};
      if (!uid || !sp || sp.mgrUid !== uid) throw fail('이 업체의 담당자가 아닙니다.');
      const c = s.codes[code];
      if (!c) throw fail(CODE_MSG.none); if (c.exp < Date.now()) throw fail(CODE_MSG.old); if (c.used) throw fail(CODE_MSG.used); if (c.uid === uid) throw fail(CODE_MSG.self);
      const t = ymdNow(), id = visitId(c.uid, p.id, t), already = !!s.visits[id];
      if (!already) s.visits[id] = { muid: c.uid, partnerId: p.id, partnerName: sp.name, category: sp.category || '', city: sp.city || '', dong: sp.dong || '', gender: c.gender, age: c.age, code, by: uid, y: t.y, m: t.m, d: t.d, day: today(), ym: today().slice(0, 7), at: Date.now() };
      Object.assign(c, { used: true, partnerId: p.id, partnerName: sp.name, usedAt: Date.now() }); dSave(s);
      return { name: c.name, already };
    },
    async myVisits() { const uid = localStorage.getItem('bf_demo_uid'); return Object.values(dLoad().visits || {}).filter(v => v.muid === uid); },
    async mgrVisitCount(ym) { const uid = localStorage.getItem('bf_demo_uid'), o = {}; Object.values(dLoad().visits || {}).forEach(v => { if (v.by === uid && v.ym === ym) o[v.partnerId] = (o[v.partnerId] || 0) + 1; }); return o; },
    async listVisits(from, to) { await wait(); return Object.values(dLoad().visits || {}).filter(v => v.day >= from && v.day <= to); },

    async recordUsage(me, p) {
      const s = dLoad(); const id = me.phone + '_' + p.id + '_' + today().replace(/-/g, '');
      if (!s.usage[id]) { s.usage[id] = { member: me.phone, partnerId: p.id, partnerName: p.name, category: p.category, city: p.city, dong: p.dong, gender: me.gender, age: ageBand(me.birth6), day: today(), ym: today().slice(0, 7), at: Date.now() }; dSave(s); }
    },
    async listUsage(from, to) { await wait(); return Object.values(dLoad().usage).filter(u => u.day >= from && u.day <= to); },
    async countUsage() { return Object.keys(dLoad().usage).length; },
    watchVersion() { },
    async publishVersion() { },
    resetDemo() { localStorage.removeItem(DKEY); localStorage.removeItem('bf_demo_member'); localStorage.removeItem('bf_demo_uid'); }
  };

  /* ═════════════ 진짜 서버 (Firebase) ═════════════ */
  let app, auth, db, busy = false, mePhone = '', has = { member: false, mgr: false };
  const FV = () => firebase.firestore.FieldValue;
  const emailOf = (phone, gen) => phone + '.' + gen + '@' + (CFG.memberDomain || CFG.firebase.authDomain);
  const fromDoc = s => cleanMember({ ...s.data(), phone: s.id });
  const mgrDoc = s => cleanMgr({ ...s.data(), phone: s.id });
  const ms = t => (t && t.toMillis ? t.toMillis() : (t || 0));
  // 로그인한 사람이 회원인지, 업체 담당자인지(둘 다일 수도) 읽는다. 내 것이 아니면 서버가 막으므로 '없음'으로 본다.
  async function loadSession(phone) {
    const get = async path => { try { const s = await db.doc(path).get(); return s.exists ? s : null; } catch (e) { if (e.code === 'permission-denied') return null; throw e; } };
    const [m, g] = await Promise.all([get('members/' + phone), get('managers/' + phone)]);
    if (!m && !g) return null;
    const se = { member: m ? fromDoc(m) : null, mgr: g ? mgrDoc(g) : null };
    mePhone = phone; has = { member: !!m, mgr: !!g };
    localStorage.setItem('bf_me', JSON.stringify({ phone, member: se.member, mgr: se.mgr }));
    return se;
  }
  const denied = msg => { const e = fail(msg || '회원 정보를 찾지 못했습니다.'); e.code = 'permission-denied'; return e; };
  async function bumpGen(gen) {
    const meta = await db.doc('meta/public').get();
    if (!meta.exists || (meta.data().maxGen || 0) < gen) await db.doc('meta/public').set({ maxGen: gen }, { merge: true });
  }

  // 회원 계정 만들기 : 관리자 로그인을 건드리지 않도록 따로 띄운 연결에서 만든다.
  async function createAccount(phone, birth6, startGen) {
    const sec = firebase.apps.find(a => a.name === 'acct') || firebase.initializeApp(CFG.firebase, 'acct');
    await sec.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
    let gen = startGen || 0;
    for (let i = 0; i < 12; i++) {
      try {
        const cred = await sec.auth().createUserWithEmailAndPassword(emailOf(phone, gen), birth6);
        const uid = cred.user.uid; await sec.auth().signOut(); return { uid, gen };
      } catch (e) { if (e.code === 'auth/email-already-in-use') { gen++; continue; } throw e; }
    }
    throw fail('계정을 만들지 못했습니다. (같은 번호의 계정이 너무 많습니다)');
  }

  const live = {
    async init(role) {
      app = role === 'admin' ? firebase.initializeApp(CFG.firebase, 'admin') : firebase.initializeApp(CFG.firebase);
      auth = app.auth(); db = app.firestore();
      if (role === 'admin') await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
    },
    onAuth(role, cb) {
      auth.onAuthStateChanged(async u => {
        if (busy) return;
        if (!u) { mePhone = ''; cb(null); return; }
        if (role === 'admin') { cb({ role: 'admin', email: u.email }); return; }
        const m = /^(\d+)\.(\d+)@/.exec(u.email || '');
        if (!m) { await auth.signOut(); return; }
        try {
          const se = await loadSession(m[1]);
          if (!se) throw { code: 'permission-denied' };
          cb({ role: 'member', ...se });
        } catch (e) {
          if (e.code === 'permission-denied') { await auth.signOut(); return; }       // 삭제됐거나 비밀번호가 초기화된 사람
          let c = null; try { c = JSON.parse(localStorage.getItem('bf_me')); } catch (x) { }
          if (c && c.phone === m[1] && (c.member || c.mgr)) { mePhone = m[1]; has = { member: !!c.member, mgr: !!c.mgr }; cb({ role: 'member', member: c.member || null, mgr: c.mgr || null, offline: true }); } else cb(null);
        }
      });
    },
    async memberLogin(phone, pw) {
      phone = digits(phone); busy = true;
      try {
        let maxGen = 0;
        try { const s = await db.doc('meta/public').get(); maxGen = (s.exists && s.data().maxGen) || 0; } catch (e) { }
        const cached = parseInt(localStorage.getItem('bf_gen_' + phone) || '0', 10) || 0;
        const order = [cached]; for (let g = 0; g <= maxGen; g++) if (!order.includes(g)) order.push(g);
        for (const g of order) {
          try {
            await auth.signInWithEmailAndPassword(emailOf(phone, g), pw);
            const se = await loadSession(phone);
            if (se) { localStorage.setItem('bf_gen_' + phone, g); return se; }
            await auth.signOut();
          } catch (e) {
            if (auth.currentUser) await auth.signOut().catch(() => { });
            if (e.code === 'auth/too-many-requests' || e.code === 'auth/network-request-failed' || e.code === 'unavailable') throw friendly(e);
          }
        }
        throw fail('휴대폰 번호 또는 비밀번호가 맞지 않습니다.');
      } finally { busy = false; }
    },
    async refreshMe() {
      if (!mePhone || !auth.currentUser) throw denied();
      const se = await loadSession(mePhone);      // 삭제·초기화된 사람이면 회원도 담당자도 아니게 된다
      if (!se) throw denied();
      return se;
    },
    async changePassword(curPw, newPw) {
      const u = auth.currentUser; if (!u) throw fail('로그인이 풀렸습니다. 다시 로그인해 주세요.');
      try {
        if (curPw != null) await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, curPw));
        await u.updatePassword(newPw);
      } catch (e) {
        if (curPw != null && /wrong-password|invalid-credential|invalid-login/.test(e.code || '')) throw fail('지금 비밀번호가 맞지 않습니다.');
        if (e.code === 'auth/requires-recent-login') throw fail('로그아웃한 뒤 다시 로그인하고 바꿔 주세요.');
        throw friendly(e);
      }
      await db.doc((has.member ? 'members/' : 'managers/') + mePhone).update({ mustChange: false, pwChangedAt: FV().serverTimestamp() }).catch(() => { });
    },
    async adminChangePassword(curPw, newPw) {      // 관리자 본인 비밀번호 : 지금 비밀번호를 다시 확인한 뒤 바꾼다
      const u = auth.currentUser; if (!u || !u.email) throw fail('로그인이 풀렸습니다. 다시 로그인해 주세요.');
      try {
        await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, curPw));
        await u.updatePassword(newPw);
      } catch (e) {
        if (/wrong-password|invalid-credential|invalid-login/.test(e.code || '')) throw fail('지금 비밀번호가 맞지 않습니다.');
        if (e.code === 'auth/weak-password') throw fail('새 비밀번호가 너무 쉽습니다. 더 길게 정해 주세요.');
        if (e.code === 'auth/too-many-requests') throw fail('여러 번 틀려서 잠시 막혔습니다. 조금 뒤에 다시 해 주세요.');
        if (e.code === 'auth/requires-recent-login') throw fail('로그아웃한 뒤 다시 로그인하고 바꿔 주세요.');
        throw friendly(e);
      }
    },
    async adminLogin(email, pw) {
      try { const c = await auth.signInWithEmailAndPassword(email, pw); return { role: 'admin', email: c.user.email }; }
      catch (e) { throw /wrong-password|invalid-credential|invalid-login|user-not-found|invalid-email/.test(e.code || '') ? fail('이메일 또는 비밀번호가 맞지 않습니다.') : friendly(e); }
    },
    async logout() { mePhone = ''; localStorage.removeItem('bf_me'); await auth.signOut(); },

    async listMembers() { try { const q = await db.collection('members').get(); return q.docs.map(fromDoc); } catch (e) { throw friendly(e); } },
    async addMember(d) {
      const ph = digits(d.phone); const ref = db.doc('members/' + ph);
      try {
        if ((await ref.get()).exists) throw fail('이미 등록된 휴대폰 번호입니다.');
        await ref.set({ name: d.name || '', gender: d.gender || '', birth6: d.birth6 || '', joinDate: d.joinDate || '', memo: d.memo || '', active: true, mustChange: true, accountReady: false, gen: 0, uid: '', createdAt: FV().serverTimestamp() });
      } catch (e) { throw friendly(e); }
      if (/^\d{6}$/.test(d.birth6 || '')) return this.makeAccount(ph);
      return fromDoc(await ref.get());
    },
    async updateMember(phone, d) {
      try { await db.doc('members/' + phone).update({ name: d.name || '', gender: d.gender || '', birth6: d.birth6 || '', joinDate: d.joinDate || '', memo: d.memo || '', updatedAt: FV().serverTimestamp() }); return fromDoc(await db.doc('members/' + phone).get()); }
      catch (e) { throw friendly(e); }
    },
    async deleteMember(phone) {
      try {
        await db.doc('members/' + phone).delete();
        const g = await db.doc('managers/' + phone).get();      // 회원에서 빠져도 업체 담당자로는 남는다 (같은 비밀번호 그대로)
        if (g.exists && g.data().linked === 'member') await g.ref.update({ linked: 'own', mustChange: false });
      } catch (e) { throw friendly(e); }
    },
    async setActive(phone, on) { try { await db.doc('members/' + phone).update({ active: !!on, updatedAt: FV().serverTimestamp() }); } catch (e) { throw friendly(e); } },
    // 계정 만들기 = 처음 만들 때와 비밀번호 초기화 때 모두 씀 (새 계정을 만들어 회원에게 연결)
    async makeAccount(phone) {
      const ref = db.doc('members/' + phone);
      try {
        const s = await ref.get(); if (!s.exists) throw fail('회원을 찾지 못했습니다.');
        const m = fromDoc(s);
        if (!/^\d{6}$/.test(m.birth6)) throw fail('생년월일 6자리가 없습니다.');
        const r = await createAccount(phone, m.birth6, m.accountReady ? m.gen + 1 : m.gen);
        const up = { uid: r.uid, gen: r.gen, accountReady: true, mustChange: true, updatedAt: FV().serverTimestamp() };
        if (m.uid) up.oldUids = FV().arrayUnion(m.uid);      // 초기화 전 계정으로 남긴 이용 기록도 이 회원 것으로 세기 위해
        await ref.update(up);
        await bumpGen(r.gen);
        const g = await db.doc('managers/' + phone).get();      // 같은 번호의 업체 담당자도 새 계정을 쓰게 연결
        if (g.exists) {
          const b = db.batch(); b.update(g.ref, { uid: r.uid, gen: r.gen, linked: 'member', mustChange: false });
          (g.data().partnerIds || []).forEach(id => b.update(db.doc('partners/' + id), { mgrUid: r.uid })); await b.commit();
        }
        return fromDoc(await ref.get());
      } catch (e) { throw friendly(e); }
    },
    async importMembers(rows) {
      try {
        const have = new Set((await db.collection('members').get()).docs.map(d => d.id));
        const list = rows.filter(r => !have.has(digits(r.phone)));
        for (let i = 0; i < list.length; i += 400) {
          const b = db.batch();
          list.slice(i, i + 400).forEach(r => b.set(db.doc('members/' + digits(r.phone)), { name: r.name || '', gender: r.gender || '', birth6: r.birth6 || '', joinDate: r.joinDate || '', memo: '', active: true, mustChange: true, accountReady: false, gen: 0, uid: '', createdAt: FV().serverTimestamp() }));
          await b.commit();
        }
        return list.length;
      } catch (e) { throw friendly(e); }
    },

    async listPartners(all) {
      try {
        const q = all ? await db.collection('partners').get() : await db.collection('partners').where('visible', '==', true).get();
        return q.docs.map(d => ({ ...d.data(), id: d.id }));
      } catch (e) { throw friendly(e); }
    },
    async getPhoto(id) { try { const s = await db.doc('partnerPhotos/' + id).get(); return s.exists ? s.data().data || '' : ''; } catch (e) { return ''; } },
    async savePartner(d, photo) {
      try {
        const ref = d.id ? db.doc('partners/' + d.id) : db.collection('partners').doc();
        const body = { ...d }; delete body.id; body.updatedAt = FV().serverTimestamp();
        await ref.set(body, { merge: true });
        if (photo !== undefined) { if (photo) await db.doc('partnerPhotos/' + ref.id).set({ data: photo }); else await db.doc('partnerPhotos/' + ref.id).delete(); }
        return { ...d, id: ref.id };
      } catch (e) { throw friendly(e); }
    },
    async deletePartner(id) {
      try {
        const b = db.batch();
        b.delete(db.doc('partners/' + id)); b.delete(db.doc('partnerPhotos/' + id)); b.delete(db.doc('partnerPhotosOld/' + id));
        (await db.collection('partnerEdits').where('partnerId', '==', id).get()).docs.forEach(d => b.delete(d.ref));
        (await db.collection('managers').where('partnerIds', 'array-contains', id).get()).docs.forEach(d => {
          if ((d.data().partnerIds || []).length <= 1) b.delete(d.ref); else b.update(d.ref, { partnerIds: FV().arrayRemove(id) });
        });
        await b.commit();
      } catch (e) { throw friendly(e); }
    },

    /* 업체 담당자 (관리 화면) */
    async listManagers() { try { return (await db.collection('managers').get()).docs.map(mgrDoc); } catch (e) { throw friendly(e); } },
    // 업체에 담당자를 정한다. 회원이면 회원 계정을, 이미 다른 업체 담당자면 그 계정을 그대로 쓰고, 처음인 번호만 새 계정을 만든다.
    async setManager(partnerId, phone, name, initPw) {
      phone = digits(phone); name = (name || '').trim();
      try {
        const all = (await db.collection('managers').get()).docs.map(mgrDoc);
        const cur = all.find(g => g.partnerIds.includes(partnerId));
        if (cur && cur.phone === phone) { if (name && name !== cur.name) await db.doc('managers/' + phone).update({ name }); return { kind: 'same' }; }
        if (phone && !validPhone(phone)) throw fail('담당자 휴대폰 번호를 정확히 입력해 주세요.');
        const g = phone ? all.find(x => x.phone === phone) : null; let mem = null, made = null;
        if (phone && !g) {
          const s = await db.doc('members/' + phone).get(); mem = s.exists ? fromDoc(s) : null;
          if (!(mem && mem.accountReady && mem.uid)) {
            mem = null; if (!initPw || initPw.length < 6) throw fail('처음 비밀번호를 6자 이상으로 정해 주세요.');
            made = await createAccount(phone, initPw, 0);
          }
        }
        const b = db.batch(); let uid = '', kind = 'none', nm = '';
        if (cur) { if (cur.partnerIds.length <= 1) b.delete(db.doc('managers/' + cur.phone)); else b.update(db.doc('managers/' + cur.phone), { partnerIds: FV().arrayRemove(partnerId) }); }
        if (phone) {
          const ref = db.doc('managers/' + phone), at = FV().serverTimestamp();
          if (g) { uid = g.uid; kind = 'existing'; nm = name || g.name; b.update(ref, name ? { partnerIds: FV().arrayUnion(partnerId), name } : { partnerIds: FV().arrayUnion(partnerId) }); }
          else if (mem) { uid = mem.uid; kind = 'member'; nm = name || mem.name; b.set(ref, { name: nm, partnerIds: [partnerId], linked: 'member', uid, gen: mem.gen, mustChange: false, createdAt: at }); }
          else { uid = made.uid; kind = 'new'; nm = name; b.set(ref, { name, partnerIds: [partnerId], linked: 'own', uid, gen: made.gen, mustChange: true, createdAt: at }); }
        }
        b.update(db.doc('partners/' + partnerId), { mgrUid: uid });
        await b.commit();
        if (made) await bumpGen(made.gen);
        return { kind, phone, name: nm };
      } catch (e) { throw friendly(e); }
    },
    async resetManager(phone, initPw) {
      try {
        const s = await db.doc('managers/' + phone).get(); if (!s.exists) throw fail('담당자를 찾지 못했습니다.');
        const g = mgrDoc(s);
        if (g.linked === 'member') throw fail('재단 회원이기도 한 담당자입니다. 「회원」 메뉴에서 비밀번호 초기화를 해 주세요.');
        if (!initPw || initPw.length < 6) throw fail('처음 비밀번호를 6자 이상으로 정해 주세요.');
        const r = await createAccount(phone, initPw, g.gen + 1);
        const b = db.batch(); b.update(s.ref, { uid: r.uid, gen: r.gen, mustChange: true });
        g.partnerIds.forEach(id => b.update(db.doc('partners/' + id), { mgrUid: r.uid })); await b.commit();
        await bumpGen(r.gen);
      } catch (e) { throw friendly(e); }
    },
    /* 업체 담당자 (업체 화면) */
    async myPartners(ids) {
      const out = [];
      for (const id of ids || []) { try { const s = await db.doc('partners/' + id).get(); if (s.exists) out.push({ ...s.data(), id: s.id }); } catch (e) { if (e.code !== 'permission-denied') throw friendly(e); } }
      return out;
    },
    // 담당자가 고치면 : 업체 정보를 바로 바꾸고, 바뀌기 전·후를 기록으로 남기고, 관리 화면에 「최근 수정됨」이 뜨게 한다
    async managerSave(id, d, photo) {
      try {
        const ref = db.doc('partners/' + id), cs = await ref.get(); if (!cs.exists) throw denied('업체 정보를 찾지 못했습니다.');
        const cur = cs.data(), changes = diffPartner(cur, d), photoChanged = photo !== undefined;
        if (!changes.length && !photoChanged) return { changed: false };
        const at = FV().serverTimestamp(), b = db.batch(), up = { updatedAt: at, editedAt: at, unseen: true };
        changes.forEach(c => { up[c.k] = c.after; });
        if (photoChanged) {
          const old = await db.doc('partnerPhotos/' + id).get();
          b.set(db.doc('partnerPhotosOld/' + id), { data: old.exists ? old.data().data || '' : '', thumb: cur.thumb || '', at });
          if (photo) b.set(db.doc('partnerPhotos/' + id), { data: photo }); else b.delete(db.doc('partnerPhotos/' + id));
          up.thumb = d.thumb || '';
        }
        b.update(ref, up);
        b.set(db.collection('partnerEdits').doc(), { partnerId: id, partnerName: cur.name || '', uid: auth.currentUser.uid, at, seen: false, photoChanged, changes });
        await b.commit();
        return { changed: true, partner: { ...cur, ...up, id, updatedAt: Date.now(), editedAt: Date.now() } };
      } catch (e) { if (e.code === 'permission-denied' && !e.friendly) throw denied('이 업체를 고칠 권한이 없습니다. 재단 사무실에 문의해 주세요.'); throw friendly(e); }
    },
    /* 수정 이력 (관리 화면) */
    async listEdits() {
      try { return (await db.collection('partnerEdits').orderBy('at', 'desc').limit(300).get()).docs.map(d => ({ ...d.data(), id: d.id, at: ms(d.data().at) })); } catch (e) { throw friendly(e); }
    },
    async markSeen(partnerId) {
      try {
        const b = db.batch();
        (await db.collection('partnerEdits').where('partnerId', '==', partnerId).where('seen', '==', false).get()).docs.forEach(d => b.update(d.ref, { seen: true }));
        b.update(db.doc('partners/' + partnerId), { unseen: false }); await b.commit();
      } catch (e) { throw friendly(e); }
    },
    async getOldPhoto(id) { try { const s = await db.doc('partnerPhotosOld/' + id).get(); return s.exists ? s.data() : null; } catch (e) { return null; } },

    /* 행사 안내 : 보이는 행사는 로그인하지 않아도 읽는다. 사진은 행사 문서 아래 photos 에 한 장씩 */
    async listEvents(all) {
      try {
        const q = all ? await db.collection('events').get() : await db.collection('events').where('visible', '==', true).get();
        return q.docs.map(d => ({ ...d.data(), id: d.id, createdAt: ms(d.data().createdAt), updatedAt: ms(d.data().updatedAt) }));
      } catch (e) { throw friendly(e); }
    },
    async getEventPhotos(id) {
      try { return (await db.collection('events/' + id + '/photos').get()).docs.sort((a, b) => (+a.id) - (+b.id)).map(d => d.data().data || '').filter(Boolean); } catch (e) { return []; }
    },
    async saveEvent(d, photos) {
      try {
        const ref = d.id ? db.doc('events/' + d.id) : db.collection('events').doc();
        const body = { ...d }; delete body.id; body.updatedAt = FV().serverTimestamp(); if (!d.id) body.createdAt = FV().serverTimestamp();
        await ref.set(body, { merge: true });
        if (photos !== undefined) {
          const old = await ref.collection('photos').get(), b = db.batch();
          old.docs.forEach(x => { if (+x.id >= photos.length) b.delete(x.ref); });
          photos.forEach((p, i) => b.set(ref.collection('photos').doc(String(i)), { data: p }));
          await b.commit();
        }
        return { ...d, id: ref.id };
      } catch (e) { throw friendly(e); }
    },
    async deleteEvent(id) {
      try {
        const ref = db.doc('events/' + id), b = db.batch();
        (await ref.collection('photos').get()).docs.forEach(x => b.delete(x.ref)); b.delete(ref); await b.commit();
      } catch (e) { throw friendly(e); }
    },
    /* 엑셀 대조를 마지막으로 한 날 (날짜만 남긴다. 올린 엑셀은 서버에 저장하지 않는다) */
    async getCompareAt() { try { const s = await db.doc('meta/public').get(); return (s.exists && s.data().compareAt) || ''; } catch (e) { return ''; } },
    async setCompareAt(day) { try { await db.doc('meta/public').set({ compareAt: day }, { merge: true }); } catch (e) { throw friendly(e); } },

    /* 할인 확인
       codes/{4자리}   : 회원증을 열 때 회원이 만든다 (가린 이름·성별·연령대·끝나는 시각). 전화번호는 넣지 않는다
       codeOwners/{uid}: 그 숫자의 주인이 혜택이 켜진 회원임을 서버가 확인하는 데 쓴다 (본인과 관리자만 읽음)
       visits/{회원_업체_날짜} : 업체 담당자가 숫자를 넣어 확인하면 남는다. 같은 회원·같은 업체는 하루 1건 */
    async issueCode(me) {
      const uid = auth.currentUser && auth.currentUser.uid; if (!uid || !mePhone) throw denied('로그인이 풀렸습니다.');
      const own = db.doc('codeOwners/' + uid);
      try { const o = await own.get(); if (o.exists && o.data().code) await db.doc('codes/' + o.data().code).delete(); } catch (e) { }
      let last;
      for (let i = 0; i < 6; i++) {            // 다른 회원이 쓰고 있는 숫자와 겹치면 서버가 막으므로 다른 숫자로 다시 해 본다
        const code = newCode(), exp = Date.now() + CODE_MS, b = db.batch();
        b.set(own, { member: mePhone, code, at: FV().serverTimestamp() });
        b.set(db.doc('codes/' + code), { uid, name: maskName(me.name), gender: me.gender || '', age: ageBand(me.birth6), exp, used: false });
        try { await b.commit(); return { code, exp }; } catch (e) { last = e; if (e.code !== 'permission-denied') break; }
      }
      throw friendly(last);
    },
    watchCode(code, cb) { return db.doc('codes/' + code).onSnapshot(s => cb(s.exists ? s.data() : null), () => { }); },
    async confirmCode(code, p) {
      const uid = auth.currentUser && auth.currentUser.uid; if (!uid) throw fail('로그인이 풀렸습니다. 다시 로그인해 주세요.');
      try {
        const cref = db.doc('codes/' + code), cs = await cref.get();
        if (!cs.exists) throw fail(CODE_MSG.none);
        const c = cs.data();
        if (c.exp < Date.now()) throw fail(CODE_MSG.old); if (c.used) throw fail(CODE_MSG.used); if (c.uid === uid) throw fail(CODE_MSG.self);
        const t = ymdNow(), vref = db.doc('visits/' + visitId(c.uid, p.id, t)), claim = { used: true, partnerId: p.id, partnerName: p.name || '', usedAt: FV().serverTimestamp() };
        let already = false;
        try { already = (await vref.get()).exists; } catch (e) { if (e.code === 'permission-denied') already = true; else throw e; }
        if (already) await cref.update(claim);
        else {
          const b = db.batch();
          b.set(vref, { muid: c.uid, partnerId: p.id, partnerName: p.name || '', category: p.category || '', city: p.city || '', dong: p.dong || '', gender: c.gender || '', age: c.age || '', code, by: uid, y: t.y, m: t.m, d: t.d, day: today(), ym: today().slice(0, 7), at: FV().serverTimestamp() });
          b.update(cref, claim); await b.commit();
        }
        return { name: c.name || '', already };
      } catch (e) { throw friendly(e); }
    },
    async myVisits() {
      const uid = auth.currentUser && auth.currentUser.uid; if (!uid) return [];
      return (await db.collection('visits').where('muid', '==', uid).get()).docs.map(d => ({ ...d.data(), at: ms(d.data().at) }));
    },
    async mgrVisitCount(ym) {
      const uid = auth.currentUser && auth.currentUser.uid, o = {}; if (!uid) return o;
      (await db.collection('visits').where('by', '==', uid).where('ym', '==', ym).get()).docs.forEach(d => { const k = d.data().partnerId; o[k] = (o[k] || 0) + 1; });
      return o;
    },
    async listVisits(from, to) {
      try { return (await db.collection('visits').where('day', '>=', from).where('day', '<=', to).get()).docs.map(d => ({ ...d.data(), at: ms(d.data().at) })); } catch (e) { throw friendly(e); }
    },

    // 이용 기록 : 회원 한 명이 한 업체에서 하루 한 건만 남는다 (같은 날 다시 눌러도 늘지 않음)
    async recordUsage(me, p) {
      const id = me.phone + '_' + p.id + '_' + today().replace(/-/g, '');
      await db.doc('usage/' + id).set({ member: me.phone, uid: auth.currentUser.uid, partnerId: p.id, partnerName: p.name || '', category: p.category || '', city: p.city || '', dong: p.dong || '', gender: me.gender || '', age: ageBand(me.birth6), day: today(), ym: today().slice(0, 7), at: FV().serverTimestamp() });
    },
    async listUsage(from, to) {
      try { return (await db.collection('usage').where('day', '>=', from).where('day', '<=', to).get()).docs.map(d => d.data()); } catch (e) { throw friendly(e); }
    },
    watchVersion(cb) { try { db.doc('meta/public').onSnapshot(s => { if (s.exists && !s.metadata.hasPendingWrites && s.data().appVersion) cb(s.data().appVersion); }, () => { }); } catch (e) { } },
    async publishVersion() {
      try { const s = await db.doc('meta/public').get(); if (!s.exists || cmpVer(APP_VERSION, s.data().appVersion) > 0) await db.doc('meta/public').set({ appVersion: APP_VERSION }, { merge: true }); } catch (e) { }
    }
  };

  const impl = DEMO ? demo : live;
  return Object.assign({}, impl, { DEMO, CFG, CATS, CITIES, AGES, digits, fmtPhone, validPhone, today, cmpVer, friendly, fail, ageBand, readPhoto, evEnded, evState, sortEvents, fmtDay, fmtPeriod });
})();

/* 화면 공통 도구 */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
