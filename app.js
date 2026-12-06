(() => {
  'use strict';
  const STORAGE_KEY = 'alkears_portal_v1';
  const ELEMENTS = ['불', '물', '바람', '땅', '나무'];
  const ELECTIVES = ['재련술', '연금술', '전술교련학', '마법역사학'];
  // 배포 관리자 설정: 사이트의 공식 학생 정보를 지정하려면 아래 값만 바꾼 뒤 배포하세요.
  // 방문자는 학생 정보 화면에서 이 값을 수정할 수 없습니다.
  const DEFAULT_STUDENT_PROFILE = { name: '', age: '', gender: '남성', year: '1', semester: '1', major: '', specialization: '', elective1: '', elective2: '' };
  const STAT_NAMES = ['마나', '체력', '재련', '연금', '전술', '리더십', '마법역사학', '성품'];
  const BUNDLED_CHARACTERS = [{"id":"bundled-student-preha","name":"데르할 프레하","category":"student","gender":"여성","element":"불","propertyLabel":"불 · 용암","mbti":"ISTJ","enneagram":"6w5","image":"assets/characters/students/student-12-preha.webp","description":"","role":"5학년 학생","bundled":true},{"id":"bundled-student-muchi","name":"데르할 무치","category":"student","gender":"남성","element":"불","propertyLabel":"불","mbti":"ESFP","enneagram":"3w2","image":"assets/characters/students/student-05-muchi.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-cohen","name":"귀네슈어 코헨","category":"student","gender":"남성","element":"물","propertyLabel":"물 · 얼음 / 바람 복수전공","mbti":"ENTJ","enneagram":"3w4","image":"assets/characters/students/student-08-cohen.webp","description":"","role":"5학년 학생","bundled":true},{"id":"bundled-student-heiner","name":"귀네슈어 헤이너","category":"student","gender":"여성","element":"물","propertyLabel":"물","mbti":"INFP","enneagram":"6w7","image":"assets/characters/students/student-13-heiner.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-seishu","name":"스피노 세이슈","category":"student","gender":"여성","element":"바람","propertyLabel":"바람","mbti":"ISTJ","enneagram":"1w9","image":"assets/characters/students/student-07-seishu.webp","description":"","role":"4학년 학생","bundled":true},{"id":"bundled-student-tatsuya","name":"스피노 타츠야","category":"student","gender":"남성","element":"바람","propertyLabel":"바람","mbti":"INTJ","enneagram":"5w6","image":"assets/characters/students/student-11-tatsuya.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-batsu","name":"에르하트 바츠","category":"student","gender":"남성","element":"땅","propertyLabel":"땅 · 금속","mbti":"ISTJ","enneagram":"1w9","image":"assets/characters/students/student-06-batsu.webp","description":"","role":"4학년 학생","bundled":true},{"id":"bundled-student-romari","name":"에르하트 로마리","category":"student","gender":"남성","element":"땅","propertyLabel":"땅","mbti":"ESTJ","enneagram":"3w2","image":"assets/characters/students/student-04-romari.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-lane","name":"하르먼 라네","category":"student","gender":"여성","element":"나무","propertyLabel":"나무 · 독","mbti":"INTJ","enneagram":"5w6","image":"assets/characters/students/student-03-lane.webp","description":"","role":"6학년 학생","bundled":true},{"id":"bundled-student-desis","name":"하르먼 데시스","category":"student","gender":"여성","element":"나무","propertyLabel":"나무","mbti":"INTP","enneagram":"5w4","image":"assets/characters/students/student-02-desis.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-kieran","name":"키어런 황","category":"student","gender":"여성","element":"물","propertyLabel":"물","mbti":"ENFJ","enneagram":"2w3","image":"assets/characters/students/student-10-kieran.webp","description":"","role":"6학년 학생","bundled":true},{"id":"bundled-student-kivior","name":"프라텔 키비오르","category":"student","gender":"여성","element":"땅","propertyLabel":"땅","mbti":"ISTJ","enneagram":"6w5","image":"assets/characters/students/student-09-kivior.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-student-takahashi","name":"후이 다카하시","category":"student","gender":"여성","element":"불","propertyLabel":"불","mbti":"ESFP","enneagram":"7w8","image":"assets/characters/students/student-01-takahashi.webp","description":"","role":"1학년 학생","bundled":true},{"id":"bundled-faculty-hines","name":"카엘 하인스","category":"faculty","gender":"여성","element":"불","propertyLabel":"불","mbti":"ENTJ","enneagram":"3w4","image":"assets/characters/faculty/faculty-08-hines.webp","description":"","role":"불 속성 교수","bundled":true},{"id":"bundled-faculty-mitsuki","name":"파르델 미츠키","category":"faculty","gender":"남성","element":"물","propertyLabel":"물","mbti":"INFJ","enneagram":"8w9","image":"assets/characters/faculty/faculty-03-mitsuki.webp","description":"","role":"물 속성 교수","bundled":true},{"id":"bundled-faculty-hatsuki","name":"스피노 하츠키","category":"faculty","gender":"남성","element":"바람","propertyLabel":"바람","mbti":"ENFJ","enneagram":"8w9","image":"assets/characters/faculty/faculty-09-hatsuki.webp","description":"","role":"바람 속성 교수","bundled":true},{"id":"bundled-faculty-riona","name":"미카엘 리오나","category":"faculty","gender":"여성","element":"땅","propertyLabel":"땅","mbti":"ESTJ","enneagram":"3w2","image":"assets/characters/faculty/faculty-01-riona.webp","description":"","role":"땅 속성 교수","bundled":true},{"id":"bundled-faculty-paredes","name":"카미키 파레데스","category":"faculty","gender":"남성","element":"나무","propertyLabel":"나무","mbti":"ENFP","enneagram":"7w6","image":"assets/characters/faculty/faculty-06-paredes.webp","description":"","role":"나무 속성 교수","bundled":true},{"id":"bundled-faculty-muhwang","name":"무황","category":"faculty","gender":"남성","element":"기타","propertyLabel":"미기재","mbti":"ISTP","enneagram":"8w9","image":"assets/characters/faculty/faculty-02-muhwang.webp","description":"","role":"재련술 교수","bundled":true},{"id":"bundled-faculty-craig","name":"레온 크레이그","category":"faculty","gender":"남성","element":"기타","propertyLabel":"미기재","mbti":"INTP","enneagram":"5w4","image":"assets/characters/faculty/faculty-05-craig.webp","description":"","role":"연금술 교수","bundled":true},{"id":"bundled-faculty-hayden","name":"가일 하이덴","category":"faculty","gender":"여성","element":"기타","propertyLabel":"미기재","mbti":"ESTJ","enneagram":"1w2","image":"assets/characters/faculty/faculty-07-hayden.webp","description":"","role":"전술교련학 교수","bundled":true},{"id":"bundled-faculty-huon","name":"후온","category":"faculty","gender":"여성","element":"기타","propertyLabel":"미기재","mbti":"INTJ","enneagram":"5w6","image":"assets/characters/faculty/faculty-10-huon.webp","description":"","role":"마법역사학 교수","bundled":true},{"id":"bundled-faculty-kei-pshi","name":"케이 프시","category":"faculty","gender":"남성","element":"기타","propertyLabel":"미기재","mbti":"미기재","enneagram":"미기재","image":"assets/characters/faculty/faculty-04-kei-pshi.webp","description":"","role":"교장","bundled":true}];
  const defaultData = () => ({
    profile: { ...DEFAULT_STUDENT_PROFILE },
    stats: { 마나: 0, 체력: 0, 재련: 0, 연금: 0, 전술: 0, 리더십: 0, 마법역사학: 0, 성품: 0 },
    battle: { win: 0, draw: 0, loss: 0, exp: 0, history: [] },
    exploration: { collected: [], visitedAreas: [], lastFinds: [] },
    academic: { years: {} },
    userNote: { source: '', compressed: '' },
    characters: BUNDLED_CHARACTERS.map(entry => ({ ...entry })), aptitude: null, lastSaved: null
  });
  const BATTLE_STUDENTS = [
    { id:'duelist-a', name:'교내 대련생 A', role:'1학년 학생', gender:'여성', element:'불', hp:100, attack:12, magic:18, mp:36, exp:16, description:'기초 화염 마법을 익힌 1학년 대련 상대입니다.' },
    { id:'duelist-b', name:'교내 대련생 B', role:'2학년 학생', gender:'남성', element:'물', hp:112, attack:13, magic:21, mp:45, exp:20, description:'정교한 마력 제어를 연습하는 2학년 대련 상대입니다.' },
    { id:'duelist-c', name:'교내 대련생 C', role:'전술교련학 수련생', gender:'여성', element:'바람', hp:120, attack:16, magic:19, mp:40, exp:23, description:'빠른 움직임과 빈틈 공략에 능한 대련 상대입니다.' },
    { id:'duelist-d', name:'교내 대련생 D', role:'상급반 학생', gender:'남성', element:'땅', hp:138, attack:17, magic:20, mp:42, exp:27, description:'방어와 반격을 중심으로 훈련하는 상급반 학생입니다.' },
    { id:'duelist-e', name:'교내 대련생 E', role:'마법 실습반 학생', gender:'여성', element:'나무', hp:126, attack:14, magic:24, mp:54, exp:29, description:'식물 마법과 회복 계열 응용을 연습하는 학생입니다.' }
  ];
  const EXPLORATION_AREAS = [
    { id:'garden', name:'중앙 정원', subtitle:'CENTRAL GARDEN', icon:'❧', description:'오래된 나무와 분수 주변에 자연 마력이 머물러 있습니다.', items:[
      {id:'garden-01',name:'이슬 머금은 잎사귀',lore:'새벽의 마력이 맺힌 작은 잎사귀.',stat:'성품',amount:3},
      {id:'garden-02',name:'새싹의 마력 씨앗',lore:'손바닥 위에서 희미한 초록빛을 내는 씨앗.',stat:'마나',amount:3},
      {id:'garden-03',name:'정원의 작은 깃털',lore:'바람과 나무의 마력이 엉겨 있는 깃털.',stat:'체력',amount:2},
      {id:'garden-04',name:'빛바랜 정원 표식',lore:'정원 관리인의 오래된 표식 조각.',stat:'리더십',amount:2}
    ]},
    { id:'library', name:'도서관 구관', subtitle:'OLD LIBRARY', icon:'▤', description:'오래된 서가 사이에 마법 지식의 흔적이 남아 있습니다.', items:[
      {id:'library-01',name:'낡은 주문 메모',lore:'누군가 남긴 기초 주문의 연구 기록.',stat:'마법역사학',amount:3},
      {id:'library-02',name:'마력 잉크병',lore:'아직 마력이 남아 있는 푸른 잉크.',stat:'마나',amount:3},
      {id:'library-03',name:'책갈피 문양 조각',lore:'잊힌 문양이 새겨진 금속 책갈피.',stat:'전술',amount:2},
      {id:'library-04',name:'금서의 봉인 가루',lore:'봉인 문서에 쓰였던 미세한 마력 가루.',stat:'마법역사학',amount:4}
    ]},
    { id:'training', name:'대련장 주변', subtitle:'TRAINING GROUNDS', icon:'⚔', description:'수련생들이 남긴 전투 마력과 장비의 흔적을 찾을 수 있습니다.', items:[
      {id:'training-01',name:'부러진 연습용 검편',lore:'오랜 수련의 흔적이 남은 검 조각.',stat:'재련',amount:3},
      {id:'training-02',name:'마력 충격의 잔향',lore:'대련의 충격이 결정처럼 굳은 흔적.',stat:'전술',amount:3},
      {id:'training-03',name:'낡은 보호대 버클',lore:'여러 차례의 실전을 버텨낸 장비 부품.',stat:'체력',amount:3},
      {id:'training-04',name:'승부사의 휘장',lore:'대련장에서 발견된 작은 휘장.',stat:'리더십',amount:3}
    ]},
    { id:'greenhouse', name:'연금술 온실', subtitle:'ALCHEMY GREENHOUSE', icon:'⚗', description:'희귀 약초와 시약 재료가 자라는 온실입니다.', items:[
      {id:'greenhouse-01',name:'달빛 약초',lore:'달빛을 머금어 은은하게 빛나는 약초.',stat:'연금',amount:3},
      {id:'greenhouse-02',name:'응축된 수액 방울',lore:'식물의 생명력이 작은 방울로 응축되어 있습니다.',stat:'성품',amount:3},
      {id:'greenhouse-03',name:'푸른 포자 주머니',lore:'연금 시약의 재료가 되는 희귀 포자.',stat:'연금',amount:4},
      {id:'greenhouse-04',name:'온실 관리 일지',lore:'식물 생장법이 간략히 적힌 기록지.',stat:'마법역사학',amount:2}
    ]},
    { id:'corridor', name:'오래된 회랑', subtitle:'ANCIENT CORRIDOR', icon:'⌑', description:'사람들의 발길이 뜸한 회랑에는 정체 모를 마력이 남아 있습니다.', items:[
      {id:'corridor-01',name:'균열빛 수정 조각',lore:'희미한 빛이 안쪽에서 맥동하는 수정.',stat:'마나',amount:4},
      {id:'corridor-02',name:'수호자의 낡은 단추',lore:'오래전 학교를 지키던 이의 옷에서 떨어진 단추.',stat:'리더십',amount:3},
      {id:'corridor-03',name:'회랑의 수수께끼 문장',lore:'벽면에 남겨진 해석되지 않은 문장 조각.',stat:'마법역사학',amount:4},
      {id:'corridor-04',name:'희미한 생명 불씨',lore:'사라지지 않고 남은 작은 생명의 마력.',stat:'성품',amount:4}
    ]}
  ];
  const RARITY_TIERS = [
    { id:'common', label:'일반', weight:60, icon:'✦' },
    { id:'uncommon', label:'고급', weight:25, icon:'◆' },
    { id:'rare', label:'희귀', weight:12, icon:'✧' },
    { id:'epic', label:'특급', weight:3, icon:'❖' }
  ];
  const AREA_SCENES = { garden:'assets/scenes/garden.png', library:'assets/scenes/library.png', training:'assets/scenes/arena.png', greenhouse:'assets/scenes/greenhouse.png', corridor:'assets/scenes/corridor.png' };
  EXPLORATION_AREAS.forEach(area => area.items.forEach((item,index) => { item.rarity = RARITY_TIERS[index]?.id || 'common'; }));
  let activeBattle = null;
  let selectedAreaId = 'garden';
  let data = loadData();
  let toastTimer;
  let currentQuestion = 0;
  let answers = [];
  const questions = [
    { q: '예상하지 못한 위기에 처했습니다. 가장 먼저 무엇을 하겠습니까?', a: [
      ['상대가 대응하기 전에 강하게 돌파한다.', '불', '전술교련학'], ['주변의 흐름을 읽고 유연하게 대응한다.', '물', '마법역사학'], ['상황을 안정시키고 방어선을 만든다.', '땅', '재련술'], ['빠르게 움직여 허점을 찾아낸다.', '바람', '전술교련학'], ['동료를 보호하고 모두가 살아남을 방법을 찾는다.', '나무', '연금술']] },
    { q: '가장 흥미롭게 느껴지는 마법의 모습은?', a: [
      ['모든 것을 태울 듯한 압도적인 화염', '불', '전술교련학'], ['형태를 바꾸며 흐르는 물결', '물', '마법역사학'], ['흔들리지 않는 대지와 단단한 암석', '땅', '재련술'], ['하늘을 가르는 바람과 번개', '바람', '전술교련학'], ['생명을 자라게 하는 숲과 식물', '나무', '연금술']] },
    { q: '팀 과제를 맡는다면 어떤 역할이 편한가요?', a: [
      ['목표를 정하고 먼저 행동하는 역할', '불', '전술교련학'], ['여러 의견을 조율하고 해결책을 찾는 역할', '물', '마법역사학'], ['계획을 세우고 빈틈없이 뒷받침하는 역할', '땅', '재련술'], ['빠르게 판단하고 변수에 대응하는 역할', '바람', '전술교련학'], ['팀원들의 상태를 살피고 돕는 역할', '나무', '연금술']] },
    { q: '학교에서 가장 먼저 방문하고 싶은 장소는?', a: [
      ['실전 마법을 연습하는 훈련장', '불', '전술교련학'], ['오래된 기록이 가득한 도서관', '물', '마법역사학'], ['무기와 장비를 다루는 공방', '땅', '재련술'], ['대련과 전술을 연구하는 교련장', '바람', '전술교련학'], ['약초와 희귀 식물을 기르는 온실', '나무', '연금술']] },
    { q: '마법을 익힐 때 가장 중요하다고 생각하는 것은?', a: [
      ['강력한 위력과 결단력', '불', '전술교련학'], ['정교한 제어와 응용력', '물', '마법역사학'], ['기초를 다지는 꾸준함과 안정성', '땅', '재련술'], ['순간적인 판단력과 속도', '바람', '전술교련학'], ['생명에 대한 이해와 세심함', '나무', '연금술']] },
    { q: '새로운 분야를 배울 기회가 생긴다면?', a: [
      ['공격 마법과 전투 기술', '불', '전술교련학'], ['고대 마법과 역사 속 지식', '물', '마법역사학'], ['장비 제작과 무기 관리', '땅', '재련술'], ['전략 수립과 실전 지휘', '바람', '전술교련학'], ['약품과 신비한 식물의 활용', '나무', '연금술']] },
    { q: '동료가 실수해 팀이 위험해졌습니다. 당신의 선택은?', a: [
      ['내가 앞장서서 상황을 뒤집는다.', '불', '전술교련학'], ['상황을 분석해 가장 안전한 길을 찾는다.', '물', '마법역사학'], ['동료를 지키며 피해를 최소화한다.', '땅', '재련술'], ['빠르게 움직여 위험 요소를 제거한다.', '바람', '전술교련학'], ['부상자를 돌보고 팀을 재정비한다.', '나무', '연금술']] },
    { q: '졸업할 때 어떤 마법사로 기억되고 싶나요?', a: [
      ['누구도 맞설 수 없는 강력한 마법사', '불', '전술교련학'], ['어떤 상황에도 답을 찾아내는 현명한 마법사', '물', '마법역사학'], ['믿고 등을 맡길 수 있는 든든한 마법사', '땅', '재련술'], ['자유롭고 누구보다 빠르게 길을 여는 마법사', '바람', '전술교련학'], ['사람과 생명을 지키는 따뜻한 마법사', '나무', '연금술']] }
  ];
  function inferCharacterCategory(entry) {
    if (entry && (entry.category === 'faculty' || entry.category === 'student')) return entry.category;
    const role = String(entry?.role || '');
    return /교수|교직원|교관|학장|교사|강사/.test(role) ? 'faculty' : 'student';
  }
  function normalizeCharacterImage(category, raw) {
    const value = String(raw || '').trim().replace(/^\.\//, '');
    if (!value) return '';
    if (/^(https?:|data:|blob:)/i.test(value) || value.startsWith('assets/')) return value;
    const folder = category === 'faculty' ? 'assets/characters/faculty/' : 'assets/characters/students/';
    return folder + value.replace(/^\/+/, '');
  }
  function characterCategoryLabel(category) { return category === 'faculty' ? '교수진' : '학생'; }
  function mergeBundledCharacters(existingCharacters) {
    return BUNDLED_CHARACTERS.map(entry => ({ ...entry }));
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultData();
      const parsed = JSON.parse(saved);
      const base = defaultData();
      return {
        ...base, ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}), gender: (parsed.profile || {}).gender || '남성' },
        stats: { ...base.stats, ...(parsed.stats || {}) },
        battle: { ...base.battle, ...(parsed.battle || {}), history: Array.isArray(parsed.battle?.history) ? parsed.battle.history : [] },
        exploration: { ...base.exploration, ...(parsed.exploration || {}), collected: Array.isArray(parsed.exploration?.collected) ? parsed.exploration.collected : [], visitedAreas: Array.isArray(parsed.exploration?.visitedAreas) ? parsed.exploration.visitedAreas : [], lastFinds: Array.isArray(parsed.exploration?.lastFinds) ? parsed.exploration.lastFinds : [], attempts: Array.isArray(parsed.exploration?.attempts) ? parsed.exploration.attempts : [] },
        academic: { ...base.academic, ...(parsed.academic || {}), years: (parsed.academic && parsed.academic.years && typeof parsed.academic.years === 'object') ? parsed.academic.years : {} },
        userNote: { ...base.userNote, ...(parsed.userNote || {}) },
        characters: mergeBundledCharacters(parsed.characters)
      };
    } catch (error) { return defaultData(); }
  }
  function saveData(message = '변경 사항을 저장했습니다.') {
    data.lastSaved = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    renderAll();
    if ($('view-profile')?.classList.contains('active')) renderProfileView();
    showToast(message);
  }
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }
  const $ = id => document.getElementById(id);
  function navigate(view) {
    document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === `view-${view}`));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
    const label = ({home:'포털 홈',profile:'학생 정보',aptitude:'속성 적성 검사',curriculum:'학사 안내',exams:'시험 및 성적',characters:'인물 사전',records:'학생 기록실',battle:'전투 시뮬레이터',exploration:'탐험 및 수집',calendar:'학사 일정표',usernote:'유저노트 압축기'})[view] || '포털 홈';
    $('breadcrumbCurrent').textContent = label;
    $('sidebar').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if (view === 'profile') renderProfileView();
    if (view === 'records') renderRecords();
    if (view === 'exams') renderExams();
    if (view === 'calendar') renderAcademicCalendar();
    if (view === 'usernote') renderUserNoteTool();
    if (view === 'characters') renderCharacters();
    if (view === 'battle') { renderBattleSetup(); renderBattleHistory(); }
    if (view === 'exploration') renderExploration();
  }
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.view)));
  $('mobileMenu').addEventListener('click', () => $('sidebar').classList.toggle('open'));

  function renderProfileView() {
    const p = data.profile || DEFAULT_STUDENT_PROFILE;
    const registered = Boolean((p.name || '').trim());
    const gender = p.gender || '남성';
    const year = p.year || '1';
    const semester = p.semester || '1';
    const electives = [p.elective1, p.elective2].filter(Boolean);
    const portrait = $('profilePortrait');
    portrait.className = `profile-portrait ${gender === '여성' ? 'female' : 'male'}`;
    $('profileStatusText').textContent = registered ? '정식 등록 학생' : '정보 배정 대기';
    $('profileYearLabel').textContent = `${year}학년`;
    $('profileSemesterLabel').textContent = `${semester}학기`;
    $('profileDisplayName').textContent = registered ? p.name : '학생 정보 미등록';
    $('profileDisplaySubline').textContent = registered ? `${p.age ? `${p.age}세 · ` : ''}${gender} 학생 · 알케어스 재학` : '관리자가 공식 학생 정보를 등록하면 이곳에 표시됩니다.';
    $('profileMajorPill').textContent = p.major ? `${p.major} 속성` : '전공 미정';
    $('profileElectivesPill').textContent = electives.length ? electives.join(' · ') : '선택과목 미정';
    $('profileFactName').textContent = registered ? p.name : '미등록';
    $('profileFactAge').textContent = p.age ? `${p.age}세` : '미등록';
    $('profileFactGender').textContent = gender;
    $('profileFactYear').textContent = `${year}학년`;
    $('profileFactSemester').textContent = `${semester}학기`;
    $('profileFactStatus').textContent = registered ? '재학생' : '배정 대기';
    $('profileFactMajor').textContent = p.major ? `${p.major} 속성` : '미선택';
    $('profileSpecializationText').textContent = p.specialization || '심화 / 복수전공 미선택';
    const electiveHost = $('profileElectiveList');
    electiveHost.innerHTML = '';
    (electives.length ? electives : ['선택과목 미정']).forEach((name, index) => {
      const item = document.createElement('div'); item.className = 'profile-elective-item';
      const label = document.createElement('span'); label.textContent = `선택 ${index + 1}`;
      const value = document.createElement('strong'); value.textContent = name;
      item.append(label, value); electiveHost.append(item);
    });
    const statHost = $('profileStatOverview');
    statHost.innerHTML = '';
    STAT_NAMES.forEach(name => {
      const value = Math.max(0, Math.min(100, Number(data.stats[name] || 0)));
      const item = document.createElement('div'); item.className = 'profile-stat-item';
      const head = document.createElement('div'); head.className = 'profile-stat-head';
      const label = document.createElement('strong'); label.textContent = name;
      const score = document.createElement('span'); score.textContent = `${value} / 100`;
      const track = document.createElement('div'); track.className = 'profile-stat-track';
      const fill = document.createElement('i'); fill.style.width = `${value}%`;
      track.append(fill); head.append(label, score); item.append(head, track); statHost.append(item);
    });
  }

  function startQuiz() {
    currentQuestion = 0; answers = Array(questions.length).fill(null);
    $('quizIntro').classList.add('hidden'); $('quizResult').classList.add('hidden'); $('quizArea').classList.remove('hidden'); renderQuestion();
  }
  $('startQuiz').addEventListener('click', startQuiz);
  function renderQuestion() {
    const item = questions[currentQuestion];
    $('quizCount').textContent = `QUESTION ${String(currentQuestion+1).padStart(2,'0')} / ${questions.length}`;
    $('quizPercent').textContent = `${Math.round((currentQuestion / questions.length) * 100)}%`;
    $('quizProgress').style.width = `${(currentQuestion / questions.length) * 100}%`;
    $('quizQuestion').textContent = item.q;
    $('quizOptions').innerHTML = '';
    item.a.forEach((option, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = `quiz-option ${answers[currentQuestion] === index ? 'selected' : ''}`;
      const marker = document.createElement('span'); marker.className = 'option-marker'; marker.textContent = String.fromCharCode(65+index);
      const text = document.createElement('span'); text.textContent = option[0];
      button.append(marker,text); button.addEventListener('click', () => { answers[currentQuestion] = index; renderQuestion(); }); $('quizOptions').append(button);
    });
    $('quizPrev').disabled = currentQuestion === 0;
    $('quizNext').disabled = answers[currentQuestion] === null;
    $('quizNext').textContent = currentQuestion === questions.length-1 ? '결과 확인하기 →' : '다음 질문 →';
  }
  $('quizPrev').addEventListener('click', () => { if (currentQuestion > 0) { currentQuestion--; renderQuestion(); } });
  $('quizNext').addEventListener('click', () => {
    if (answers[currentQuestion] === null) return;
    if (currentQuestion < questions.length-1) { currentQuestion++; renderQuestion(); } else showQuizResult();
  });
  function showQuizResult() {
    const elementScore = Object.fromEntries(ELEMENTS.map(x => [x,0]));
    const electiveScore = Object.fromEntries(ELECTIVES.map(x => [x,0]));
    answers.forEach((answer, i) => { const choice = questions[i].a[answer]; elementScore[choice[1]]++; electiveScore[choice[2]]++; });
    const ranking = Object.entries(elementScore).sort((a,b) => b[1]-a[1]);
    const electiveRanking = Object.entries(electiveScore).sort((a,b) => b[1]-a[1]);
    const primary = ranking[0][0];
    const electivePicks = electiveRanking.slice(0,2).map(x => x[0]);
    const color = {'불':'#d87c63','물':'#6d9abb','바람':'#8ea8ab','땅':'#a58a65','나무':'#719675'};
    const percent = score => Math.round(score / questions.length * 100);
    let html = `<article class="card quiz-result-card"><div class="result-top"><div class="result-seal">✧</div><span class="mini-label">APTITUDE RESULT</span><h2>${primary} 속성 친화형</h2><p>답변에서 가장 높은 점수를 받은 전공 속성입니다.</p></div><div class="result-columns"><div class="result-panel"><h3>속성 적성 결과</h3>`;
    ranking.forEach(([name,score]) => { html += `<div class="result-row"><span>${name}</span><strong>${percent(score)}%</strong></div><div class="result-track"><i style="width:${percent(score)}%;background:${color[name]}"></i></div>`; });
    html += `</div><div class="result-panel"><h3>추천 선택과목</h3>`;
    electiveRanking.forEach(([name,score],i) => { html += `<div class="result-row"><span>${i<2?'★ ':''}${name}</span><strong>${score}점</strong></div>`; });
    html += `<p class="field-note">추천 과목: ${electivePicks.join(' · ')}</p></div></div><div class="result-actions"><button class="subtle-button" id="retryQuiz">다시 검사하기</button><button class="primary-button" id="viewStudentRecord">학생 정보 확인하기 →</button></div></article>`;
    $('quizArea').classList.add('hidden'); $('quizResult').innerHTML = html; $('quizResult').classList.remove('hidden');
    data.aptitude = { major: primary, electives: electivePicks, elementScore, electiveScore, completedAt: new Date().toISOString() };
    saveData('적성 검사 결과를 저장했습니다. 공식 학생 정보에는 반영되지 않습니다.');
    $('retryQuiz').addEventListener('click', startQuiz);
    $('viewStudentRecord').addEventListener('click', () => navigate('profile'));
  }

  function renderHome() {
    const p = data.profile; const registered = !!p.name;
    $('homeMonogram').textContent = registered ? p.name.slice(0,1) : '?';
    $('homeName').textContent = registered ? p.name : '학생 정보 배정 대기';
    $('homeGrade').textContent = `${p.year || 1}학년 · ${p.semester || 1}학기`;
    $('homeMajor').textContent = p.major || '미선택';
    $('homeElectives').textContent = [p.elective1,p.elective2].filter(Boolean).join(' · ') || '미선택';
    $('profileStatus').textContent = registered ? '등록 완료' : '배정 대기'; $('profileStatus').classList.toggle('complete',registered);
    $('lastSaved').textContent = data.lastSaved ? `최근 저장 ${new Date(data.lastSaved).toLocaleString('ko-KR')}` : '아직 저장된 학생 기록이 없습니다.';
  }
  function renderRecords() {
    const p=data.profile;
    $('recordName').textContent=p.name || '학생 미등록'; $('recordMeta').textContent=p.name ? `${p.year}학년 · ${p.semester}학기` : '학생 정보를 먼저 등록해주세요.';
    $('recordMajor').textContent=p.major || '미선택'; $('winCount').textContent=data.battle.win; $('drawCount').textContent=data.battle.draw; $('lossCount').textContent=data.battle.loss; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${(data.exploration.collected||[]).length} / 20 · 탐험 지역 ${(data.exploration.visitedAreas||[]).length} / 5`; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    const academicRecord=data.academic?.years?.[String(p.year||'1')];
    const annualGrade=academicRecord?computeWeightedGrade(academicRecord):null;
    $('recordExamSummaryText').textContent=academicRecord?`중간 ${academicRecord.midterm?academicRecord.midterm.score+'점':'미응시'} · 기말 ${academicRecord.final?academicRecord.final.score+'점':'미응시'} · ${annualGrade===null?'환산 집계 대기':`환산 ${annualGrade.toFixed(1)}점`}`:'중간·기말 시험 기록이 없습니다.';
    $('statFields').innerHTML='';
    STAT_NAMES.forEach(name => {
      const wrap=document.createElement('div'); wrap.className='stat-field';
      const label=document.createElement('label'); label.textContent=name; label.htmlFor=`stat-${name}`;
      const input=document.createElement('input'); input.type='number'; input.min='0'; input.max='100'; input.step='1'; input.id=`stat-${name}`; input.value=Number(data.stats[name]||0);
      const output=document.createElement('output'); output.textContent=`${input.value}/100`;
      input.addEventListener('input',()=>{ const v=Math.max(0,Math.min(100,Number(input.value)||0)); output.textContent=`${v}/100`; });
      wrap.append(label,input,output); $('statFields').append(wrap);
    });
  }
  $('saveStats').addEventListener('click', e => {
    e.preventDefault(); STAT_NAMES.forEach(name => { const val=Number($(`stat-${name}`).value); data.stats[name]=Math.max(0,Math.min(100,Number.isFinite(val)?val:0)); }); saveData('성장 스탯을 저장했습니다.');
  });
  $('editBattle').addEventListener('click', () => {
    const win=prompt('승리 횟수',String(data.battle.win)); if(win===null)return;
    const draw=prompt('무승부 횟수',String(data.battle.draw)); if(draw===null)return;
    const loss=prompt('패배 횟수',String(data.battle.loss)); if(loss===null)return;
    const values=[win,draw,loss].map(v=>Math.max(0,Math.floor(Number(v)||0)));
    data.battle={...data.battle,win:values[0],draw:values[1],loss:values[2]}; saveData('전투 전적을 수정했습니다.');
  });

  function renderCharacters() {
    const search=($('characterSearch').value||'').trim().toLowerCase();
    const elementFilter=$('characterFilter').value;
    const categoryFilter=$('characterCategoryFilter').value;
    const filtered=data.characters.filter(c=>{
      const category=inferCharacterCategory(c);
      const property=c.propertyLabel || c.element || '미기재';
      const haystack=`${c.name} ${property} ${c.gender||''} ${c.mbti||''} ${c.enneagram||''}`.toLowerCase();
      return (!search || haystack.includes(search)) &&
        (elementFilter==='all' || c.element===elementFilter) &&
        (categoryFilter==='all' || category===categoryFilter);
    });
    const grid=$('characterGrid'); grid.innerHTML='';
    if(!filtered.length){
      const empty=document.createElement('div'); empty.className='empty-state';
      empty.innerHTML='<div class="empty-icon">♙</div><h3>검색 결과가 없습니다.</h3><p>이름, 속성, 성별, MBTI 또는 애니어그램을 다시 확인해주세요.</p>';
      grid.append(empty); return;
    }
    const groups = categoryFilter === 'all'
      ? [{ key:'student', title:'학생', subtitle:'STUDENTS' }, { key:'faculty', title:'교수진', subtitle:'FACULTY' }]
      : [{ key:categoryFilter, title:characterCategoryLabel(categoryFilter), subtitle:categoryFilter === 'faculty' ? 'FACULTY' : 'STUDENTS' }];
    groups.forEach(group=>{
      const groupItems=filtered.filter(c=>inferCharacterCategory(c)===group.key);
      if(!groupItems.length) return;
      const section=document.createElement('section'); section.className='character-section';
      const title=document.createElement('div'); title.className='character-section-heading';
      const heading=document.createElement('div');
      const eyebrow=document.createElement('span'); eyebrow.className='mini-label'; eyebrow.textContent=group.subtitle;
      const headingText=document.createElement('h2'); headingText.textContent=group.title;
      heading.append(eyebrow,headingText);
      const count=document.createElement('span'); count.className='character-section-count'; count.textContent=`${groupItems.length}명`;
      title.append(heading,count); section.append(title);
      const cards=document.createElement('div'); cards.className='character-section-grid';
      groupItems.forEach(c=>{
        const card=document.createElement('article'); card.className='card character-card';
        const imageColumn=document.createElement('div'); imageColumn.className='character-portrait-column';
        const imagePath=normalizeCharacterImage(inferCharacterCategory(c), c.image || '');
        if(imagePath){
          const portrait=document.createElement('img'); portrait.className='character-portrait';
          portrait.src=imagePath; portrait.alt=`${c.name} 초상화`; portrait.loading='lazy';
          portrait.onerror=()=>{const fallback=document.createElement('div');fallback.className='character-placeholder';fallback.textContent='♙';portrait.replaceWith(fallback);};
          imageColumn.append(portrait);
        } else {
          const placeholder=document.createElement('div'); placeholder.className='character-placeholder'; placeholder.textContent='♙'; imageColumn.append(placeholder);
        }
        const info=document.createElement('div'); info.className='character-card-info';
        const name=document.createElement('h3'); name.textContent=c.name;
        const details=document.createElement('dl'); details.className='character-facts';
        const facts=[['속성',c.propertyLabel || c.element || '미기재'],['성별',c.gender || '미기재'],['MBTI',c.mbti || '미기재'],['애니어그램',c.enneagram || '미기재']];
        facts.forEach(([label,value])=>{
          const row=document.createElement('div'); row.className='character-fact-row';
          const dt=document.createElement('dt'); dt.textContent=label;
          const dd=document.createElement('dd'); dd.textContent=value;
          row.append(dt,dd); details.append(row);
        });
        info.append(name,details);
        card.append(imageColumn,info); cards.append(card);
      });
      section.append(cards); grid.append(section);
    });
  }
  $('characterSearch').addEventListener('input',renderCharacters);
  $('characterFilter').addEventListener('change',renderCharacters);
  $('characterCategoryFilter').addEventListener('change',renderCharacters);

  // ------------------------------
  // Battle simulator
  // ------------------------------
  const elementAdvantage = { '불':'나무', '나무':'땅', '땅':'바람', '바람':'물', '물':'불' };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function getPlayerCombatProfile() {
    const p = data.profile;
    const stats = data.stats;
    return {
      name: p.name || '알케어스 학생', gender: p.gender || '남성', element: p.major || '무속성',
      maxHp: 100 + Number(stats.체력 || 0) * 2,
      maxMp: 50 + Number(stats.마나 || 0) * 2,
      attack: 12 + Number(stats.재련 || 0) * 0.35 + Number(stats.전술 || 0) * 0.12,
      magic: 22 + Number(stats.마나 || 0) * 0.4 + Number(stats.연금 || 0) * 0.1,
      defense: 2 + Number(stats.체력 || 0) * 0.12 + Number(stats.재련 || 0) * 0.08
    };
  }
  function renderBattleSetup() {
    const select = $('battleOpponent');
    if (!select) return;
    const previous = select.value;
    select.innerHTML = '';
    const bundledStudents = data.characters.filter(character => character.category === 'student');
    const bundledFaculty = data.characters.filter(character => character.category === 'faculty');
    const customCharacters = data.characters.filter(character => !['student','faculty'].includes(character.category));
    const addCharacterGroup = (label, characters) => {
      if (!characters.length) return;
      const group = document.createElement('optgroup'); group.label = label;
      characters.forEach(character => {
        const option = document.createElement('option'); option.value = `character:${character.id}`;
        option.textContent = `${character.name} · ${character.element || '기타'} · ${character.gender || '외형 미상'}`;
        group.append(option);
      });
      select.append(group);
    };
    addCharacterGroup(`학생 대련 · ${bundledStudents.length}명`, bundledStudents);
    addCharacterGroup(`교수진 특별 대련 · ${bundledFaculty.length}명`, bundledFaculty);
    addCharacterGroup('기타 인물', customCharacters);
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
    const player = getPlayerCombatProfile();
    $('battlePlayerPreview').textContent = `${player.name} · ${player.gender} 도트 · ${player.element} 속성 · HP ${player.maxHp} · MP ${player.maxMp} · 공격력 ${Math.round(player.attack)}`;
    $('battleSetupMessage').textContent = data.profile.major ? `전공 속성 ${data.profile.major}을(를) 기준으로 전투 능력치를 계산합니다.` : '전공 속성을 선택하지 않았습니다. 무속성으로 전투를 진행합니다.';
    renderBattleHistory();
    if (activeBattle) renderBattleArena(); else renderBattlePreview();
  }
  function renderBattlePreview() {
    const opponent = resolveOpponent($('battleOpponent').value);
    const player = getPlayerCombatProfile();
    if (!opponent) return;
    $('battleArena').classList.remove('hidden');
    $('battleResult').classList.add('hidden');
    $('battleArenaTitle').textContent = '모의 대련장 · 전투 준비';
    $('battleArenaSubtitle').textContent = '대련 시작하기를 누르면 양측의 체력과 마나가 초기화되고 전투가 시작됩니다.';
    $('battleTurnLabel').textContent = '대련 준비';
    $('battleRound').textContent = '전투 시작 전';
    $('battlePlayerName').textContent = player.name;
    $('battlePlayerElement').textContent = `${player.element} 속성`;
    $('battlePlayerHpText').textContent = `${player.maxHp} / ${player.maxHp}`;
    $('battlePlayerMpText').textContent = `${player.maxMp} / ${player.maxMp}`;
    $('battlePlayerHpBar').style.width = '100%';
    $('battlePlayerMpBar').style.width = '100%';
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(player.attack)} · 마법 위력 ${Math.round(player.magic)} · 방어력 ${Math.round(player.defense)}`;
    $('battleEnemyName').textContent = opponent.name;
    $('battleEnemyElement').textContent = `${opponent.element} 속성`;
    $('battleEnemyHpText').textContent = `${opponent.hp} / ${opponent.hp}`;
    $('battleEnemyHpBar').style.width = '100%';
    $('battleEnemyStatus').textContent = '대련 대기';
    $('battleEnemyDetail').textContent = opponent.description || `공격력 ${opponent.attack} · 마법 위력 ${opponent.magic}`;
    renderBattleStage(player, opponent);
    $('battleAnimationStatus').textContent = '대련 준비';
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = true; });
    $('battleLog').innerHTML = '';
    const line = document.createElement('li');
    line.textContent = '대련 준비가 완료되었습니다. 상대를 확인한 뒤 위의 「대련 시작하기」를 누르세요.';
    $('battleLog').append(line);
    $('battleActionMessage').textContent = '전투가 시작되면 일반 공격·속성 마법·방어를 선택할 수 있습니다.';
  }
  function resolveOpponent(value) {
    const [type, id] = String(value || '').split(':');
    if (type === 'character') {
      const character = data.characters.find(entry => String(entry.id) === id);
      if (!character) return null;
      return { id: `character:${character.id}`, name: character.name, gender: character.gender || '미상', role: character.role || '알케어스 인물', element: ELEMENTS.includes(character.element) ? character.element : '무속성', hp: 108, attack: 12, magic: 18, mp: 30, exp: 20, defense: 2, description: `${character.role || '알케어스 인물'} · ${character.description || '등록된 소개가 없습니다.'}` };
    }
    const student = BATTLE_STUDENTS.find(entry => entry.id === id);
    return student ? { ...student, maxHp: student.hp, defense: 2 + (student.hp - 90) * .035 } : null;
  }
  function getSpritePath(gender) { return gender === '여성' ? 'assets/sprites/female-mage.png' : 'assets/sprites/male-mage.png'; }
  function setBattleSprite(elementId, person, enemy = false) {
    const sprite = $(elementId); if (!sprite) return;
    const gender = person && typeof person === 'object' ? person.gender : person;
    // 명단별 전용 도트는 사용하지 않고, 플레이어 성별에 따른 공용 스프라이트만 사용합니다.
    sprite.style.backgroundImage = `url('${getSpritePath(gender)}')`;
    sprite.classList.toggle('enemy-sprite', !!enemy);
    sprite.style.filter = enemy ? 'hue-rotate(20deg) saturate(.9)' : 'none';
  }
  function renderBattleStage(player, enemy) {
    const p = player || getPlayerCombatProfile();
    const e = enemy || resolveOpponent($('battleOpponent').value);
    if (!e) return;
    $('battleStagePlayerName').textContent = p.name;
    $('battleStagePlayerElement').textContent = `${p.element} · ${p.gender || '남성'}`;
    $('battleStageEnemyName').textContent = e.name;
    const enemyGender = e.gender && e.gender !== '미상' ? e.gender : (p.gender === '여성' ? '남성' : '여성');
    $('battleStageEnemyElement').textContent = `${e.element} · ${enemyGender}`;
    setBattleSprite('battlePlayerSpriteArt', p, false);
    setBattleSprite('battleEnemySpriteArt', { ...e, gender: enemyGender }, true);
    $('battleStageDialogue').textContent = activeBattle && !activeBattle.finished ? '대련이 진행 중입니다. 행동을 선택하세요.' : '대련 상대를 선택하고 시작 버튼을 눌러주세요.';
  }
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  let battleAnimating = false;
  async function animateBattleAction(side, action, damage = null) {
    const isPlayer = side === 'player';
    const motion = $(isPlayer ? 'battlePlayerMotion' : 'battleEnemyMotion');
    const sprite = $(isPlayer ? 'battlePlayerSpriteArt' : 'battleEnemySpriteArt');
    const targetMotion = $(isPlayer ? 'battleEnemyMotion' : 'battlePlayerMotion');
    const targetSprite = $(isPlayer ? 'battleEnemySpriteArt' : 'battlePlayerSpriteArt');
    const actor = isPlayer ? activeBattle?.player : activeBattle?.enemy;
    const target = isPlayer ? activeBattle?.enemy : activeBattle?.player;
    if (!motion || !sprite || !actor) return;
    const actionClass = action === 'magic' ? 'cast' : action === 'guard' ? 'guard' : action === 'hit' ? 'hit' : 'attack';
    motion.classList.remove('lunge','recoil','guarding'); sprite.classList.remove('run','attack','cast','hit','guard');
    void sprite.offsetWidth;
    if (action === 'attack') {
      sprite.classList.add('run'); motion.classList.add('lunge');
    } else {
      sprite.classList.add(actionClass);
      if (action === 'hit') motion.classList.add('recoil');
      if (action === 'guard') motion.classList.add('guarding');
    }
    $('battleAnimationStatus').textContent = action === 'magic' ? `${actor.element} 마법 발동` : action === 'guard' ? '방어 자세' : action === 'hit' ? '피격' : '공격 동작';
    $('battleStageDialogue').textContent = action === 'magic' ? `${actor.name}이(가) ${actor.element} 속성 마법을 시전합니다!` : action === 'guard' ? `${actor.name}이(가) 방어 자세를 취합니다.` : action === 'hit' ? `${actor.name}이(가) 공격을 받았습니다.` : `${actor.name}이(가) 상대에게 달려듭니다!`;
    if (action === 'magic') {
      const fx = document.createElement('span'); fx.className = `magic-projectile ${isPlayer ? 'from-player' : 'from-enemy'} element-${elementClass(actor.element)}`;
      $('battleFxLayer').append(fx);
    }
    if (action === 'guard') {
      const shield = document.createElement('span'); shield.className = `guard-flare ${isPlayer ? 'on-player' : 'on-enemy'}`; $('battleFxLayer').append(shield);
    }
    if (action === 'attack') {
      await wait(220);
      sprite.classList.remove('run'); sprite.classList.add('attack');
      await wait(480);
    } else {
      await wait(action === 'magic' ? 820 : action === 'hit' ? 700 : 560);
    }
    if (action === 'magic' || action === 'guard') $('battleFxLayer').innerHTML = '';
    sprite.classList.remove(actionClass,'run'); motion.classList.remove('lunge','recoil','guarding');
    if (action === 'hit' && damage !== null) showDamageFloat(isPlayer ? 'player' : 'enemy', damage);
    $('battleAnimationStatus').textContent = activeBattle?.finished ? '대련 종료' : '행동 대기';
  }
  function elementClass(element) { return ({'불':'fire','물':'water','바람':'wind','땅':'earth','나무':'wood'})[element] || 'arcane'; }
  function showDamageFloat(targetSide, damage) {
    const el=document.createElement('span'); el.className='damage-float'; el.textContent=`-${damage}`;
    const motion=$(targetSide==='player'?'battlePlayerMotion':'battleEnemyMotion'); if(motion){motion.append(el);setTimeout(()=>el.remove(),950);}
  }
  function addBattleLog(message) {
    if (!activeBattle) return;
    activeBattle.logs.push(message);
    const list = $('battleLog'); list.innerHTML = '';
    activeBattle.logs.slice(-14).forEach(line => { const item = document.createElement('li'); item.textContent = line; list.append(item); });
    list.scrollTop = list.scrollHeight;
  }
  function elementMultiplier(attacker, defender) {
    if (!ELEMENTS.includes(attacker) || !ELEMENTS.includes(defender)) return 1;
    if (elementAdvantage[attacker] === defender) return 1.25;
    if (elementAdvantage[defender] === attacker) return 0.8;
    return 1;
  }
  function renderBattleArena() {
    if (!activeBattle) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    $('battleArenaTitle').textContent = '알케어스 모의 대련장'; $('battleArenaSubtitle').textContent = '턴마다 행동을 선택하세요. 상대의 체력을 0으로 만들면 승리합니다.';
    $('battlePlayerName').textContent = p.name; $('battlePlayerElement').textContent = `${p.element} 속성`;
    $('battleEnemyName').textContent = e.name; $('battleEnemyElement').textContent = `${e.element} 속성`;
    $('battlePlayerHpText').textContent = `${p.hp} / ${p.maxHp}`; $('battlePlayerMpText').textContent = `${p.mp} / ${p.maxMp}`;
    $('battleEnemyHpText').textContent = `${e.hp} / ${e.maxHp}`;
    $('battlePlayerHpBar').style.width = `${clamp(p.hp / p.maxHp * 100,0,100)}%`;
    $('battlePlayerMpBar').style.width = `${clamp(p.mp / p.maxMp * 100,0,100)}%`;
    $('battleEnemyHpBar').style.width = `${clamp(e.hp / e.maxHp * 100,0,100)}%`;
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(p.attack)} · 마법 위력 ${Math.round(p.magic)} · 방어력 ${Math.round(p.defense)}`;
    $('battleEnemyDetail').textContent = e.description || `공격력 ${e.attack} · 마법 위력 ${e.magic}`;
    renderBattleStage(p, e);
    $('battleEnemyStatus').textContent = b.finished ? '전투 종료' : '전투 중';
    $('battleTurnLabel').textContent = b.finished ? '전투 종료' : '플레이어 턴';
    $('battleRound').textContent = `ROUND ${b.round}`;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = b.finished || battleAnimating; });
    $('battleMagic').disabled = b.finished || battleAnimating || p.mp < 15;
  }
  function startBattle() {
    const opponent = resolveOpponent($('battleOpponent').value);
    if (!opponent) { $('battleSetupMessage').textContent = '상대를 불러오지 못했습니다. 인물 사전 또는 상대 선택을 확인해주세요.'; return; }
    const profile = getPlayerCombatProfile();
    activeBattle = {
      player: { ...profile, hp: profile.maxHp, mp: profile.maxMp, guarding: false },
      enemy: { ...opponent, maxHp: opponent.hp, hp: opponent.hp, mp: opponent.mp || 0, guarding: false },
      round: 1, logs: [], finished: false, opponentId: opponent.id, startedAt: new Date().toISOString()
    };
    $('battleArena').classList.remove('hidden'); $('battleResult').classList.add('hidden'); $('battleFxLayer').innerHTML=''; battleAnimating=false;
    addBattleLog(`${profile.name}와(과) ${opponent.name}의 대련이 시작되었습니다.`);
    addBattleLog(`${opponent.name}의 속성은 ${opponent.element}입니다.`);
    renderBattleArena(); $('battleActionMessage').textContent = '행동을 선택하세요.';
    $('battleArena').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function dealDamage(attacker, defender, kind) {
    let raw = kind === 'magic' ? attacker.magic : attacker.attack;
    let damage = Math.max(4, Math.round(raw * (0.88 + Math.random() * 0.24)));
    if (kind === 'magic') damage = Math.round(damage * 1.15);
    damage = Math.round(damage * elementMultiplier(attacker.element, defender.element));
    if (defender.guarding) damage = Math.max(1, Math.round(damage * 0.45));
    if (defender.defense) damage = Math.max(2, damage - Math.round(defender.defense * 0.35));
    defender.hp = Math.max(0, defender.hp - damage);
    return damage;
  }
  function finishBattle(result, reason) {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle; b.finished = true;
    const exp = result === 'win' ? Number(b.enemy.exp || 15) : result === 'draw' ? 5 : 2;
    data.battle[result === 'win' ? 'win' : result === 'draw' ? 'draw' : 'loss'] += 1;
    data.battle.exp = Number(data.battle.exp || 0) + exp;
    data.battle.history.unshift({ opponent:b.enemy.name, opponentId:b.opponentId, result, rounds:b.round, exp, date:new Date().toISOString() });
    data.battle.history = data.battle.history.slice(0,30);
    const title = result === 'win' ? '승리' : result === 'draw' ? '무승부' : '패배';
    addBattleLog(`${title}: ${reason}`); addBattleLog(`전투 경험치 ${exp} EXP를 획득했습니다.`);
    $('battleResult').classList.remove('hidden');
    const safeReason = String(reason).replace(/[&<>\"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[character]));
    $('battleResult').innerHTML = `<span class="mini-label">BATTLE RESULT</span><h2>${title}</h2><p>${safeReason}</p><strong>+${exp} EXP</strong><div class="result-actions"><button class="primary-button" id="battleAgain">다시 대련하기 →</button></div>`;
    $('battleAgain').addEventListener('click', () => { $('battleResult').classList.add('hidden'); activeBattle = null; renderBattleSetup(); $('battleArena').scrollIntoView({behavior:'smooth',block:'start'}); });
    $('battleActionMessage').textContent = `대련이 종료되었습니다. ${title} · +${exp} EXP`;
    renderBattleArena(); saveData(`대련 결과: ${title}, 전투 경험치 +${exp} EXP`);
  }
  async function enemyTurn() {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle, enemy = b.enemy, player = b.player;
    const useGuard = Math.random() < 0.16 && enemy.hp < enemy.maxHp * 0.65;
    const useMagic = !useGuard && enemy.mp >= 12 && Math.random() < 0.42;
    if (useGuard) {
      enemy.guarding = true; await animateBattleAction('enemy','guard');
      addBattleLog(`${enemy.name}이(가) 자세를 낮추고 방어합니다.`);
    } else {
      const kind = useMagic ? 'magic' : 'attack';
      if (useMagic) enemy.mp -= 12;
      await animateBattleAction('enemy',kind);
      const damage = dealDamage(enemy, player, kind); player.guarding = false;
      await animateBattleAction('player','hit',damage);
      addBattleLog(`${enemy.name}의 ${useMagic ? '속성 마법' : '일반 공격'}! ${damage} 피해를 받았습니다.`);
      if (player.hp <= 0) { renderBattleArena(); finishBattle('loss', '플레이어의 체력이 모두 소진되었습니다.'); return; }
    }
    b.round += 1; renderBattleArena();
  }
  async function playerAction(action) {
    if (!activeBattle || activeBattle.finished || battleAnimating) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    if (action === 'magic' && p.mp < 15) { $('battleActionMessage').textContent = '마나가 부족합니다. 마나 15가 필요합니다.'; return; }
    if (action === 'draw') { finishBattle('draw','플레이어가 대련을 종료했습니다.'); return; }
    battleAnimating = true;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = true; });
    try {
      if (action === 'guard') {
        p.guarding = true; await animateBattleAction('player','guard');
        addBattleLog(`${p.name}이(가) 방어 자세를 취합니다.`);
      } else {
        if (action === 'magic') p.mp -= 15;
        await animateBattleAction('player',action);
        const damage = dealDamage(p,e,action); e.guarding = false;
        await animateBattleAction('enemy','hit',damage);
        addBattleLog(`${p.name}의 ${action === 'magic' ? '속성 마법' : '일반 공격'}! ${e.name}에게 ${damage} 피해를 주었습니다.`);
        if (e.hp <= 0) { renderBattleArena(); finishBattle('win',`${e.name}을(를) 쓰러뜨렸습니다.`); return; }
      }
      renderBattleArena();
      await enemyTurn();
    } finally {
      battleAnimating = false;
      if (activeBattle && !activeBattle.finished) renderBattleArena();
    }
  }
  $('startBattle').addEventListener('click',startBattle);
  $('battleOpponent').addEventListener('change',renderBattleSetup);
  $('battleAttack').addEventListener('click',()=>playerAction('attack'));
  $('battleMagic').addEventListener('click',()=>playerAction('magic'));
  $('battleGuard').addEventListener('click',()=>playerAction('guard'));
  $('battleDraw').addEventListener('click',()=>playerAction('draw'));
  function renderBattleHistory() {
    const host = $('battleHistory'); if (!host) return; host.innerHTML = '';
    const summaryHost = $('opponentRecordGrid'); if (summaryHost) summaryHost.innerHTML = '';
    const history = data.battle.history || [];
    if (!history.length) {
      const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">⚔</div><h3>아직 대련 기록이 없습니다.</h3><p>상대를 선택하고 첫 대련을 시작해보세요.</p>'; host.append(empty);
      if(summaryHost){const none=document.createElement('div');none.className='empty-state';none.innerHTML='<p>대련을 완료하면 상대별 승·무·패가 여기에 누적됩니다.</p>';summaryHost.append(none);}
      return;
    }
    if (summaryHost) {
      const grouped=new Map();
      history.forEach(match=>{
        const key=match.opponentId || `name:${match.opponent}`;
        if(!grouped.has(key))grouped.set(key,{name:match.opponent,wins:0,draws:0,losses:0,matches:0,lastDate:match.date});
        const record=grouped.get(key);record.matches+=1;
        if(match.result==='win')record.wins+=1;else if(match.result==='draw')record.draws+=1;else record.losses+=1;
        if(new Date(match.date)>new Date(record.lastDate))record.lastDate=match.date;
      });
      [...grouped.values()].sort((a,b)=>b.matches-a.matches).forEach(record=>{
        const card=document.createElement('article');card.className='card opponent-record-card';
        const name=document.createElement('strong');name.textContent=record.name;
        const meta=document.createElement('span');meta.textContent=`총 ${record.matches}전 · 최근 ${new Date(record.lastDate).toLocaleDateString('ko-KR')}`;
        const scores=document.createElement('div');scores.className='opponent-record-scores';
        [['승',record.wins,'win'],['무',record.draws,'draw'],['패',record.losses,'loss']].forEach(([label,count,type])=>{const item=document.createElement('div');item.className=type;const n=document.createElement('b');n.textContent=count;const t=document.createElement('small');t.textContent=label;scores.append(item);item.append(n,t);});
        card.append(name,meta,scores);summaryHost.append(card);
      });
    }
    history.slice(0,8).forEach(match => {
      const row=document.createElement('article'); row.className='card battle-history-item';
      const title=document.createElement('strong'); title.textContent=match.opponent;
      const detail=document.createElement('span'); detail.textContent=`${new Date(match.date).toLocaleString('ko-KR')} · ${match.rounds}라운드 · +${match.exp} EXP`;
      const result=document.createElement('b'); result.className=`battle-result-tag ${match.result}`; result.textContent=match.result==='win'?'승리':match.result==='draw'?'무승부':'패배';
      row.append(title,detail,result); host.append(row);
    });
  }


  // ------------------------------
  // Campus exploration and collectibles
  // ------------------------------
  function renderExploration() {
    const collected = data.exploration.collected || [];
    const visited = data.exploration.visitedAreas || [];
    const total = EXPLORATION_AREAS.reduce((sum,area)=>sum+area.items.length,0);
    $('collectionCount').textContent = `${collected.length} / ${total}`;
    $('collectionProgressBar').style.width = `${collected.length / total * 100}%`;
    $('collectionPercent').textContent = `${Math.round(collected.length / total * 100)}% 발견`;
    $('visitedAreaCount').textContent = `${visited.length} / ${EXPLORATION_AREAS.length} 지역 탐험`;
    const host=$('explorationAreas'); host.innerHTML='';
    EXPLORATION_AREAS.forEach(area=>{
      const found=area.items.filter(item=>collected.includes(item.id)).length;
      const card=document.createElement('article'); card.className=`card exploration-area-card${area.id===selectedAreaId?' selected':''}`;
      const art=document.createElement('div'); art.className='exploration-area-art'; art.style.backgroundImage=`url('${AREA_SCENES[area.id]}')`;
      const overlay=document.createElement('span'); overlay.textContent=`${found} / ${area.items.length}`; overlay.className='area-count'; art.append(overlay);
      const sub=document.createElement('span'); sub.className='mini-label'; sub.textContent=area.subtitle;
      const title=document.createElement('h3'); title.textContent=area.name;
      const desc=document.createElement('p'); desc.textContent=area.description;
      const chance=document.createElement('div'); chance.className='area-drop-chance'; const currentOdds=getAvailableRarityChances(area); chance.textContent=currentOdds.length?`실패 60% · 성공 40% (성공 시 ${currentOdds.map(t=>`${t.label} ${t.currentChance.toFixed(1)}%`).join(' · ')})`:'수집 완료';
      const track=document.createElement('div'); track.className='area-progress-track'; const fill=document.createElement('i'); fill.style.width=`${found/area.items.length*100}%`; track.append(fill);
      const button=document.createElement('button'); button.className=area.id===selectedAreaId?'subtle-button explore-button':'primary-button explore-button'; button.type='button'; button.textContent=area.id===selectedAreaId?'선택한 탐험 지역':'이 지역 선택하기 →'; button.setAttribute('aria-pressed',String(area.id===selectedAreaId)); button.addEventListener('click',()=>selectExplorationArea(area.id));
      card.append(art,sub,title,desc,chance,track,button); host.append(card);
    });
    renderExplorationPanel();
    renderCollectionGallery();
  }
  function selectExplorationArea(areaId) {
    selectedAreaId=areaId;
    renderExploration();
  }
  function getAvailableRarityChances(area) {
    const remaining=area.items.filter(item=>!data.exploration.collected.includes(item.id));
    const tiers=RARITY_TIERS.filter(tier=>remaining.some(item=>item.rarity===tier.id));
    const total=tiers.reduce((sum,tier)=>sum+tier.weight,0);
    return tiers.map(tier=>({...tier, currentChance: total ? tier.weight/total*100 : 0}));
  }
  function renderExplorationPanel() {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===selectedAreaId) || EXPLORATION_AREAS[0];
    selectedAreaId=area.id;
    const found=area.items.filter(item=>data.exploration.collected.includes(item.id)).length;
    const remaining=area.items.length-found;
    $('selectedAreaName').textContent=area.name;
    $('selectedAreaDescription').textContent=area.description;
    $('explorationSceneImage').style.backgroundImage=`url('${AREA_SCENES[area.id]}')`;
    $('selectedAreaProgress').textContent=`${found} / ${area.items.length} 발견`;
    $('explorationRemaining').textContent=remaining ? `이 지역에서 ${remaining}개를 더 발견할 수 있습니다.` : '이 지역의 수집품을 모두 발견했습니다.';
    const currentChances=getAvailableRarityChances(area);
    $('explorationRarityChances').innerHTML = currentChances.length ? `<span class="rarity-chip exploration-fail">실패 60%</span><span class="rarity-chip exploration-success">성공 40%</span><span class="rarity-explain">성공 시 등급</span>${currentChances.map(tier=>`<span class="rarity-chip ${tier.id}">${tier.label} ${tier.currentChance.toFixed(1)}%</span>`).join('')}` : '<span class="field-note">모든 수집품을 발견했습니다.</span>'; 
    $('exploreSelectedArea').disabled=remaining===0;
    $('exploreSelectedArea').textContent=remaining ? '주변을 수색한다 →' : '수집 완료';
    const lastAttempt=(data.exploration.attempts || []).find(entry=>entry.areaId===area.id);
    const item=lastAttempt?.success ? area.items.find(entry=>entry.id===lastAttempt.itemId) : null;
    const result=$('explorationResult');
    result.innerHTML='';
    const label=document.createElement('span'); label.className='mini-label'; label.textContent='EXPLORATION REPORT'; result.append(label);
    if(lastAttempt && !lastAttempt.success){
      const heading=document.createElement('strong'); heading.textContent='탐색 실패';
      const lore=document.createElement('p'); lore.textContent='주변을 살펴봤지만 수집품을 찾지 못했습니다. 다시 수색할 수 있습니다.';
      result.append(heading,lore);
    } else if(item){
      const heading=document.createElement('strong'); heading.textContent=`최근 발견: ${item.name}`;
      const lore=document.createElement('p'); const rarity=RARITY_TIERS.find(tier=>tier.id===item.rarity); lore.textContent=`${rarity?.label || '일반'} 등급 · ${item.lore} · 보상 ${item.stat} +${item.amount}`;
      result.append(heading,lore);
    } else {
      const heading=document.createElement('strong'); heading.textContent='아직 이 지역에서 발견한 수집품이 없습니다.';
      const hint=document.createElement('p'); hint.textContent='수색 결과는 성공 40%, 실패 60%로 결정됩니다. 성공하면 미발견 수집품 중 하나를 획득합니다.';
      result.append(heading,hint);
    }
  }
  function exploreSelectedArea() {
    exploreArea(selectedAreaId);
  }
  function exploreArea(areaId) {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===areaId); if(!area)return;
    const collected=data.exploration.collected;
    const candidates=area.items.filter(item=>!collected.includes(item.id));
    if(!candidates.length){showToast('이 지역의 수집품을 모두 발견했습니다.');return;}
    if(!Array.isArray(data.exploration.attempts)) data.exploration.attempts=[];
    if(Math.random() < 0.60){
      data.exploration.attempts.unshift({areaId,area:area.name,success:false,attemptedAt:new Date().toISOString()});
      data.exploration.attempts=data.exploration.attempts.slice(0,80);
      renderExploration(); saveData('탐색에 실패했습니다. 수집품을 찾지 못했습니다.');
      return;
    }
    const availableTiers=RARITY_TIERS.filter(tier=>candidates.some(item=>item.rarity===tier.id));
    const totalWeight=availableTiers.reduce((sum,tier)=>sum+tier.weight,0);
    let roll=Math.random()*totalWeight; let pickedTier=availableTiers[0];
    for(const tier of availableTiers){roll-=tier.weight;if(roll<=0){pickedTier=tier;break;}}
    const rarityCandidates=candidates.filter(entry=>entry.rarity===pickedTier.id);
    const item=rarityCandidates[Math.floor(Math.random()*rarityCandidates.length)];
    collected.push(item.id);
    if(!data.exploration.visitedAreas.includes(areaId)) data.exploration.visitedAreas.push(areaId);
    data.exploration.lastFinds.unshift({id:item.id,area:area.name,areaId,rarity:item.rarity,foundAt:new Date().toISOString()});
    data.exploration.lastFinds=data.exploration.lastFinds.slice(0,40);
    data.exploration.attempts.unshift({areaId,area:area.name,success:true,itemId:item.id,rarity:item.rarity,attemptedAt:new Date().toISOString()});
    data.exploration.attempts=data.exploration.attempts.slice(0,80);
    const before=Number(data.stats[item.stat]||0); data.stats[item.stat]=clamp(before+item.amount,0,100);
    const actualGain=data.stats[item.stat]-before;
    renderExploration(); saveData(`${item.name} 발견! ${item.stat} +${actualGain}`);
    $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    showToast(`${item.name} 발견 · ${item.stat} +${actualGain}`);
  }
  $('exploreSelectedArea').addEventListener('click',exploreSelectedArea);
  function renderCollectionGallery() {
    const host=$('collectionGallery'); host.innerHTML='';
    const allItems = EXPLORATION_AREAS.flatMap(area=>area.items);
    const found = (data.exploration.lastFinds || []).map(entry=>({entry,item:allItems.find(item=>item.id===entry.id)})).filter(row=>row.item);
    const shownIds = new Set(found.map(row=>row.item.id));
    (data.exploration.collected || []).forEach(id=>{
      if (!shownIds.has(id)) {
        const item=allItems.find(candidate=>candidate.id===id);
        const area=EXPLORATION_AREAS.find(candidate=>candidate.items.some(entry=>entry.id===id));
        if(item && area) found.push({entry:{id,area:area.name,foundAt:''},item});
      }
    });
    if(!found.length){ const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">✧</div><h3>아직 발견한 수집품이 없습니다.</h3><p>탐험 지역에서 수집품을 찾아 도감을 채워보세요.</p>'; host.append(empty); return; }
    found.forEach(({entry,item})=>{
      const card=document.createElement('article'); card.className='card collection-item-card';
      const icon=document.createElement('span'); icon.className=`collection-item-icon rarity-icon ${item.rarity||'common'}`; icon.textContent=(RARITY_TIERS.find(t=>t.id===item.rarity)?.icon)||'✧';
      const rarity=document.createElement('span'); rarity.className=`rarity-chip ${item.rarity||'common'}`; rarity.textContent=RARITY_TIERS.find(t=>t.id===item.rarity)?.label||'일반';
      const title=document.createElement('h3'); title.textContent=item.name;
      const area=document.createElement('span'); area.className='mini-label'; area.textContent=entry.area;
      const lore=document.createElement('p'); lore.textContent=item.lore;
      const reward=document.createElement('b'); reward.textContent=`${item.stat} +${item.amount}`;
      card.append(icon,area,rarity,title,lore,reward); host.append(card);
    });
  }


  // ------------------------------
  // Promotion examinations & grade book
  // ------------------------------
  const EXAM_BANK = {"1":{"midterm":[{"q":"알케어스에서 기본 전공 속성으로 선택할 수 있는 것은?","a":["불·물·바람·땅·나무","불·얼음·금속·독·빛","불·물·얼음·금속·치유","바람·번개·빛·어둠·독"],"c":0,"why":"기본 전공 속성은 불, 물, 바람, 땅, 나무의 다섯 가지입니다."},{"q":"입학할 때 선택하는 주전공 속성은 몇 개인가요?","a":["1개","2개","3개","5개"],"c":0,"why":"입학 시 다섯 속성 중 하나를 전공으로 선택합니다."},{"q":"모든 학생이 필수로 선택하는 선택과목 수는?","a":["1개","2개","3개","4개"],"c":1,"why":"전공 속성 교육과 함께 선택과목 2개를 수강합니다."},{"q":"알케어스의 한 해는 몇 학기로 이루어져 있나요?","a":["2학기","3학기","4학기","6학기"],"c":1,"why":"한 해는 총 3학기로 구성됩니다."},{"q":"한 학기의 기본 진행 기간은?","a":["30일","45일","60일","90일"],"c":2,"why":"한 학기는 60일 단위로 진행됩니다."},{"q":"학기와 학기 사이의 방학은 며칠인가요?","a":["10일","20일","30일","40일"],"c":1,"why":"학기 사이에는 20일의 방학이 있습니다."},{"q":"무기를 관리하고 무기 성능을 높이는 데 연결되는 선택과목은?","a":["연금술","재련술","마법역사학","전술교련학"],"c":1,"why":"재련술은 무기 관리와 물리 전투력 향상에 연결됩니다."},{"q":"포션과 특수 시약을 만드는 능력을 기르는 과목은?","a":["연금술","재련술","전술교련학","마법역사학"],"c":0,"why":"연금술은 포션 및 특수 시약 제작 능력과 연결됩니다."},{"q":"전술과 리더십, 실전 전투를 배우는 과목은?","a":["마법역사학","연금술","전술교련학","재련술"],"c":2,"why":"전술교련학은 전술·리더십·실전 전투를 다룹니다."},{"q":"승급 시험 가산점과 특수 탐색 선택지에 연결되는 과목은?","a":["재련술","마법역사학","연금술","전술교련학"],"c":1,"why":"마법역사학은 승급 시험 가산점과 특수 탐색 선택지를 제공합니다."}],"final":[{"q":"알케어스의 최종 학년은 몇 학년인가요?","a":["4학년","5학년","6학년","7학년"],"c":2,"why":"알케어스의 최종 학년은 6학년입니다."},{"q":"학생은 승급을 위해 한 해 동안 몇 번의 승급 시험을 치르나요?","a":["1번","2번","3번","4번"],"c":1,"why":"한 해 동안 중간 승급 시험과 기말 승급 시험, 두 번을 치릅니다."},{"q":"중간 승급 시험의 연간 성적 반영 비율은?","a":["20%","30%","50%","70%"],"c":1,"why":"중간 승급 시험은 30%를 반영합니다."},{"q":"기말 승급 시험의 연간 성적 반영 비율은?","a":["20%","30%","50%","80%"],"c":2,"why":"기말 승급 시험은 50%를 반영합니다."},{"q":"평소 학교생활의 연간 성적 반영 비율은?","a":["10%","20%","30%","50%"],"c":1,"why":"평소 학교생활은 20%를 반영합니다."},{"q":"중간 30%, 기말 50%, 학교생활 20%를 모두 합하면?","a":["80%","90%","100%","110%"],"c":2,"why":"세 평가 항목을 합하면 100%입니다."},{"q":"수강 과목 중 세계의 오래된 기록과 마법의 역사를 배우는 과목은?","a":["재련술","연금술","마법역사학","전술교련학"],"c":2,"why":"마법역사학은 세계의 기록과 마법의 역사를 다룹니다."},{"q":"다음 중 알케어스의 공식 선택과목에 해당하지 않는 것은?","a":["재련술","연금술","전술교련학","화염검술"],"c":3,"why":"공식 선택과목은 재련술, 연금술, 전술교련학, 마법역사학입니다."},{"q":"학생이 무기 종류를 선택할 때 적용되는 규칙은?","a":["검만 사용할 수 있다","지팡이만 사용할 수 있다","무기 선택에는 제한이 없다","학년마다 무기가 지정된다"],"c":2,"why":"설정상 무기는 제한 없이 자유롭게 사용할 수 있습니다."},{"q":"4학년 이후 전공 과정에서 가능한 선택은?","a":["전공 교육을 반드시 중단한다","기존 속성 심화 또는 서브 속성과 결합한다","전공을 두 개 모두 포기한다","속성 교육을 중단한다"],"c":1,"why":"4학년부터 기존 전공 심화 또는 복수전공을 선택할 수 있습니다."}]},"2":{"midterm":[{"q":"무기의 상태를 관리하고 물리 전투력을 높이고 싶은 학생에게 가장 알맞은 과목은?","a":["재련술","연금술","마법역사학","전술교련학"],"c":0,"why":"재련술은 무기 관리와 물리 전투력에 연결됩니다."},{"q":"회복 포션과 특수 시약 제작에 관심이 있는 학생은 어떤 과목을 선택하는 것이 좋을까요?","a":["전술교련학","연금술","재련술","마법역사학"],"c":1,"why":"연금술은 포션과 특수 시약 제작을 다룹니다."},{"q":"동료를 지휘하고 전투 상황에서 작전을 세우고 싶은 학생에게 맞는 과목은?","a":["전술교련학","재련술","연금술","마법역사학"],"c":0,"why":"전술교련학은 전술과 리더십, 실전 전투 역량에 연결됩니다."},{"q":"오래된 마법 기록을 읽고 탐색 단서를 찾는 데 도움이 되는 과목은?","a":["연금술","재련술","마법역사학","전술교련학"],"c":2,"why":"마법역사학은 특수 탐색 선택지 해금과 관련됩니다."},{"q":"재련술과 직접적으로 연계되는 스탯은?","a":["연금","재련","성품","마법역사학"],"c":1,"why":"재련술은 재련 스탯과 연결됩니다."},{"q":"연금술과 직접적으로 연계되는 스탯은?","a":["리더십","전술","연금","체력"],"c":2,"why":"연금술은 연금 스탯과 연결됩니다."},{"q":"전술교련학에서 함께 다루는 역량 조합으로 알맞은 것은?","a":["전술과 리더십","연금과 재련","마나와 연금","마법역사와 체력"],"c":0,"why":"전술교련학은 전술과 리더십, 실전 전투 역량을 다룹니다."},{"q":"마법역사학의 효과로 설정에 명시된 것은?","a":["무기 성능 강화","포션 제작","승급 시험 가산점과 특수 탐색 선택지","근접 체력 자동 회복"],"c":2,"why":"마법역사학은 승급 시험 가산점과 특수 탐색 선택지에 연결됩니다."},{"q":"학생이 필수로 수강하는 선택과목은 몇 개인가요?","a":["1개","2개","3개","4개"],"c":1,"why":"모든 학생은 선택과목 2개를 수강해야 합니다."},{"q":"알케어스의 정규 학년 구성으로 알맞은 것은?","a":["1~4학년","1~5학년","1~6학년","1~7학년"],"c":2,"why":"정규 교육 과정은 1학년부터 6학년까지입니다."}],"final":[{"q":"재련술을 수강한 학생이 4학년 때 도전할 수 있는 땅 속성 심화는?","a":["독","금속","얼음","안개"],"c":1,"why":"땅 속성의 금속 심화에는 재련술 수강이 필요합니다."},{"q":"연금술을 수강한 나무 속성 학생에게 4학년 때 열리는 심화는?","a":["태양","얼음","독","용암"],"c":2,"why":"나무 속성의 독 심화에는 연금술 수강이 필요합니다."},{"q":"중간 시험 80점, 기말 시험 80점, 학교생활 80점이라면 환산 점수는?","a":["70점","76점","80점","84점"],"c":2,"why":"세 항목이 모두 80점이면 가중 평균도 80점입니다."},{"q":"중간 시험 100점은 연간 환산 성적에 몇 점만큼 반영되나요?","a":["20점","30점","50점","100점"],"c":1,"why":"중간 시험은 30%를 반영하므로 100점은 30점으로 반영됩니다."},{"q":"기말 시험 80점은 연간 환산 성적에 몇 점만큼 반영되나요?","a":["16점","24점","40점","50점"],"c":2,"why":"기말 시험은 50%를 반영하므로 80점의 절반인 40점입니다."},{"q":"학교생활 90점은 연간 환산 성적에 몇 점만큼 반영되나요?","a":["9점","18점","27점","45점"],"c":1,"why":"학교생활 점수는 20%를 반영하므로 90점의 20%인 18점입니다."},{"q":"다음 중 공식 선택과목 네 가지를 모두 올바르게 나열한 것은?","a":["재련술·연금술·전술교련학·마법역사학","화염검술·빙결술·연금술·치유학","재련술·검술·소환학·마법역사학","연금술·전술교련학·궁술·치유학"],"c":0,"why":"공식 선택과목은 재련술, 연금술, 전술교련학, 마법역사학입니다."},{"q":"학생이 승급 시험을 한 번만 치렀다면 연간 성적에서 빠진 항목은?","a":["전공 속성","나머지 승급 시험","학생 이름","성별"],"c":1,"why":"한 해 동안 중간 승급 시험과 기말 승급 시험을 모두 치릅니다."},{"q":"수업 외 학교생활 평가에 포함될 수 있는 항목으로 알맞은 것은?","a":["출석과 수업 참여","머리색","가문 문장","무기 종류"],"c":0,"why":"학교생활 점수는 출석, 수업 참여, 과제 등 평소 활동을 평가하는 항목입니다."},{"q":"학생이 전공 속성을 선택하는 시점은?","a":["입학 시","3학년 종료 후","4학년 종료 후","졸업 직전"],"c":0,"why":"입학 시 기본 속성 중 하나를 전공으로 선택합니다."}]},"3":{"midterm":[{"q":"학생이 무기 관리와 물리 전투력을 함께 높이고 싶다면 어떤 선택과목이 가장 직접적으로 맞나요?","a":["재련술","연금술","전술교련학","마법역사학"],"c":0,"why":"재련술은 무기 관리와 물리 전투력 향상에 직접 연결됩니다."},{"q":"학생이 동료 지휘와 실전 작전 수립을 연습하려면 어떤 과목이 적절한가요?","a":["연금술","마법역사학","전술교련학","재련술"],"c":2,"why":"전술교련학은 전술과 리더십, 실전 전투 역량을 다룹니다."},{"q":"마법역사학 수강으로 기대할 수 있는 조합은?","a":["포션 제작과 무기 정비","승급 가산점과 특수 탐색 선택지","최대 체력과 근접 공격","금속 심화와 독 심화 동시 해금"],"c":1,"why":"마법역사학은 승급 시험 가산점과 특수 탐색 선택지를 제공합니다."},{"q":"4학년에 진학하면 전공 과정에서 무엇을 선택할 수 있나요?","a":["기존 속성 심화 또는 서브 속성 결합","전공을 무조건 포기","선택과목을 모두 중단","모든 속성을 동시에 전공"],"c":0,"why":"4학년에는 기존 속성 심화나 서브 속성 결합을 선택할 수 있습니다."},{"q":"불 속성 학생이 땅 속성을 복수전공하면 선택 가능한 심화는?","a":["얼음","용암","독","금속"],"c":1,"why":"불 속성과 땅 속성을 결합하는 심화는 용암입니다."},{"q":"물 속성 학생이 바람 속성을 복수전공하면 선택 가능한 심화는?","a":["안개","태양","얼음","용암"],"c":2,"why":"물 속성과 바람 속성을 결합하는 심화는 얼음입니다."},{"q":"물 속성 학생이 불 속성을 복수전공하면 선택 가능한 심화는?","a":["안개","금속","독","태양"],"c":0,"why":"물 속성과 불 속성을 결합하는 심화는 안개입니다."},{"q":"땅 속성의 금속 심화에 필요한 선택과목은?","a":["연금술","재련술","마법역사학","전술교련학"],"c":1,"why":"금속 심화의 선행 조건은 재련술 수강입니다."},{"q":"나무 속성의 독 심화에 필요한 선택과목은?","a":["재련술","전술교련학","연금술","마법역사학"],"c":2,"why":"독 심화의 선행 조건은 연금술 수강입니다."},{"q":"나무 속성의 치유 심화가 해금되는 선행 조건은?","a":["체력 100","마법역사학 100","선행 스탯 200","전술 200"],"c":2,"why":"치유 심화는 선행 스탯 200 달성 시 해금됩니다."}],"final":[{"q":"땅 속성 학생이 재련술을 수강하지 않았다면 금속 심화를 선택할 수 있나요?","a":["가능하다","불가능하다","성품 200이면 가능하다","6학년부터 자동 해금된다"],"c":1,"why":"금속 심화에는 재련술 수강이 필수입니다."},{"q":"나무 속성 학생이 연금술을 수강하지 않았다면 독 심화를 선택할 수 있나요?","a":["가능하다","불가능하다","전술 100이면 가능하다","기말 시험 이후 자동 해금된다"],"c":1,"why":"독 심화에는 연금술 수강이 필수입니다."},{"q":"불 속성 학생이 복수전공 없이 선택할 수 있는 4학년 심화는?","a":["용암","태양","얼음","안개"],"c":1,"why":"태양은 불 속성의 단독 심화입니다."},{"q":"다음 중 바람 속성의 4학년 선택지로 설정된 것은?","a":["바람 마스터","금속","독","치유"],"c":0,"why":"바람 속성은 4학년 때 바람 마스터를 선택할 수 있습니다."},{"q":"4학년 땅 속성 학생이 땅 마스터를 선택하면 스킬이 몇 개 추가되나요?","a":["1개","2개","3개","4개"],"c":1,"why":"땅 마스터 선택 시 스킬이 2개 추가됩니다."},{"q":"4학년 바람 마스터를 선택했을 때의 스킬 증가량은?","a":["1개","2개","3개","4개"],"c":1,"why":"바람 마스터는 스킬 개수를 2개 증가시킵니다."},{"q":"치유 심화의 선행 스탯이 200일 때 현재 선행 스탯이 180이라면?","a":["즉시 해금","20점이 더 필요","40점이 더 필요","선택과목만 바꾸면 해금"],"c":1,"why":"200점 조건까지 20점이 부족합니다."},{"q":"재련술이 요구되는 심화 속성은?","a":["독","금속","치유","안개"],"c":1,"why":"금속 심화의 조건은 재련술 수강입니다."},{"q":"연금술이 요구되는 심화 속성은?","a":["독","태양","얼음","용암"],"c":0,"why":"독 심화의 조건은 연금술 수강입니다."},{"q":"속성 심화 선택이 시작되는 학년은?","a":["2학년","3학년","4학년","6학년"],"c":2,"why":"속성 심화 및 복수전공 선택은 4학년 진학 시 시작됩니다."}]},"4":{"midterm":[{"q":"불 속성과 땅 속성을 결합하는 4학년 심화는?","a":["태양","용암","안개","얼음"],"c":1,"why":"용암은 불 속성과 땅 속성을 결합하는 심화입니다."},{"q":"불 속성을 단독으로 심화할 때 선택할 수 있는 것은?","a":["태양","용암","금속","독"],"c":0,"why":"태양은 불 속성의 단독 심화입니다."},{"q":"물 속성과 바람 속성을 결합한 심화는?","a":["안개","얼음","용암","금속"],"c":1,"why":"얼음은 물 속성과 바람 속성의 복수전공 심화입니다."},{"q":"물 속성과 불 속성을 결합한 심화는?","a":["독","치유","안개","태양"],"c":2,"why":"안개는 물 속성과 불 속성을 결합하는 심화입니다."},{"q":"땅 속성에서 금속 심화를 선택하기 위한 필수 과목은?","a":["연금술","재련술","마법역사학","전술교련학"],"c":1,"why":"금속 심화에는 재련술이 필요합니다."},{"q":"땅 속성 마스터를 선택하면 스킬은 몇 개 증가하나요?","a":["1개","2개","3개","4개"],"c":1,"why":"땅 속성 마스터는 스킬을 2개 늘립니다."},{"q":"바람 속성 마스터를 선택하면 스킬은 몇 개 증가하나요?","a":["1개","2개","3개","4개"],"c":1,"why":"바람 속성 마스터는 스킬을 2개 늘립니다."},{"q":"나무 속성에서 독 심화를 선택하기 위한 과목은?","a":["재련술","연금술","전술교련학","마법역사학"],"c":1,"why":"독 심화에는 연금술이 필요합니다."},{"q":"나무 속성 치유 심화의 선행 스탯 조건은?","a":["100","150","200","250"],"c":2,"why":"치유 심화는 선행 스탯 200 달성 시 해금됩니다."},{"q":"4학년 진학 시 전공을 유지하면서 선택할 수 있는 방식은?","a":["기존 전공 극한 심화","모든 전공 포기","속성 교육 폐지","모든 학생이 동일 속성 선택"],"c":0,"why":"기존 메인 속성을 극한으로 연마하는 방식이 가능합니다."}],"final":[{"q":"재련술을 수강한 땅 속성 학생이 선택할 수 있는 심화는?","a":["독","금속","얼음","안개"],"c":1,"why":"재련술은 금속 심화의 필수 조건입니다."},{"q":"연금술을 수강한 나무 속성 학생이 선택할 수 있는 심화는?","a":["독","금속","태양","용암"],"c":0,"why":"연금술은 독 심화의 필수 조건입니다."},{"q":"바람 속성 마스터의 효과는?","a":["스킬 +1","스킬 +2","마나 +20","체력 +20"],"c":1,"why":"바람 마스터는 속성 스킬을 2개 증가시킵니다."},{"q":"땅 속성 마스터의 효과는?","a":["스킬 +1","스킬 +2","연금 +20","리더십 +20"],"c":1,"why":"땅 마스터는 속성 스킬을 2개 증가시킵니다."},{"q":"선행 스탯이 200일 때 치유 심화가 해금됩니다. 현재 205라면 조건을 충족하나요?","a":["예","아니요","재련술 수강 후에만 가능","6학년이 되어야만 가능"],"c":0,"why":"선행 스탯 200 이상이므로 조건을 충족합니다."},{"q":"물 속성 학생이 불 속성을 복수전공할 때 선택할 심화는?","a":["용암","얼음","안개","태양"],"c":2,"why":"물과 불을 결합한 심화는 안개입니다."},{"q":"불 속성 학생이 땅 속성을 복수전공할 때 선택할 심화는?","a":["용암","얼음","독","금속"],"c":0,"why":"불과 땅을 결합한 심화는 용암입니다."},{"q":"물 속성 학생이 바람 속성을 복수전공할 때 선택할 심화는?","a":["안개","얼음","용암","태양"],"c":1,"why":"물과 바람을 결합한 심화는 얼음입니다."},{"q":"다음 중 4학년 복수전공이 아닌 단독 심화인 것은?","a":["용암","얼음","태양","안개"],"c":2,"why":"태양은 불 속성의 단독 심화입니다."},{"q":"속성별 심화 조건을 확인할 때 함께 살펴야 하는 항목은?","a":["선택과목 및 선행 스탯","이름과 성별","가문 색상","무기 외형"],"c":0,"why":"일부 심화에는 특정 선택과목 또는 선행 스탯 조건이 있습니다."}]},"5":{"midterm":[{"q":"불 속성 학생이 땅 속성을 복수전공해 용암 심화를 선택하려 합니다. 선택 방식은?","a":["불 단독 심화","불과 땅의 결합 심화","물과 바람의 결합 심화","나무 단독 심화"],"c":1,"why":"용암은 불과 땅 속성을 결합하는 심화입니다."},{"q":"물 속성 학생이 바람을 복수전공하고 얼음 심화를 선택하려 합니다. 필요한 조합은?","a":["물+불","물+바람","불+땅","나무+땅"],"c":1,"why":"얼음은 물과 바람을 결합합니다."},{"q":"물 속성 학생이 불을 복수전공할 때 열리는 심화는?","a":["안개","용암","독","금속"],"c":0,"why":"안개는 물과 불을 결합한 심화입니다."},{"q":"땅 속성 학생이 재련술을 수강하지 않았다면 금속 심화 조건은?","a":["충족","미충족","마법역사학으로 대체 가능","성품 200으로 대체 가능"],"c":1,"why":"금속 심화에는 재련술 수강이 필수입니다."},{"q":"나무 속성 학생이 연금술을 수강했다면 어떤 심화의 조건을 충족할 수 있나요?","a":["금속","독","태양","얼음"],"c":1,"why":"독 심화에는 연금술이 필요합니다."},{"q":"나무 속성 치유 심화의 선행 스탯이 200이고 현재 198입니다. 얼마나 더 필요한가요?","a":["1점","2점","10점","20점"],"c":1,"why":"200점까지 2점이 부족합니다."},{"q":"4학년 바람 마스터 선택 시 추가되는 스킬은?","a":["1개","2개","3개","5개"],"c":1,"why":"바람 마스터는 2개를 추가합니다."},{"q":"4학년 땅 마스터 선택 시 추가되는 스킬은?","a":["1개","2개","3개","5개"],"c":1,"why":"땅 마스터는 2개를 추가합니다."},{"q":"불 속성의 단독 심화는?","a":["용암","태양","안개","얼음"],"c":1,"why":"태양은 불 속성의 단독 심화입니다."},{"q":"4학년 속성 심화의 핵심 선택 방식은?","a":["기존 속성 심화 또는 복수전공","전공 강제 변경","속성 무작위 배정","전공 교육 종료"],"c":0,"why":"기존 전공을 심화하거나 서브 속성과 결합할 수 있습니다."}],"final":[{"q":"금속 심화를 선택하려는 땅 속성 학생이 반드시 수강해야 하는 과목은?","a":["연금술","재련술","마법역사학","전술교련학"],"c":1,"why":"금속 심화의 필수 선행 과목은 재련술입니다."},{"q":"독 심화를 선택하려는 나무 속성 학생이 반드시 수강해야 하는 과목은?","a":["재련술","연금술","전술교련학","마법역사학"],"c":1,"why":"독 심화의 필수 선행 과목은 연금술입니다."},{"q":"치유 심화를 선택하려는 나무 속성 학생의 선행 스탯이 185입니다. 해금까지 필요한 점수는?","a":["5점","10점","15점","20점"],"c":2,"why":"선행 스탯 200점까지 15점이 필요합니다."},{"q":"물 속성의 심화 조합으로 올바른 것은?","a":["물+바람=얼음, 물+불=안개","물+땅=얼음, 물+나무=안개","물 단독=용암, 물+불=금속","물+나무=태양, 물+바람=독"],"c":0,"why":"얼음은 물+바람, 안개는 물+불 조합입니다."},{"q":"불 속성의 심화 조합으로 올바른 것은?","a":["불 단독=태양, 불+땅=용암","불 단독=얼음, 불+물=금속","불+바람=독, 불+나무=안개","불 단독=치유, 불+땅=태양"],"c":0,"why":"불은 단독 심화 태양 또는 땅과 결합한 용암을 선택할 수 있습니다."},{"q":"6학년 전공 마스터에서 추가되는 스킬 수는?","a":["1개","2개","3개","4개"],"c":1,"why":"6학년 전공 마스터는 스킬 2개를 추가합니다."},{"q":"땅 속성 학생이 4학년 때 땅 마스터를 선택한 경우, 그때 추가되는 스킬은?","a":["0개","1개","2개","3개"],"c":2,"why":"땅 마스터는 4학년 선택 시 스킬 2개를 추가합니다."},{"q":"바람 속성 학생의 4학년 마스터와 6학년 마스터를 합치면 추가 스킬은?","a":["2개","3개","4개","5개"],"c":2,"why":"바람은 4학년 +2개, 6학년 +2개로 총 4개가 추가됩니다."},{"q":"학교생활 점수는 연간 환산 점수 중 몇 퍼센트인가요?","a":["10%","20%","30%","50%"],"c":1,"why":"학교생활 평가는 20%를 반영합니다."},{"q":"4학년에서 메인 속성 심화 또는 서브 속성 결합을 선택하는 과정은?","a":["전공 심화 및 복수전공 선택","학년 유급","수강 취소","전공 폐지"],"c":0,"why":"4학년에는 메인 속성 심화 또는 서브 속성 복수전공을 선택합니다."}]},"6":{"midterm":[{"q":"6학년 불 속성 학생이 전공 마스터를 완료했을 때 보유하는 스킬 수는?","a":["3개","5개","6개","7개"],"c":1,"why":"기본 스킬 3개에 6학년 전공 마스터 2개가 추가되어 총 5개입니다."},{"q":"6학년 물 속성 학생이 전공 마스터를 완료했을 때 보유하는 스킬 수는?","a":["3개","5개","6개","7개"],"c":1,"why":"기본 스킬 3개에 6학년 전공 마스터 2개가 추가되어 총 5개입니다."},{"q":"6학년 나무 속성 학생이 전공 마스터를 완료했을 때 보유하는 스킬 수는?","a":["3개","5개","6개","7개"],"c":1,"why":"기본 스킬 3개에 6학년 전공 마스터 2개가 추가되어 총 5개입니다."},{"q":"땅 속성 학생이 4학년 때 금속을 선택하고 6학년 마스터를 완료하면 최종 스킬은?","a":["3개","5개","6개","7개"],"c":1,"why":"금속 심화는 4학년 마스터 보너스와 별개이며, 기본 3개에 6학년 마스터 2개를 더해 5개입니다."},{"q":"땅 속성 학생이 4학년 때 땅 마스터를 선택하고 6학년 마스터까지 완료하면?","a":["3개","5개","6개","7개"],"c":3,"why":"기본 3개에 4학년 땅 마스터 2개와 6학년 전공 마스터 2개가 추가되어 총 7개입니다."},{"q":"바람 속성의 4학년 마스터와 6학년 마스터를 모두 적용한 최종 스킬 수는?","a":["3개","5개","6개","7개"],"c":3,"why":"기본 3개에 4학년 마스터 2개와 6학년 마스터 2개가 더해져 총 7개입니다."},{"q":"단일 스탯의 최대치는 몇 점으로 설정되어 있나요?","a":["50점","100점","150점","200점"],"c":1,"why":"단일 스탯의 최대치는 100점입니다."},{"q":"6학년 최종 스탯 총합의 최대치는?","a":["300점","400점","500점","600점"],"c":2,"why":"설정 문서상 최종 스탯 총합의 최대치는 500점입니다."},{"q":"중간 70점, 기말 80점, 학교생활 90점일 때 환산 점수는?","a":["76점","79점","81점","84점"],"c":1,"why":"70×0.3 + 80×0.5 + 90×0.2 = 21+40+18 = 79점입니다."},{"q":"중간 90점, 기말 80점, 학교생활 70점일 때 환산 점수는?","a":["77점","79점","81점","83점"],"c":2,"why":"90×0.3 + 80×0.5 + 70×0.2 = 27+40+14 = 81점입니다."}],"final":[{"q":"중간 80점, 기말 70점, 학교생활 100점일 때 연간 환산 점수는?","a":["75점","77점","79점","81점"],"c":2,"why":"80×0.3 + 70×0.5 + 100×0.2 = 24+35+20 = 79점입니다."},{"q":"중간 100점, 기말 60점, 학교생활 80점일 때 환산 점수는?","a":["70점","74점","76점","80점"],"c":2,"why":"100×0.3 + 60×0.5 + 80×0.2 = 30+30+16 = 76점입니다."},{"q":"중간 60점, 기말 100점, 학교생활 80점일 때 환산 점수는?","a":["80점","82점","84점","86점"],"c":2,"why":"60×0.3 + 100×0.5 + 80×0.2 = 18+50+16 = 84점입니다."},{"q":"연간 환산 점수 계산에서 가장 큰 비중을 차지하는 항목은?","a":["중간 승급 시험","기말 승급 시험","평소 학교생활","세 항목 모두 같다"],"c":1,"why":"기말 승급 시험은 50%로 가장 큰 비중을 차지합니다."},{"q":"중간 시험의 비율을 30%, 기말 시험의 비율을 50%로 알고 있을 때 나머지 학교생활 비율은?","a":["10%","15%","20%","25%"],"c":2,"why":"전체 100%에서 30%와 50%를 제외하면 20%입니다."},{"q":"6학년 전공 마스터로 추가되는 스킬은 몇 개인가요?","a":["1개","2개","3개","4개"],"c":1,"why":"6학년 전공 마스터는 스킬 2개를 추가합니다."},{"q":"불·물·나무 속성의 6학년 전공 마스터 후 스킬 수는?","a":["3개","5개","6개","7개"],"c":1,"why":"기본 3개에 6학년 전공 마스터 2개가 더해져 총 5개입니다."},{"q":"땅 속성의 금속 선택과 땅 마스터 선택 중 최종 스킬 수가 더 많은 쪽은?","a":["금속 선택","땅 마스터 선택","같다","비교할 수 없다"],"c":1,"why":"금속 선택은 기본 3개와 6학년 마스터 2개로 5개, 땅 마스터는 4학년과 6학년 마스터가 각각 2개씩 더해져 7개입니다."},{"q":"6학년 바람 속성의 최종 스킬 수가 7개인 이유는?","a":["기본 3개와 마스터 2개가 두 차례 추가되기 때문","기본 스킬이 7개이기 때문","선택과목 4개가 스킬이 되기 때문","복수전공을 반드시 하기 때문"],"c":0,"why":"기본 3개에 4학년 마스터 +2개와 6학년 전공 마스터 +2개가 더해져 7개입니다."},{"q":"연간 환산 점수에 필요한 세 평가 항목으로 알맞은 것은?","a":["중간 시험·기말 시험·평소 학교생활","출석·전공·성별","전투 전적·수집률·호감도","속성·무기·가문"],"c":0,"why":"연간 환산 점수는 중간 30%, 기말 50%, 학교생활 20%로 계산됩니다."}]}};
  let activeExamType = null;
  let activeExamYear = null;
  let selectedExamYear = String(data.profile.year || '1');
  function getSelectedExamYear() { return String($('examGradeSelect')?.value || selectedExamYear || data.profile.year || '1'); }
  function getCurrentAcademicRecord(yearOverride) {
    const year=String(yearOverride || getSelectedExamYear());
    if(!data.academic) data.academic={years:{}};
    if(!data.academic.years) data.academic.years={};
    if(!data.academic.years[year]) data.academic.years[year]={midterm:null,final:null,schoolLifeScore:null};
    return data.academic.years[year];
  }
  function computeWeightedGrade(record) {
    if(!record || !record.midterm || !record.final || record.schoolLifeScore===null || record.schoolLifeScore===undefined || record.schoolLifeScore==='') return null;
    return Math.round((record.midterm.score*.30 + record.final.score*.50 + Number(record.schoolLifeScore)*.20)*10)/10;
  }
  function renderExams() {
    const year=getSelectedExamYear();
    selectedExamYear=year;
    const gradeSelect=$('examGradeSelect'); if(gradeSelect && gradeSelect.value!==year) gradeSelect.value=year;
    const rec=getCurrentAcademicRecord(year);
    $('examCurrentYear').textContent=`${year}학년 승급 시험`;
    $('schoolLifeScore').value=rec.schoolLifeScore ?? '';
    $('midtermStatus').textContent=rec.midterm?`응시 완료 · ${rec.midterm.score}점`:'미응시';
    $('finalStatus').textContent=rec.final?`응시 완료 · ${rec.final.score}점`:'미응시';
    const weighted=computeWeightedGrade(rec);
    $('examWeightedScore').textContent=weighted===null?'집계 대기':`${weighted.toFixed(1)} / 100점`;
    renderExamHistory();
  }
  function startExam(type) {
    activeExamType=type;
    activeExamYear=getSelectedExamYear();
    const questions=EXAM_BANK[activeExamYear]?.[type] || EXAM_BANK['1'][type];
    $('examWorkspace').classList.remove('hidden'); $('examResultCard').classList.add('hidden');
    $('examTypeLabel').textContent=type==='midterm'?'FIRST SEMESTER · 30%':'THIRD SEMESTER · 50%';
    $('examPaperTitle').textContent=type==='midterm'?'중간 승급 시험지':'기말 승급 시험지';
    $('examPaperDescription').textContent=`${activeExamYear}학년 대상 · 총 ${questions.length}문항 · 문항당 10점`;
    $('examQuestionCount').textContent=`${questions.length}문항`;
    const host=$('examQuestions'); host.innerHTML='';
    questions.forEach((question,index)=>{
      const block=document.createElement('fieldset'); block.className='exam-question';
      const legend=document.createElement('legend'); legend.innerHTML=`<span>Q${String(index+1).padStart(2,'0')}</span> ${question.q}`; block.append(legend);
      const opts=document.createElement('div'); opts.className='exam-option-grid';
      question.a.forEach((answer,choice)=>{
        const label=document.createElement('label'); label.className='exam-option';
        const input=document.createElement('input'); input.type='radio'; input.name=`exam-q${index}`; input.value=String(choice); input.required=true;
        const mark=document.createElement('span'); mark.textContent=String.fromCharCode(65+choice);
        const text=document.createElement('span'); text.textContent=answer;
        label.append(input,mark,text); opts.append(label);
      });
      block.append(opts); host.append(block);
    });
    $('examWorkspace').scrollIntoView({behavior:'smooth',block:'start'});
  }
  document.querySelectorAll('[data-exam-start]').forEach(button=>button.addEventListener('click',()=>startExam(button.dataset.examStart)));
  $('examGradeSelect').addEventListener('change',()=>{selectedExamYear=String($('examGradeSelect').value);activeExamType=null;activeExamYear=null;$('examWorkspace').classList.add('hidden');$('examResultCard').classList.add('hidden');renderExams();});
  $('examForm').addEventListener('submit',event=>{
    event.preventDefault(); if(!activeExamType)return;
    const questions=EXAM_BANK[activeExamYear || getSelectedExamYear()]?.[activeExamType] || EXAM_BANK['1'][activeExamType];
    const selected=questions.map((q,index)=>{const checked=document.querySelector(`input[name="exam-q${index}"]:checked`);return checked?Number(checked.value):null;});
    if(selected.some(value=>value===null)){showToast('모든 문항에 답변한 뒤 제출해주세요.');return;}
    const correct=selected.reduce((sum,value,index)=>sum+(value===questions[index].c?1:0),0);
    const score=correct*10;
    const rec=getCurrentAcademicRecord(activeExamYear);
    if(rec[activeExamType] && !confirm('이미 응시한 시험입니다. 새 점수로 기존 성적을 교체할까요?'))return;
    rec[activeExamType]={score,correct,total:questions.length,date:new Date().toISOString(),answers:selected};
    const typeName=activeExamType==='midterm'?'중간':'기말';
    data.academic.years[String(activeExamYear || getSelectedExamYear())]=rec;
    saveData(`${typeName} 승급 시험 ${score}점 저장`);
    showExamResult(activeExamType,selected,score,correct);
    renderExams();
  });
  function showExamResult(type,answers,score,correct) {
    const questions=EXAM_BANK[activeExamYear || getSelectedExamYear()]?.[type] || EXAM_BANK['1'][type]; const result=$('examResultCard'); result.classList.remove('hidden');
    result.innerHTML=`<div class="exam-result-head"><div><span class="mini-label">EXAMINATION RESULT</span><h2>${type==='midterm'?'중간':'기말'} 승급 시험 결과</h2></div><strong class="exam-score">${score}<small> / 100</small></strong></div><p class="exam-score-caption">${correct}개 정답 · ${questions.length-correct}개 오답</p><div class="exam-review-list"></div>`;
    const review=result.querySelector('.exam-review-list');
    questions.forEach((q,index)=>{
      const row=document.createElement('div'); row.className=`exam-review-item ${answers[index]===q.c?'correct':'incorrect'}`;
      const question=document.createElement('strong'); question.textContent=`Q${index+1}. ${q.q}`;
      const your=document.createElement('p'); your.textContent=`내 답: ${q.a[answers[index]]}`;
      const answer=document.createElement('p'); answer.textContent=`정답: ${q.a[q.c]}`;
      const why=document.createElement('small'); why.textContent=q.why;
      row.append(question,your,answer,why); review.append(row);
    });
    result.scrollIntoView({behavior:'smooth',block:'start'});
  }
  $('saveSchoolLife').addEventListener('click',()=>{
    const value=$('schoolLifeScore').value;
    if(value==='' || !Number.isFinite(Number(value)) || Number(value)<0 || Number(value)>100){showToast('학교생활 점수는 0~100 사이로 입력해주세요.');return;}
    const rec=getCurrentAcademicRecord(getSelectedExamYear()); rec.schoolLifeScore=Math.round(Number(value));
    data.academic.years[String(getSelectedExamYear())]=rec;
    saveData('학교생활 점수를 저장했습니다.'); renderExams();
  });
  function renderExamHistory() {
    const host=$('examHistory'); if(!host)return; host.innerHTML='';
    const years=Object.entries(data.academic?.years||{}).sort((a,b)=>Number(a[0])-Number(b[0]));
    if(!years.length){const empty=document.createElement('div');empty.className='empty-state';empty.innerHTML='<div class="empty-icon">▤</div><h3>아직 등록된 시험 성적이 없습니다.</h3><p>중간 또는 기말 시험에 응시하면 이곳에 기록됩니다.</p>';host.append(empty);return;}
    years.forEach(([year,rec])=>{
      const row=document.createElement('article');row.className='card exam-history-row';
      const title=document.createElement('strong');title.textContent=`${year}학년`;
      const mid=document.createElement('span');mid.textContent=`중간 ${rec.midterm?rec.midterm.score+'점':'미응시'}`;
      const fin=document.createElement('span');fin.textContent=`기말 ${rec.final?rec.final.score+'점':'미응시'}`;
      const school=document.createElement('span');school.textContent=`학교생활 ${rec.schoolLifeScore===null||rec.schoolLifeScore===undefined?'미입력':rec.schoolLifeScore+'점'}`;
      const weighted=computeWeightedGrade(rec);const total=document.createElement('b');total.textContent=weighted===null?'환산 대기':`환산 ${weighted.toFixed(1)}점`;
      row.append(title,mid,fin,school,total);host.append(row);
    });
  }

  $('exportData').addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify({app:'ALKEARS_PORTAL',version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`alkears-student-data-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url); $('backupMessage').textContent='백업 파일을 다운로드했습니다.';
  });
  $('importFile').addEventListener('change',async e=>{
    const file=e.target.files?.[0]; if(!file)return;
    try{
      const parsed=JSON.parse(await file.text()); const incoming=parsed.data || parsed;
      if(!incoming || typeof incoming!=='object' || !incoming.profile || !incoming.stats || !Array.isArray(incoming.characters)) throw new Error('형식이 올바르지 않습니다.');
      if(!confirm('현재 포털 데이터를 가져온 백업 내용으로 교체할까요?')) return;
      const base=defaultData(); data={...base,...incoming,profile:{...data.profile},stats:{...base.stats,...incoming.stats},battle:{...base.battle,...incoming.battle,history:Array.isArray(incoming.battle?.history)?incoming.battle.history:[]},exploration:{...base.exploration,...(incoming.exploration||{}),collected:Array.isArray(incoming.exploration?.collected)?incoming.exploration.collected:[],visitedAreas:Array.isArray(incoming.exploration?.visitedAreas)?incoming.exploration.visitedAreas:[],lastFinds:Array.isArray(incoming.exploration?.lastFinds)?incoming.exploration.lastFinds:[],attempts:Array.isArray(incoming.exploration?.attempts)?incoming.exploration.attempts:[]},academic:{...base.academic,...(incoming.academic||{}),years:(incoming.academic&&incoming.academic.years&&typeof incoming.academic.years==='object')?incoming.academic.years:{}},userNote:{...base.userNote,...(incoming.userNote||{})},characters:mergeBundledCharacters(incoming.characters)};
      saveData('백업 데이터를 복원했습니다.'); $('backupMessage').textContent='백업 데이터를 성공적으로 복원했습니다.';
    }catch(err){$('backupMessage').textContent='가져오기에 실패했습니다. 알케어스 포털에서 내려받은 JSON 파일인지 확인해주세요.';}
    e.target.value='';
  });
  $('resetAll').addEventListener('click',()=>{
    if(!confirm('정말 모든 포털 데이터를 삭제할까요? 이 작업은 되돌릴 수 없습니다. 먼저 JSON 백업을 권장합니다.'))return;
    data=defaultData(); localStorage.removeItem(STORAGE_KEY); saveData('모든 포털 데이터를 초기화했습니다.'); navigate('home');
  });


  // 학사 일정표: 학기/방학의 공식 일수와 승급 시험일을 유지하고, 학교생활 주요 행사만 간결하게 표시합니다.
  const ACADEMIC_TIMELINE = [
    {type:'semester',title:'제1학기',range:'1~60일',detail:'60일 수업',start:1,end:60,tag:'학기'},
    {type:'break',title:'제1학기 방학',range:'61~80일',detail:'20일 방학',start:61,end:80,tag:'방학'},
    {type:'semester',title:'제2학기',range:'81~140일',detail:'60일 수업',start:81,end:140,tag:'학기'},
    {type:'break',title:'제2학기 방학',range:'141~160일',detail:'20일 방학',start:141,end:160,tag:'방학'},
    {type:'semester',title:'제3학기',range:'161~220일',detail:'60일 수업',start:161,end:220,tag:'학기'}
  ];
  // 학기·방학·승급 시험일은 공식 설정을 따릅니다. 교내 행사의 세부 날짜는 운영용 예시 편성입니다.
  const ACADEMIC_EVENTS = [
    {day:'1일차',title:'제1학기 개강 및 입학식',description:'신입생 오리엔테이션과 학급·수강 안내를 진행합니다.',type:'start',label:'개강'},
    {day:'20일차',title:'학년별 친선 대련',descriptionForGrade:g=>g<=3?'동학년 학생끼리 기초 마법과 무기 운용을 겨룹니다.':'상급 학년은 심화 속성과 전술을 포함해 대련합니다.',type:'duel',label:'대련'},
    {day:'36일차',title:'전공 속성 실기 평가',descriptionForGrade:g=>g<=3?'기본 주문의 정확도와 마나 제어를 평가합니다.':'심화·복수전공 주문의 응용력과 안정성을 평가합니다.',type:'practical',label:'실기'},
    {day:'52일차',title:'교내 대련전 예선',description:'희망 학생이 참가하는 개인 대련 예선입니다. 결과는 공식 승급 시험과 별도로 기록됩니다.',type:'duel',label:'대련'},
    {day:'60일차',title:'중간 승급 시험',description:'제1학기 말 공식 시험이며 연간 성적의 30%를 반영합니다.',type:'exam',label:'시험'},
    {day:'61~80일차',title:'제1학기 방학',description:'20일 방학입니다. 개인 훈련과 선택과목 복습을 진행할 수 있습니다.',type:'break',label:'방학'},
    {day:'81일차',title:'제2학기 개강',description:'두 번째 60일 학기가 시작됩니다.',type:'start',label:'개강'},
    {day:'100일차',title:'학급 대항 팀 모의전',description:'학급별로 팀을 구성해 전술·리더십·협동 능력을 겨룹니다.',type:'duel',label:'모의전'},
    {day:'118일차',title:'학년 통합 대련 리그',descriptionForGrade:g=>g<=3?'저학년부 리그에 참가하거나 관전합니다.':'상급 학년부 리그에서 심화 마법과 전술을 겨룹니다.',type:'duel',label:'대련'},
    {day:'140일차',title:'제2학기 종강',description:'두 번째 학기의 수업과 과제를 마무리합니다.',type:'end',label:'종강'},
    {day:'141~160일차',title:'제2학기 방학',description:'20일 방학입니다. 다음 학기 실기와 대련을 준비합니다.',type:'break',label:'방학'},
    {day:'161일차',title:'제3학기 개강',description:'세 번째 60일 학기가 시작됩니다.',type:'start',label:'개강'},
    {day:'181일차',title:'학급 협동 모의전',description:'공격·보호·지원·지휘 역할을 나누어 팀 목표를 수행합니다.',type:'duel',label:'모의전'},
    {day:'192일차',title:'전공 연구·제작 과제 마감',description:'전공 연구, 재련 결과물 또는 연금 시약 등 과목별 결과물을 제출합니다.',type:'assignment',label:'과제'},
    {day:'202일차',title:'알케어스 교내 대련전 본선',description:'학년별 예선을 통과한 학생이 참가하는 연간 교내 대련 행사입니다.',type:'duel',label:'대련'},
    {day:'214일차',title:'학생 작품·동아리 전시회',description:'마법 연구와 제작물, 동아리 활동 결과를 전시합니다.',type:'festival',label:'행사'},
    {day:'220일차',title:'기말 승급 시험',description:'제3학기 말 공식 시험이며 연간 성적의 50%를 반영합니다.',type:'exam',label:'시험'}
  ];
  function renderAcademicCalendar(){
    const select=$('calendarGradeSelect'); if(!select)return;
    const year=String(select.value || data.profile.year || '1');
    $('calendarYearTitle').textContent=`${year}학년 학사 일정`;
    const timeline=$('academicCalendarTimeline'); timeline.innerHTML='';
    ACADEMIC_TIMELINE.forEach((entry,index)=>{
      const card=document.createElement('article'); card.className=`card calendar-period-card ${entry.type}`;
      const top=document.createElement('div'); top.className='calendar-period-top';
      const tag=document.createElement('span'); tag.className='calendar-period-tag'; tag.textContent=entry.tag;
      const range=document.createElement('strong'); range.textContent=entry.range;
      top.append(tag,range);
      const title=document.createElement('h3'); title.textContent=entry.title;
      const detail=document.createElement('p'); detail.textContent=entry.detail;
      const bar=document.createElement('div'); bar.className='calendar-period-track';
      const fill=document.createElement('i'); fill.style.width=`${(entry.end-entry.start+1)/220*100}%`; bar.append(fill);
      card.append(top,title,detail,bar); timeline.append(card);
    });
    const events=$('academicCalendarEvents'); events.innerHTML='';
    const filter=$('calendarCategoryFilter')?.value || 'all';
    ACADEMIC_EVENTS.filter(event=>filter==='all'||event.type===filter).forEach(event=>{
      const row=document.createElement('article'); row.className=`card academic-event-row ${event.type}`;
      const day=document.createElement('span'); day.className='academic-event-day'; day.textContent=event.day;
      const body=document.createElement('div'); body.className='academic-event-body';
      const meta=document.createElement('div'); meta.className='academic-event-meta';
      const title=document.createElement('strong'); title.textContent=event.title;
      const tag=document.createElement('span'); tag.className='academic-event-tag'; tag.textContent=event.label || '일정'; meta.append(title,tag);
      const desc=document.createElement('p'); desc.textContent=typeof event.descriptionForGrade==='function'?event.descriptionForGrade(Number(year)):event.description;
      body.append(meta,desc); row.append(day,body); events.append(row);
    });
  }
  $('calendarGradeSelect').value=String(data.profile.year||'1');
  $('calendarGradeSelect').addEventListener('change',renderAcademicCalendar);
  $('calendarCategoryFilter')?.addEventListener('change',renderAcademicCalendar);

  // 유저노트: 저장 데이터에서 플레이 기록을 자동 수집해 2,000자 이내의 다국어 약호 노트를 생성합니다.
  function updateNoteCounters(){
    const source=$('noteSource')?.value || ''; const result=$('noteResult')?.value || '';
    if($('noteSourceCount'))$('noteSourceCount').textContent=`${[...source].length.toLocaleString('ko-KR')}자`;
    if($('noteResultCount'))$('noteResultCount').textContent=`${[...result].length.toLocaleString('ko-KR')} / 2,000자`;
    if($('noteResult'))$('noteResult').classList.toggle('over-limit',[...result].length>2000);
  }
  function persistNoteDraft(){
    if(!data.userNote)data.userNote={source:'',compressed:''};
    data.userNote.source=$('noteSource').value;
    localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
    updateNoteCounters();
  }
  function renderNoteDataSummary(){
    const battle=data.battle||{}, exploration=data.exploration||{}, academic=data.academic||{};
    const matches=Number(battle.win||0)+Number(battle.draw||0)+Number(battle.loss||0);
    const collected=Array.isArray(exploration.collected)?exploration.collected.length:0;
    const examCount=Object.values(academic.years||{}).reduce((sum,record)=>sum+(record?.midterm?1:0)+(record?.final?1:0),0);
    if($('noteBattleSummary'))$('noteBattleSummary').textContent=`전투 ${matches}전`;
    if($('noteCollectionSummary'))$('noteCollectionSummary').textContent=`수집 ${collected}/20`;
    if($('noteExamSummary'))$('noteExamSummary').textContent=`시험 기록 ${examCount}건`;
    if($('noteStatSummary'))$('noteStatSummary').textContent=`스탯 ${STAT_NAMES.length}종`;
  }
  function renderUserNoteTool(){
    if(!$('noteSource'))return;
    if(!data.userNote)data.userNote={source:'',compressed:''};
    if(document.activeElement!==$('noteSource'))$('noteSource').value=data.userNote.source || '';
    if(document.activeElement!==$('noteResult'))$('noteResult').value=data.userNote.compressed || '';
    renderNoteDataSummary();
    updateNoteCounters();
  }
  function cleanUserNoteText(text){
    return String(text||'').replace(/\r\n?/g,'\n').split('\n').map(line=>line.replace(/[\t ]+$/g,'').replace(/^[\t ]+/g,'')).join('\n').replace(/\n{3,}/g,'\n\n').trim();
  }
  async function copyPlainText(text, successMessage){
    try{
      if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(text);}
      else{
        const temp=document.createElement('textarea'); temp.value=text; temp.style.position='fixed'; temp.style.opacity='0'; document.body.append(temp); temp.select();
        const ok=document.execCommand('copy'); temp.remove(); if(!ok)throw new Error('copy failed');
      }
      $('noteToolStatus').textContent=successMessage; showToast(successMessage);
    }catch(err){$('noteToolStatus').textContent='복사하지 못했습니다. 텍스트를 직접 선택해 복사해주세요.';}
  }
  const EL_KANJI={'불':'火','물':'水','바람':'風','땅':'土','나무':'木'};
  const COURSE_SHORT={'재련술':'鍛冶','연금술':'錬金','전술교련학':'戦術','마법역사학':'魔法史'};
  const RARITY_SHORT={common:'N',uncommon:'U',rare:'R',epic:'SR'};
  function noteCharLength(value){return [...String(value||'')].length;}
  function makeCompactPlayerNote(limit=2000){
    limit=Math.max(500,Math.min(2000,Number(limit)||2000));
    const p=data.profile||{}, st=data.stats||{}, battle=data.battle||{}, explore=data.exploration||{}, academic=data.academic||{};
    const gender=p.gender==='남성'?'M':p.gender==='여성'?'F':'-';
    const major=EL_KANJI[p.major]||p.major||'-';
    const specialty=p.specialization||'-';
    const electives=[p.elective1,p.elective2].filter(Boolean).map(x=>COURSE_SHORT[x]||x).join('/')||'-';
    const statLine=`MP${Number(st.마나||0)} HP${Number(st.체력||0)} FRG${Number(st.재련||0)} ALC${Number(st.연금||0)} TAC${Number(st.전술||0)} LDR${Number(st.리더십||0)} HIS${Number(st.마법역사학||0)} REP${Number(st.성품||0)}`;
    const history=Array.isArray(battle.history)?battle.history:[];
    const totalMatches=Number(battle.win||0)+Number(battle.draw||0)+Number(battle.loss||0);
    const opponentMap=new Map();
    history.forEach(m=>{
      const key=m.opponentId||m.opponent||'unknown';
      if(!opponentMap.has(key))opponentMap.set(key,{name:m.opponent||'미상',w:0,d:0,l:0,n:0});
      const r=opponentMap.get(key);r.n++;
      if(m.result==='win')r.w++;else if(m.result==='draw')r.d++;else r.l++;
    });
    const opponentLines=[...opponentMap.values()].sort((a,b)=>b.n-a.n).map(x=>`${x.name}:${x.w}/${x.d}/${x.l}`).slice(0,6);
    const recentLines=history.slice(0,4).map(m=>{
      const d=m.date?new Date(m.date):null; const stamp=d&&!Number.isNaN(d.getTime())?`${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`:'-';
      const result=m.result==='win'?'W':m.result==='draw'?'D':'L';
      return `${stamp} ${m.opponent||'?'} ${result} R${Number(m.rounds||0)} +${Number(m.exp||0)}E`;
    });
    const attempts=Array.isArray(explore.attempts)?explore.attempts:[];
    const successCount=attempts.filter(x=>x.success).length, failCount=attempts.filter(x=>!x.success).length;
    const allItems=EXPLORATION_AREAS.flatMap(a=>a.items.map(i=>({...i,areaName:a.name})));
    const collectedIds=Array.isArray(explore.collected)?explore.collected:[];
    const collectedItems=collectedIds.map(id=>allItems.find(i=>i.id===id)).filter(Boolean);
    const rarityCounts={common:0,uncommon:0,rare:0,epic:0};
    collectedItems.forEach(item=>{rarityCounts[item.rarity]=(rarityCounts[item.rarity]||0)+1;});
    const collectedNames=collectedItems.map(i=>i.name);
    const visited=(explore.visitedAreas||[]).map(id=>EXPLORATION_AREAS.find(a=>a.id===id)?.name||id);
    const examYears=Object.entries(academic.years||{}).sort((a,b)=>Number(a[0])-Number(b[0]));
    const examLines=examYears.map(([year,r])=>{
      const mid=r.midterm?`M${r.midterm.score}`:'M-'; const fin=r.final?`F${r.final.score}`:'F-';
      const life=r.schoolLifeScore===0||r.schoolLifeScore?`L${r.schoolLifeScore}`:'L-';
      const weighted=computeWeightedGrade(r); return `G${year}:${mid}/${fin}/${life}/Σ${weighted===null?'-':weighted}`;
    });
    const aptitude=data.aptitude?`[適性] ${EL_KANJI[data.aptitude.major]||data.aptitude.major||'-'} | ${ (data.aptitude.electives||[]).map(x=>COURSE_SHORT[x]||x).join('/')}`:'';
    const core=[
      `ALKEARS SAVE | ${new Date().toISOString().slice(0,10)}`,
      `[学籍] ${p.name||'미등록'} | G${p.year||1}/S${p.semester||1} | ${gender}${p.age?` | Age${p.age}`:''}`,
      `[専攻] Main:${major} | Sub:${specialty} | Elect:${electives}`,
      `[ST] ${statLine}`,
      `[戦績] W${Number(battle.win||0)}-D${Number(battle.draw||0)}-L${Number(battle.loss||0)} (${totalMatches}M) | EXP${Number(battle.exp||0)}`,
      `[探索] COL${collectedIds.length}/20 | Try${attempts.length}(S${successCount}/F${failCount}) | Area${visited.length}/5${visited.length?`:${visited.join('/')}`:''}`,
      examLines.length?`[試験 Mid/Final/Life/Total] ${examLines.join(' | ')}`:`[試験] 기록 없음`
    ];
    const optional=[
      opponentLines.length?`[対戦別 W/D/L · 최근30건] ${opponentLines.join(' ; ')}`:'',
      recentLines.length?`[Recent Battle] ${recentLines.join(' | ')}`:'',
      `[収集 N/U/R/SR] ${rarityCounts.common}/${rarityCounts.uncommon}/${rarityCounts.rare}/${rarityCounts.epic}${collectedNames.length?` | ${collectedNames.join('/')}`:''}`,
      aptitude,
      cleanUserNoteText($('noteSource')?.value||'')?`[MEMO] ${cleanUserNoteText($('noteSource').value)}`:''
    ].filter(Boolean);
    // 학적·스탯·총전적·탐험·시험은 항상 우선 수록하고, 세부 이력·메모는 남은 글자 수에 맞춰 압축합니다.
    let current=[];
    const append=(line)=>{const candidate=[...current,line].join('\n');if(noteCharLength(candidate)<=limit){current.push(line);return true;}return false;};
    core.forEach(append);
    // 세부 섹션은 우선순위대로 넣고 길면 목록 항목 수를 줄입니다.
    for(let idx=0;idx<optional.length;idx++){
      const line=optional[idx]; if(!line)continue;
      if(append(line))continue;
      let fitted=false;
      const separators=line.includes(' | ')?' | ':line.includes(' ; ')?' ; ':line.includes(' / ')?' / ':null;
      if(separators){
        const parts=line.split(separators);
        while(parts.length>1){parts.pop();const trimmed=parts.join(separators)+' …';if(append(trimmed)){fitted=true;break;}}
      }
      if(!fitted){
        const existing=current.join('\n');
        const remaining=limit-noteCharLength(existing)-(existing?1:0);
        if(remaining>4){const clipped=[...line].slice(0,remaining-2).join('')+'…';if(append(clipped))fitted=true;}
      }
    }
    let output=current.join('\n');
    if(noteCharLength(output)>limit) output=[...output].slice(0,limit).join('');
    return output;
  }
  $('noteSource').addEventListener('input',persistNoteDraft);
  $('noteResult').addEventListener('input',updateNoteCounters);
  $('noteGenerateData').addEventListener('click',()=>{
    const target=Number($('noteTargetLength').value)||2000;
    const generated=makeCompactPlayerNote(target);
    $('noteResult').value=generated;
    if(!data.userNote)data.userNote={source:'',compressed:''};
    data.userNote.source=$('noteSource').value; data.userNote.compressed=generated;
    saveData('플레이 기록을 자동 수집해 압축 노트를 생성했습니다.');
    $('noteToolStatus').textContent=`현재 플레이 데이터를 자동 수집했습니다. ${noteCharLength(generated).toLocaleString('ko-KR')} / ${target.toLocaleString('ko-KR')}자 · 戦績·収集·試験 포함`;
    updateNoteCounters();
  });
  $('noteClean').addEventListener('click',()=>{
    const cleaned=cleanUserNoteText($('noteSource').value);
    $('noteResult').value=cleaned.slice(0,2000); updateNoteCounters();
    $('noteToolStatus').textContent='공백과 중복 줄바꿈을 정리했습니다. 내용 요약은 수행하지 않았습니다.';
  });
  $('noteCopyPrompt').addEventListener('click',()=>{
    const source=($('noteSource').value.trim()||$('noteResult').value.trim());
    if(!source){showToast('먼저 기록 자동 수집을 실행하거나 추가 메모를 입력해주세요.');return;}
    const target=Math.min(2000,Number($('noteTargetLength').value)||2000);
    const prompt=`아래 기록을 ${target}자 이내의 AI용 User Note로 압축하라.\n\n[Compression Rules]\n1) 원문에 없는 설정·사건·수치를 추가하지 말 것.\n2) 이름, 성별, 학년, 属性, MBTI, Enneagram, 관계와 고유명사는 유지.\n3) 戦績(W/D/L), 상대별 전적, EXP, ST, 収集品, 탐색 성공·실패, 試験 점수·가중치·날짜를 정확히 유지.\n4) 重要情報는 생략하지 말고 중복 서술·수식어만 삭제.\n5) 한국어를 기본으로 하되 漢字/漢語, 日本語의 짧은 한자어, English abbreviation(Lv/HP/MP/EXP/W-D-L/Mid/Final 등)을 적극 사용해 압축 가능.\n6) 표기 예: 火/水/風/土/木, 学籍, 専攻, 戦績, 対戦, 探索, 収集, 試験. 단, 읽기 어려운 과도한 혼용은 피할 것.\n7) 출력은 압축된 노트만. 설명·전후 문구·마크다운 코드펜스 금지. 반드시 ${target}자 이내.\n\n[Source]\n${source}`;
    copyPlainText(prompt,'漢字·English 약호를 허용한 2,000자 이내 압축 지시문을 복사했습니다.');
  });
  $('noteCopyResult').addEventListener('click',()=>{
    const result=$('noteResult').value.trim(); if(!result){showToast('복사할 압축 결과가 없습니다.');return;}
    if(noteCharLength(result)>2000){showToast('압축 결과가 2,000자를 초과합니다. 자동 수집 또는 AI 재압축을 이용해주세요.');return;}
    copyPlainText(result,'압축 결과를 복사했습니다.');
  });
  $('noteSaveResult').addEventListener('click',()=>{
    const result=$('noteResult').value.trim(); if(!result){showToast('저장할 압축 결과가 없습니다.');return;}
    if(noteCharLength(result)>2000){showToast('2,000자를 초과한 결과는 저장할 수 없습니다.');return;}
    if(!data.userNote)data.userNote={source:'',compressed:''};
    data.userNote.source=$('noteSource').value; data.userNote.compressed=result;
    saveData('압축 유저노트를 저장했습니다.');
    $('noteToolStatus').textContent=`압축 결과 ${noteCharLength(result).toLocaleString('ko-KR')}자를 저장했습니다.`;
  });
  $('noteLoadSaved').addEventListener('click',()=>{
    $('noteResult').value=data.userNote?.compressed || '';
    updateNoteCounters(); $('noteToolStatus').textContent='저장된 압축 결과를 불러왔습니다.';
  });
  $('noteClear').addEventListener('click',()=>{
    if(!confirm('추가 메모와 화면의 압축 결과를 비울까요? 저장된 압축 결과는 삭제되지 않습니다.'))return;
    $('noteSource').value=''; $('noteResult').value=''; persistNoteDraft(); updateNoteCounters();
    $('noteToolStatus').textContent='추가 메모와 입력 결과를 비웠습니다. 저장된 압축본은 유지됩니다.';
  });

  function renderAll(){renderHome(); if($('view-profile').classList.contains('active'))renderProfileView(); if($('view-records').classList.contains('active'))renderRecords(); if($('view-exams').classList.contains('active'))renderExams(); if($('view-calendar').classList.contains('active'))renderAcademicCalendar(); if($('view-usernote').classList.contains('active'))renderUserNoteTool(); if($('view-characters').classList.contains('active'))renderCharacters(); if($('view-battle').classList.contains('active')){renderBattleSetup();renderBattleHistory();} if($('view-exploration').classList.contains('active'))renderExploration();}
  renderAll();
})();
