export const EXTERNAL_APPLY_URL = "https://swimenter-swimenterweb.vercel.app";

export const competitions = [
  {
    id: "1",
    title: "2026 오산시수영연맹회장배 전국마스터즈수영대회",
    date: "2026-12-05",
    dateLabel: "2026.12.05(토) ~ 12.06(일)",
    timeLabel: "09:00~ (워밍업 06:40~08:30 · 수영장 개방 06:30)",
    location: "오산스포츠센터 수영장",
    category: "마스터즈",
    organizer: "오산시수영연맹",
    capacity: "학생 400명 / 성인 400명 (선착순 접수 마감)",
    summary: "오산시수영연맹이 주최·주관하는 학생부·성인부 통합 회장배 전국마스터즈 대회입니다.",
    description:
      "오산시수영연맹회장배 전국마스터즈수영대회는 학생부와 성인부가 함께 참가하는 오산시 대표 통합 대회입니다. 1일차(12월 5일, 토)에는 학생부, 2일차(12월 6일, 일)에는 성인부 경기가 진행되며, 개인전과 단체전(계영·혼성계영)이 함께 운영됩니다.",
    applyUrl: "https://swimenter.vercel.app/",
    documentUrl:
      "/docs/2026%EC%98%A4%EC%82%B0%EC%88%98%EC%98%81%EC%97%B0%EB%A7%B9%ED%9A%8C%EC%9E%A5%EB%B0%B0%20%EC%A0%84%EA%B5%AD%EB%A7%88%EC%8A%A4%ED%84%B0%EC%A6%88%EC%88%98%EC%98%81%EB%8C%80%ED%9A%8C.pdf",
    participantDivisions: {
      student: [
        { label: "초등1", note: "2019년생" },
        { label: "초등2", note: "2018년생" },
        { label: "초등3", note: "2017년생" },
        { label: "초등4", note: "2016년생" },
        { label: "초등5", note: "2015년생" },
        { label: "초등6", note: "2014년생" },
        { label: "중등부", note: "2013~2011년생" },
      ],
      adult: [
        { label: "성인1", note: "고등1 ~ 만24세" },
        { label: "성인2", note: "만25~29세" },
        { label: "성인3", note: "만30~34세" },
        { label: "성인4", note: "만35~39세" },
        { label: "성인5", note: "만40~44세" },
        { label: "성인6", note: "만45~49세" },
        { label: "성인7", note: "만50~54세" },
        { label: "성인8", note: "만55~59세" },
        { label: "성인9", note: "만60세 이상" },
      ],
    },
    eligibility: [
      "대한수영연맹에 최근 10년 이내 선수등록 사실이 없어야 함",
      "해당 종목 신청 후 완영이 가능해야 함",
      "미성년자는 보호자 확인이 필요함",
      "성인부·학생부 모두 전국 단위 아마추어 선수에게 오픈 (최근 10년간 선수등록 사실이 없는 자)",
      "모든 참가자는 대회 규정을 준수하며, 사고에 대한 책임은 본인/보호자 동의 하에 참가자격이 부여됨",
      "고등부는 성인1부로 구분하여 참가",
      "개인전 미참가자는 단체전에 참가할 수 없음",
      "수영을 사랑하는 누구나 참가 가능",
    ],
    eventsByDivision: [
      {
        group: "학생부 · 초등1~3학년",
        strokes: "접영 · 배영 · 평영 · 자유형 각 50M",
        note: "개인혼영 없음 · 단체전은 초등3학년부터 참가 가능 (400M)",
      },
      {
        group: "학생부 · 초등4~6학년, 중등부",
        strokes: "접영 · 배영 · 평영 · 자유형 각 50M / 100M",
        note: "개인혼영 200M · 단체전(계영·혼성계영) 400M",
      },
      {
        group: "성인부 · 성인1~9부 전체 동일",
        strokes: "접영 · 배영 · 평영 · 자유형 각 50M / 100M",
        note: "단체전-계영 400M · 단체전-혼성계영 400M",
      },
    ],
    teamRelayRules: [
      "혼성계영: 남 2명 / 여 2명, 400M — 학생부(3·4·5·6학년 학년 합 18학년 이하) / 성인부(나이 합 +160/-160)",
      "계영: 남 또는 여, 400M — 학생부·성인부 동일 구분 기준 적용",
      "혼성계영·계영은 각 팀당 1개 팀만 출전 가능",
      "단체전 출전명단은 당일 소집심판에게 제출 시간을 반드시 엄수해야 함",
      "학생부 단체전은 3·4·5·6학년으로 구성하며, 학년 합 18학년 이하",
      "성인부 단체전은 나이 합 +160 / -160으로 나누어 남·여 경기에 출전",
      "성인부 단체전 참가자는 신분증을 지참해야 함 (본인확인)",
      "참가신청은 네이버 폼으로 사전 신청, 명단(오더)은 당일 09시까지 소집실 제출, 단체전 접수는 현장접수",
    ],
    schedule: [
      {
        day: "12월 5일(토) · 학생부",
        morning: "자유형·배영·평영·접영 50M, 계영 400M",
        afternoon: "개인혼영 200M, 자유형·배영·평영·접영 100M, 혼성계영 400M",
      },
      {
        day: "12월 6일(일) · 성인부",
        morning: "자유형·배영·평영·접영 50M, 계영 400M",
        afternoon: "자유형·배영·평영·접영 100M, 혼성계영 400M",
      },
    ],
    scheduleNote: "진행순서: 학생부 저학년 → 고학년 순, 성인부 1그룹 → 9그룹 남·여 순으로 진행 (개인혼영은 학생부만 운영)",
    registration: {
      period: "2026년 11월 04일(수) 10:00 ~ 11월 15일(일) 18:00 (인원 마감 시 조기 종료 — 학생 400명 / 성인 400명)",
      eventLimit: "1인 2종목 (개인종목 한정, 단체종목은 예외로 추가 참가 가능)",
      fee: "1인 40,000원 (개인경기 2종목까지 포함)",
      teamRule: "팀당 최대 20명 (예: 오산A팀·오산B팀처럼 신청 시 서로 다른 팀으로 간주)",
      studentAthleteNote:
        "대한수영연맹 등록 학생선수는 번외 참가 가능 (참가비 동일, 1인 2종목, 점수·단체전 제외)",
      bankAccount: "농협 301-0301-7455-31 (예금주: 오산시수영연맹)",
      contacts: [
        { role: "대회 문의", name: "오산시수영연맹 전무이사 김명환", phone: "050-6321-5353" },
        { role: "참가비 입금 문의", name: "사무장 김명희", phone: "010-2069-5303" },
      ],
      contactHours: "문의 가능 시간 10:00~17:00",
    },
    paymentNotes: [
      "참가신청과 같은 날 입금 필수 (접수 마감 후 미입금 시 신청 취소)",
      "입금자명은 반드시 참가 신청자 본인 이름과 동일해야 함",
      "환불은 2026년 11월 17일까지 가능하며, 대진표 발표 후 및 불참 시에는 환불 불가 (환불 수수료는 본인 부담)",
    ],
    operationNotes: [
      "예선 없이 타임레이스로 진행",
      "전자 계시 장비로 진행 (전광판 운영)",
      "조 편성 및 레인배정은 기록과 무관하게 오산수영연맹이 임의로 결정",
      "채점: 1~6위 7·5·4·3·2·1점 부여, 단체경기는 별도 배점",
      "부별 남녀 성적을 종합하여 팀별 대항전으로 진행",
      "종합시상은 단체전 출전 팀만 대상으로 함",
    ],
    swimwearRules: [
      "남: 사각/삼각 수영복 가능, 여: 원피스 가능 (2부~5부 공용 가능)",
      "고무(우레탄) 소재 부력수영복, 9부, 전신, 비키니, 레쉬가드는 전부 금지",
    ],
    awards: {
      rows: [
        { rank: "종합우승", student: "100만원", adult: "100만원" },
        { rank: "종합준우승", student: "50만원", adult: "70만원" },
        { rank: "종합3위", student: "30만원", adult: "50만원" },
      ],
      note: "최우수 선수 1명은 종합우승팀에서 대표자로 선정됩니다.",
    },
    safety: [
      "참가자 전원 상해보험 가입 (스포츠안전재단 주최자 배상책임공제보험)",
      "구급의료팀 운영 (구급차 1대, 의료지원 인력 1명)",
    ],
  },
];

