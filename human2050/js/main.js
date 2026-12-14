import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildInterior, FL, CARS, wingOf } from './interior.js';
import { build } from './model.js';

import { FX, level, mute, isMuted } from './sound.js';
const $ = s => document.querySelector(s), B = document.body, PI = Math.PI;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const V = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- 공간: x,z 위치 / sx,sz,yaw 입장 지점 ---------- */
const F2 = FL[1], SECT = [['로비 · 열린 연구', '#1b5fc4'], ['문화 · 교류', '#7a5ab8'], ['연구 구역', '#1b5fc4'], ['의료 · 제작 · 체험', '#178a6c'], ['생활 · 휴식', '#3f8f3a'], ['보안 구역', '#b3261e']], floorName = n => n == 10 ? '지하 1층 · 주차장' : n == 9 ? walk ? roomName() : '지하 2층 · 비밀 시설' : n == 8 ? '8층 · 회장 전용' : n == 7 ? '7층 · 임원 전용 · 옥상 정원' : `${n}층 · ${SECT[n - 1][0]}`, FN = n => n == 10 ? '지하 1층' : n == 9 ? '지하 2층' : n + '층';
const SP = [
  ['메인 아트리움', 1, 0, 5, -3.5, 17.8, -.2, '정문을 지나면 가장 먼저 만나는 중앙 홀입니다. 에스컬레이터와 엘리베이터로 위층에 오를 수 있습니다.', ['전신 홀로그램', '에스컬레이터', '안내 데스크']],
  ['AI 컴패니언 랩', 1, -41, 18, -30.5, 18.25, PI / 2, '유리 부스에서 사람과 AI가 마주 앉아 대화하며, 오래 곁에 있을 동반자를 연구합니다.', ['대화 부스 4곳', '관찰 데스크']],
  ['디지털 메모리 랩', 1, -41, -1, -30.5, -1, PI / 2, '개인의 기억을 기록하고 다시 꺼내 보는 방입니다. 서버 27대가 한곳에 모여 있습니다.', ['기억 저장 서버', '기억 재생대']],
  ['휴먼 센스 랩', 1, -41, -23, -30.5, -23.25, PI / 2, '바깥 자극을 막은 감각실에서 사람의 감각을 하나씩 측정합니다.', ['감각 차단실 4곳', '실험대']],
  ['휴먼 바디 랩', 1, 41, 13, 30.5, 4, -PI / 2, '영상 스캐너와 보행 트랙으로 몸의 구조와 움직임을 살핍니다.', ['영상 스캐너 3대', '보행 트랙']],
  ['디지털 아이덴티티 랩', 1, 41, -19, 30.5, -8, -PI / 2 + .5, '360도 카메라 링 안에 서면 나와 똑같은 디지털 자아가 만들어집니다.', ['360° 촬영 링 3대', '모델링 데스크']],
  ['휴먼 시뮬레이션 센터', 1, 0, -22, 0, -11.5, 0, '전신을 스캔해 디지털 트윈을 만들고 미래의 몸을 시험해 봅니다.', ['원형 스캐너', '디지털 트윈 룸', '개인 설정석']],
  ['정문', 1, 0, 30, 0, 37, 0, '반사 연못 사이로 난 길을 따라 들어오는 정문 앞 광장입니다.', ['반사 연못', '보안 검색대']],
  ['2층 정원', 2, 63, 3, 57, -11, -PI / 2, '주차장 출입구 위에 만든 정원입니다. 전시 갤러리 옆문으로 나갑니다.', ['퍼걸러', '연못', '꽃밭']],
  ['라이브러리', 2, -41, 12, -30.5, 12, PI / 2, '연구 자료와 책을 모아 둔 열람실입니다. 긴 책상과 창가 소파에서 읽을 수 있습니다.', ['서가 5열', '열람 테이블', '창가 소파']],
  ['카페', 2, -41, -20, -30.5, -9, PI / 2 - .5, '연구원과 방문객이 함께 쓰는 카페입니다.', ['바 카운터', '테이블 12개']],
  ['강당', 2, 41, 12, 30.5, 12, -PI / 2, '대형 화면이 있는 60석 발표 공간입니다.', ['대형 화면', '좌석 60개']],
  ['전시 갤러리', 2, 41, -20, 30.5, -9, -PI / 2 + .5, '연구 결과를 작품처럼 보여 주는 전시실입니다.', ['전시 조형 12점', '벽면 작품']],
  ['연구 라운지', 2, 0, -24, 0, -11, 0, '회의실, 라운지, 연구 오피스가 나란히 있습니다. 난간에서 아트리움이 내려다보입니다.', ['회의실', '라운지', '연구 오피스']],
  ['수면 연구실', 3, -39, 8, -30.5, 8, PI / 2, '잠든 동안 뇌와 몸에서 일어나는 변화를 기록합니다.', ['수면 캡슐 8개','관찰 데스크']],
  ['뇌과학 랩', 3, -39, -18, -30.5, -9, PI / 2 - .5, '뇌의 활동을 촬영하고 입체 모형으로 되살립니다.', ['뇌 스캐너 2대','뇌 홀로그램']],
  ['로보틱스 랩', 3, 39, 8, 30.5, 8, -PI / 2, '사람을 돕는 로봇 팔을 만들고 시험합니다.', ['로봇 팔 8대','컨베이어']],
  ['식물 연구실', 3, 39, -18, 30.5, -9, -PI / 2 + .5, '실내 농장에서 미래의 먹거리를 기릅니다.', ['재배 선반','실내 정원']],
  ['VR 체험관', 4, 0, -21, 0, -10.5, 0, '가상 공간 속을 직접 걸어 보는 체험관입니다.', ['체험 링 5대','대형 스크린']],
  ['의료 센터', 4, -39, 8, -30.5, 8, PI / 2, '진료와 회복을 위한 병상이 마련되어 있습니다.', ['병상','생체 모니터']],
  ['유전자 랩', 4, -39, -18, -30.5, -9, PI / 2 - .5, '유전자를 읽고 분석하는 실험실입니다.', ['DNA 모형','실험대']],
  ['메이커 스튜디오', 4, 39, 8, 30.5, 8, -PI / 2, '3D 프린터로 필요한 것을 바로 만들어 냅니다.', ['3D 프린터 10대','작업대']],
  ['미디어 스튜디오', 4, 39, -18, 30.5, -9, -PI / 2 + .5, '연구 이야기를 영상으로 만드는 촬영실입니다.', ['크로마키 세트','편집 데스크']],
  ['협업 오피스', 3, 0, -21, 0, -10.5, 0, '여러 팀이 함께 일하는 열린 사무실입니다.', ['업무 좌석','보관장']],
  ['연구원 숙소', 5, -39, -18, -30.5, -9, PI / 2 - .5, '연구원이 머무는 개인실 28개가 있습니다(501~528호). 방마다 도어록이 있고, 회장은 모든 방에 들어갈 수 있습니다.', ['도어록 개인실 28개']],
  ['스카이 레스토랑', 5, 42, 6, 30.5, 8, -PI / 2, '바깥을 내려다보며 식사하는 식당입니다.', ['테이블','바']],
  ['데이터 센터', 6, -37, -17, -30.5, -9, PI / 2 - .4, '연구소의 모든 기록이 모이는 서버실입니다.', ['서버','상황판']],
  ['통합 관제실', 6, 0, -21, 0, -10.5, 0, '연구소 전체를 한눈에 살피는 관제실입니다.', ['실시간 CCTV 16대', '전산 현황판']],
  ['기밀 문서고', 6, -38, 6, -30.5, 8, PI / 2, '보안 검문실을 거쳐야 들어갈 수 있는 기록 보관실입니다.', ['보안 검문실', '관리인과 경비', '보안 서가', '금고']],
  ['피트니스 클럽', 5, 43, -11, 30.5, -9, -PI / 2 + .3, '운동하며 몸의 변화를 확인합니다.', ['러닝머신','웨이트','요가 매트']],
  ['실내 체육관', 5, 44, -31, 32, -21.5, -.9, '연구원들이 함께 운동하는 농구 코트입니다.', ['농구 코트', '벤치']],
  ['임원실', 7, -.7, -24, 22.2, -20, PI, '6층 검문실에서 전용 엘리베이터를 타고 올라오는 임원 전용층입니다.', ['임원실 3곳', '임원 비서실 3곳', '임원 전용 복도']],
  ['대회의실', 7, 0, 10.8, 22.2, -20, PI, '건물 정면이 내려다보이는 7층 대회의실입니다. 임원실 맞은편 로비로 들어갑니다.', ['25인 회의 테이블', '대형 화면', '정면 유리창']],
  ['경호 본부', 6, 42, 6, 30.5, 8, -PI / 2, '7층과 보안 구역을 지키는 경호원들이 근무합니다.', ['근무 데스크', '장비 보관장']],
  ['연구 금고', 6, 42, -23, 30.5, -9, -PI / 2 + .4, '시료와 연구 기록을 저온으로 보관합니다.', ['저온 탱크 15기', '보관함']],
  ['보안 회의실', 6, -37.5, 27, -30.2, 27, PI / 2, '보안 담당자들이 모여 하루 상황을 점검하는 회의실입니다.', ['16인 회의 테이블', '발표 화면']],
  ['회장 접견실', 8, 2, 9, 22.2, -20, PI, '건물 앞을 한눈에 내려다보며 손님을 맞는 8층 접견실입니다.', ['응접 소파', '만찬 테이블', '바']],
  ['회장실', 8, -5, -23, 22.2, -20, PI, '맨 위 8층에 있는 회장의 집무실입니다. 전용 엘리베이터와 경호 데스크, 비서실을 거쳐야 들어갈 수 있습니다.', ['세 번의 출입 확인', '집무 책상', '서재']],
  ['우주관', 5, 0, -21, 0, -10.5, 0, '태양계 모형 사이를 걸어 다니는 전시관입니다.', ['행성 모형','감상 소파']],
  ['비상구 계단', 1, -21.5, -3, -16.5, .4, PI / 2, '1층부터 6층까지 이어지는 비상계단입니다.', ['1~6층 연결']],
  ['옥상 정원', 7, 41, 6, 27.2, 4, -PI / 2, '분수와 나무 그늘이 있는 옥상 정원입니다. 엘리베이터 R층에서 내립니다.', ['분수', '꽃밭', '전망 난간']],
  ['하늘 산책로', 7, -36, 20, -27, 6, PI / 2 + 1, '나무 사이를 걷는 잔디 산책로입니다. 비상계단으로 올라올 수 있습니다.', ['잔디밭', '등나무 쉼터']],
  ['벙커 상황실', 9, -14, -30, -14, -29, 0, '비상시 건물 전체를 지휘하는 방입니다. 비밀 통로로 차원 게이트 연구소와만 이어집니다.', ['상황판', '지휘석']],
  ['회장 주차장', 9, -12, 7, -17.5, -4, PI - .5, '회장 차량만 두는 전용 주차장입니다. 회장 전용 엘리베이터에서만 들어올 수 있고, 비밀 터널 끝의 차량 승강기를 타면 지하 1층 검문소 안쪽, 기계실로 꾸민 셔터로 나옵니다.', ['회장 차량', '비밀 터널', '차량 승강기']],
  ['지하 주차장 출입구', 1, 65, 22, 65, 48, 0, '건물 오른쪽에 붙은 주차장 출입구입니다. 입구와 출구가 나뉘어 있고, 경사로를 내려가면 지하 1층 주차장입니다.', ['주차장 경사로']],
  ['연구원 전용 엘리베이터', 9, 21.6, -33.9, 27.5, -33.9, PI / 2, '지하 2층 연구원이 1층 비밀 구역을 오갈 때 타는 엘리베이터입니다.', ['1층 ↔ 지하 2층']],
  ['복제 인간 실험실', 9, -39, -24, -39, -12, 0, '사람을 복제해 키우는 실험실입니다. 캡슐 하나는 안에서 깨졌습니다.', ['복제 캡슐 12기', '깨진 캡슐', '수술대']],
  ['기억 이식실', 9, -39, -1, -27, -1, PI / 2, '한 사람의 기억을 꺼내 다른 사람에게 옮기는 곳입니다.', ['기억 추출 의자 6개', '뇌 홀로그램']],
  ['미확인 생명체 격리실', 9, -39, 16, -27, 13, PI / 2 + .5, '지구에서 온 것이 아닌 생명체를 가두어 둔 곳입니다.', ['격리실 4곳', '감시 요원']],
  ['차원 게이트 연구소', 9, 15, -20, 15, -15, 0, '다른 차원으로 통하는 문을 여는 연구소입니다.', ['차원 게이트', '배양 캡슐']],
  ['전투 로봇 실험실', 9, 44, 4, 36, 6, -PI / 2, '사람을 대신해 싸우는 로봇을 만듭니다.', ['대형 로봇 4기', '조립대']],
  ['시간 역행 실험장', 9, 17, 8, 4, -4, -2.3, '고리 안에서 시간을 거꾸로 돌리는 실험을 합니다.', ['시간 고리']],
  ['극비 보관소', 9, 42, -25, 34, -35, -2.6, '추락한 비행체를 숨겨 둔 곳입니다. 회장 전용 엘리베이터에서 비밀 통로로 곧장 이어집니다.', ['추락 비행체', '비밀 통로']],
  ['간이 회장실', 9, -18.3, -18, -18.5, -23, PI, '비상시 회장이 쓰는 지하 집무실입니다.', ['집무 책상', '회장 전용 엘리베이터']],
  ['주차장', 10, 2, -8, 8, -17.5, PI / 2, '일반 엘리베이터로 내려오는 직원 주차장입니다. 차도 사람도 검문을 받아야 들어올 수 있습니다.', ['차량 검문소', '보안 검문실', '전기차 충전기']],
  ['지하 승강장', 10, 26, 3, 27, 3, -PI / 2, '1층부터 옥상까지 오가는 일반 엘리베이터를 타는 곳입니다.', ['엘리베이터 2대']],
  ['직원 식당', 10, 19, 15, 27.8, 9.6, PI, '승강장 바로 옆의 구내식당입니다. 엘리베이터에서 내려 곧장 들어갑니다.', ['식탁', '배식대']],
  ['물품 창고', 10, 32, -8, 27.8, -4, 0, '승강장 바로 옆의 창고입니다. 검문을 거친 연구 물품을 보관합니다.', ['보관 선반']]
].map(([n, f, x, z, sx, sz, yaw, d, t]) => ({ n, f, x, z, sx, sz, yaw, d, t }));

/* ---------- 렌더러 ---------- */
const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio, 1.75));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
R.toneMapping = T.NeutralToneMapping;
$('#stage').append(R.domElement);
R.domElement.tabIndex = 0; R.domElement.setAttribute('aria-label', '3D 연구소 화면');
const dirty = () => R.shadowMap.needsUpdate = true;

const scene = new T.Scene();
scene.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;
const hemi = new T.HemisphereLight(0xffffff, 0xdfe2e4, 1.15), sun = new T.DirectionalLight(0xfff8ee, 2.1);
scene.add(hemi, sun);
sun.position.set(-110, 150, 90); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -125, right: 125, top: 110, bottom: -110, near: 10, far: 420 });
sun.shadow.normalBias = .14; sun.shadow.bias = -.0003;

const S = o => new T.MeshStandardMaterial({ roughness: .85, envMapIntensity: .4, ...o });
const BOX = new T.BoxGeometry(1, 1, 1);
// list: [x, y, z, w, h, d, color, brightness]
const inst = (g, geo, mat, list, shadow = true) => {
  const im = new T.InstancedMesh(geo, mat, list.length), m = new T.Matrix4(), q = new T.Quaternion(), c = new T.Color();
  list.forEach((o, i) => {
    m.compose(V(o[0], o[1], o[2]), q, V(o[3], o[4], o[5])); im.setMatrixAt(i, m);
    im.setColorAt(i, c.setHex(o[6]).multiplyScalar(o[7] ?? 1));
  });
  im.castShadow = im.receiveShadow = shadow; im.frustumCulled = false; g.add(im); return im;
};

const sky = new T.Mesh(new T.SphereGeometry(800, 32, 20), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, fog: false,
  uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } },
  vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.5,p.y)),1.);}'
}));
scene.add(sky); scene.fog = new T.Fog(0xffffff, 240, 640);

/* ---------- 건물 ---------- */
const inner = new T.Group(), base = new T.Group(), mid = new T.Group(), top = new T.Group(), crown = new T.Group(), f8 = new T.Group(); const lay = [base, mid, ...[0, 0, 0, 0].map(() => new T.Group())]; // 층별 외벽
const lvl = e => { if (e < -9) return 8; if (e < -3) return 9; let i = 0; while (i < 7 && FL[i + 1] <= e + 1) i++; return i; }; // 0 = 1층
scene.add(inner, ...lay, top, f8, crown);
const facade = [], tintGlass = S({ color: 0x2a3238, roughness: .06, metalness: .6, envMapIntensity: .8, transparent: true, opacity: .96, depthWrite: false });
const { XS, TG, PC, SCR, WORKERS, AL, DOORS, HUMANS, ups, cap, lid, lid8, slab } = buildInterior(inner); top.add(cap); f8.add(lid); crown.add(lid8);
{ // 아트리움 꼭대기는 격자 천창처럼 밝게, 층마다 난간 끝에 흰 빛줄
  const y = FL[6] - .5, g = ups[6], sky = new T.Mesh(new T.PlaneGeometry(48, 28), new T.MeshBasicMaterial({ color: 0xe6f0f8, side: T.DoubleSide })); sky.rotation.x = PI / 2; sky.position.set(0, y, 6); g.add(sky);
  const bm = [], st = S({ color: 0xd9dde1, roughness: .35, metalness: .5 });
  for (let x = -24; x <= 24.01; x += 3) bm.push([x, y - .2, 6, .16, .4, 28]); for (let z = -8; z <= 20.01; z += 3.5) bm.push([0, y - .14, z, 48, .28, .16]);
  for (const [x, z] of [[0, -6.5], [0, 18.5]]) bm.push([x, y - .9, z, 48, .12, .12]);
  const im = new T.InstancedMesh(BOX, st, bm.length), m4 = new T.Matrix4(); bm.forEach(([x, y, z, w, h, d], i) => im.setMatrixAt(i, m4.compose(V(x, y, z), new T.Quaternion(), V(w, h, d)))); g.add(im);
  const lm = new T.MeshBasicMaterial({ color: 0xffffff });
  for (let n = 1; n < 6; n++) for (const [x, z, w, d] of [[0, -7.97, 48, .04], [-23.97, 6, .04, 28], [23.97, 6, .04, 28]]) { const k = new T.Mesh(BOX, lm); k.scale.set(w, .09, d); k.position.set(x, FL[n] - .3, z); ups[n].add(k); }
}
const squeeze = x => Math.abs(x) <= 24 ? x : Math.sign(x) * (24 + (Math.abs(x) - 24) * .682); // 외관도 내부 폭에 맞춰 압축
const castOf = ups.map(g => { const a = []; g?.traverse(m => { if (m.castShadow && !slab.includes(m)) a.push(m); }); return a; });
slab.forEach(m => m.castShadow = false);
let castFl = -1; const setCast = i => { if (i == castFl) return; castFl = i; castOf.forEach((a, k) => a.forEach(m => m.castShadow = k == i)); lamps.forEach(l => l.position.y = i > 7 && !walk ? 8 : FL[i] + 7); dirty(); };
{
  const E = build(), mats = {
    solid: S(), metal: S({ roughness: .4, metalness: .5, envMapIntensity: .8 }), glow: new T.MeshBasicMaterial(),
    glass: S({ roughness: .08, metalness: .5, envMapIntensity: 1, transparent: true, opacity: .62, depthWrite: false })
  };
  // 닫힌 건물과 열린 건물이 같은 모델: 외관을 1층 / 2층 / 그 위로 잘라 두고, 열 때 윗부분만 들어 올린다
  const YM = [[.6, 0], [12.24, 10.3], [14.16, 10.6], [24.72, 21], [29.04, 23.4], [40.08, 33.8]]; // 외관 층고를 실내 층고에 맞춤
  const my = w => { if (w < .6) return w - .6; for (let i = 1; i < 6; i++) if (w <= YM[i][0]) { const [a, b] = YM[i - 1], [c, d] = YM[i]; return b + (w - a) / (c - a) * (d - b); } return w - 6.28; };
  const sub = (b, [x0, x1, z0, z1]) => { // 상자에서 실내가 차지하는 구역을 뺀다
    const [a0, a1, y0, y1, c0, c1, col, v] = b; if (a1 <= x0 || a0 >= x1 || c1 <= z0 || c0 >= z1) return [b];
    const l = Math.max(a0, x0), h = Math.min(a1, x1);
    return [[a0, x0, c0, c1], [x1, a1, c0, c1], [l, h, c0, z0], [l, h, z1, c1]].filter(q => q[1] - q[0] > .005 && q[3] - q[2] > .005).map(q => [q[0], q[1], y0, y1, q[2], q[3], col, v]);
  };
  const room = [[-53.6, 53.6, -35.6, 19.8], [-53.6, -24, 19.8, 27.6], [24, 53.6, 19.8, 27.6]], core = [-24.3, 24.3, -29.6, 19.8];
  const r3 = [core, [-49.6, -24, -32.7, 19.7], [24, 49.6, -32.7, 19.7]], r5 = [core, [-46.9, -24.2, -29.7, 37.7], [24.2, 55.75, -41.7, 15.7]];
  for (const k in E) for (const [g, y0, y1, holes] of [[base, -9, 4.7, room], [mid, 4.7, 10, room], [lay[2], 10, 15.3, r3], [lay[3], 15.3, 20.6, r3], [lay[4], 20.6, 22.9, [core]], [lay[4], 22.9, 28.1, r5], [lay[5], 28.1, 33.4, r5], [top, 33.4, 39.6, [[18.8, 25.4, -.6, 6.6], [-25.4, -18.6, -8.3, 2.3], [-24.3, 24.3, -29.75, -8.4], [-18.9, 18.9, -8.4, 19.85], [-24.3, -19.1, -33.4, -29.75]]], [f8, 39.6, 45.05, [[-24.3, 24.3, -29.75, -8.4], [-18.9, 18.9, -8.4, 19.85], [-24.3, -19.1, -33.4, -29.75]]], [crown, 45.05, 99, []]]) {
    let q = E[k].filter(o => o.y1 > 1.25).map(o => [squeeze(o.x0), squeeze(o.x1), Math.max(y0, my(o.y0 - .96)), Math.min(y1, my(o.y1 - .96)), o.z0, o.z1, o.c, o.v]).filter(o => o[3] - o[2] > .005);
    if (y1 < 34) q.forEach(o => { if (o[6] == 0x3a3f44) o[6] = 0xdfe1e2; });
    for (const h of holes) q = q.flatMap(b => sub(b, h));
    if (g == mid) q = q.flatMap(b => sub(b, [53, 57.5, -13.2, -8.8])); // 2층 정원으로 나가는 문
    if (g == base && k != 'glass' && k != 'glow') facade.push(...q);
    if (q.length) inst(g, BOX, k == 'glass' && y0 < 40 ? tintGlass : mats[k], q.map(o => [(o[0] + o[1]) / 2, (o[2] + o[3]) / 2, (o[4] + o[5]) / 2, o[1] - o[0], o[3] - o[2], o[5] - o[4], o[6], o[7]]), k != 'glow' && k != 'glass');
  }
  inst(mid, BOX, mats.solid, [[0, 6.55, 24.1, 47, .3, 8.4, 0xf7f7f5]]);
  inst(lay[2], BOX, mats.solid, [[0, 10.4, -33, 48, .6, 6.8, 0xf7f7f5]]);
}

