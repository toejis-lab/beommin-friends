/* 범민 프렌즈 · 공통 부분 (회원 화면 index.html 과 관리 화면 admin.html 이 함께 씀)
   ▸ 버전·변경 이력, 저장(서버 또는 연습 모드)을 한곳에 둠
   ▸ 연습 모드 : 주소에 ?demo=1 이 있거나 내 컴퓨터(localhost)에서 열면 서버에 연결하지 않고
                 이 브라우저 안에만 저장함. (내 컴퓨터에서 진짜 서버로 보려면 ?live=1) */
const APP_VERSION = '0.1.1';
const CHANGELOG = [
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
    gen: m.gen || 0, uid: m.uid || '', memo: m.memo || ''
  });

  /* ═════════════ 연습 모드 (이 브라우저 안에만 저장) ═════════════ */
  const DKEY = 'bf_demo_v1';
  const demoSeed = () => {
    const P = (id, name, category, city, dong, address, phone, benefit, hours) =>
      ({ id, name, category, city, dong, address, phone, benefit, hours, visible: true, thumb: '', updatedAt: Date.now() });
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
  const dLoad = () => { try { const s = JSON.parse(localStorage.getItem(DKEY)); if (s && s.members) return s; } catch (e) { } const s = demoSeed(); dSave(s); return s; };
  const dSave = s => localStorage.setItem(DKEY, JSON.stringify(s));
  const wait = (v, ms) => new Promise(r => setTimeout(() => r(v), ms == null ? 120 : ms));

  const demo = {
    async init() { },
    onAuth(role, cb) {
      const s = dLoad();
      if (role === 'admin') { cb(sessionStorage.getItem('bf_demo_admin') ? { role: 'admin', email: sessionStorage.getItem('bf_demo_admin') } : null); return; }
      const ph = localStorage.getItem('bf_demo_member'); const m = ph && s.members[ph];
      cb(m ? { role: 'member', member: cleanMember(m) } : null);
    },
    async memberLogin(phone, pw) {
      await wait(); const m = dLoad().members[digits(phone)];
      if (!m || !m.accountReady || m._pw !== pw) throw fail('휴대폰 번호 또는 비밀번호가 맞지 않습니다.');
      localStorage.setItem('bf_demo_member', m.phone); return cleanMember(m);
    },
    async refreshMe() { const ph = localStorage.getItem('bf_demo_member'); const m = ph && dLoad().members[ph]; if (!m) { const e = fail('로그인이 풀렸습니다.'); e.code = 'permission-denied'; throw e; } return cleanMember(m); },
    async changePassword(curPw, newPw) {
      await wait(); const s = dLoad(); const m = s.members[localStorage.getItem('bf_demo_member')];
      if (!m) throw fail('로그인이 풀렸습니다.');
      if (curPw != null && m._pw !== curPw) throw fail('지금 비밀번호가 맞지 않습니다.');
      m._pw = newPw; m.mustChange = false; dSave(s);
    },
    async adminLogin(email) { await wait(); sessionStorage.setItem('bf_demo_admin', email || '연습용 관리자'); return { role: 'admin', email: email || '연습용 관리자' }; },
    async logout(role) { if (role === 'admin') sessionStorage.removeItem('bf_demo_admin'); else localStorage.removeItem('bf_demo_member'); },

    async listMembers() { await wait(); return Object.values(dLoad().members).map(cleanMember); },
    async addMember(d) {
      const s = dLoad(); const ph = digits(d.phone);
      if (s.members[ph]) throw fail('이미 등록된 휴대폰 번호입니다.');
      const ok = /^\d{6}$/.test(d.birth6 || '');
      s.members[ph] = { ...cleanMember({ ...d, phone: ph }), active: true, mustChange: true, accountReady: ok, gen: 0, uid: ok ? 'demo' + Date.now() : '', _pw: ok ? d.birth6 : '' };
      dSave(s); return cleanMember(s.members[ph]);
    },
    async updateMember(phone, d) {
      const s = dLoad(); const m = s.members[phone]; if (!m) throw fail('회원을 찾지 못했습니다.');
      Object.assign(m, { name: d.name, gender: d.gender, birth6: d.birth6, joinDate: d.joinDate, memo: d.memo || '' }); dSave(s); return cleanMember(m);
    },
    async deleteMember(phone) { const s = dLoad(); delete s.members[phone]; dSave(s); },
    async setActive(phone, on) { const s = dLoad(); if (s.members[phone]) { s.members[phone].active = !!on; dSave(s); } },
    async makeAccount(phone) {
      await wait(null, 60); const s = dLoad(); const m = s.members[phone];
      if (!m) throw fail('회원을 찾지 못했습니다.');
      if (!/^\d{6}$/.test(m.birth6 || '')) throw fail('생년월일 6자리가 없습니다.');
      m.gen = m.accountReady ? (m.gen || 0) + 1 : (m.gen || 0); m.accountReady = true; m.mustChange = true; m._pw = m.birth6; m.uid = 'demo' + Date.now();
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
    async deletePartner(id) { const s = dLoad(); delete s.partners[id]; delete s.photos[id]; dSave(s); },

    async recordUsage(me, p) {
      const s = dLoad(); const id = me.phone + '_' + p.id + '_' + today().replace(/-/g, '');
      if (!s.usage[id]) { s.usage[id] = { member: me.phone, partnerId: p.id, partnerName: p.name, category: p.category, city: p.city, dong: p.dong, gender: me.gender, day: today(), ym: today().slice(0, 7), at: Date.now() }; dSave(s); }
    },
    async countUsage() { return Object.keys(dLoad().usage).length; },
    watchVersion() { },
    async publishVersion() { },
    resetDemo() { localStorage.removeItem(DKEY); localStorage.removeItem('bf_demo_member'); }
  };

  /* ═════════════ 진짜 서버 (Firebase) ═════════════ */
  let app, auth, db, busy = false, mePhone = '';
  const FV = () => firebase.firestore.FieldValue;
  const emailOf = (phone, gen) => phone + '.' + gen + '@' + (CFG.memberDomain || CFG.firebase.authDomain);
  const fromDoc = s => cleanMember({ ...s.data(), phone: s.id });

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
          const s = await db.doc('members/' + m[1]).get();
          if (!s.exists) throw { code: 'permission-denied' };
          mePhone = m[1]; const me = fromDoc(s); localStorage.setItem('bf_me', JSON.stringify(me)); cb({ role: 'member', member: me });
        } catch (e) {
          if (e.code === 'permission-denied') { await auth.signOut(); return; }       // 삭제됐거나 비밀번호가 초기화된 회원
          let c = null; try { c = JSON.parse(localStorage.getItem('bf_me')); } catch (x) { }
          if (c && c.phone === m[1]) { mePhone = m[1]; cb({ role: 'member', member: c, offline: true }); } else cb(null);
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
            const s = await db.doc('members/' + phone).get();
            if (s.exists) { localStorage.setItem('bf_gen_' + phone, g); mePhone = phone; const me = fromDoc(s); localStorage.setItem('bf_me', JSON.stringify(me)); return me; }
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
      const s = await db.doc('members/' + mePhone).get();      // 삭제·초기화된 회원이면 여기서 'permission-denied' 오류가 난다
      if (!s.exists) { const e = fail('회원 정보를 찾지 못했습니다.'); e.code = 'permission-denied'; throw e; }
      const me = fromDoc(s); localStorage.setItem('bf_me', JSON.stringify(me)); return me;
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
      await db.doc('members/' + mePhone).update({ mustChange: false, pwChangedAt: FV().serverTimestamp() }).catch(() => { });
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
    async deleteMember(phone) { try { await db.doc('members/' + phone).delete(); } catch (e) { throw friendly(e); } },
    async setActive(phone, on) { try { await db.doc('members/' + phone).update({ active: !!on, updatedAt: FV().serverTimestamp() }); } catch (e) { throw friendly(e); } },
    // 계정 만들기 = 처음 만들 때와 비밀번호 초기화 때 모두 씀 (새 계정을 만들어 회원에게 연결)
    async makeAccount(phone) {
      const ref = db.doc('members/' + phone);
      try {
        const s = await ref.get(); if (!s.exists) throw fail('회원을 찾지 못했습니다.');
        const m = fromDoc(s);
        if (!/^\d{6}$/.test(m.birth6)) throw fail('생년월일 6자리가 없습니다.');
        const r = await createAccount(phone, m.birth6, m.accountReady ? m.gen + 1 : m.gen);
        await ref.update({ uid: r.uid, gen: r.gen, accountReady: true, mustChange: true, updatedAt: FV().serverTimestamp() });
        const meta = await db.doc('meta/public').get();
        if (!meta.exists || (meta.data().maxGen || 0) < r.gen) await db.doc('meta/public').set({ maxGen: r.gen }, { merge: true });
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
    async deletePartner(id) { try { await db.doc('partners/' + id).delete(); await db.doc('partnerPhotos/' + id).delete(); } catch (e) { throw friendly(e); } },

    // 이용 기록 : 회원 한 명이 한 업체에서 하루 한 건만 남는다 (같은 날 다시 눌러도 늘지 않음)
    async recordUsage(me, p) {
      const id = me.phone + '_' + p.id + '_' + today().replace(/-/g, '');
      await db.doc('usage/' + id).set({ member: me.phone, uid: auth.currentUser.uid, partnerId: p.id, partnerName: p.name || '', category: p.category || '', city: p.city || '', dong: p.dong || '', gender: me.gender || '', day: today(), ym: today().slice(0, 7), at: FV().serverTimestamp() });
    },
    watchVersion(cb) { try { db.doc('meta/public').onSnapshot(s => { if (s.exists && !s.metadata.hasPendingWrites && s.data().appVersion) cb(s.data().appVersion); }, () => { }); } catch (e) { } },
    async publishVersion() {
      try { const s = await db.doc('meta/public').get(); if (!s.exists || cmpVer(APP_VERSION, s.data().appVersion) > 0) await db.doc('meta/public').set({ appVersion: APP_VERSION }, { merge: true }); } catch (e) { }
    }
  };

  const impl = DEMO ? demo : live;
  return Object.assign({}, impl, { DEMO, CFG, CATS, CITIES, digits, fmtPhone, validPhone, today, cmpVer, friendly, fail });
})();

/* 화면 공통 도구 */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