export function getCompetitionById(id) {
  return competitions.find((c) => c.id === id);
}

const UPCOMING_REFERENCE_DATE = "2026-11-03";

export function getUpcomingCompetitions(count = 3) {
  const sorted = [...competitions].sort((a, b) => new Date(a.date) - new Date(b.date));
  const future = sorted.filter((c) => c.date >= UPCOMING_REFERENCE_DATE);
  const past = sorted.filter((c) => c.date < UPCOMING_REFERENCE_DATE).reverse();
  return [...future, ...past].slice(0, count);
}

export const news = [
  {
    id: "4",
    title: "2026오산시수영연맹회장배 마스터즈수영대회 기타사항 및 대표자 숙지사항",
    date: "2026-11-26",
    category: "공지",
    summary:
      "대회 기타사항 및 대표자 숙지사항을 첨부와 같이 안내드립니다. 각 팀 대표자분들께서는 반드시 숙지하여 주시고, 소속 선수 및 학부모님들께도 공유 부탁드립니다.",
    attachment: {
      label: "기타사항 및 대표자 숙지사항 다운로드 (PDF)",
      href: "/docs/2026%EC%98%A4%EC%82%B0%EC%8B%9C%EC%88%98%EC%98%81%EC%97%B0%EB%A7%B9%ED%9A%8C%EC%9E%A5%EB%B0%B0%20%EC%A0%84%EA%B5%AD%EB%A7%88%EC%8A%A4%ED%84%B0%EC%A6%88%EC%88%98%EC%98%81%EB%8C%80%ED%9A%8C%20%EC%83%81%EC%84%B8%EC%95%88%EB%82%B4%20%EB%B0%8F%20%EA%B0%90%EB%8F%85%EC%9E%90%ED%9A%8C%EC%9D%98.pdf",
      previewable: true,
    },
  },
  {
    id: "3",
    title: "2026 오산시수영연맹회장배 전국마스터즈수영대회 대진표 수정 안내",
    date: "2026-11-17",
    category: "공지",
    summary: "대진표 누락 및 팀명, 학년 표기 오류, 성별 표기 오류 수정이 완료되었습니다.",
    attachment: {
      label: "대진표 다운로드 (엑셀)",
      href: "/results/draw-list.xlsx",
    },
  },
  {
    id: "2",
    title: "[긴급] 2026 오산시수영연맹회장배 전국마스터즈수영대회 개인혼영 오후경기로 변경",
    date: "2026-11-16",
    category: "긴급공지",
    summary:
      "학생부 개인혼영 200M 종목이 오전경기에서 오후경기로 변경되었습니다. 많은 공유 부탁드립니다.",
    link: "/competitions/1",
  },
  {
    id: "1",
    title: "2026 오산시수영연맹회장배 전국마스터즈수영대회 개최통보",
    date: "2026-11-03",
    category: "대회소식",
    summary:
      "2026년 12월 05일(토)~12월 06일(일), 오산스포츠센터 수영장에서 2026 오산시수영연맹회장배 전국마스터즈수영대회 개최를 선언합니다. 많은 관심과 참가 바랍니다.",
    link: "/competitions/1",
  },
];

export function getLatestNews(count = 3) {
  return [...news]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, count);
}

export function getNewsById(id) {
  return news.find((n) => n.id === id);
}