/* 글자판 */
const sign = (text, w, h, bg = '#1b5fc4', fg = '#fff', size = .6) => {
  const c = document.createElement('canvas'), k = 512 / Math.max(w, h); c.width = w * k; c.height = h * k;
  const x = c.getContext('2d'), tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx, toneMapped: false }));
  m.draw = s => { if (s == m.text) return; m.text = s; x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.fillStyle = fg; x.font = `700 ${c.height * size}px Pretendard, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, c.width / 2, c.height * .53); tx.needsUpdate = true; };
  m.draw(text); return m;
};
// 화장실 그림 표지: 파랑 남자 / 빨강 여자
const wcIcon = men => { const c = document.createElement('canvas'); c.width = 256; c.height = 320; const k = c.getContext('2d'); k.fillStyle = men ? '#1b5fc4' : '#c0392b'; k.beginPath(); k.roundRect(0, 0, 256, 320, 26); k.fill(); k.fillStyle = '#fff';
  k.beginPath(); k.arc(128, 70, 30, 0, 7); k.fill(); if (men) { k.beginPath(); k.roundRect(88, 110, 80, 100, 18); k.fill(); k.fillRect(94, 190, 30, 100); k.fillRect(132, 190, 30, 100); } else { k.beginPath(); k.moveTo(128, 104); k.lineTo(186, 225); k.lineTo(70, 225); k.closePath(); k.fill(); k.fillRect(100, 220, 22, 72); k.fillRect(134, 220, 22, 72); }
  for (const s of [-1, 1]) { k.save(); k.translate(128 + s * (men ? 48 : 36), 118); k.rotate(s * -.22); k.fillRect(-9, 0, 18, 80); k.restore(); }
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; return new T.Mesh(new T.PlaneGeometry(.56, .7), new T.MeshBasicMaterial({ map: tx, toneMapped: false })); };
const post = (g, m, x, y, z, ry) => { m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };

/* 자동문 */
const steelL = S({ color: 0xc6cbd0, roughness: .3, metalness: .4 }), ledB = new T.MeshBasicMaterial({ color: 0x5aa2ff });
const doorGlass = S({ color: 0xbfd8e6, roughness: .1, transparent: true, opacity: .42, depthWrite: false }), doorFrost = S({ color: 0xdfe7ea, roughness: .75, transparent: true, opacity: .95 }), doorFrame = S({ color: 0xd3d7db }), doorWood = S({ color: 0x5c3f2d, roughness: .55 });
const boxIn = (g, w, h, d, x, y, z, m) => { const k = new T.Mesh(BOX, m); k.scale.set(w, h, d); k.position.set(x, y, z); g.add(k); return k; };
const TG2 = TG.clone(); TG2.color.set(0x2a3238);
const doors = DOORS.map(d => {
  if (d.fire || d.lock) { // 여닫이: 비상구 방화문 / 도어록 방문
    const g = d.pivot = new T.Group(), q = new T.Group(), w = d.w - .06, x = d.ax == 'x', m = d.fire ? S({ color: 0x9aa1a7, roughness: .45, metalness: .35 }) : d.steel ? S({ color: 0x59626b, roughness: .3, metalness: .75 }) : doorWood, dk = S({ color: 0x23292f, roughness: .4, metalness: .4 });
    g.position.set(x ? d.c - w / 2 : d.at, d.y, x ? d.at : d.c + w / 2); g.add(q); q.rotation.y = x ? 0 : PI / 2; // q: +x 방향이 문짝
    if (/서가/.test(d.lock)) {
      const br = S({ color: 0x5c4030 }), bk = [0x8fa3b5, 0xc9b79a, 0x5d7387, 0xb5695a, 0xd9d2c4, 0x7d9175].map(c => S({ color: c })); boxIn(q, w, 2.58, .05, w / 2, 1.29, .12, S({ color: 0x4a3225 })); for (const u of [.04, w - .04]) boxIn(q, .08, 2.58, .7, u, 1.29, .45, br);
      for (let y = 0; y < 2.6; y += .62) { boxIn(q, w, .07, .7, w / 2, y + .035, .45, br); if (y < 2.4) for (let u = .22; u < w - .15; u += .26) boxIn(q, .2, .36 + (u * 37 % 1) * .14, .4, u, y + .27, .55, bk[Math.floor(u * 53 + y * 11) % 6]); }
      d.o = 0; (ups[lvl(d.y)] || inner).add(g); return d;
    }
    boxIn(q, w, 2.9, d.steel ? .12 : .07, w / 2, 1.46, 0, m); if (d.steel) for (const y of [.5, 1.46, 2.42]) boxIn(q, w - .1, .08, .16, w / 2, y, 0, S({ color: 0x3a4148, roughness: .35, metalness: .8 }));
    for (const s of [-1, 1]) {
      if (d.fire) { boxIn(q, w * .8, .07, .05, w / 2, 1.05, s * .08, dk); boxIn(q, .2, .7, .02, w * .78, 1.75, s * .035, S({ color: 0x9fc4d8, roughness: .1 })); boxIn(q, .5, .09, .07, .3, 2.75, s * .06, dk); post(q, sign('방화문 · 닫힘 유지', .9, .2, '#b3261e', '#fff', .44), w / 2, 2.35, s * .04, s > 0 ? 0 : PI); }
      else { boxIn(q, .1, .28, .04, w - .12, 1.15, s * .06, dk); boxIn(q, .16, .03, .05, w - .16, 1.0, s * .09, steelL); for (let k = 0; k < 9; k++) boxIn(q, .016, .016, .006, w - .145 + (k % 3) * .025, 1.17 + Math.floor(k / 3) * .03, s * .082, ledB); post(q, sign(d.lock + (+d.lock ? '호' : ''), d.lock.length > 3 ? .7 : .5, .18, '#24384f', '#fff', .7), w / 2, 1.75, s * .04, s > 0 ? 0 : PI); }
    }
    d.o = 0; (ups[lvl(d.y)] || inner).add(g); return d;
  }
  const g = new T.Group(), lw = d.w / 2 - .2, x = d.ax == 'x';
  d.leaves = [-1, 1].map(s => {
    const m = new T.Group();
    const p = new T.Mesh(new T.BoxGeometry(x ? lw : .06, 2.9, x ? .06 : lw), d.solid ? doorWood : d.tint ? TG2 : d.fr ? doorFrost : doorGlass);
    const f = new T.Mesh(new T.BoxGeometry(x ? .07 : .1, 2.9, x ? .1 : .07), doorFrame);
    f.position[d.ax] = -s * (lw / 2 - .04); m.add(p, f); m.userData.s = s; g.add(m); return m;
  });
  d.lw = lw; d.o = 0; g.position.set(x ? d.c : d.at, 1.46 + d.y, x ? d.at : d.c); (ups[lvl(d.y)] || inner).add(g); return d;
});

/* 에스컬레이터: z=-7 줄은 오른쪽으로, z=-5 줄은 왼쪽으로 올라간다. 층마다 번갈아 타므로 내린 자리에서 돌아서면 바로 다음 층 */
const EX0 = 8, EX1 = 18.5, EL = EX1 - EX0, ROWS = [{ z: -7, s: 1 }, { z: -5, s: -1 }], prof = u => { const t = Math.max(0, Math.min(1, (u - .09) / .82)), c = .14, k = 1 - c; return t < c ? t * t / (2 * c * k) : t > 1 - c ? 1 - (1 - t) ** 2 / (2 * c * k) : (t - c / 2) / k; }, isUp = (n, w) => (n % 2 == 0) == (w.s == 1), escStep = [];
{
  const dark = S({ color: 0x2b3138, roughness: .4 }), body = S({ color: 0xcfd3d7, roughness: .35, metalness: .4 }), glass = S({ color: 0xbfd8e6, transparent: true, opacity: .3, depthWrite: false }), line = new T.MeshBasicMaterial({ color: 0x5aa2ff });
  for (let n = 0; n < 5; n++) for (const w of ROWS) {
    const g = ups[n] || inner, rise = FL[n + 1] - FL[n], run = EL * .7, dy = rise * (prof(.85) - prof(.15)), len = Math.hypot(run, dy), up = isUp(n, w);
    const q = new T.Group(); q.position.set((EX0 + EX1) / 2, FL[n] + rise / 2, w.z); q.rotation.z = w.s * Math.atan2(dy, run);
    const add = (x, h, d, y, zz, m) => { const k = new T.Mesh(new T.BoxGeometry(x, h, d), m); k.position.set(0, y, zz); k.castShadow = m == body; q.add(k); };
    add(len, .45, 1.5, -.42, 0, body);
    for (const s of [-1, 1]) { add(len, .82, .05, .44, s * .78, glass); add(len + .06, .08, .13, .89, s * .78, dark); add(len, .16, .16, -.08, s * .78, body); add(len, .04, .02, -.02, s * .69, line); }
    g.add(q);
    for (const s of [-1, 1]) for (const top_ of [0, 1]) { // 끝부분의 수평 난간과 둥근 마감
      const ex = (w.s > 0) == !top_ ? EX0 : EX1, dir = ex == EX0 ? 1 : -1, y = FL[n] + rise * top_, hl = EL * .15 + .05, cx = ex + dir * hl / 2, z = w.z + s * .78, edgeY = FL[n] + rise * prof(top_ ? .85 : .15), mid = (y + edgeY) / 2, an = dir * (w.s > 0 ? 1 : 1) * Math.atan2((edgeY - y), hl);
      const bar = (h, d, oy, m) => { const k = new T.Mesh(new T.BoxGeometry(Math.hypot(hl, edgeY - y) + .04, h, d), m); k.position.set(cx, mid + oy, z); k.rotation.z = an; g.add(k); };
      bar(.82, .05, .44, glass); bar(.08, .13, .89, dark); bar(.16, .16, .06, body);
      const cap = new T.Mesh(new T.TorusGeometry(.4, .055, 10, 20, PI), dark); cap.position.set(ex, y + .5, z); cap.rotation.z = dir > 0 ? PI / 2 : -PI / 2; g.add(cap);
    }
    { const pl = S({ color: 0x9aa0a6, roughness: .4, metalness: .5 }); for (const top_ of [0, 1]) { const ex = (w.s > 0) == !top_ ? EX0 : EX1; boxIn(g, .7, .03, 1.5, ex + (ex == EX0 ? -.3 : .3), FL[n] + rise * top_ + .012, w.z, pl); } }
    const K = 26, im = new T.InstancedMesh(BOX, dark, K); im.frustumCulled = false; g.add(im); escStep.push({ im, K, n, rise, w, dir: up ? 1 : -1, g });
    // 타는 곳 표시
    const low = w.s > 0 ? EX0 : EX1, high = w.s > 0 ? EX1 : EX0, gx = up ? low : high, out = gx == EX0 ? -1 : 1, f = up ? n : n + 1;
    post(ups[f] || inner, sign(up ? `▲ ${n + 2}층` : `▼ ${n + 1}층`, .9, .4, up ? '#178a4c' : '#24384f'), gx + out * .15, FL[f] + 2.3, w.z, out * PI / 2);
  }
}
const escMat = new T.Matrix4();
const runEsc = () => { for (const s of escStep) { if (!s.g.visible) continue; for (let k = 0; k < s.K; k++) {
  let u = (k / s.K + s.dir * time * 1.8 / EL) % 1; if (u < 0) u += 1; const a = Math.max(0, u * EL - .202), b = Math.min(EL, u * EL + .202), m = (a + b) / 2; escMat.makeScale(b - a, .34, 1.36); escMat.setPosition(s.w.s > 0 ? EX0 + m : EX1 - m, FL[s.n] + s.rise * prof(u) - .16, s.w.z); s.im.setMatrixAt(k, escMat); } s.im.instanceMatrix.needsUpdate = true; } };
const onEsc = (x, z, n) => { if (x < EX0 || x > EX1) return null; const w = ROWS.find(w => Math.abs(z - w.z) < .72); return w ? FL[n] + prof((w.s > 0 ? x - EX0 : EX1 - x) / EL) * (FL[n + 1] - FL[n]) : null; };

/* 엘리베이터 2대: 1층은 홀 쪽(-x), 위층은 복도 쪽(+x)으로 문이 열린다 */
const steel = S({ color: 0xc6cbd0, roughness: .32, metalness: .35 }), steelD = S({ color: 0x4a525a, roughness: .35, metalness: .6 }), mirror = S({ color: 0xdfe6ea, roughness: .05, metalness: .95 }), stone = S({ color: 0x3b3f45, roughness: .5 }), wood = S({ color: 0x8a6a4a, roughness: .6 }), led = new T.MeshBasicMaterial({ color: 0xfff6e6 }), blueL = new T.MeshBasicMaterial({ color: 0x5aa2ff });
const gls = S({ color: 0xd5e6ee, roughness: .06, transparent: true, opacity: .14, depthWrite: false });
// 15인승: 일반·임원 엘리베이터는 폭(z)을 1.25배로, 연구원 전용은 전체를 1.35배로. 벽은 불투명 금속 패널
const lifts = [{ cx: 22.6, z: 1.4, stops: [0, 1, 2, 3, 4, 5, 6, 9], kz: 1.25 }, { cx: 22.6, z: 4.6, stops: [0, 1, 2, 3, 4, 5, 6, 9], kz: 1.25 }, { cx: -22.6, z: -31.6, stops: [7, 8], vip: 1 }, { cx: 19.2, z: -27, stops: [5, 6, 7], ex: 1, kz: 1.25 }, { cx: 21.6, z: -33.9, stops: [0, 8], lab: 1, k: 1.35 }].map(({ cx, z, stops, vip, ex, lab, k = 1, kz = 1 }) => {
  const clear = !vip && !ex && !lab, pan = clear ? gls : S({ color: vip ? 0x5c3f2d : 0xcdbf9f, roughness: .3, metalness: .7 }), gold = S({ color: 0xc9a85c, roughness: .25, metalness: .9 }), wd = S({ color: 0x5a3c2a, roughness: .45 }), hd = S({ color: 0xbfae86, roughness: .28, metalness: .85 }), gr = S({ color: 0x2a2d31, roughness: .3, metalness: .2 }), one = !stops.includes(0);
  const g = new T.Group(), ind = [], car = [];
  boxIn(g, 2.2, .12, 2.2, 0, -.045, 0, vip || ex ? S({ color: vip ? 0x24406b : 0x6a1f2a }) : S({ color: 0xe8e4dc, roughness: .2, metalness: .1 })); if (!vip && !ex) { boxIn(g, 1.5, .006, 1.5, 0, .018, 0, gr); boxIn(g, 1.56, .004, 1.56, 0, .016, 0, gold); } boxIn(g, 1.5, .02, 1.5, 0, 2.43, 0, new T.MeshBasicMaterial({ color: 0xfff2d8 })); boxIn(g, 2.2, .25, 2.2, 0, 2.56, 0, steelD);
  for (const [x, w] of [[0, 1.7]]) { boxIn(g, w, .03, .08, x, 2.42, .8, led); boxIn(g, w, .03, .08, x, 2.42, -.8, led); boxIn(g, .08, .03, 1.6, -.85, 2.42, 0, led); boxIn(g, .08, .03, 1.6, .85, 2.42, 0, led); }
  for (const s of [-1, 1]) {
    boxIn(g, 2.1, 2.4, .03, 0, 1.23, s * 1.07, pan); if (!clear) { boxIn(g, 1.96, 1, .02, 0, .5, s * 1.05, wd); boxIn(g, 1.96, .04, .03, 0, 1.01, s * 1.04, gold); } for (const x of [-1.06, 1.06]) boxIn(g, .07, 2.45, .07, x, 1.22, s * 1.07, steel); boxIn(g, 1.9, .06, .06, 0, .92, s * .96, gold); for (const x of [-.8, .8]) boxIn(g, .05, .05, .1, x, .92, s * 1.01, gold);
    for (const b of [-1, 1]) { boxIn(g, .03, 2.42, .46, s * 1.07, 1.21, b * .84, pan); boxIn(g, .07, 2.3, .06, s * 1.06, 1.15, b * .6, steel); } boxIn(g, .07, .06, 1.26, s * 1.06, 2.2, 0, steel);
    const p = sign('1', .5, .2, '#0b1119', '#ff9a3c', .8); post(g, p, s * 1.03, 2.28, 0, -s * PI / 2); ind.push(p);
    car.push(one && s < 0 ? (boxIn(g, .04, 2.42, 2.1, s * 1.07, 1.21, 0, S({ color: 0xcfd8de, roughness: .05, metalness: 1 })), []) : [-1, 1].map(b => { const k = boxIn(g, .04, 2.18, .58, s * 1.1, 1.09, b * .29, hd); k.userData.b = b; return k; }));
  }
  // 조작반
  boxIn(g, .34, 1.1, .03, -.72, 1.35, 1.03, steelD); for (let i = 0; i < 6; i++) { const b = sign(String(i + 1), .1, .1, '#e9eef3', '#14222f', .7); post(g, b, -.79 + (i % 2) * .14, 1.12 + Math.floor(i / 2) * .16, 1.01, PI); }
  const p = sign('1', .24, .14, '#0b1119', '#ff9a3c', .8); post(g, p, -.72, 1.74, 1.01, PI); ind.push(p);
  const cable = [-.15, .15].map(x => boxIn(g, .04, 1, .04, x, 3, 0, steelD));
  g.position.set(cx, 0, z); g.scale.set(k, 1, k * kz); inner.add(g);
  // 층마다 승강장 문
  const hall = FL.map((y, i) => {
    if (!stops.includes(i)) return [];
    const h = new T.Group(), s = i ? 1 : -1; h.position.set(cx + s * 1.3 * k, y, z); h.scale.set(1, 1, k * kz); (ups[i] || inner).add(h);
    for (const b of [-1, 1]) { boxIn(h, .04, 2.9, .66, 0, 1.45, b * .95, gr); boxIn(h, .2, 2.34, .08, s * .02, 1.17, b * .62, steel); boxIn(h, .1, 2.95, .06, 0, 1.47, b * 1.27, steel); }
    boxIn(h, .2, .08, 1.32, s * .02, 2.3, 0, steel); boxIn(h, .04, .6, 1.24, 0, 2.62, 0, gr); boxIn(h, .1, .06, 2.6, 0, 2.93, 0, steel); boxIn(h, .1, .3, .78, s * .03, 2.56, 0, steelD); boxIn(h, .26, .03, 1.2, 0, .015, 0, steelD);
    const d = sign('1', .7, .24, '#0b1119', '#ff9a3c', .8); post(h, d, s * .09, 2.56, 0, s * PI / 2); ind.push(d);
    boxIn(h, .03, .3, .14, s * .09, 1.15, .95, steelD); boxIn(h, .02, .05, .05, s * .11, 1.2, .95, blueL); boxIn(h, .02, .05, .05, s * .11, 1.1, .95, blueL);
    if (vip || ex || lab) post(h, sign(vip ? '회장 전용' : lab ? '연구원 전용' : '임원 전용', .9, .26, '#5c3f2d', '#f0d890', .7), s * .1, 2.84, 0, s * PI / 2);
    post(h, sign(i == 9 ? 'B1' : i == 8 ? 'B2' : i == 6 && !vip && !ex ? 'RF' : i + 1 + 'F', .34, .26, '#b4bac0', '#24384f', .7), s * .09, 2.1, -.95, s * PI / 2);
    boxIn(h, .12, 2.42, .06, s * .02, 1.21, -.65, gold); boxIn(h, .12, 2.42, .06, s * .02, 1.21, .65, gold); boxIn(h, .12, .06, 1.36, s * .02, 2.42, 0, gold);
    return [-1, 1].map(b => { const k = boxIn(h, .05, 2.22, .59, -s * .03, 1.11, b * .295, hd); k.userData.b = b; return k; });
  });
  return { cx, z, stops, vip, ex, lab, k, y: FL[stops[0]], v: 0, o: 0, called: 0, trip: null, g, ind, car, hall, cable };
});
// 부드러운 운행: 출발과 정지가 매끄러운 S자 곡선(smootherstep)
const liftGo = (l, i, dt) => { const y1 = FL[i]; if (Math.abs(l.y - y1) < .002 && !l.trip) { l.y = y1; l.v = 0; return true; } if (!l.trip || l.trip.y1 != y1) l.trip = { y0: l.y, y1, t: 0, T: Math.max(1.6, 1.4 + Math.sqrt(Math.abs(y1 - l.y)) * 1.15) };
  const q = l.trip; q.t += dt; const u = Math.min(1, q.t / q.T); l.y = q.y0 + (q.y1 - q.y0) * u * u * u * (u * (u * 6 - 15) + 10); l.v = (q.y1 - q.y0) / q.T * 30 * u * u * (1 - u) * (1 - u); if (u >= 1) { l.y = y1; l.v = 0; l.trip = null; return true; } return false; };
const liftAct = () => { const l = near2(); return l && !l.called && !drive ? { id: 'lift' + lifts.indexOf(l), text: '엘리베이터 부르기 (E)', fn: () => { l.called = 1; FX.beep([1000, 1400]); tip('엘리베이터를 불렀습니다'); } } : null; };
const runLifts = dt => {
  const n2 = near2();
  for (const l of lifts) {
    const mine = ride?.l == l; if (!mine && n2 != l) l.called = 0; if (!mine && l.called && n2 == l && Math.abs(l.y - FL[lvl(elev)]) > .002) liftGo(l, lvl(elev), dt);
    const at = FL.findIndex(y => Math.abs(y - l.y) < .03), want = at >= 0 && !l.trip && (mine ? ride.open : n2 == l && l.called && at == lvl(elev)) ? 1 : 0;
    l.o += Math.sign(want - l.o) * Math.min(Math.abs(want - l.o), dt * 1.3); const e = l.o * l.o * (3 - 2 * l.o);
    l.hall.forEach((d, i) => d.forEach(k => k.position.z = k.userData.b * (.295 + (i == at ? e : 0) * .56)));
    l.car.forEach((d, i) => d.forEach(k => k.position.z = k.userData.b * (.29 + (at >= 0 && i == (at ? 1 : 0) ? e : 0) * .54)));
    l.cable.forEach(c => { c.scale.y = Math.max(.01, 38 - l.y - 2.7); c.position.y = 2.7 + c.scale.y / 2; c.visible = walk; });
    const txt = (lvlNear(l.y) == 9 ? 'B1' : lvlNear(l.y) == 8 ? 'B2' : lvlNear(l.y) == 6 && !l.vip && !l.ex ? 'R' : lvlNear(l.y) + 1) + (l.v > .05 ? ' ▲' : l.v < -.05 ? ' ▼' : ''); l.ind.forEach(p => p.draw(txt));
    l.g.position.y = l.y;
  }
};
const lvlNear = y => FL.reduce((b, v, i) => Math.abs(v - y) < Math.abs(FL[b] - y) ? i : b, 0);
const ding = () => FX.ding();

/* 안내판 */
post(inner, sign('HUMAN 2050 안내', 4, .8, '#24384f', '#ffffff', .62), 10.5, 2, 2.76, 0);
post(inner, sign('보안 검색', 1.2, .22, '#1c2229', '#ffffff', .75), .1, 2.36, 14.57, 0);
FL.forEach((y, i) => { if (i > 6) return; const g = ups[i] || inner, a = sign('비상구', 1.5, .5, '#0f8a4a', '#fff', .66); i ? post(g, a, -24.4, y + 3.45, .4, -PI / 2) : post(g, a, -18.6, 3.45, .4, PI / 2); const b = sign(FN(i + 1), 1, .5, '#dfe1e2', '#24384f', .7); post(g, b, -21.45, y + 2.2, 1.83, PI); });

/* 방 이름판: [글자, 층, x, z, 보는 방향] */
for (const [s, n, x, z, ry, w = 1.8] of [['통합 관제실 · 관계자 외 출입금지', 6, 0, -12.72, 0, 4.6], ['데이터센터', 6, -27.7, -9, PI / 2, 2], ['보안구역 · 기밀 문서고', 6, -27.7, 8, PI / 2, 3.4], ['보안구역 · 관계자 외 출입금지', 6, -32.25, 8, PI / 2, 4.4], ['연구원 숙소', 5, -27.7, -9, PI / 2, 2], ['연구원 숙소', 5, -27.7, 8, PI / 2, 2], ['보안구역 · 관계자 외 출입금지', 1, 14, -23.74, 0, 3.4], ...[[1, -26.18, 23.1, 26.18], [2, -26.18, 23.1, 26.18], [3, -26.18, 15.2, 26.18], [4, -26.18, 15.2, 26.18], [5, -26.18, 33.2, 26.18, 11.2], [6, -26.18, 33.2, 26.18, 11.2], [10, 29.95, 20, 31.55]].flatMap(([n, x, z, xw, zw = z]) => [['남자 화장실', n, x, z - .1, PI, 1.1], ['여자 화장실', n, xw, zw - .1, PI, 1.1]]), ['남자 화장실', 7, -30.2, -25, 0, 1.1], ['여자 화장실', 7, -28.6, -25, 0, 1.1], ['경호 본부', 6, 27.7, 8, -PI / 2, 2], ['연구 금고', 6, 27.7, -9, -PI / 2, 2], ['임원 구역 · 허가자 외 출입금지', 6, 26, -12.7, 0, 3.9], ['임원 구역', 7, 17.9, -10.6, PI / 2, 2], ['회장실', 8, -10.6, -6.5, PI / 2], ['회장실', 8, -15, -12.7, 0], ['경호 데스크', 7, 22, -8.75, PI, 2], ['경호 데스크', 8, 22, -8.75, PI, 2], ['경호 데스크', 8, -8.2, -3.96, PI, 1.6], ['회장 전용', 8, 17.9, -10.6, PI / 2, 2], ['회장 접견실', 8, 2.4, -4, PI, 2], ['대회의실', 7, 0, -9, PI, 2.4], ['대회의실', 7, -8, 1.2, PI, 2], ['대회의실', 7, 4, 1.2, PI, 2], ['소회의실', 7, 8.3, -3.6, -PI / 2], ['보안 회의실', 6, -27.7, 27, PI / 2, 2.4], ['피트니스 · 체육관', 5, 27.7, -9, -PI / 2, 2.6], ['스카이 레스토랑', 5, 27.7, 8, -PI / 2, 2.4], ['스카이 가든', 5, -27.7, 8, PI / 2, 2], ...[11.5, -.7, -12.9].flatMap((x, i) => [[`임원 비서실 ${i + 1}`, 7, x, -12.5, 0, 2], [`임원실 ${i + 1}`, 7, x + 3.8, -17.9, 0, 1.6]]), ['회장 주차장', 9, -23, -25.35, PI, 1.7], ['승강장 · 간이 회장실', 9, -23.2, -10.98, 0, 2], ['전기실', 10, 38, -27.8, 0, 1.4], ['기계실', 10, 42.6, -27.8, 0, 1.4], ['소방 설비실', 10, 47.2, -27.8, 0, 1.8], ['보안 검문실', 10, 41.75, 3, PI / 2, 2.4], ['차량 검문소', 10, 49.8, -18.25, PI / 2, 2.4], ['복제 인간 실험실', 9, -29, -38.75, PI, 2.2], ['차원 게이트 연구소', 9, 26.5, -38.8, PI, 2.4], ['복제 인간 실험실', 9, -39, -9.7, 0, 2.6], ['기억 이식실', 9, -39, -10.3, PI, 2.2], ['미확인 생명체 격리실', 9, -39, 7.7, PI, 2.8], ['극비 보관소', 9, 29.3, -21.5, -PI / 2, 2.2], ['시간 역행 실험장', 9, 2, -11.8, PI, 2], ['전투 로봇 실험실', 9, 33.7, 6, -PI / 2, 2.4], ['비밀 터널 · 차량 승강기', 9, -12, 24.5, PI, 3.2], ['엘리베이터', 10, 30.95, 3, PI / 2, 2], ['직원 식당', 10, 27.8, 7.8, PI, 2], ['물품 창고', 10, 27.8, -1.8, 0, 2], ['간이 회장실', 9, -18.6, -25.35, PI, 1.6], ['비밀 통로 · 차원 게이트 연구소', 9, -.8, -38.15, 0, 3.2], ['극비 보관소', 9, 33, -38.75, PI, 1.8], ['보안구역', 9, 33, -38.15, 0, 1.6], ['비축 창고', 9, -11, -25.3, PI], ['발전 · 공조실', 9, -3.5, -25.3, PI, 2.4]])
  post(ups[n - 1] || inner, /화장실/.test(s) ? wcIcon(/남자/.test(s)) : sign(s, w, .46, /남자/.test(s) ? '#1b5fc4' : /여자/.test(s) ? '#c0392b' : /보안구역/.test(s) ? '#b3261e' : /회장|임원|회의실/.test(s) ? '#4a3020' : n > 8 ? '#3a4046' : '#24384f', /회장|임원|회의실/.test(s) ? '#f0d890' : '#ffffff', .62), x, FL[n - 1] + 3.6, z, ry);

SECT.forEach(([s, c], i) => { if (i) post(ups[i], sign(`${i + 1}층  ${s}`, 4.6, .6, c, '#fff', .6), 12.5, FL[i] + 3.5, -12.6, 0); });

/* 회전문 */
const revs = [-1, 1].map(s => {
  const g = new T.Group(); g.position.set(s * 8, 0, 28); inner.add(g);
  const gl = S({ color: 0xbfd8e6, transparent: true, opacity: .38, depthWrite: false, side: T.DoubleSide, roughness: .1 }), spin = new T.Group(); g.add(spin);
  for (const a of [PI / 2, -PI / 2]) { const c = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, 2.5, 24, 1, true, a - .72, 1.44), gl); c.position.y = 1.25; g.add(c); for (const b of [-.72, .72]) boxIn(g, .09, 2.5, .09, Math.sin(a + b) * 1.75, 1.25, Math.cos(a + b) * 1.75, steelD); }
  boxIn(spin, .12, 2.5, .12, 0, 1.25, 0, steelD);
  for (let i = 0; i < 4; i++) { const w = new T.Group(); w.rotation.y = i * PI / 2; spin.add(w); boxIn(w, 1.6, 2.3, .03, .85, 1.25, 0, gl); for (const y of [.06, 1.05, 2.44]) boxIn(w, 1.62, .07, .05, .85, y, 0, steelD); boxIn(w, .06, 2.44, .05, 1.64, 1.25, 0, steelD); }
  return { x: s * 8, spin, v: .5 };
});

/* 통합 관제실: 실시간 CCTV 16대와 전산 현황판. 회장실·임원실·비밀공간 같은 보안 구역은 비추지 않는다 */
const CY = FL[5], FEED = [
  ['건물 외부 정면', [0, 14, 95], [0, 12, 20]], ['건물 외부 후면', [40, 22, -90], [0, 12, -30]], ['정문', [0, 5.5, 34], [0, 1, 18]], ['아트리움', [-17, 9.4, 18], [6, 1, 0]],
  ['1층 좌측 복도', [-26, 4, 26], [-26, .5, -10]], ['1층 우측 복도', [26, 4, 26], [26, .5, -10]], ['2층 복도', [-26, FL[1] + 4, 26], [-26, FL[1] + .5, 0]], ['3층 복도', [26, FL[2] + 4, -12], [26, FL[2] + .5, 10]],
  ['5층 복도', [26, FL[4] + 4, -12], [26, FL[4] + .5, 10]], ['4층 복도', [-26, FL[3] + 4, -12], [-26, FL[3] + .5, 12]], ['에스컬레이터', [3, FL[1] + 4.4, -1], [13, FL[1] - 1, -6]], ['승강장 1층', [14, 4, 3], [22, 1.2, 3]],
  ['비상계단 1층', [-19.4, 4.4, 1.5], [-21.2, .6, -5]], ['비상계단 4층', [-19.4, FL[3] + 4.4, 1.5], [-21.2, FL[3] + .6, -5]], ['엘리베이터 1호', 0], ['엘리베이터 2호', 1]
];
const wall_ = new T.Group(); ups[5].add(wall_);
const feedRT = new T.WebGLRenderTarget(1536, 864, { type: T.HalfFloatType }), feedCam = new T.PerspectiveCamera(66, 16 / 9, .1, 1200); let feedI = 0;
for (let s = 0; s < 4; s++) {
  const x = [-14, -7, 7, 14][s], m = new T.Mesh(new T.PlaneGeometry(6.3, 2.95), new T.MeshBasicMaterial({ map: feedRT.texture })), uv = m.geometry.attributes.uv;
  for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * .5 + (s % 2) * .5, uv.getY(i) * .5 + (s < 2 ? .5 : 0));
  m.position.set(x, CY + 2.85, -29.1); wall_.add(m);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 480; const k = c.getContext('2d');
  k.strokeStyle = '#0b1119'; k.lineWidth = 8; k.strokeRect(0, 0, 1024, 480); k.beginPath(); k.moveTo(512, 0); k.lineTo(512, 480); k.moveTo(0, 240); k.lineTo(1024, 240); k.stroke(); k.font = '600 24px Pretendard, sans-serif';
  for (let q = 0; q < 4; q++) { const id = (s % 2) * 2 + (s < 2 ? 0 : 8) + (q % 2) + (q > 1 ? 4 : 0), X = (q % 2) * 512, Y = (q > 1 ? 240 : 0); k.fillStyle = '#000a'; k.fillRect(X + 4, Y + 204, 504, 34); k.fillStyle = '#fff'; k.fillText(`CAM ${String(id + 1).padStart(2, '0')}  ${FEED[id][0]}`, X + 16, Y + 229); k.fillStyle = '#ff4a4a'; k.beginPath(); k.arc(X + 484, Y + 221, 7, 0, 7); k.fill(); }
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const o = new T.Mesh(new T.PlaneGeometry(6.3, 2.95), new T.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })); o.position.set(x, CY + 2.85, -29.08); wall_.add(o);
}
const dash = document.createElement('canvas'); dash.width = 1024; dash.height = 480; const dx2 = dash.getContext('2d'), dashTx = new T.CanvasTexture(dash); dashTx.colorSpace = T.SRGBColorSpace;
{ const m = new T.Mesh(new T.PlaneGeometry(6.3, 2.95), new T.MeshBasicMaterial({ map: dashTx })); m.position.set(0, CY + 2.85, -29.1); wall_.add(m); }
const netLog = Array.from({ length: 60 }, (_, i) => .5 + .3 * Math.sin(i / 5)), drawDash = () => {
  const k = dx2, T2 = (s, x, y, z = 22, c = '#cfe0f2', w = 500) => { k.fillStyle = c; k.font = `${w} ${z}px Pretendard, sans-serif`; k.fillText(s, x, y); };
  k.fillStyle = '#0c1622'; k.fillRect(0, 0, 1024, 480); T2('HUMAN 2050 전산 현황', 32, 50, 32, '#fff', 700); T2(new Date().toLocaleTimeString('ko-KR'), 800, 48, 26);
  netLog.push(Math.max(.1, Math.min(.95, netLog.at(-1) + (Math.random() - .5) * .22))); netLog.shift();
  T2('데이터센터 서버 60대', 32, 104); for (let i = 0; i < 60; i++) { k.fillStyle = Math.random() < .04 ? '#f0b050' : '#3fc27a'; k.fillRect(32 + (i % 15) * 26, 120 + Math.floor(i / 15) * 22, 20, 16); }
  T2('네트워크', 32, 248); k.strokeStyle = '#5aa2ff'; k.lineWidth = 3; k.beginPath(); netLog.forEach((v, i) => k.lineTo(32 + i * 6.6, 440 - v * 160)); k.stroke();
  [['처리 장치', .42], ['메모리', .63], ['저장 공간', .57], ['냉각', .38]].forEach(([n, v], i) => { v += Math.sin(time * .6 + i * 2) * .06; const y = 112 + i * 44; T2(n, 480, y); k.fillStyle = '#223449'; k.fillRect(600, y - 18, 380, 20); k.fillStyle = '#5aa2ff'; k.fillRect(600, y - 18, 380 * v, 20); });
  T2('엘리베이터', 480, 300, 22, '#fff', 700); lifts.slice(0, 2).forEach((l, i) => T2(`${i + 1}호기  ${lvlNear(l.y) + 1}층  ${l.v ? '운행 중' : '대기'}`, 480, 336 + i * 34)); T2('에스컬레이터', 760, 300, 22, '#fff', 700); T2('10대 정상 운행', 760, 336); T2('비상계단 이상 없음', 760, 370); T2('출입문 ' + doors.filter(d => d.o > .5).length + '곳 열림', 480, 440); T2(`보안요원 ${staff.filter(p => p.guard).length}명 근무 중`, 760, 440); dashTx.needsUpdate = true;
};
let dashT = 0;
const runCctv = () => {
  if (!walk || lvl(elev) != 5 || pos.z > -6 || Math.abs(pos.x) > 30) return;
  if (time - dashT > 1 || time < dashT) { dashT = time; drawDash(); }
  if (frames % 3) return;
  const id = feedI++ % 16, [, p, look] = FEED[id], W = 384, H = 216;
  if (id > 13) { const l = lifts[p]; feedCam.position.set(21.75, l.y + 2.35, l.z - .85); feedCam.lookAt(23.2, l.y + .5, l.z + .7); } else { feedCam.position.set(...p); feedCam.lookAt(...look); }
  feedRT.viewport.set((id % 4) * W, (3 - (id >> 2)) * H, W, H); feedRT.scissor.copy(feedRT.viewport); feedRT.scissorTest = true;
  wall_.visible = false; R.setRenderTarget(feedRT); R.render(scene, feedCam); R.setRenderTarget(null); wall_.visible = true;
};

/* 회장 침실: 침대 맞은편 벽을 채운 CCTV 16대. 화면 하나를 크게 볼 수 있다 */
const U1 = FL[9], U2 = FL[8], CFEED = [FEED[0], FEED[2], FEED[3], FEED[4], FEED[5], FEED[7], FEED[8], ['6층 통합 관제실', [0, CY + 4, -28.4], [0, CY + .5, -16]],
  ['8층 전용 승강장', [22.2, FL[7] + 4, -28.5], [22.2, FL[7] + .5, -14]], ['지하 1층 주차장', [14, U1 + 4, -17], [-8, U1 + .5, -12]], ['지하 1층 직원 식당', [31.5, U1 + 4, 9.5], [16, U1 + .4, 18]], ['회장 주차장', [-20, U2 + 4, -4], [-11, U2 + .5, 10]],
  ['복제 인간 실험실', [-39, U2 + 4, -11.5], [-39, U2 + 1, -26]], ['생명체 격리실', [-39, U2 + 4, 9.5], [-39, U2 + 1, 20]], ['전투 로봇 실험실', [44, U2 + 4, 20], [42, U2 + 1, 4]], ['극비 보관소', [33, U2 + 4, -35], [42, U2 + .6, -26]]];
const cctv = { big: -1, burst: 16, i: 0, on: false, hit: -1 }, cRT = new T.WebGLRenderTarget(1536, 864, { type: T.HalfFloatType }), cCv = document.createElement('canvas'), cTx = new T.CanvasTexture(cCv), cRay = new T.Raycaster();
cCv.width = 2048; cCv.height = 1152; cTx.colorSpace = T.SRGBColorSpace; cTx.anisotropy = 8;
const cWall = new T.Mesh(new T.PlaneGeometry(7.2, 4.05), new T.MeshBasicMaterial({ map: cRT.texture })), cLab = new T.Mesh(cWall.geometry, new T.MeshBasicMaterial({ map: cTx, transparent: true, toneMapped: false }));
cWall.position.set(15.15, FL[7] + 1.95, -17.72); cLab.position.set(15.15, FL[7] + 1.95, -17.74); cWall.scale.setScalar(.62); cLab.scale.setScalar(.62); cWall.rotation.y = cLab.rotation.y = PI; ups[7].add(cWall, cLab);
const drawCctv = () => {
  const k = cCv.getContext('2d'), one = cctv.big >= 0, n = one ? 1 : 4, W = 2048 / n, H = 1152 / n, z = one ? 2 : 1; k.clearRect(0, 0, 2048, 1152); k.strokeStyle = '#0b1119'; k.lineWidth = 8;
  for (let i = 0; i < n * n; i++) { const id = one ? cctv.big : i, X = i % n * W, Y = (i / n | 0) * H; k.strokeRect(X, Y, W, H); k.fillStyle = '#000a'; k.fillRect(X + 4, Y + H - 4 - 42 * z, W - 8, 42 * z); k.fillStyle = '#fff'; k.font = `600 ${26 * z}px Pretendard, sans-serif`; k.fillText(`CAM ${String(id + 1).padStart(2, '0')}  ${CFEED[id][0]}`, X + 16 * z, Y + H - 4 - 13 * z); k.fillStyle = '#ff4a4a'; k.beginPath(); k.arc(X + W - 28 * z, Y + H - 4 - 21 * z, 8 * z, 0, 7); k.fill(); }
  cTx.needsUpdate = true;
};
drawCctv();
const cctvPick = (x = 0, y = 0) => { if (!cctv.on) return -1; cRay.setFromCamera(new T.Vector2(x, y), cam); const h = cRay.intersectObject(cWall)[0]; return h ? Math.min(3, h.uv.x * 4 | 0) + 4 * Math.min(3, (1 - h.uv.y) * 4 | 0) : -1; };
const cctvSet = i => { cctv.big = cctv.big >= 0 ? -1 : i; cctv.burst = 16; drawCctv(); FX.click(); };
const cctvAct = () => { const i = cctvPick(); if (i < 0) return null; const text = cctv.big >= 0 ? 'CCTV 전체 화면 보기 (E)' : CFEED[i][0] + ' 크게 보기 (E)'; return { id: text, text, fn: () => cctvSet(i) }; };
const runWallCctv = () => {
  const on = walk && !ride && lvl(elev) == 7 && pos.x > 9.2 && pos.x < 17.8 && pos.z < -17.7; if (on && !cctv.on) cctv.burst = 16; cctv.on = on;
  if (!on || (cctv.burst > 0 ? cctv.burst-- < 0 : frames % 3)) return;
  const one = cctv.big >= 0, id = one ? cctv.big : cctv.i++ % 16, [, p, look] = CFEED[id], W = one ? 1536 : 384, H = one ? 864 : 216, a = ups[8].visible, b = ups[9].visible;
  ups[8].visible = p[1] < -7; ups[9].visible = p[1] < -2 && p[1] > -7; feedCam.position.set(...p); feedCam.lookAt(...look);
  cRT.viewport.set(one ? 0 : id % 4 * W, one ? 0 : (3 - (id >> 2)) * H, W, H); cRT.scissor.copy(cRT.viewport); cRT.scissorTest = true;
  cWall.visible = cLab.visible = false; R.setRenderTarget(cRT); R.render(scene, feedCam); R.setRenderTarget(null); cWall.visible = cLab.visible = true; ups[8].visible = a; ups[9].visible = b;
};

/* 회장실 책장 문 */
const secret = { g: new T.Group(), o: 0, want: 0 };
{
  const br = S({ color: 0x5c4030 }), bk = [0x8fa3b5, 0xc9b79a, 0x5d7387, 0xb5695a, 0xd9d2c4, 0x7d9175].map(c => S({ color: c })), g = secret.g;
  g.position.set(-18.4, FL[7], -19.82); ups[7].add(g);
  boxIn(g, 2.34, 2.6, .05, 1.18, 1.3, -.33, S({ color: 0x4a3225 })); for (const x of [.04, 2.32]) boxIn(g, .08, 2.6, .7, x, 1.3, 0, br);
  for (let y = 0; y < 2.6; y += .62) { boxIn(g, 2.34, .07, .7, 1.18, y + .04, 0, br); if (y < 2.4) for (let q = .22; q < 2.2; q += .26) boxIn(g, .2, .36 + (q * 37 % 1) * .14, .4, q, y + .28, .1, bk[Math.floor(q * 53 + y * 11) % 6]); }
}

/* 인체 모형과 홀로그램 (MakeHuman, CC0) */
const holos = [];
fetch(new URL('../assets/human.json', import.meta.url)).then(r => r.json()).then(d => {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(d.p, 3)); g.setIndex(d.i); g.computeVertexNormals();
  const o = [], at = k => [d.p[k * 3], d.p[k * 3 + 1], d.p[k * 3 + 2]], st = .028;
  for (let i = 0; i < d.i.length; i += 3) {
    const a = [at(d.i[i]), at(d.i[i + 1]), at(d.i[i + 2])], ys = a.map(p => p[1]), hi = Math.max(...ys);
    for (let y = Math.ceil(Math.min(...ys) / st) * st; y < hi; y += st) {
      const h = [];
      for (let k = 0; k < 3; k++) {
        const u = a[k], v = a[(k + 1) % 3];
        if ((u[1] < y) != (v[1] < y)) { const t = (y - u[1]) / (v[1] - u[1]); h.push(u[0] + (v[0] - u[0]) * t, y, u[2] + (v[2] - u[2]) * t); }
      }
      if (h.length == 6) o.push(...h);
    }
  }
  const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(o, 3));
  for (const h of HUMANS) {
    const q = new T.Group();
    if (h.m == 'holo') {
      q.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x1d74ee, transparent: true, opacity: .75 })),
        new T.Mesh(g, new T.MeshBasicMaterial({ color: 0x4b9bff, transparent: true, opacity: .22, depthWrite: false })));
      holos.push(q);
    } else { const m = new T.Mesh(g, S({ color: h.k < 1 ? 0xe8edf1 : 0x7c8b98, roughness: .45 })); m.castShadow = true; q.add(m); }
    q.position.set(h.x, h.y, h.z); h.g.add(q); q.scale.setScalar(h.k * 1.02);
  }
  dirty();
}).catch(e => console.error('human.json', e));

/* 정원 */
const TREES = [], RD = [[-84, 60.2, 38, 46], [-84, -76, -72, 110], [-84, 85, -72, -64], [77, 85, -72, 110], [-84, 4, 102, 110], [70.4, 77, 102, 110]];
{
  let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const g = new T.Group(), gm = S({ color: 0xa9c48c }); scene.add(g); // 주차장 경사로가 내려갈 자리(x 54.4~70.6, z -22.6~12)는 비워 둔다
  for (const [x0, x1, z0, z1] of [[-780, 54.4, -780, 780], [70.6, 780, -780, 780], [54.4, 70.6, -780, -22.6], [54.4, 70.6, 12, 780]]) { const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), gm); m.rotation.x = -PI / 2; m.position.set((x0 + x1) / 2, -1.64, (z0 + z1) / 2); m.receiveShadow = true; g.add(m); }
  const bx = [[-9.3, -1.62, -4, 127.4, .1, 100, 0xe4e3de], [71.8, -1.62, -4, 2.4, .1, 100, 0xe4e3de], [62.5, -1.62, -38.3, 16.2, .1, 31.4, 0xe4e3de], [62.5, -1.62, 29, 16.2, .1, 34, 0xe4e3de], [65.3, -1.6, 73.5, 10.2, .1, 73, 0x6f757b], [32.1, -1.6, 106, 56.2, .1, 8, 0x6f757b], ...Array.from({ length: 11 }, (_, i) => [65.3, -1.56, 42 + i * 6, .16, .05, 2.4, 0xf4f3ef]), ...Array.from({ length: 9 }, (_, i) => [8 + i * 6, -1.56, 106, 2.4, .05, .16, 0xf4f3ef])];
  for (let z = 30; z < 102; z += 4) for (let x = -12; x < 12; x += 4) if (z != 38 && z != 42) bx.push([x + 2, -1.55, z + 2, 3.92, .14, 3.92, 0xf0eee8, .96 + r() * .06]);
  for (const k of [-1, 1]) bx.push([k * 32, -1.55, 72, 36, .34, 46, 0xf4f3ef]);
  // 새 도로: 건물 앞(로비 ↔ 지하 주차장 입구)과 연구소를 한 바퀴 도는 길
  for (const [x0, x1, z0, z1] of RD) { const X = x1 - x0 > z1 - z0, L = X ? x1 - x0 : z1 - z0; bx.push([(x0 + x1) / 2, -1.6, (z0 + z1) / 2, x1 - x0, .1, z1 - z0, 0x6f757b]);
    for (let t = 3; t < L - 2; t += 6) if (!(X && z0 == 38 && Math.abs(x0 + t + 1.2) < 14)) bx.push(X ? [x0 + t + 1.2, -1.545, (z0 + z1) / 2, 2.4, .02, .16, 0xf4f3ef] : [(x0 + x1) / 2, -1.545, z0 + t + 1.2, .16, .02, 2.4, 0xf4f3ef]); }
  for (let x = -11; x < 12; x += 1.6) bx.push([x, -1.54, 42, .8, .02, 7, 0xf4f3ef]); // 횡단보도
  inst(scene, BOX, S(), bx);
  for (const k of [-1, 1]) {
    const w = new T.Mesh(new T.BoxGeometry(34, .1, 44), S({ color: 0x3f7f9c, roughness: .06, metalness: .4, envMapIntensity: 1 }));
    w.position.set(k * 32, -1.39, 72); w.receiveShadow = true; scene.add(w);
  }
  const tk = [], lf = [], greens = [0x7fa865, 0x8fb674, 0x719a5b];
  for (let i = 0; i < 120; i++) {
    const a = r() * 6.283, d = 105 + r() * 130, x = Math.cos(a) * d * 1.15, z = Math.sin(a) * d * .95;
    if (Math.abs(x) < 62 && z > 0 && z < 190 || x > 50 && x < 82 && z > 0 && z < 120 || RD.some(([a, b, c, d]) => x > a - 4 && x < b + 4 && z > c - 4 && z < d + 4)) continue;
    const h = 6 + r() * 8; tk.push([x, h * .25 - 1.6, z, .7, h * .5, .7, 0x8a745c]);
    for (const [ox, oy, q] of [[0, .75, 1], [.26, .6, .72], [-.25, .63, .7], [.02, .95, .6]])
      lf.push([x + ox * h * .6, h * oy - 1.6, z + ox * h * .4, h * .55 * q, h * .55 * q, h * .55 * q, greens[i % 3]]);
  }
  for (let i = 0; i < 32; i++) for (const k of [-1, 1]) if (i < 1 || i > 5) lf.push([k * 13.2, -1.15, 36 + i * 2, 1.8, 1.3, 1.9, greens[i % 2]]);
  inst(scene, new T.CylinderGeometry(.5, .6, 1, 10), S(), tk); TREES.push(...tk.map(o => [o[0], o[2]]));
  inst(scene, new T.IcosahedronGeometry(.5, 3), S(), lf);
}

/* 주차장 출입동: 건물 오른쪽에 붙은 1층 높이 건물. 입구와 출구가 따로 있고, 경사로 아래 구석에 회장 차량 승강기와 전용 셔터가 있다 */
const vipShut = [], ANX = [], anxDoor = { o: 0 }, inR = (x, z, L) => L.some(([a, b, c, d]) => x > a && x < b && z > c && z < d), inAnx = (x, z) => x > 53.9 && x < 71.6 && z > -23.5 && z < 38.2;
const annY = (x, z) => x < 53.9 ? -6.4 : z > 28 ? Math.max(-1.58, (28 - z) * .158) : z > 16 || x < 60.3 && z > -3.4 ? 0 : Math.max(-6.4, (z - 16) * 6.4 / 29.5);
const TUN = [[-24.2, .1, -10.9, 24.4], [-16.8, -7.2, -1, 26], [-16.6, 71, 24.6, 34.7], [61.5, 71, -36, 34.7]], BAY = (x, z, e) => e > -9 && e < -5 && z > -40 && (x > 61.9 && x < 70.6 && z < -22.6 || x > 40.7 && x < 62 && z < -33.4 || x > 40.7 && x < 47.6 && z < -28.3 || x > 40.7 && x < 44.5 && z < -27.2);
const garden = (x, z, e) => e > 4 && e < 7 && (x > 54 && x < 70.6 && z > -22.6 && z < 30 || x > 53 && x < 54.6 && z > -12.2 && z < -9.8);
const outOK = (x, z) => Math.hypot(x, z) < 230 && !(Math.abs(x) < 56.5 && z > -48 && z < 36.4) && !(Math.abs(x) > 12.5 && Math.abs(x) < 51.5 && z > 47.5 && z < 96.5) && !inAnx(x, z) && !TREES.some(([a, b]) => Math.hypot(x - a, z - b) < 2);
{
  const g = new T.Group(); scene.add(g); const w = S({ color: 0xf4f4f1 }), c = S({ color: 0xb4b9bd }), k = S({ color: 0x7d848a }), y = S({ color: 0xe8c84a }), C0 = S({ color: 0xb9bcbf }), lt = new T.MeshBasicMaterial({ color: 0xffffff });
  const B3 = (a, b, y0, y1, z0, z1, m = w, sol = 1, x0 = 125.1 - b, x1 = 125.1 - a) => { const q = boxIn(g, x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, m); q.castShadow = q.receiveShadow = true; if (sol) ANX.push([x0, x1, z0, z1, y0, y1]); return q; };
  // 벽
  B3(54.1, 54.5, -7, -2.2, -13.8, 28, c); B3(54.1, 54.5, -2.2, 5.1, -23, 28); B3(54.1, 71, -2.2, 5.1, -23, -22.6); B3(54.1, 71, -7, -2.2, -23, -22.6, c);
  // 지하 1층 구석의 회장 전용 구역: 승강기 → 꺾인 통로 → 셔터 (B3는 좌우가 뒤집혀 들어간다)
  const qf = S({ color: 0x4a5159 }); for (const [a, b, d, e] of [[54.1, 71, -40.4, -32], [54.1, 71, -26, -22.6], [54.1, 56.5, -32, -26], [61.1, 71, -32, -26]]) B3(a, b, -6.7, -6.4, d, e, qf, 0);
  B3(54.1, 71, -2.4, -2.1, -40.4, -23, c, 0); B3(54.1, 54.5, -7, -2.1, -40.4, -23, c); B3(70.6, 71, -7, -2.1, -33, -23, c); const R3 = (x0, x1, ...a) => B3(125.1 - x1, 125.1 - x0, ...a); R3(40.3, 54.1, -6.7, -6.4, -40.4, -28, qf, 0); R3(40.3, 54.1, -2.4, -2.1, -40.4, -28.3, c, 0); R3(40.3, 54.1, -7, -2.1, -40.4, -40, c); R3(40.3, 40.7, -7, -2.1, -40.4, -28.3, c); R3(47.6, 48, -7, -2.1, -33.4, -28.3, c); R3(47.6, 62, -7, -2.1, -33.4, -33, c); B3(54.1, 71, -7, -2.1, -40.4, -40, c); B3(63.1, 63.7, -7, -2.1, -33, -22.6, c);
  for (const [x, z] of [[42.6, -31], [47, -36.7], [53, -36.7], [59, -36.7], [66.3, -25], [66.3, -33], [66.3, -37.5]]) boxIn(g, 2, .06, .25, x, -2.44, z, lt);  B3(70.6, 71, -2.2, -1.7, -23, -13.4, c, 0); B3(70.6, 71, -1.7, 5.1, -23, 28); B3(59.6, 60, -7, 5.1, -13.5, 28); B3(64.6, 65, -7, 5.1, -13.5, 28); B3(64.6, 65, -2.2, 5.1, -23, -13.5); B3(65, 70.6, -1, 5.1, -3.4, -3);
  B3(71, 72.1, -7, -2.1, -22.4, -22, c); B3(64.6, 72.1, -7, -2.1, -14, -13.5, c); B3(64.6, 72.1, -2.4, -2.1, -22.6, -13.5, c, 0); B3(54.5, 72.1, -6.7, -6.4, -22.6, -13.4, k, 0); B3(54.1, 54.5, -7, -2.2, -23, -13.8, c);
  // 바닥과 경사로
  B3(54.5, 65, -.3, 0, 16, 28, k, 0); for (const [a, b, d, e] of [[65, 70.6, -3, 1], [65, 70.6, 7, 28], [65, 65.6, 1, 7], [70, 70.6, 1, 7]]) B3(a, b, -.3, 0, d, e, k, 0);
  const rp = new T.Group(), L = Math.hypot(29.5, 6.4); rp.position.set(65.55, -3.2, 1.25); rp.rotation.x = -Math.atan2(6.4, 29.5); g.add(rp); boxIn(rp, 10.1, .3, L + .1, 0, -.15, 0, k).receiveShadow = true;
  const ap = new T.Group(); ap.position.set(65.3, -.79, 33); ap.rotation.x = Math.atan2(1.58, 10); g.add(ap); { const m = boxIn(ap, 10.6, 1.4, 10.16, 0, -.7, 0, k); m.castShadow = m.receiveShadow = true; } for (const x of [-5.1, 5.1]) boxIn(ap, .2, .3, 10.1, x, .1, 0, w);
  // 정면과 비밀 문
  B3(54.1, 55.2, -1.7, 5.1, 27.6, 28); B3(59.4, 60.2, -1.7, 5.1, 27.6, 28.02); B3(64.4, 71, -1.7, 5.1, 27.6, 28); B3(54.1, 71, 3.4, 5.1, 27.6, 28, w, 0); B3(65, 70.6, 3, 5.1, 16, 16.4, w, 0);
  B3(54, 71.2, 4.75, 5.13, -23.2, 30.6, w, 0); B3(64.8, 70.8, 1, 1.14, 28, 28.06, C0, 0); B3(64.8, 70.8, 2.6, 2.74, 28, 28.06, C0, 0);
  for (const z of [-18, -8, 0, 8, 21, 25]) for (const x of z < -10 ? [66] : [67.8, 62.6]) boxIn(g, .3, .06, 3, x, 4.7, z, lt); for (const z of [0, 10, 21]) boxIn(g, .3, .06, 3, 57.3, 4.7, z, lt);
  const sc = document.createElement('canvas'), sk = sc.getContext('2d'); sc.width = 8; sc.height = 32; for (let i = 0; i < 32; i++) { const v = 150 + Math.round(70 * Math.abs(Math.sin(i / 32 * PI))); sk.fillStyle = `rgb(${v},${v + 3},${v + 6})`; sk.fillRect(0, i, 8, 1); }
  const st = new T.CanvasTexture(sc); st.wrapS = st.wrapT = T.RepeatWrapping; st.repeat.set(1, 14); st.colorSpace = T.SRGBColorSpace; // 입구·출구 셔터
  anxDoor.shut = [67.8, 62.8].map(x => { const m = boxIn(g, 4.3, 3.4, .12, x, 1.7, 27.75, S({ map: st, roughness: .5, metalness: .35 })); m.castShadow = true; m.userData.o = 0; Object.assign(m.userData, { top: 3.4, h: 3.4 }); boxIn(g, 4.3, .12, .16, x, 3.36, 27.75, k); return m; });
  for (const x of [38, 42.6, 47.2]) { const m = boxIn(ups[9], 3.8, 3.4, .12, x, -4.7, x == 42.6 ? -28.1 : -27.86, S({ map: st, color: 0x8a9098, roughness: .5, metalness: .4 })); Object.assign(m.userData, { o: 0, top: -3, h: 3.4, vip: 1 }); if (x == 42.6) anxDoor.shut.push(m); }
  // 회장 차량 가림 셔터: 검문소를 지난 차 기준 정면(서쪽)과 좌측(남쪽). 평소엔 올라가 있다
  const sm = S({ map: st, color: 0x9aa1a8, roughness: .5, metalness: .4 });
  for (const [ax, at, a, b] of [['z', 28, -27.9, -21.35], ['z', 28, -20.65, -13.75], ['x', -13.75, 41.4, 49.2]]) { const L = b - a, c = (a + b) / 2, X = ax == 'x';
    const m = boxIn(ups[9], X ? L : .12, 1, X ? .12 : L, X ? c : at, -4, X ? at : c, sm); boxIn(ups[9], X ? L + .2 : .45, .4, X ? .45 : L + .2, X ? c : at, -2, X ? at : c, k);
    m.userData = { o: 1, top: -2.2, h: 4.2, box: X ? [a, b, at - .1, at + .1, -6.4, -2] : [at - .1, at + .1, a, b, -6.4, -2] }; vipShut.push(m); }
  B3(52.1, 53.7, -1.57, .7, 31, 32.8, w); B3(52.05, 53.75, -.4, .4, 30.95, 32.85, S({ color: 0x1c2630, roughness: .1, metalness: .5 }), 0); B3(51.9, 53.9, .7, .9, 30.8, 33, w, 0);
  for (const [s, W, x] of [['입구', 2, 67.8], ['출구', 2, 62.8], ['지하 주차장', 4.6, 57.3]]) post(g, sign(s, W, .8, '#24384f', '#ffffff', .62), x, 4.3, 28.06, 0);
}

/* 컴퓨터 화면: 여섯 가지 업무 화면과 대형 화면 하나를 돌아가며 다시 그린다 */
const CODE = ['const mind = await load("H-2050");', 'for (const s of sensors) {', '  const p = read(s).filter(noise);', '  model.push(normalize(p));', '}', 'model.train({ epochs: 240 });', 'if (loss < 0.012) save(model);', 'report("정상", now());', '// 반응 속도 3.2ms 단축', 'twin.sync(body.state());'];
const PF = (k, s, w = 600) => k.font = `${w} ${s}px Pretendard,sans-serif`;
const DRAW = [
  (k, w, h, t) => { k.fillStyle = '#101a26'; k.fillRect(0, 0, w, h); k.fillStyle = '#1b2a3b'; k.fillRect(0, 0, w, 26); PF(k, 15); k.fillStyle = '#9fb6cc'; k.fillText('twin_model.js', 14, 18); const n = Math.floor(t * 2); k.font = '17px Consolas,monospace'; for (let i = 0; i < 10; i++) { const s = CODE[(i + n) % 10]; k.fillStyle = '#7a8fa5'; k.fillText(String(i + n + 1), 10, 54 + i * 24); k.fillStyle = ['#8fd0ff', '#e8edf2', '#b7e08a', '#f0c987'][(i + n) % 4]; k.fillText(i == 9 ? s.slice(0, Math.floor(t * 2 % 1 * s.length) + 1) : s, 62, 54 + i * 24); } },
  (k, w, h, t) => { k.fillStyle = '#f7fafc'; k.fillRect(0, 0, w, h); k.fillStyle = '#14222f'; PF(k, 20, 700); k.fillText('뇌파 실시간 기록', 18, 32); for (let r = 0; r < 4; r++) { const y = 78 + r * 54; k.strokeStyle = '#dfe6ec'; k.lineWidth = 1; k.beginPath(); k.moveTo(60, y); k.lineTo(w - 14, y); k.stroke(); k.fillStyle = '#51626f'; PF(k, 15); k.fillText(['알파', '베타', '세타', '감마'][r], 14, y + 5); k.strokeStyle = ['#1b5fc4', '#178a6c', '#c9622b', '#7a5ab8'][r]; k.lineWidth = 2.5; k.beginPath(); for (let x = 60; x < w - 14; x += 4) { const u = x * .05 + t * 4; k.lineTo(x, y + Math.sin(u * (1 + r * .4)) * 11 + Math.sin(u * 3.1 + r) * 7); } k.stroke(); } },
  (k, w, h, t) => { k.fillStyle = '#ffffff'; k.fillRect(0, 0, w, h); k.fillStyle = '#14222f'; PF(k, 20, 700); k.fillText('연구 진행 현황', 18, 32); ['AI', '기억', '감각', '신체', '자아', '시뮬'].forEach((s, i) => { const v = .45 + .4 * Math.abs(Math.sin(t * .3 + i * 1.3)), x = 28 + i * 78, H = v * 170; k.fillStyle = '#e8eef4'; k.fillRect(x, 80, 48, 170); k.fillStyle = i % 2 ? '#62a0ea' : '#1b5fc4'; k.fillRect(x, 250 - H, 48, H); k.fillStyle = '#51626f'; PF(k, 16); k.fillText(s, x + 8, 276); k.fillText(Math.round(v * 100) + '%', x + 6, 70); }); },
  (k, w, h, t) => { k.fillStyle = '#0c2233'; k.fillRect(0, 0, w, h); k.fillStyle = '#d7ecf8'; PF(k, 20, 700); k.fillText('전신 스캔', 18, 34); k.fillStyle = '#2f78a8'; const e = (x, y, a, b) => { k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fill(); }; e(130, 76, 20, 24); e(130, 148, 34, 50); e(88, 150, 11, 48); e(172, 150, 11, 48); e(114, 236, 14, 46); e(146, 236, 14, 46); k.fillStyle = '#7fe0ff'; k.fillRect(60, 50 + t * 60 % 230, 140, 3); ['심박 ' + (68 + Math.round(4 * Math.sin(t))), '체온 36.' + (4 + Math.floor(t / 3) % 3), '산소 98%', '정밀도 99.2%'].forEach((s, i) => { k.fillStyle = '#17405c'; k.fillRect(250, 62 + i * 54, 236, 42); k.fillStyle = '#d7ecf8'; PF(k, 19); k.fillText(s, 266, 90 + i * 54); }); },
  (k, w, h, t) => { k.fillStyle = '#eef2f6'; k.fillRect(0, 0, w, h); k.fillStyle = '#24384f'; k.fillRect(0, 0, 132, h); PF(k, 16); ['받은 메일', '보낸 메일', '일정', '결재'].forEach((s, i) => { k.fillStyle = i ? '#a9bccd' : '#fff'; k.fillText(s, 18, 42 + i * 36); }); ['연구 회의 자료 공유', '장비 점검 완료', '실험 결과 검토 요청', '신입 연구원 안내', '주간 보고서'].forEach((s, i) => { const on = Math.floor(t * .5) % 5 == i; k.fillStyle = on ? '#d5e5fb' : '#fff'; k.fillRect(144, 14 + i * 56, w - 158, 50); k.fillStyle = '#14222f'; PF(k, 18, on ? 700 : 500); k.fillText(s, 160, 45 + i * 56); }); },
  (k, w, h, t) => { k.fillStyle = '#0f1c17'; k.fillRect(0, 0, w, h); k.fillStyle = '#d4efe0'; PF(k, 20, 700); k.fillText('유전자 분석', 18, 34); for (let x = 20; x < w - 20; x += 14) { const a = x * .03 + t * 1.6, y1 = 120 + Math.sin(a) * 44, y2 = 240 - y1; k.strokeStyle = '#3c6b54'; k.lineWidth = 2; k.beginPath(); k.moveTo(x, y1); k.lineTo(x, y2); k.stroke(); for (const [y, c] of [[y1, '#62d69a'], [y2, '#6fb0f5']]) { k.fillStyle = c; k.beginPath(); k.arc(x, y, 5, 0, 7); k.fill(); } } k.font = '600 18px Consolas,monospace'; const n = Math.floor(t * 4); for (let r = 0; r < 3; r++) { let s = ''; for (let i = 0; i < 46; i++) s += 'ACGT'[(i * 7 + r * 13 + n * 3 + i * i) % 4]; k.fillStyle = '#86b89f'; k.fillText(s, 18, 212 + r * 30); } },
  (k, w, h, t) => { k.fillStyle = '#12263d'; k.fillRect(0, 0, w, h); k.fillStyle = '#fff'; PF(k, 58, 800); k.fillText('HUMAN 2050', 44, 108); PF(k, 27); k.fillStyle = '#a9cdf5'; k.fillText(['사람을 이해하는 기술', '오늘의 연구 발표', '내일의 몸, 내일의 기억'][Math.floor(t / 4) % 3], 46, 158); k.strokeStyle = '#4f9bf0'; k.lineWidth = 4; k.beginPath(); for (let x = 520; x < w - 30; x += 6) k.lineTo(x, 130 + Math.sin(x * .02 + t * 1.5) * 50 + Math.sin(x * .053 - t) * 22); k.stroke(); k.fillStyle = '#4f9bf0'; k.fillRect(44, 226, (w - 88) * (t / 4 % 1), 6); }
];
const pcs = PC.map((m, i) => { const c = document.createElement('canvas'); c.width = i == 6 ? 1024 : 512; c.height = i == 6 ? 260 : 300; const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; m.map = x; const k = c.getContext('2d'); DRAW[i](k, c.width, c.height, i * 3); return { c, k, x }; });
document.fonts?.ready.then(() => pcs.forEach((p, i) => { DRAW[i](p.k, p.c.width, p.c.height, 1); p.x.needsUpdate = true; }));
let pcNear = null;
const roomName = () => secret.in ? '비밀공간' : SP.filter(s => s.f == lvl(elev) + 1).sort((a, b) => Math.hypot(a.x - pos.x, a.z - pos.z) - Math.hypot(b.x - pos.x, b.z - pos.z))[0]?.n ?? '';
const mk = (tag, o = {}, kids = []) => { const e = Object.assign(document.createElement(tag), o); e.append(...kids); return e; };
const PCT = [
  ['업무 화면', () => { const c = mk('canvas', { width: 1024, height: 600 }), i = pcNear?.k == 'w' ? 2 : pcNear?.k ?? 2; c.dataset.k = i; c.getContext('2d').scale(2, 2); DRAW[i](c.getContext('2d'), 512, 300, time); const n = WORKERS.filter(w => lvl(w.y) == lvl(elev)).length; return n && pos.y > -4 ? [c, mk('p', { textContent: `이 층에서 ${n}명이 근무하고 있습니다.` })] : [c]; }],
  ['길 찾기', () => [mk('div', { className: 'go' }, SP.map(s => mk('button', { textContent: `${FN(s.f)} ${s.n}`, onclick: () => { closePc(); enter(s); } })))]],
  ['메모', () => { let v = ''; try { v = localStorage.getItem('h2050memo') || ''; } catch { } return [mk('textarea', { value: v, placeholder: '메모를 적으면 이 컴퓨터에 저장됩니다.', ariaLabel: '메모', oninput: e => { try { localStorage.setItem('h2050memo', e.target.value); } catch { } } })]; }],
  ['조명', () => ['낮으로 바꾸기', '밤으로 바꾸기'].map((s, i) => mk('button', { className: 'big', textContent: s, onclick: () => setNight(!!i) }))]
];
const showPc = i => { $('#pc main').replaceChildren(...PCT[i][1]()); [...$('#pc nav').children].forEach((b, j) => b.setAttribute('aria-current', j == i)); };
PCT.forEach(([s], i) => $('#pc nav').append(mk('button', { textContent: s, onclick: () => showPc(i) })));
function openPc() { keys.clear(); dest = null; $('#pc h2').textContent = roomName() + ' 컴퓨터'; $('#pc').hidden = false; showPc(0); $('#pc nav button').focus(); beep([1320]); }
function closePc() { $('#pc').hidden = true; R.domElement.focus(); }
$('#pcx').onclick = closePc;

/* 근무자: 층마다 한 묶음으로 그리고, 보고 있는 층만 움직인다 */
const crews = [];
{
  const geo = new T.SphereGeometry(.5, 16, 12), SK = 0xe9bf9c, HR = 0x2c2622, PT = 0x2e3b49, SH = 0x1c2229; // [x, y, z, 폭, 높이, 깊이, 색, 동작, 좌우]
  const SIT = [[0, .87, 0, .48, .74, .36], [0, 1.38, -.02, .42, .44, .42, SK, 'h'], [0, 1.45, .04, .46, .38, .45, HR, 'h']], STD = [[0, 1.07, 0, .52, .95, .4], [0, 1.68, 0, .45, .46, .45, SK, 'h'], [0, 1.76, .05, .48, .4, .48, HR, 'h']];
  for (const s of [-1, 1]) {
    SIT.push([s * .27, .86, -.2, .15, .15, .55, 0, 'a', s], [s * .24, .86, -.5, .14, .13, .16, SK, 'a', s], [s * .12, .58, -.25, .2, .2, .6, PT], [s * .12, .29, -.48, .16, .48, .16, PT], [s * .12, .08, -.54, .16, .12, .28, SH]);
    STD.push([s * .32, 1.06, -.02, .17, .64, .18, 0, 'w', s], [s * .33, .74, -.04, .15, .16, .15, SK, 'w', s], [s * .13, .42, 0, .22, .74, .24, PT, 'l', s], [s * .13, .07, -.05, .18, .13, .32, SH, 'l', s]);
  }
  for (const g of new Set(WORKERS.map(w => w.g))) {
    const list = WORKERS.filter(w => w.g == g).flatMap((w, i) => (w.k == 'sit' ? SIT : STD).map(p => ({ w, p, f: w.x * 1.7 + w.z * 2.3 + i }))), im = new T.InstancedMesh(geo, S(), list.length), c = new T.Color();
    list.forEach((o, i) => im.setColorAt(i, c.setHex(o.p[6] || o.w.c))); im.frustumCulled = false; im.receiveShadow = true; g.add(im); crews.push({ im, list, n: lvl(list[0].w.y), init: 0 });
  }
}
const wM = new T.Matrix4(), wQ = new T.Quaternion(), wP = V(), wS = V(), wY = V(0, 1, 0);
const runWork = () => {
  if (frames % 8 == 0 && !calm && !drive) { const i = (frames / 8) % 7, p = pcs[i]; DRAW[i](p.k, p.c.width, p.c.height, time); p.x.needsUpdate = true; const c = $('#pc').hidden ? null : $('#pc canvas'); if (c) DRAW[c.dataset.k](c.getContext('2d'), 512, 300, time); }
  if (frames % 2) return; const now = walk ? lvl(elev) : floor - 1;
  for (const c of crews) { if (c.init && (calm || c.n != now)) continue; c.init = 1;
    c.list.forEach(({ w, p, f }, i) => {
      let [x, y, z] = p; const t = time + f, m = p[7], run = w.k == 'run';
      if (m == 'h') { x += Math.sin(t * .6) * .025; z -= Math.max(0, Math.sin(t * .4)) * .03; }
      else if (m == 'a' && Math.sin(t * .5) > -.4) { y += Math.sin(t * 11 + p[8] * 2) * .022; x += Math.sin(t * 1.3) * .02; }
      else if (m == 'w') { z += run ? Math.sin(t * 9) * .18 * p[8] : Math.sin(t * .9 + p[8]) * .05; y += run ? .1 : 0; }
      else if (m == 'l' && run) { z -= Math.sin(t * 9) * .22 * p[8]; y += Math.max(0, Math.cos(t * 9) * p[8]) * .12; }
      const s = Math.sin(w.a), k = Math.cos(w.a); wQ.setFromAxisAngle(wY, w.a); wM.compose(wP.set(w.x + x * k + z * s, w.y + y, w.z - x * s + z * k), wQ, wS.set(p[3], p[4], p[5])); c.im.setMatrixAt(i, wM);
    }); c.im.instanceMatrix.needsUpdate = true; }
};

/* 커튼: 창이 있는 방마다 한 벌. 열림 → 절반 → 닫힘 */
const drapes = [];
{
  const geo = new T.PlaneGeometry(1, 1, 72, 1), p = geo.attributes.position; // 한쪽 끝을 축으로 접히는 주름 천
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + .5; p.setXYZ(i, x, p.getY(i) + .5, Math.sin(x * PI * 18) * .07); } geo.computeVertexNormals();
  const add = (n, s, z0, z1, o = {}) => {
    const [X, W0, W1] = o.only ? [0, -99, 99] : wingOf(n, s), g = ups[n] || inner, y = FL[n], list = [], side = o.side ?? true;
    const run = (ax, at, a, b) => { const k = Math.max(1, Math.round((b - a) / 6)), l = (b - a) / k; for (let i = 0; i < k; i++) { list.push([ax, at, a + i * l, 1, l / 2], [ax, at, a + (i + 1) * l, -1, l / 2]); } const bar = boxIn(g, ax ? .08 : b - a, .08, ax ? b - a : .08, ax ? at : (a + b) / 2, y + 4.36, ax ? (a + b) / 2 : at, steelL); bar.castShadow = false; };
    if (o.only) run(0, o.at ?? -29.3, ...o.only); else if (side) run(1, s * (X - .28), Math.max(z0, W0 + .4), Math.min(z1, W1 - .4));
    if (z1 >= W1) { const a = [s * 28.4, s * (X - .5)].sort((p, q) => p - q); run(0, W1 - .3, ...a); }
    if (z0 <= W0 && n != 1) { const a = [s * 28.4, s * (X - .5)].sort((p, q) => p - q); run(0, W0 + .3, ...a); }
    const im = new T.InstancedMesh(geo, S({ color: o.c ?? [0xe3dccf, 0xd9cdb8, 0xcfd8df, 0xd5dfd6, 0xdcd2c2, 0xcfc4b4, 0xd9cdb8][n], side: T.DoubleSide }), list.length); im.frustumCulled = false; im.receiveShadow = true; g.add(im);
    const d = { im, list, n, s, z0, z1, y, x0: o.x0 ?? 28, only: o.only, o: o.o ?? 0, want: o.o ?? 0, init: 0 };
    const pz = Math.max(W0 + 2, Math.min(W1 - 2, (z0 + z1) / 2)), panel = new T.Group(); o.only ? (panel.position.set(o.only[1] - .16, y + 1.35, o.at ? 15.9 : o.pz ?? -18), panel.rotation.y = -PI / 2) : (panel.position.set(s * 28.34, y + 1.35, pz), panel.rotation.y = s * PI / 2); g.add(panel); panel.visible = false; // 벽 스위치는 없앴다(커튼은 C 키로)
    boxIn(panel, .5, .62, .06, 0, 0, 0, steelD); boxIn(panel, .36, .13, .04, 0, .02, .04, ledB); boxIn(panel, .36, .13, .04, 0, -.18, .04, ledB); post(panel, sign('커튼', .42, .16, '#14222f', '#ffffff', .8), 0, .2, .04, 0); post(panel, sign('열기', .3, .1, '#1b5fc4', '#ffffff', .8), 0, .02, .062, 0); post(panel, sign('닫기', .3, .1, '#1b5fc4', '#ffffff', .8), 0, -.18, .062, 0); d.p = panel;
    drapes.push(d);
  };
  const A = -99, Z = 99;
  for (const [a, b] of [[A, -10.5], [-10.5, 8.5], [8.5, Z]]) add(0, -1, a, b); for (const [a, b] of [[A, -2], [-2, Z]]) add(0, 1, a, b);
  for (const n of [1, 2, 3]) for (const s of [-1, 1]) for (const [a, b] of n == 1 && s == 1 ? [[A, -13.4], [-4, Z]] : [[A, -4], [-4, Z]]) add(n, s, a, b);
  add(4, -1, -4, Z); add(4, 1, A, -4); add(4, 1, -4, Z);
  add(5, -1, 17.4, Z);
  for (const [a, b, o, c] of [[-18.9, 9.65, 1, 0x6a343a], [10.15, 17.35, 1, 0x24406b]]) add(7, 0, -29.5, -13.1, { only: [a, b], o, c });
  for (const [a, b] of [[-18.9, -6.95], [-6.65, 5.25], [5.55, 17.35]]) add(6, 0, -29.5, -18.4, { only: [a, b], pz: -20.4 });
  add(6, 0, 1.7, 20, { only: [-18.4, 18.4], at: 19.3 }); add(7, 0, -3.5, 20, { only: [-18.4, 18.4], at: 19.3, c: 0x6a343a });
}
const CUR = ['반만 닫기', '모두 닫기', '열기']; let curOn = null, curTx = '';
const nextCurtain = () => { if (!curOn) return; curOn.want = curOn.want >= 1 ? 0 : curOn.want + .5; beep([660]); };
$('#curtain').onclick = () => { nextCurtain(); R.domElement.focus(); };
const runCurtain = dt => {
  curOn = walk && !ride ? drapes.find(d => Math.abs(elev - d.y) < .6 && (d.only ? pos.x > d.only[0] && pos.x < d.only[1] : pos.x * d.s > d.x0) && pos.z > d.z0 && pos.z < d.z1) ?? null : null;
  const s = curOn ? `커튼 ${CUR[curOn.want * 2]} (C)` : ''; if (s != curTx) { curTx = s; $('#curtain').hidden = !s; $('#curtain').textContent = s; }
  for (const d of drapes) { if (d.init && d.o == d.want) continue; d.init = 1; d.o += Math.sign(d.want - d.o) * Math.min(Math.abs(d.want - d.o), dt * .45); const e = .13 + .87 * d.o;
    d.list.forEach(([ax, at, u, dir, l], i) => { wQ.setFromAxisAngle(wY, ax ? -dir * PI / 2 : dir > 0 ? 0 : PI); wM.compose(wP.set(ax ? at : u, d.y + .06, ax ? u : at), wQ, wS.set(l * e, 4.3, 1)); d.im.setMatrixAt(i, wM); }); d.im.instanceMatrix.needsUpdate = true; }
};

/* 사람들 */
const makePerson = col => {
  const g = new T.Group(), M = (q, c, x, y, z) => { const m = new T.Mesh(q, S({ color: c })); m.position.set(x, y, z); g.add(m); return m; };
  M(new T.CapsuleGeometry(.27, .5, 6, 16), col, 0, 1.02, 0);
  M(new T.SphereGeometry(.23, 20, 16), 0xe9bf9c, 0, 1.68, 0);
  M(new T.SphereGeometry(.245, 20, 16), 0x2c2622, 0, 1.75, -.045).scale.set(1, .85, 1);
  // 어깨·엉덩이를 축으로 흔들리는 팔다리
  const limb = (x, y, parts) => { const q = new T.Group(); q.position.set(x, y, 0); for (const [geo, c, px, py, pz] of parts) { const m = new T.Mesh(geo, S({ color: c })); m.position.set(px, py, pz); q.add(m); } g.add(q); return q; };
  const leg = new T.CapsuleGeometry(.105, .46, 4, 12), shoe = new T.SphereGeometry(.12, 14, 10).scale(.9, .6, 1.5), arm = new T.CapsuleGeometry(.08, .42, 4, 12), hand = new T.SphereGeometry(.085, 14, 12);
  const mkLeg = x => limb(x, .72, [[leg, 0x2e3b49, 0, -.32, 0], [shoe, 0x1c2229, 0, -.65, .05]]);
  const mkArm = s => { const q = limb(s * .31, 1.31, [[arm, col, s * .03, -.25, 0], [hand, 0xe9bf9c, s * .03, -.56, .01]]); q.rotation.z = s * .14; return q; };
  g.userData = { l: mkLeg(-.13), r: mkLeg(.13), al: mkArm(-1), ar: mkArm(1) };
  return g;
};
const stride = (g, t, on) => { const a = on ? Math.sin(t * 6) * .6 : 0; g.userData.l.rotation.x = a; g.userData.r.rotation.x = -a; g.userData.al.rotation.x = -a * .8; g.userData.ar.rotation.x = a * .8; };
const folk = [];
{
  const add = (v, f) => { const i = folk.length, g = makePerson([0xffffff, 0x3f6fae, 0xe9edf0, 0x56697b, 0xffffff, 0x8fb3d9][i % 6]); inner.add(g); folk.push({ g, v, f, t: i * 8.7 }); };
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) add(1.2 + i * .1, t => { const p = t % 100; return [s * (25.2 + (i % 3) * .7), p < 50 ? -25 + p : 75 - p]; });
  for (let i = 0; i < 5; i++) add(1.2, t => { const q = 5 + i * .13, a = t / q; return [q * Math.cos(a), 5 + q * Math.sin(a)]; });
  for (let i = 0; i < 3; i++) add(.8, t => { const a = t / 4 + i * 2; return [41.8 + 4 * Math.cos(a), 5.6 + 3.2 * Math.sin(a) * .9, FL[6]]; });
  add(.9, t => { const p = t % 60; return [-27, p < 30 ? 4 + p : 64 - p, FL[6]]; });
  for (let i = 0; i < 2; i++) add(.9, t => { const p = (t + i * 17) % 68; return [p < 34 ? -17 + p : 51 - p, -15 - i * .9, FL[5]]; });
  for (let i = 0; i < 3; i++) add(1.1, t => { const p = t % 60; return [p < 30 ? -15 + p : 45 - p, -10.5 - (i % 2) * .8, F2]; });
  for (let n = 2; n < 6; n++) for (const s of [-1, 1]) add(1 + n * .05, t => { const p = t % 44; const q = p < 22 ? p : 44 - p; return [s * 25.6, -10 + (n == 5 && s > 0 ? q * .65 : q), FL[n]]; });
  for (const s of [-1, 1]) add(1.1, t => { const p = t % 50; return [s * 26, p < 25 ? -3 + p : 47 - p, F2]; });
  for (let i = 0; i < 3; i++) add(1, t => [5.7 * Math.cos(t / 5.7), -22 + 5.7 * Math.sin(t / 5.7)]);
}
/* 보안요원과 안내 직원 */
const staff = [];
{
  const add = (x, z, yaw, guard, i = 0) => {
    const g = makePerson(guard ? 0x1d2733 : 0x2f5f9c), M = (geo, c, px, py, pz) => { const m = new T.Mesh(geo, S({ color: c })); m.position.set(px, py, pz); g.add(m); return m; };
    if (guard) {
      M(new T.CylinderGeometry(.27, .25, .12, 24), 0x141b24, 0, 1.87, 0); M(new T.CylinderGeometry(.2, .26, .1, 24), 0x141b24, 0, 1.96, 0); M(new T.BoxGeometry(.34, .03, .2), 0x0d1218, 0, 1.82, .24); M(new T.BoxGeometry(.07, .07, .02), 0xe0b040, 0, 1.88, .262);
      M(new T.BoxGeometry(.09, .1, .02), 0xe0b040, -.12, 1.22, .255); M(new T.CylinderGeometry(.275, .275, .09, 24), 0x0d1218, 0, .8, 0); M(new T.BoxGeometry(.08, .18, .08), 0x0d1218, .27, .78, .05); M(new T.BoxGeometry(.06, .3, .02), 0x0d1218, 0, 1.14, .268);
    } else { M(new T.BoxGeometry(.12, .16, .02), 0xffffff, .1, 1.18, .262); M(new T.BoxGeometry(.14, .06, .02), 0xd8a05a, 0, 1.4, .23); }
    g.position.set(x, FL[i], z); g.rotation.y = yaw; (ups[i] || inner).add(g); staff.push({ g, yaw, guard });
  };
  for (const [x, z] of [[38, .2], [38, 5.8], [34.2, .4], [42.5, .8], [42.5, 5.2], [50.6, -21.6], [47.8, -21.6], [50.4, -14.3], [48.2, -14.1]]) add(x, z, PI / 2, 1, 9);
  for (const [x, y, z] of [[60.45, -.19, 29.2], [70.3, -.19, 29.2], [65.3, -.15, 29]]) { add(x, z, 0, 1); staff.at(-1).g.position.y = y; }
  for (const s of [-1, 1]) { add(s * 5.6, 23.7, 0, 1); add(s * 12.5, 26.5, 0, 1); add(s * 10.6, 16.6, 0, 1); }
  add(-2.6, 15.4, 0, 1); add(6.3, 15.6, 0, 1); add(-2.4, 12.6, 0, 1); add(2.6, 12.6, 0, 1); add(16, -9.2, PI / 2, 1, 5); add(24.5, -12.2, 0, 1, 5); add(27.5, -12.2, 0, 1, 5); add(20.8, -17, PI / 2, 1, 5); add(23.6, -24, -PI / 2, 1, 5); add(18.5, -12.1, PI / 2, 1, 6); add(18.5, -9.2, PI / 2, 1, 6); add(18.5, -12.1, PI / 2, 1, 7); add(18.5, -9.2, PI / 2, 1, 7); add(-10.3, -8.3, PI / 2, 1, 7);  add(2.6, -12.2, 0, 1, 5); add(-26.6, -11, 0, 1, 5); add(-18.1, -7.15, PI / 2, 0, 7); add(-18.1, -5.85, PI / 2, 0, 7); add(9.6, 5.5, 0, 0); add(11.4, 5.5, 0, 0); add(12.6, -22.9, 0, 1); add(15.4, -22.9, 0, 1);
}
const me = makePerson(0x1b5fc4); me.visible = false; scene.add(me);

/* 낮과 밤 */
const lamps = [[0, 5, 0x9cc6ff], [-41, 18, 0xfff0d6], [-41, -1, 0xfff0d6], [-41, -20, 0xfff0d6], [41, 14, 0xfff0d6], [41, -15, 0xfff0d6], [0, -22, 0xcfe4ff]].map(([x, z, c]) => {
  const l = new T.PointLight(c, 0, 48, 1.4); l.position.set(x, 7, z); scene.add(l); return l;
});
const setNight = n => {
  B.classList.toggle('night', n); $('#night').textContent = n ? '낮' : '밤';
  const U = sky.material.uniforms; U.a.value.set(n ? 0x0a1526 : 0x9cc9ea); U.b.value.set(n ? 0x24384f : 0xeaf3f7);
  scene.fog.color.set(n ? 0x24384f : 0xe4eef0); hemi.intensity = n ? .22 : .62;
  sun.intensity = n ? .3 : 1.75; sun.color.set(n ? 0x9fb8e0 : 0xfff8ee);
  scene.environmentIntensity = n ? .12 : .3; lamps.forEach(l => l.intensity = n ? 130 : 0);
};

/* ---------- 충돌 ---------- */
// 상자마다 높이를 갖고 있어, 지금 서 있는 높이(elev)에서 몸에 닿는 것만 막는다
let elev = 0; const solid = [];
for (const L of AL) for (const k in L) { if (/holo|glow|pc/.test(k)) continue; for (const [x, y, z, w, h, d] of L[k]) solid.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2, y, y + h]); }
for (const b of facade) if (b[4] > 19) solid.push([b[0], b[1], b[4], b[5], b[2], b[3]]); // 정문 양옆 기둥
for (let n = 0; n < 5; n++) for (let i = 0; i < 10; i++) { // 에스컬레이터 난간과 밑면
  const x0 = EX0 + i * EL / 10, x1 = x0 + EL / 10, rise = FL[n + 1] - FL[n], h0 = FL[n] + rise * prof(i / 10), h1 = FL[n] + rise * prof((i + 1) / 10);
  for (const w of ROWS) { const a0 = w.s > 0 ? x0 : EX0 + EX1 - x1, a1 = w.s > 0 ? x1 : EX0 + EX1 - x0;
    for (const k of [-.8, .8]) solid.push([a0, a1, w.z + k - .06, w.z + k + .06, h0 - .2, h1 + .85]);
    solid.push([a0, a1, w.z - .8, w.z + .8, n ? h0 - .8 : Math.max(0, h0 - 1.2), h0 - .1]); }
}
for (const s of [-1, 1]) for (const k of [-1, 1]) solid.push([s * 8 + k * 1.7 - .12, s * 8 + k * 1.7 + .12, 26.9, 29.1, 0, 2.6]);
for (const p of staff) solid.push([p.g.position.x - .25, p.g.position.x + .25, p.g.position.z - .25, p.g.position.z + .25, p.g.position.y, p.g.position.y + 1.8]);
for (const w of WORKERS) solid.push([w.x - .25, w.x + .25, w.z - .25, w.z + .25, w.y, w.y + 1.5]);
solid.push([-23.9, -21.25, -32.98, -30.22, -12, 45], [17.85, 20.5, -28.6, -25.4, 28.6, 45], [19.79, 23.41, -35.71, -32.09, -12, 4.6], [21.3, 23.95, -.2, 2.95, -7, 34], [21.3, 23.95, 3.05, 6.2, -7, 34]);
for (const d of doors) if (d.lock) { const k = /서가/.test(d.lock) ? .82 : .1; d.box = d.ax == 'x' ? [d.c - d.w / 2, d.c + d.w / 2, d.at - .1, d.at + k, d.y, d.y + 2.9] : [d.at - .1, d.at + k, d.c - d.w / 2, d.c + d.w / 2, d.y, d.y + 2.9]; solid.push(d.box); }
solid.push(...ANX, ...XS, ...vipShut.map(m => m.userData.box)); secret.box = [-19, -18, -22.2, -19.8, FL[7], FL[7] + 2.6]; solid.push(secret.box);
const body = FL.map((y, i) => solid.filter(b => b[5] > y + .3 && b[4] < (i == 8 ? -9 : i == 9 ? -2 : FL[i + 1] < 0 ? 45 : FL[i + 1]) + 1.7 && b[5] - b[4] > .04));
const at = e => { if (e < -9) return 8; if (e < -3) return 9; let i = 7; while (i && FL[i] > e + .25) i--; return i; };
const inCar = (o, x, z, q) => { const c = Math.cos(o.h), s = Math.sin(o.h), dx = x - o.x, dz = z - o.z; return Math.abs(dx * c - dz * s) < .95 + q && Math.abs(dx * s + dz * c) < 2.4 + q; };
const hit = (x, z, q, e = elev) => body[at(e)].some(b => x > b[0] - q && x < b[1] + q && z > b[2] - q && z < b[3] + q && b[4] < e + 1.65 && b[5] > e + .55 && (!b.car || inCar(b.car, x, z, q)));
const slabAt = (i, x, z) => {
  if (i == 7 || i == 6) { const in7 = (Math.abs(x) < 24 && z > -29.2 && z < -8.6) || (Math.abs(x) < 18.5 && z > -8.7 && z < 19) || (x > -24 && x < -19.3 && z > -33 && z < -29); if (in7 || i == 7) return in7; } // 7·8층
  if (i == 6) { // 옥상: 기계실과 기둥을 피해 걷는다
    const b = Math.abs(x), [X, z0, z1] = wingOf(5, x); if (b > X - .4 || z < z0 + .4 || z > z1 - .4) return false;
    if (x > 0 ? x > 27.7 && x < 46.3 && z > -32.4 && z < -3.6 : x < -29 && x > -42.2 && z > -22.4 && z < 4.4) return false;
    return b > 25.5 || (x > 0 ? b > 23.9 && z > .1 && z < 5.9 : b > 24 && z > -.8 && z < 1.6) || (x < 0 && z > 26.3 && b > 24.4);
  }
  if (z > -8.1 && z < -4.1 && ((x > 4.1 && x < 8.1) || (x > 18.4 && x < 21.1))) return true;  // 에스컬레이터 승강장
  if (i == 1 && z < -8 && z > -35.4) return true;
  const [X1, z0, z1] = wingOf(i, x < 0 ? -1 : 1), a = Math.abs(x);
  return a >= 24 ? a < X1 - .4 && z > z0 + .4 && z < z1 - .4 : z < -8 && z > (i == 1 ? -35.4 : -29.2);
};
const floors = (x, z) => {
  if (elev < -9 && inR(x, z, TUN)) return [FL[8]];
  if (BAY(x, z, elev)) return [-6.4];
  if (garden(x, z, elev)) return [FL[1]];
  if (elev < 3 && elev > -9 && z < 38.2 && z > -22.6 && x < 71 && (x > 53.9 || x > 52.3 && z < -13.6 && elev < -5)) return [annY(x, z)];
  if ((Math.abs(x) > 56.5 || z < -49) && elev < .5) return [-1.58];
  if (z > 32.6 && elev < 3) return [Math.max(-1.48, -(z - 32.6) * .6)];
  const a = [0]; if (z < -38 && z > -42 && x > -31.8 && x < 35.8 && elev < -9) a.push(FL[8]); if (Math.abs(x) < 53.2 && z > -38.2 && z < 24.5) { a.push(FL[8]); if (z > -27.8 && Math.abs(x) < 52.6) a.push(FL[9]); } // 지하 벙커
  if (x > -24.05 && x < -19.1 && z > -7.8 && z < 1.8) for (let n = 0; n < 7; n++) { // 비상계단
    const r = ((FL[n + 1] ?? 0) - FL[n]) / 2, u = (-1.2 - z) / 4.8;
    if (z > -1.2) { if (n) a.push(FL[n]); } else if (n < 6) a.push(z < -6 ? FL[n] + r : x > -21.45 ? FL[n] + r * u : FL[n] + r + r * (1 - u));
  }
  for (let n = 0; n < 5; n++) { const h = onEsc(x, z, n); if (h != null) a.push(h); }
  for (let i = 1; i < 8; i++) if (slabAt(i, x, z)) a.push(FL[i]);
  return a;
};
// 지금 높이에서 한 걸음에 닿는 바닥. 없으면 null
const ground = (x, z, e = elev) => { let g = null; for (const y of floors(x, z)) if (Math.abs(y - e) < .75 && (g == null || y > g)) g = y; return g; };
const free = (x, z, q = .32, e = elev) => ground(x, z, e) != null && !hit(x, z, q, e) && (e > 9 || e < -4 || e < 3 && inAnx(x, z) || garden(x, z, e) || e < -1.2 && outOK(x, z) ? true : z < 27.3 ? Math.abs(x) < 53.3 && z > -35.4 : z < 32.4 ? Math.abs(x) < 18.5 : Math.abs(x) < 11.5 && z < 98)
  && (e > 2 || e < -4 || (Math.hypot(x, z - 5) > 4.9 && Math.hypot(x, z + 22) > 3.3));

/* ---------- 카메라 ---------- */
const cam = new T.PerspectiveCamera(36, 1, .1, 1400), oc = new OrbitControls(cam, R.domElement);
oc.enableDamping = !calm; oc.dampingFactor = .07; oc.maxPolarAngle = 1.49; oc.minDistance = 12; oc.maxDistance = 420; oc.autoRotateSpeed = .6;
const fit = () => Math.max(1, 1.6 / (innerWidth / innerHeight));
let tw = null, view = 'overview', open = 0, goal = 0, walk = false, third = false, yaw = 0, pitch = 0, vy = 0, air = 0, sel = null, dest = null, time = 0;
let floor = 1, ride = null; const PY = f => f > 8 ? 0 : FL[f - 1]; // 지하 1층은 지상으로 꺼내어 보여 준다
const pos = V(0, 0, 31);
const target = () => {
  const o = goal, t = view == 'top' ? V(0, 0, 0) : V(0, o ? 2 : 22, 0), y = o ? 70 : 24;
  const p = { overview: o ? V(54, 84, 115) : V(-108, 52, 162), front: V(0, y, o ? 145 : 185), back: V(0, y, o ? -145 : -185), left: V(o ? -150 : -175, y, 0), right: V(o ? 150 : 175, y, 0), top: V(0, o ? 180 : 225, .5) }[view];
  const up = o ? PY(floor) : 0; p.y += up; t.y += up; return [p.sub(t).multiplyScalar(fit() * (o ? 1 : 1.08)).add(t), t];
};
const setAuto = on => { oc.autoRotate = on; $('#auto').setAttribute('aria-pressed', on); };
const fly = (p, t) => { setAuto(false); if (calm) { cam.position.copy(p); oc.target.copy(t); } else tw = { a: cam.position.clone(), b: oc.target.clone(), p, t, k: 0 }; };
const where = s => $('#where').textContent = s, tip = s => $('#tip').textContent = s;
const goView = v => { view = v; document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view == v)); fly(...target()); };

const showList = n => { SP.forEach(s => s.li.hidden = s.f != n); [...$('#floors').children].forEach((b, i) => b.classList.toggle('on', i + 1 == n)); };
function setFloor(n) { floor = n; showList(n); setCast(n - 1); dirty(); }
for (let n = 1; n <= 10; n++) {
  const b = document.createElement('button'); b.textContent = n == 10 ? 'B1' : n == 9 ? 'B2' : FN(n); if (n == 9) b.style.order = 1;
  b.onclick = () => { if (walk) return showList(n); choose(null); setFloor(n); where(floorName(n)); goView(view); };
  $('#floors').append(b);
}
function choose(s) {
  sel = s; if (s && !walk) setFloor(s.f);
  for (const o of SP) { o.pin.classList.toggle('on', o == s); o.li.classList.toggle('on', o == s); }
  $('#card').hidden = !s;
  if (!s) return where(goal ? floorName(floor) : '외관');
  where(s.n); $('#card h2').textContent = s.n; $('#card p').textContent = s.d;
  $('#card ul').replaceChildren(...s.t.map(t => Object.assign(document.createElement('li'), { textContent: t })));
}
function setOpen(v) {
  if (v != goal && !walk) FX.whoosh(v);
  goal = v; if (calm) open = v; if (!v) setFloor(1);
  B.classList.toggle('opened', !!v); $('#open').textContent = v ? '건물 닫기' : '건물 열기';
  choose(null); tip(v ? '공간 이름을 눌러 보세요' : '끌어서 회전, 휠로 확대'); dirty();
}
for (const s of SP) for (const [k, q] of [['pin', '#pins'], ['li', '#spaces']]) {
  const b = s[k] = document.createElement('button'); b.textContent = s.n;
  b.onclick = () => { if (walk) return enter(s); choose(s); const y = PY(s.f); fly(V(s.x * .95, y + 34 * fit(), s.z + 36 * fit()), V(s.x, y, s.z)); };
  $(q).append(b);
}
function enter(s) {
  drive = false; $('#getoff').hidden = true; if (cg.carry) cg.carry = false;
  const was = walk; walk = true; tw = null; dest = null;
  setOpen(1); open = 1; B.classList.add('walking'); oc.enabled = false;
  ride = null; elev = s.f > 1 ? FL[s.f - 1] : s.sx > 54 ? -1.58 : s.sz > 32.6 ? Math.max(-1.48, -(s.sz - 32.6) * .6) : 0; pos.set(s.sx, elev, s.sz); yaw = s.yaw; pitch = 0; vy = air = 0;
  find: for (let q = 0; q < 14; q += .4) for (let a = 0; a < 6.28; a += .35) {
    const x = s.sx + q * Math.cos(a), z = s.sz + q * Math.sin(a);
    if (free(x, z, .5)) { elev = ground(x, z); pos.set(x, elev, z); break find; }
  }
  if (!was) { cam.fov = 66; cam.updateProjectionMatrix(); }
  SP.forEach(o => o.li.classList.toggle('on', o.n == s.n)); where(s.n); setFloor(lvl(elev) + 1);
  tip(B.classList.contains('touch') ? '왼쪽 원으로 걷고, 화면을 끌어 둘러보세요' : 'WASD·방향키 걷기, 드래그 둘러보기, 바닥 클릭 이동, V 시점 전환');
  R.domElement.focus(); dirty();
}
function leave() {
  if (cg.busy) return; drive = false; jeep.v = 0; $('#getoff').hidden = true;
  walk = false; $('#pc').hidden = true; setFloor(lvl(elev) + 1); keys.clear(); me.visible = false; B.classList.remove('walking'); oc.enabled = true; ride = null;
  cam.fov = 36; cam.updateProjectionMatrix(); setOpen(1); view = 'overview';
  const [p, t] = target(); cam.position.copy(p); oc.target.copy(t); goView('overview');
}
const toggle3 = () => { third = !third; $('#cam3').textContent = third ? '1인칭으로' : '3인칭으로'; };
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { choose(null); goView(b.dataset.view); });
$('#open').onclick = () => { setOpen(goal ? 0 : 1); goView('overview'); };
$('#walk').onclick = () => enter(sel || SP[7]);
$('#go').onclick = () => enter(sel);
$('#cardx').onclick = () => choose(null);
$('#exit').onclick = leave;
$('#cam3').onclick = () => { toggle3(); R.domElement.focus(); };
$('#night').onclick = () => setNight(!B.classList.contains('night'));
$('#auto').onclick = () => { tw = null; setAuto(!oc.autoRotate); };
$('#enter').onclick = () => { B.classList.remove('intro'); $('#intro').inert = true; setOpen(0); const [p, t] = target(); cam.position.copy(p).multiplyScalar(1.5); fly(p, t); };

/* ---------- 입력 ---------- */
const keys = new Set(), map = { ArrowUp: 'KeyW', ArrowDown: 'KeyS', ArrowLeft: 'KeyA', ArrowRight: 'KeyD', ShiftRight: 'ShiftLeft' };
addEventListener('keydown', e => {
  if (!$('#pc').hidden) { if (e.code == 'Escape') closePc(); return; }
  if (!walk) return; const k = map[e.code] || e.code;
  if (e.target.tagName == 'BUTTON' && k == 'Space') return;
  if (k == 'Escape') return leave();
  if (k == 'KeyF' && drive) return getOff();
  if (k == 'KeyM' && !e.repeat) return setMute(!isMuted());
  if (k == 'KeyC' && !e.repeat) return nextCurtain();
  if (k == 'KeyE' && act) return e.repeat ? 0 : act.fn();
  if (k == 'KeyV') { if (!e.repeat) toggle3(); return; }
  if (k == 'Space') { if (air == 0) { vy = 4.2; FX.jump(); } e.preventDefault(); }
  if (/^Key[WASD]$|Shift/.test(k)) { keys.add(k); if (k != 'ShiftLeft') dest = null; e.preventDefault(); }
});
addEventListener('keyup', e => keys.delete(map[e.code] || e.code));
addEventListener('blur', () => keys.clear());
const el = R.domElement, ray = new T.Raycaster(); let dr = null;
el.addEventListener('pointerdown', e => {
  tw = null; B.classList.toggle('touch', e.pointerType == 'touch'); if (!walk) return;
  dr = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0 }; el.setPointerCapture(e.pointerId);
});
el.addEventListener('pointermove', e => {
  if (!walk || dr?.id != e.pointerId) return;
  const dx = e.clientX - dr.x, dy = e.clientY - dr.y; dr.x = e.clientX; dr.y = e.clientY; dr.m += Math.abs(dx) + Math.abs(dy);
  yaw -= dx * .004; pitch = Math.max(-1.1, Math.min(1.1, pitch - dy * .004));
});
el.addEventListener('pointerup', e => {
  if (walk && dr && dr.m < 6) {
    const ci = cctvPick(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); if (ci >= 0) { cctvSet(ci); dr = null; return; }
    ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam);
    const p = V(); if (ray.ray.intersectPlane(new T.Plane(V(0, 1, 0), -elev), p) && p.distanceTo(pos) < 40) dest = p;
  }
  dr = null;
});
el.addEventListener('pointercancel', () => dr = null);
el.addEventListener('wheel', () => tw = null, { passive: true });
const joy = $('#joy'), knob = $('#joy i'), jv = { x: 0, y: 0 };
const joyMove = e => {
  const r = joy.getBoundingClientRect(), x = (e.clientX - r.left - 60) / 44, y = (e.clientY - r.top - 60) / 44, l = Math.max(1, Math.hypot(x, y));
  jv.x = x / l; jv.y = y / l; knob.style.transform = `translate(${jv.x * 36}px,${jv.y * 36}px)`; dest = null;
};
joy.onpointerdown = e => { joy.setPointerCapture(e.pointerId); joyMove(e); };
joy.onpointermove = e => { if (joy.hasPointerCapture(e.pointerId)) joyMove(e); };
joy.onpointerup = joy.onpointercancel = () => { jv.x = jv.y = 0; knob.style.transform = ''; };
if (matchMedia('(pointer:coarse)').matches) B.classList.add('touch');

/* ---------- 미니맵 ---------- */
const mc = $('#map'), mx = mc.getContext('2d'), mp = (x, z) => [(x + 56) / 112 * 340, (z + 37) / 74 * 216], walls = FL.map(y => solid.filter(b => b[5] - b[4] > 4 && Math.abs(b[4] - y) < .6 && !(y == 0 && b[0] > 11 && b[1] < 24 && b[2] < -32.5 && b[3] > -35.7) && !(y > 30 && b[1] < -19.1 && b[3] < -8)));
const drawMap = () => {
  const n = B.classList.contains('night'), hi = n ? '#5a9bff' : '#1b5fc4';
  mx.clearRect(0, 0, 340, 216); mx.fillStyle = n ? '#a9bccd' : '#51626f';
  for (const b of walls[walk ? lvl(elev) : floor - 1]) { const [x, y] = mp(b[0], b[2]), [u, v] = mp(b[1], b[3]); mx.fillRect(x, y, Math.max(1.6, u - x), Math.max(1.6, v - y)); }
  mx.strokeStyle = mx.fillStyle; mx.lineWidth = 3; { const i = walk ? lvl(elev) : floor - 1; for (const [a, b, c, d] of i > 6 ? [] : i < 2 ? [[-54, -36, 54, 28]] : [[-wingOf(i, -1)[0], ...wingOf(i, -1).slice(1), -24], [24, ...wingOf(i, 1).slice(1), wingOf(i, 1)[0]]].map(([p, q, w, e]) => [p, q, e, w])) { const [x, y] = mp(a, b), [u, v] = mp(c, d); mx.strokeRect(x, y, u - x, v - y); } }
  mx.fillStyle = hi;
  if (sel && !walk) { const [x, y] = mp(sel.x, sel.z); mx.beginPath(); mx.arc(x, y, 9, 0, 7); mx.fill(); }
  if (walk) {
    const [x, y] = mp(pos.x, Math.min(34, pos.z)); mx.save(); mx.translate(x, y); mx.rotate(-yaw);
    mx.beginPath(); mx.moveTo(0, -15); mx.lineTo(10, 10); mx.lineTo(0, 5); mx.lineTo(-10, 10); mx.fill(); mx.restore();
  }
};
mc.onclick = e => {
  const r = mc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 112 - 56, z = (e.clientY - r.top) / r.height * 74 - 37;
  const lv = walk ? lvl(elev) + 1 : floor, s = SP.filter(o => o.f == lv).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0];
  if (!s) return;
  enter({ ...s, sx: x, sz: z, yaw: walk ? yaw : 0 });
};

/* ---------- 루프 ---------- */
const comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }));
comp.addPass(new RenderPass(scene, cam));
const ao = new GTAOPass(scene, cam, 4, 4);
ao.updateGtaoMaterial({ radius: .9, distanceExponent: 1, thickness: 1, scale: 1, samples: 16 });
comp.addPass(ao); comp.addPass(new OutputPass());
const size = () => { R.setSize(innerWidth, innerHeight); comp.setPixelRatio(R.getPixelRatio()); comp.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; scene.fog.near = cam.aspect < 1 ? 480 : 240; scene.fog.far = cam.aspect < 1 ? 1000 : 640; cam.updateProjectionMatrix(); };
addEventListener('resize', size); size();
const ck = new T.Clock(), v = V(); let frames = 0, slow = 0;
const near = (d, x, z, y) => { if (Math.abs(y - d.y) > 2) return false; const along = d.ax == 'x' ? x - d.c : z - d.c, across = d.ax == 'x' ? z - d.at : x - d.at; return Math.abs(along) < d.w / 2 + 1 && Math.abs(across) < 3; };

const near2 = () => { if (!walk || ride) return null; const i = lvl(elev); return Math.abs(elev - FL[i]) < .1 ? lifts.find(l => l.stops.includes(i) && !(l.lab && !i && pos.z > -31.9) && Math.hypot(pos.x - l.cx - (i ? 1 : -1) * (2.3 + 1.3 * (l.k - 1)), pos.z - l.z) < 2.6) : null; };
let liftOn = null;
const liftUI = () => { const n = near2(), l = n && n.called && n.o > .9 ? n : null; if (l == liftOn) return; liftOn = l; $('#lift').hidden = !l; if (l) [...$('#lift').querySelectorAll('button')].forEach((b, i) => { b.disabled = i == lvl(elev); b.hidden = !l.stops.includes(i); if (i == 6) b.textContent = l.ex ? 7 : 'R'; }); if (l) $('#lift b').textContent = l.vip ? '회장 전용 엘리베이터' : l.lab ? '연구원 전용 엘리베이터' : l.ex ? '임원 전용 엘리베이터' : '엘리베이터'; };
for (let n = 1; n <= 10; n++) { const b = document.createElement('button'); b.textContent = n == 10 ? 'B1' : n == 9 ? 'B2' : n == 7 ? 'R' : n; b.setAttribute('aria-label', FN(n) + '으로'); b.onclick = () => goLift(n - 1); $('#lift div').append(b); }
function goLift(to) { const l = near2(); if (!l || to == lvl(elev)) return; ride = { l, to, from: lvl(elev), st: 0, open: 0 }; dest = null; keys.clear(); R.domElement.focus(); }
function stepRide(dt) {
  const { l, to, from } = ride, move = x => { const d = Math.hypot(x - pos.x, l.z - pos.z), q = 1.9 * dt; if (d < q) { pos.x = x; pos.z = l.z; return true; } pos.x += (x - pos.x) / d * q; pos.z += (l.z - pos.z) / d * q; return false; };
  const car = i => liftGo(l, i, dt);
  if (ride.st == 0) { // 한 걸음 물러나 문을 보고 기다린다
    const K = 1.3 * (l.k - 1), back = move(l.cx + (from ? l.vip ? 2.4 : 3.3 + K : -3.3 - K)); let a = (from ? PI / 2 : -PI / 2) - yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); yaw += a * Math.min(1, dt * 4); pitch *= 1 - Math.min(1, dt * 3);
    const here = Math.abs(l.y - FL[from]) < .03 || (l.o == 0 && car(from)); if (here && back && Math.abs(a) < .1) { ride.st = 1; ding(); } }
  else if (ride.st == 1) { ride.open = 1; if (l.o == 1) ride.st = 2; }
  else if (ride.st == 2) { if (move(l.cx)) ride.st = 3; }
  else if (ride.st == 3) { ride.open = 0; let a = (to ? -PI / 2 : PI / 2) - yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); yaw += a * Math.min(1, dt * 4); if (l.o == 0) ride.st = 4; }
  else if (ride.st == 4) { if (car(to)) { ride.st = 5; ding(); } elev = l.y; }
  else if (ride.st == 5) { ride.open = 1; if (l.o == 1) ride.st = 6; }
  else if (move(l.cx + (to ? 2.6 + 1.3 * (l.k - 1) : -2.6 - 1.3 * (l.k - 1)))) { elev = FL[to]; ride = null; l.called = 0; const n = lvl(elev) + 1; setFloor(n); where(floorName(n)); SP.forEach(o => o.li.classList.remove('on')); }
  if (ride) { setCast(lvl(elev)); tip(ride.st == 0 ? '엘리베이터를 기다리는 중' : (to == 6 && !l.vip && !l.ex ? '옥상' : FN(to + 1)) + '으로 갑니다'); } else tip((to == 6 && !l.vip && !l.ex ? '옥상' : FN(to + 1)) + '에 도착했습니다');
}
// 회장실 책장
let escV = 0, act = null; const push = () => { secret.want = 1; FX.book(1); };
$('#secret').onclick = () => act?.fn();
const beep = fs => FX.beep(fs);
const LOCK = { '임원 구역': ['신원 확인 받기 (E)', '신원이 확인되었습니다. 들어가셔도 됩니다', () => lvl(elev) == 5 ? pos.z < -13 : pos.x < 17.6], '출입 통제': ['인터폰으로 출입 요청 (E)', '비서가 출입을 허가했습니다', () => pos.x < -10.9], '회장실': ['비서에게 출입 요청 (E)', '비서가 문을 열어 주었습니다', () => pos.z < -12.8], '연구 서가': ['책장 살펴보기 (E)', '책장이 열립니다', () => pos.z < -31.8] };
const tryLock = d => { const k = LOCK[d.lock]; if (k) { const inside = k[2](); beep([880, 1320]); d.unlocked = 1; tip(inside ? '문이 열렸습니다' : k[1]); } else if (d.lock == 501) { beep([1200, 1500, 1800]); d.unlocked = 1; tip('501호 도어록이 열렸습니다'); } else { beep([300, 300]); tip(d.lock + '호는 다른 연구원의 방이라 잠겨 있습니다'); } };
function stepSecret(dt) {
  const d = walk && !ride && lvl(elev) == 7 ? Math.hypot(pos.x + 18.4, pos.z + 21) : 99, inS = d < 99 && pos.x < -19.2 && pos.x > -24.2 && pos.z < -8.5;
  if (secret.want && d > 8 && !inS) secret.want = 0;
  secret.o += Math.sign(secret.want - secret.o) * Math.min(Math.abs(secret.want - secret.o), dt * .7); const e = secret.o * secret.o * (3 - 2 * secret.o);
  secret.g.rotation.y = PI / 2 + e * 1.75; secret.box[4] = secret.o > .6 ? -99 : FL[7]; secret.box[5] = secret.o > .6 ? -98 : FL[7] + 2.6;
  const lk = walk && !ride ? doors.find(q => /서가/.test(q.lock) && !q.unlocked && Math.abs(elev - q.y) < .2 && (q.ax == 'x' ? Math.hypot(pos.x - q.c, pos.z - q.at) : Math.hypot(pos.x - q.at, pos.z - q.c)) < 1.7) : null, cq = cargoAct() ?? liftAct() ?? cctvAct(), id = cq ? cq.id : d < (inS ? 3 : 1.7) && (inS || pos.x > -18.5) && !secret.want && !ride ? 'book' : lk?.lock ?? (walk && !ride && (pcNear = SCR.find(s => { const x = s.x - pos.x, z = s.z - pos.z, q = Math.hypot(x, z); return s.y - elev > .3 && s.y - elev < 1.6 && q < 2.3 && -x * Math.sin(yaw) - z * Math.cos(yaw) > q * .8; })) ? 'pc' : false ? 'cur' : null);
  if (id != (act?.id ?? null)) { act = id == null ? null : cq ? cq : id == 'book' ? { id, text: inS ? '책장 문 열고 나가기 (E)' : '책장 살펴보기 (E)', fn: push } : id == 'cur' ? { id, text: '커튼 버튼 누르기 (E)', fn: nextCurtain } : id == 'pc' ? { id, text: '컴퓨터 사용 (E)', fn: openPc } : { id, text: LOCK[id] ? (LOCK[id][2]() ? '문 열기 (E)' : LOCK[id][0]) : id + '호 도어록 열기 (E)', fn: () => tryLock(lk) }; $('#secret').hidden = !act; if (act) $('#secret').textContent = act.text; }
  if (inS != !!secret.in) { secret.in = inS; where(inS ? '비밀공간' : '회장실'); if (inS) tip('아무도 모르는 회장의 비밀공간입니다'); }
}
function stepWalk(dt) {
  if (drive) return stepDrive(dt);
  if (cg.busy && cg.carry) { pos.y = elev; me.visible = third; view3(dt, false); return; }
  if (ride) { stepRide(dt); pos.y = elev; me.visible = third; view3(dt, false); return; }
  const f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - jv.y, s = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + jv.x;
  const sp = (keys.has('ShiftLeft') ? 10 : 5.4) * dt; let dx = 0, dz = 0;
  if (f || s) {
    const h = Math.hypot(f, s), l = sp * Math.min(1, h) / h;
    dx = (-Math.sin(yaw) * f + Math.cos(yaw) * s) * l; dz = (-Math.cos(yaw) * f - Math.sin(yaw) * s) * l;
  } else if (dest) {
    const q = Math.hypot(dest.x - pos.x, dest.z - pos.z);
    if (q < .2) dest = null; else { dx = (dest.x - pos.x) / q * Math.min(q, sp); dz = (dest.z - pos.z) / q * Math.min(q, sp); }
  }
  const moving = !!(dx || dz);
  const px0 = pos.x, pz0 = pos.z;
  if (moving && !free(pos.x, pos.z)) out: for (let q = .2; q < 4; q += .2) for (let i = 0; i < 16; i++) { const x = pos.x + Math.cos(i * PI / 8) * q, z = pos.z + Math.sin(i * PI / 8) * q; if (free(x, z)) { pos.x = x; pos.z = z; elev = ground(x, z); break out; } } // 어딘가에 끼었으면 빼낸다
  if (moving) {
    const x0 = pos.x, z0 = pos.z;
    const was = lvl(elev);
    if (free(pos.x + dx, pos.z)) { pos.x += dx; elev = ground(pos.x, pos.z); }
    if (free(pos.x, pos.z + dz)) { pos.z += dz; elev = ground(pos.x, pos.z); }
    if (was != lvl(elev)) newFloor();
    if (dest && Math.hypot(pos.x - x0, pos.z - z0) < sp * .15) dest = null;
  }
  if (moving && air == 0) footstep(Math.hypot(pos.x - px0, pos.z - pz0));
  // 에스컬레이터가 실어 나른다
  let on = 0;
  if (air == 0) for (let n = 0; n < 5; n++) { const h = onEsc(pos.x, pos.z, n); if (h != null && Math.abs(h - elev) < .08 && (elev > FL[n] + .01 || Math.abs(pos.x - (EX0 + EX1) / 2) < EL / 2 - .1)) { const w = ROWS[pos.z < -6 ? 0 : 1]; on = (isUp(n, w) ? 1 : -1) * w.s * 1.6; break; } }
  escV += (on - escV) * Math.min(1, dt * (on ? 5 : 3.5)); // 탈 때 서서히, 내릴 때 미끄러지듯
  if (Math.abs(escV) > .05 && (on || slabAt(lvl(elev), pos.x, pos.z) || elev < .2)) { const d = escV * dt, was = lvl(elev); if (free(pos.x + d, pos.z)) { pos.x += d; elev = ground(pos.x, pos.z); } if (was != lvl(elev)) newFloor(); }
  vy -= 12 * dt; air += vy * dt; if (air <= 0) { if (vy < -2) FX.land(); air = 0; vy = 0; }
  setCast(lvl(elev)); pos.y = elev + air;
  me.visible = third; view3(dt, moving, dx, dz);
}
const newFloor = () => { const n = lvl(elev) + 1; where(floorName(n)); floor = n; showList(n); SP.forEach(o => o.li.classList.remove('on')); };
function view3(dt, moving, dx, dz) {
  if (!third) { cam.position.set(pos.x, pos.y + 1.62, pos.z); cam.rotation.set(pitch, yaw, 0, 'YXZ'); return; }
  me.position.copy(pos); if (moving) me.rotation.y = Math.atan2(dx, dz); stride(me, time * 1.6, moving);
  const a = pitch * .6, c = Math.cos(a); let q = 4.6;
  while (q > .8 && hit(pos.x + Math.sin(yaw) * q * c, pos.z + Math.cos(yaw) * q * c, .15)) q -= .25;
  cam.position.set(pos.x + Math.sin(yaw) * q * c, Math.max(pos.y + .4, Math.min(elev + 4.3, pos.y + 2.1 - Math.sin(a) * q)), pos.z + Math.cos(yaw) * q * c);
  cam.lookAt(pos.x, pos.y + 1.5, pos.z);
}
let topWalk = null;
/* ---------- 효과음 ---------- */
const setMute = m => { mute(m); $('#mute').textContent = m ? '소리 켜기' : '소리 끄기'; $('#mute').setAttribute('aria-pressed', m); };
$('#mute').onclick = () => { setMute(!isMuted()); R.domElement.focus(); }; setMute(isMuted());
document.addEventListener('click', e => { if (e.target.closest('button')) FX.click(); });
const outdoor = () => elev > -2 && elev < 4 ? pos.z > 28.2 || Math.abs(pos.x) > 54 || pos.z < -36.2 : lvl(elev) == 6 && (Math.abs(pos.x) > 24.4 || pos.z > 20);
const surface = () => { const i = lvl(elev); if (Math.abs(elev - FL[i]) > .12) return 'metal'; if (outdoor()) return i == 6 && pos.x < 0 ? 'grass' : 'stone'; if (i == 9) return 'stone'; if (i == 8) return pos.x < .4 ? 'stone' : 'tile'; if (i > 5) return 'carpet'; return i == 4 && pos.x < -28 && pos.z > -4 ? 'grass' : 'tile'; };
let walked = 0; const footstep = d => { const run = keys.has('ShiftLeft'); walked += d; if (walked > (run ? 2.9 : 2)) { walked = 0; FX.step(surface(), run); } };
let gateZ = 0, gateX = 0, birdT = 3, keyT = 0, secO = 0;
const runSound = dt => {
  if (B.classList.contains('intro')) return;
  const dist = (x, y, z) => walk ? Math.hypot(x - pos.x, (y - elev) * 3, z - pos.z) : 999, fall = d => d > 16 ? 0 : 1 / (1 + d * d / 16);
  for (const d of doors) { // 문이 움직이기 시작하거나 닫힐 때
    const p = d.sO ?? d.o; d.sO = d.o; if (p == d.o) continue; const v = fall(d.ax == 'x' ? dist(d.c, d.y, d.at) : dist(d.at, d.y, d.c)); if (!v) continue;
    const bk = /서가/.test(d.lock); if (d.pivot) { if (p == 0) bk ? FX.book(v) : FX.open(v); else if (d.o == 0) bk ? FX.shut(v) : d.fire ? FX.fire(v) : FX.shut(v); } else if (p == 0 || p == 1) FX.slide(v);
  }
  if (secO > 0 && secret.o == 0) FX.shut(1); secO = secret.o;
  let hum = 0; for (const l of lifts) { const v = ride?.l == l ? 1 : fall(dist(l.cx, l.y, l.z)), p = l.sO ?? l.o; l.sO = l.o; if (p != l.o && (p == 0 || p == 1) && v) FX.slide(v); hum = Math.max(hum, v * Math.min(1, Math.abs(l.v) / 4)); }
  let cloth = 0; for (const d of drapes) { if (d.sO != null && d.sO != d.o && d == curOn) cloth = .035; d.sO = d.o; }
  level('lift', Math.max(hum, cg.busy ? .8 : 0) * .16); level('car', drive ? .02 + Math.abs(jeep.v) * .003 : 0); level('cloth', cloth);
  const i = lvl(elev), out = !walk || outdoor(), inG = walk && i == 4 && pos.x < -28 && pos.z > -4, night = B.classList.contains('night');
  level('wind', !walk ? .035 : out ? i == 6 ? .07 : .045 : 0); level('room', walk && !out ? i > 7 ? .12 : .07 : 0);
  level('lab', walk && i == 8 && pos.x > .4 ? .035 : 0); level('server', walk && i == 5 && pos.x < -24 && pos.z < -4 ? .05 : walk && i == 5 && pos.z < -13 ? .015 : 0);
  let es = 0; if (walk) for (const s of escStep) es = Math.max(es, fall(Math.hypot(pos.x - (EX0 + EX1) / 2, (elev - FL[s.n] - s.rise / 2) * 1.2, pos.z - s.w.z) * .8)); level('esc', es * .07);
  level('water', walk && i == 6 ? fall(dist(41.8, FL[6], 5.6)) * .06 : inG ? fall(dist(-44.5, FL[4], 24.5)) * .03 : 0);
  if (walk && i == 0 && Math.abs(pos.x) < 2 && (gateZ - 14.5) * (pos.z - 14.5) < 0 && Math.abs(gateZ - pos.z) < 1) FX.gate(); gateZ = pos.z; if (walk && i == 9 && Math.abs(pos.z - 3) < 2 && (gateX - 36.4) * (pos.x - 36.4) < 0) FX.gate(); gateX = pos.x;
  if ((birdT -= dt) < 0) { birdT = 2 + Math.random() * 5; if (out || inG) night ? FX.cricket() : FX.bird(); }
  if (walk && (keyT -= dt) < 0) { keyT = .07 + Math.random() * .25; if (Math.random() < .12) keyT = 1.2; let n = 99; for (const w of WORKERS) if (w.k == 'sit') n = Math.min(n, dist(w.x, w.y, w.z)); if (n < 7) FX.key(fall(n)); }
};
/* 지하 1층 내려다보기: 지상층을 숨기고 지하를 지면 높이로 올리며 천장을 걷어 낸다 */
const unders = { 9: ups[8], 10: ups[9] }, roofs = { 9: [], 10: [] }; let peek = 0, seen = new Map();
for (const f in unders) unders[f].traverse(q => { if (!q.isInstancedMesh) return; const a = new T.Matrix4(), p = new T.Vector3(), s = new T.Vector3(), r = new T.Quaternion(); for (let i = 0; i < q.count; i++) { q.getMatrixAt(i, a); a.decompose(p, r, s); if (p.y - s.y / 2 > FL[f - 1] + 4.3 && (s.y < .5 || s.y > 5) || s.y > 6) roofs[f].push([q, i, a.clone()]); } });
function runPeek() {
  const on = !walk && floor > 8 ? floor : 0;
  if (on != peek) {
    const z = new T.Matrix4().makeScale(0, 0, 0), set = (f, hide) => { for (const [q, i, a] of roofs[f]) { q.setMatrixAt(i, hide ? z : a); q.instanceMatrix.needsUpdate = true; } unders[f].position.y = hide ? .05 - FL[f - 1] : 0; };
    if (peek) set(peek, false); if (on) set(on, true);
    if (on && !peek) seen = new Map([...inner.children, ...lay].filter(g => !ups.includes(g) && !lay.includes(g)).map(g => [g, g.visible]));
    if (!on) { seen.forEach((s, g) => g.visible = s); ups.forEach(g => g && (g.visible = true)); lay.forEach(g => g.visible = true); } peek = on; dirty();
  }
  if (on) { for (const g of inner.children) g.visible = false; for (const g of [...lay, ...ups, top, f8, crown]) if (g) g.visible = false; unders[on].visible = true; }
}
/* 차량 승강기와 회장 차량: 지하 2층 회장 주차장에서 지하 1층 구석의 전용 구역으로 올라온다 */
const CX = 66.3, CZ = -29, TOP = -6.39, cg = { y: FL[8], to: FL[8], busy: false, carry: false, u: 0 }, limo = new T.Group(), jeep = { g: new T.Object3D(), h: PI, v: 0 };
const plat = new T.Group(), hatch = [-1, 1].map(() => new T.Mesh(BOX, S({ color: 0x6a7178 }))), pit = new T.Mesh(BOX, new T.MeshBasicMaterial({ color: 0x14181d }));
{
  const bl = S({ color: 0x14181d, roughness: .25, metalness: .55 }), gl = S({ color: 0x1c2630, roughness: .08, metalness: .6 }), ch = S({ color: 0xc6cbd0, roughness: .2, metalness: .8 }), g = limo, yl = S({ color: 0xe8c84a });
  boxIn(g, 1.95, .55, 4.9, 0, .62, 0, bl); boxIn(g, 1.72, .56, 2.7, 0, 1.15, .25, gl); boxIn(g, 1.66, .06, 2.3, 0, 1.45, .25, bl); boxIn(g, 1.5, .22, .06, 0, .62, -2.46, ch); boxIn(g, 1.97, .08, 4.92, 0, .4, 0, ch);
  for (const s of [-1, 1]) { boxIn(g, .42, .14, .05, s * .7, .76, -2.46, led); boxIn(g, .4, .12, .05, s * .7, .72, 2.46, new T.MeshBasicMaterial({ color: 0xd8302a })); for (const z of [-1.5, 1.5]) { const w = new T.Mesh(new T.CylinderGeometry(.38, .38, .26, 24), S({ color: 0x1c2229 })), c = new T.Mesh(new T.CylinderGeometry(.2, .2, .28, 16), ch); for (const m of [w, c]) { m.rotation.z = PI / 2; m.position.set(s * .9, .38, z); g.add(m); } } const pole = boxIn(g, .03, .5, .03, s * .9, 1.05, -2.3, ch), fl = boxIn(g, .3, .18, .02, s * .9, 1.2, -2.15, s > 0 ? S({ color: 0xffffff }) : S({ color: 0x1b5fc4 })); fl.rotation.y = PI / 2; }
  g.traverse(m => m.castShadow = true); g.position.set(-12, FL[8], 8); jeep.g.position.copy(g.position); g.rotation.order = jeep.g.rotation.order = 'YXZ'; g.rotation.y = jeep.h; inner.add(g);
  boxIn(plat, 4.5, .2, 5.9, 0, -.1, 0, steelD); for (const s of [-1, 1]) { boxIn(plat, .25, .02, 5.9, s * 2.12, .01, 0, yl); boxIn(plat, 4.5, .02, .25, 0, .01, s * 2.82, yl); } plat.position.set(CX, FL[8], CZ); inner.add(plat);
  pit.scale.set(4.6, .02, 6); pit.position.set(CX, -6.5, CZ); inner.add(pit); hatch.forEach(m => { m.scale.set(4.7, .03, 3.05); inner.add(m); });
}
let drive = false, chase = null; const JP = jeep.g.position, fleet = [{ g: limo, name: '회장 차량', x: JP.x, y: JP.y, z: JP.z, h: PI }, ...CARS]; let cur = fleet[0];
const CP = [['b', 1.85, .6, 4.4, 0, .6, 0], ['b', 1.65, .55, 2.4, 0, 1.175, .1, 0x2b3640], ...[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => ['s', .3, .68, .68, a * .82, .34, b * 1.35, 0x1c2229]), ...[-1, 1].map(a => ['b', .38, .13, .04, a * .62, .645, -2.21, 0xfff0d0, 1]), ...[-1, 1].map(a => ['b', .38, .13, .04, a * .62, .645, 2.21, 0xd8302a, 1])], SPH = new T.SphereGeometry(.5, 16, 12), carIM = [];
{ const m = new T.Matrix4(), a = new T.Matrix4(), q = new T.Quaternion(), c = new T.Color(); for (const [k, w, h, d, x, y, z, col, glow] of CP) { const im = new T.InstancedMesh(k == 's' ? SPH : BOX, glow ? new T.MeshBasicMaterial() : S({ roughness: .5 }), CARS.length); CARS.forEach((o, i) => { a.compose(V(o.x, o.y, o.z), q.setFromAxisAngle(V(0, 1, 0), o.h), V(1, 1, 1)); m.compose(V(x, y, z), q.identity(), V(w, h, d)); im.setMatrixAt(i, a.multiply(m)); im.setColorAt(i, c.setHex(col ?? o.c)); }); im.frustumCulled = false; im.receiveShadow = true; ups[9].add(im); carIM.push(im); } }
const boxOf = o => { const c = Math.abs(Math.cos(o.h)), s = Math.abs(Math.sin(o.h)), A = o.hw ?? .95, B = o.hl ?? 2.4, w = c * A + s * B, l = s * A + c * B; (o.box ??= []).splice(0, 6, o.x - w, o.x + w, o.z - l, o.z + l, o.y, o.y + 1.5); };
// 회장 주차장: 회장 차량 다섯 종류 (리무진 · 방탄 SUV · 스포츠카 · 의전 밴 · 오프로더)
{ const mk = (name, x, z, h, col, L, W, bh, by, cw, ch, cl, cz, wr, gc = 0x1c2630) => { const g = new T.Group(), b = S({ color: col, roughness: .25, metalness: .55 }), gl = S({ color: gc, roughness: .08, metalness: .6 }), cr = S({ color: 0xc6cbd0, roughness: .2, metalness: .8 }), tr = S({ color: 0x1c2229 });
    boxIn(g, W, bh, L, 0, by, 0, b); boxIn(g, cw, ch, cl, 0, by + bh / 2 + ch / 2 - .02, cz, gl); boxIn(g, cw - .06, .06, cl - .1, 0, by + bh / 2 + ch, cz, b); boxIn(g, W * .75, .14, .06, 0, by, -L / 2, cr);
    for (const sx of [-1, 1]) { boxIn(g, .36, .12, .05, sx * (W / 2 - .3), by + .12, -L / 2 - .01, led); boxIn(g, .36, .12, .05, sx * (W / 2 - .3), by + .12, L / 2 + .01, new T.MeshBasicMaterial({ color: 0xd8302a }));
      for (const wz of [-L / 2 + wr + .5, L / 2 - wr - .5]) { const w = new T.Mesh(new T.CylinderGeometry(wr, wr, .3, 24), tr), c = new T.Mesh(new T.CylinderGeometry(wr * .55, wr * .55, .32, 16), cr); for (const m of [w, c]) { m.rotation.z = PI / 2; m.position.set(sx * (W / 2 - .1), wr, wz); g.add(m); } } }
    g.traverse(m => m.castShadow = true); g.rotation.order = 'YXZ'; g.position.set(x, FL[8], z); g.rotation.y = h; inner.add(g); fleet.push({ g, name, x, y: FL[8], z, h, hw: W / 2, hl: L / 2 }); return g; };
  mk('회장 리무진', -3.2, 9.5, PI, 0x14181d, 7.2, 2, .6, .65, 1.8, .55, 4.6, .3, .4);
  mk('회장 방탄 SUV', -3.2, 1, PI, 0x2b3138, 5.2, 2.1, .9, .85, 1.95, .7, 3, .4, .48);
  mk('회장 스포츠카', -21.2, 1, 0, 0x8a1f24, 4.6, 2, .45, .5, 1.6, .4, 1.9, .3, .36, 0x111820);
  mk('회장 의전 밴', -21.2, 8.6, 0, 0x1b2330, 5.4, 2.05, 1.5, 1.1, 2, .5, 3.4, .5, .4);
  const off = mk('회장 오프로더', -21.2, 16.2, 0, 0x3d4a3a, 4.8, 2.05, 1.05, .95, 1.95, .8, 2.6, .5, .5); boxIn(off, .9, .9, .25, 0, 1.4, 2.5, S({ color: 0x1c2229 })); }
for (const o of fleet) { boxOf(o); o.box.car = o; body.forEach(b => b.push(o.box)); }
// 처음 타는 차는 묶음에서 꺼내 움직이는 차로 바꾼다
const takeCar = o => { if (!o.g) { o.g = new T.Group(); o.g.rotation.order = 'YXZ'; for (const [k, w, h, d, x, y, z, col, glow] of CP) { const m = new T.Mesh(k == 's' ? SPH : BOX, glow ? new T.MeshBasicMaterial({ color: col }) : S({ color: col ?? o.c, roughness: .5 })); m.scale.set(w, h, d); m.position.set(x, y, z); o.g.add(m); } inner.add(o.g); const z = new T.Matrix4().makeScale(0, 0, 0), i = CARS.indexOf(o); for (const im of carIM) { im.setMatrixAt(i, z); im.instanceMatrix.needsUpdate = true; } } cur = o; JP.set(o.x, o.y, o.z); jeep.h = o.h; jeep.v = 0; jeep.g.rotation.set(0, o.h, 0, 'YXZ'); };
const onPlat = (x, z, m = 0) => Math.abs(x - CX) < 2.2 - m && Math.abs(z - CZ) < 2.95 - m, jeepOn = () => onPlat(JP.x, JP.z, .4) && Math.abs(JP.y - cg.y) < .4, isTop = () => cg.y > -8;
const cargoGo = () => { cg.to = isTop() ? FL[8] : TOP; cg.busy = true; cg.carry = drive ? jeepOn() : onPlat(pos.x, pos.z) && Math.abs(elev - cg.y) < .4; keys.clear(); dest = null; jeep.v = 0; FX.fire(.7); };
const getOff = () => {
  if (!drive || cg.busy) return; jeep.v = 0; const c = Math.cos(jeep.h), k = Math.sin(jeep.h);
  for (const [a, b] of [[-1.7, 0], [1.7, 0], [-1.45, .8], [1.45, .8], [-1.45, -1], [1.45, -1], [0, 3.2], [0, -3.2], [-2.6, 2], [2.6, 2]]) {
    const at = t => [JP.x + (c * a + k * b) * t, JP.z + (-k * a + c * b) * t], [x, z] = at(1);
    if (!free(x, z) || [.3, .5, .7, .85].some(t => hit(...at(t), .1))) continue; // 벽 너머로는 내리지 않는다
    drive = false; pos.x = x; pos.z = z; elev = ground(x, z); yaw = jeep.h; $('#getoff').hidden = true; FX.shut(.8); return;
  }
  tip('자리가 좁아 내릴 수 없습니다. 차를 조금 움직여 주세요');
};
const getOn = () => { drive = true; chase = null; keys.clear(); dest = null; $('#getoff').hidden = false; FX.open(1); tip('W·S 가속과 후진, A·D 방향, E 승강기 또는 내리기'); };
$('#getoff').onclick = () => { getOff(); R.domElement.focus(); };
const cargoAct = () => {
  if (!walk || ride || cg.busy) return null; const A = (text, fn) => ({ id: text, text, fn }), up = isTop();
  if (drive && !jeepOn() && onPlat(JP.x, JP.z, -5) && elev < -4 && Math.abs(elev - cg.y) > .4 && Math.abs(jeep.v) < 2) return A('차량 승강기 부르기 (E)', cargoGo);
  if (drive) return jeepOn() && Math.abs(jeep.v) < 1.5 ? A(up ? '차량 승강기 내려가기 (E)' : '차량 승강기 올라가기 (E)', cargoGo) : Math.abs(jeep.v) < 2 ? A('차에서 내리기 (E)', getOff) : null;
  let best = null, bd = 1.6; for (const o of fleet) { const b = o.box, q = Math.hypot(Math.max(b[0] - pos.x, pos.x - b[1], 0), Math.max(b[2] - pos.z, pos.z - b[3], 0)); if (q < bd && Math.abs(elev - o.y) < 1) { bd = q; best = o; } }
  if (best) return A(`${best.name ?? '자동차'} 타기 (E)`, () => { takeCar(best); getOn(); });
  if (Math.hypot(pos.x - CX, pos.z - CZ) > 6 || elev > -4) return null;
  return Math.abs(elev - cg.y) < .4 ? onPlat(pos.x, pos.z) ? A(up ? '차량 승강기 내려가기 (E)' : '차량 승강기 올라가기 (E)', cargoGo) : null : A('차량 승강기 부르기 (E)', cargoGo);
};
const runCargo = dt => {
  if (cg.busy) { const s = Math.sign(cg.to - cg.y), on = jeepOn(), was = lvl(elev); cg.y += s * Math.min(Math.abs(cg.to - cg.y), dt * 2.4); if (on) JP.y = cg.y; for (const o of fleet) if (o != cur && o.g && onPlat(o.x, o.z) && Math.abs(o.y - cg.y) < .5) { o.y = o.g.position.y = cg.y; boxOf(o); } if (cg.carry) { elev = cg.y; if (walk && was != lvl(elev)) newFloor(); } if (cg.y == cg.to) { cg.busy = cg.carry = false; FX.land(); } }
  for (const m of anxDoor.shut) { const { o, top, h, vip } = m.userData, n = walk && Math.abs(pos.x - m.position.x) < 5 && (vip ? elev > -9 && elev < -5 : elev > -5 && elev < 1) && Math.abs(pos.z - m.position.z) < (vip ? 8 : drive ? 15 : 7) ? 1 : 0, q = o + Math.sign(n - o) * Math.min(Math.abs(n - o), dt * .9); if (q != o && (o == 0 || o == 1)) FX.fire(.4); m.userData.o = q; m.scale.y = Math.max(.02, h * (1 - q)); m.position.y = top - m.scale.y / 2; }
  { const zone = (x, z, y) => y > -7.5 && y < -5 && (x > 27.9 && x < 49.8 && z > -28.3 && z < -13.6 || x >= 49.8 && x < 56 && z > -22.5 && z < -14 || BAY(x, z, y) || x > 40.6 && x < 47.7 && z > -37 && z <= -28.3), hide = fleet.some(o => /^회장/.test(o.name ?? '') && zone(o.x, o.z, o.y)); // 회장 차량이 비밀 구역을 드나들 때만 내린다
    for (const m of vipShut) { const u = m.userData, w = hide ? 0 : 1, q = u.o + Math.sign(w - u.o) * Math.min(Math.abs(w - u.o), dt * 1.1); if (q != u.o && (u.o == 0 || u.o == 1)) FX.fire(.5); u.o = q; m.scale.y = Math.max(.02, u.h * (1 - q)); m.position.y = u.top - m.scale.y / 2; u.box[4] = q < .6 ? -6.4 : -99; u.box[5] = q < .6 ? -2 : -98; } }
  plat.position.y = cg.y; const q = cg.y > -11 ? 1 : 0; cg.u += Math.sign(q - cg.u) * Math.min(Math.abs(q - cg.u), dt * .8); hatch.forEach((m, i) => m.position.set(CX, -6.395 + cg.u * .07, CZ + (i ? 1 : -1) * (1.525 + cg.u * 3.1))); pit.visible = cg.u > 0 && (elev > -7 || !walk);
  syncCar();
};
const syncCar = () => { cur.x = JP.x; cur.y = JP.y; cur.z = JP.z; cur.h = jeep.h; cur.g.position.copy(JP); cur.g.rotation.copy(jeep.g.rotation); boxOf(cur); if (drive) cur.box[4] = cur.box[5] = -99; };
// 지하 1층과 주차장 건물 안에서는 벽·기둥·다른 차에 막힌다
const carIn = (x, z, y, q) => (x < 54.4 ? y < -5 && x > -52.4 && (z > -27.6 && z < 24.3 || BAY(x, z, y)) : x < 70.7 && z > (y < -5 ? -40 : -22.5) && (z < 28 || x > 60.3 && x < 70.4)) && !hit(x, z, q, y);
const roadOK = (x, z) => JP.y < -9 ? inR(x, z, TUN) && (x > -17 || z < 25) : JP.y < -3 || inAnx(x, z) ? carIn(x, z, JP.y, .9) : outOK(x, z);
function stepDrive(dt) {
  const f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - jv.y, s = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + jv.x, low = JP.y < -9, tight = low || JP.y < -1.75 || inAnx(JP.x, JP.z), was = lvl(elev);
  if (cg.busy) jeep.v = 0; else { jeep.v += (f * (tight ? 9 : 14) - jeep.v * (f ? .8 : 1.8)) * dt; jeep.v = Math.max(-5, Math.min(tight ? 9 : 18, jeep.v)); if (!f && Math.abs(jeep.v) < .08) jeep.v = 0; }
  jeep.h -= s * dt * 1.5 * Math.max(-1, Math.min(1, jeep.v / 5)); const x = JP.x - Math.sin(jeep.h) * jeep.v * dt, z = JP.z - Math.cos(jeep.h) * jeep.v * dt;
  if (jeep.v) { if (roadOK(x - Math.sin(jeep.h) * 1.8 * Math.sign(jeep.v), z - Math.cos(jeep.h) * 1.8 * Math.sign(jeep.v)) && roadOK(x, z)) { JP.x = x; JP.z = z; } else { if (Math.abs(jeep.v) > 3) FX.land(); jeep.v *= -.2; } }
  const slope = JP.y < -3 || inAnx(JP.x, JP.z); if (!cg.busy) JP.y = low ? FL[8] : onPlat(JP.x, JP.z) && JP.y < -5 ? TOP : slope ? annY(JP.x, JP.z) : Math.abs(JP.x) < 12.5 && JP.z > 30 && JP.z < 102 ? -1.48 : Math.abs(JP.x) < 73 && Math.abs(JP.z + 4) < 50 ? -1.57 : -1.58;
  jeep.g.rotation.x = slope && !low && JP.x > 54 ? (annY(JP.x, JP.z + .5) - annY(JP.x, JP.z - .5)) * -Math.cos(jeep.h) : 0; jeep.g.rotation.y = jeep.h; elev = JP.y; if (was != lvl(elev)) newFloor(); pos.set(JP.x, elev, JP.z); yaw = jeep.h; dest = null; me.visible = false; setCast(lvl(elev));
  syncCar();
  // 카메라는 차에 묶어 두고 방향·거리·높이만 부드럽게 따라간다
  const C = chase ??= { h: jeep.h, q: 4, up: 2.7, y: JP.y }, ez = k => 1 - Math.exp(-k * dt), up = cg.busy ? 3.2 : tight ? 2.7 : 3.6;
  C.h += Math.atan2(Math.sin(jeep.h - C.h), Math.cos(jeep.h - C.h)) * ez(4.5); C.up += (up - C.up) * ez(4); C.y += (JP.y - C.y) * ez(cg.busy ? 40 : 14);
  let q = cg.busy ? 2.6 : tight ? 6.4 : 8.5; if (tight) for (let k = 2.2; k < q; k += .2) { const x = JP.x + Math.sin(C.h) * k, z = JP.z + Math.cos(C.h) * k; if (low ? !inR(x, z, TUN) : (JP.y < -3 || inAnx(x, z)) && !carIn(x, z, JP.y + (JP.y < -5 ? 1.2 : 0), .3)) { q = Math.max(2.2, k - .2); break; } }
  C.q += (q - C.q) * ez(q < C.q ? 12 : 2.5); cam.position.set(JP.x + Math.sin(C.h) * C.q, C.y + C.up, JP.z + Math.cos(C.h) * C.q); cam.lookAt(JP.x, C.y + 1.2, JP.z);
}
let aoOff = 0;
function tick() {
  const raw = ck.getDelta(), dt = Math.min(.05, raw); time += dt;
  if (++frames > 60 && !aoOff && !document.hidden) { slow = slow * .97 + raw * .03; if (frames > 240 && slow > .034) { aoOff = 1; ao.enabled = false; R.setPixelRatio(1); size(); } }
  if (open != goal) { open += Math.sign(goal - open) * Math.min(Math.abs(goal - open), dt / 1.7); dirty(); }
  const e = open * open * (3 - 2 * open); const lift = walk ? 0 : e * 150;
  if (!aoOff) ao.enabled = !drive; const far = walk && drive && elev < 1 && elev > -3 && !inAnx(pos.x, pos.z);
  const deep = walk && !ride && elev < -5 && pos.x < 53;
  for (let i = 1; i < 9; i++) { const low = walk || i < floor; for (const g of i < 6 ? [lay[i], ups[i]] : i == 6 ? [top, ups[6]] : i == 7 ? [f8, ups[7]] : [crown]) { g.position.y = low ? 0 : lift; g.visible = (low || open < 1) && !deep && !(far && g == ups[i]); } }
  tintGlass.opacity = TG.opacity = TG2.opacity = walk && (lvl(elev) == 6 || lvl(elev) == 7 ? Math.abs(pos.x) < 19 && pos.z < 20 : elev > 3 && !garden(pos.x, pos.z, elev) || elev < -2 || Math.abs(pos.x) < 54 && pos.z > -36 && pos.z < 28) ? .3 : .97; ups[8].visible = walk && (elev < -1.7 || cg.busy || !!ride?.l.vip || !!ride?.l.lab); ups[9].visible = walk && (elev < -1.7 && elev > -9 || elev < .3 && inAnx(pos.x, pos.z) && pos.z < 24 || !!ride && !ride.l.vip); runWork(); runCurtain(dt);
  for (const l of lifts) { l.g.visible = walk || !l.lab && !l.vip && (open < 1 || lvl(l.y) < floor); }
  runEsc(); runCctv(); runWallCctv(); for (const v of revs) { const n = walk && elev < 1 && Math.hypot(pos.x - v.x, pos.z - 28) < 3.2; v.v += ((n ? 1.5 : .45) - v.v) * dt * 2; if (!calm || n) v.spin.rotation.y -= v.v * dt; } liftUI(); runLifts(dt); stepSecret(dt);
  if (topWalk != walk) { topWalk = walk; for (const m of [...top.children, ...f8.children, ...crown.children]) { m.userData.c ??= m.castShadow ? 1 : 0; m.castShadow = !walk && !!m.userData.c; } dirty(); }
  
  if (tw) { tw.k = Math.min(1, tw.k + dt / 1.5); const k = tw.k * tw.k * (3 - 2 * tw.k); cam.position.lerpVectors(tw.a, tw.p, k); oc.target.lerpVectors(tw.b, tw.t, k); if (tw.k >= 1) tw = null; }
  runCargo(dt); if (walk) stepWalk(dt); else oc.update();
  if (inner.visible) {
    for (const p of folk) {
      if (calm && p.done) continue; p.done = true;
      const t = p.t + time * p.v, [x, z, y = 0] = p.f(t), [x2, z2] = p.f(t + .05);
      p.g.position.set(x, y, z); if (y) p.g.visible = walk || lvl(y) < floor; p.g.rotation.y = Math.atan2(x2 - x, z2 - z); stride(p.g, t, !calm);
    }
    for (const d of doors) {
      if (d.pivot) { // 여닫이문: 가까이서 밀 때만 열린다
        const al = Math.abs((d.ax == 'x' ? pos.x : pos.z) - d.c), ac = Math.abs((d.ax == 'x' ? pos.z : pos.x) - d.at), sf = walk && Math.abs(elev - d.y) < .5;
        if (d.lock && !d.unlocked && sf && !ride && Math.hypot(al, ac) < 2.1 && !/서가/.test(d.lock)) { d.unlocked = 1; beep([1200, 1600]); tip('회장님, 출입이 확인되었습니다'); }
        if (d.unlocked && (!sf || Math.hypot(al, ac) > 3.5)) d.unlocked = 0;
        const w = d.lock ? d.unlocked || 0 : sf && al < 1.5 && ac < 2.4 ? 1 : 0; d.o += Math.sign(w - d.o) * Math.min(Math.abs(w - d.o), dt * 1.9); d.pivot.rotation.y = d.sw * 1.6 * d.o * d.o * (3 - 2 * d.o);
        if (d.box) { d.box[4] = d.o > .5 ? -99 : d.y; d.box[5] = d.o > .5 ? -98 : d.y + 2.9; }
        continue;
      }
      const w = (walk && near(d, pos.x, pos.z, elev)) || folk.some(p => near(d, p.g.position.x, p.g.position.z, p.g.position.y)) ? 1 : 0;
      d.o += Math.sign(w - d.o) * Math.min(Math.abs(w - d.o), dt * 2.2);
      for (const l of d.leaves) l.position[d.ax] = l.userData.s * (d.lw / 2 + d.o * d.lw * .92);
    }
    for (const p of staff) { // 가까이 가면 돌아본다
      const dx = pos.x - p.g.position.x, dz = pos.z - p.g.position.z, w = walk && Math.abs(elev - p.g.position.y) < 1 && Math.hypot(dx, dz) < 6 ? Math.atan2(dx, dz) : p.yaw, a = Math.atan2(Math.sin(w - p.g.rotation.y), Math.cos(w - p.g.rotation.y)); p.g.rotation.y += a * Math.min(1, dt * 4);
    }
    if (!calm) for (const h of holos) h.rotation.y = Math.sin(time * .35) * .5;
  }
  if (!walk && goal) for (const s of SP) {
    v.set(s.x, PY(s.f) + 5, s.z).project(cam); s.pin.style.visibility = v.z < 1 && open > .6 && s.f == floor ? 'visible' : 'hidden';
    s.pin.style.transform = `translate(-50%,-50%) translate(${(v.x + 1) / 2 * innerWidth}px,${(1 - v.y) / 2 * innerHeight}px)`;
  }
  if (goal && frames % 4 == 0) drawMap();
  runPeek(); runSound(dt);
  if (!B.classList.contains('intro')) comp.render(); else if (frames == 1) comp.render();
}
setNight(false); setFloor(1); dirty();
{ const [p, t] = target(); cam.position.copy(p); oc.target.copy(t); }
R.compileAsync(scene, cam).catch(() => {}).finally(() => { const b = $('#enter'); b.disabled = false; b.textContent = '연구소 들어가기'; R.setAnimationLoop(tick); });
window.__t = { vipShut, doors, oc, solid, V3: (x, y, z) => new T.Vector3(x, y, z), PY: f => PY(f), setPitch: p => pitch = p, fleet, cctv, cctvPick, cg, jeep, cargoGo, getOn, getOff, act: () => act, SCR, WORKERS, closePc, drapes, lvl, rideNow: () => ride,  pos, cam, ao, free, SP, ground, F2, FL, goLift, lifts, secret, push, doors, FEED,  floors, el: () => elev, look: (x, z, f, y) => { enter({ ...SP[0], f, sx: x, sz: z, yaw: y }); } };
