/*
 * MYSTER 웹사이트 데이터
 * ------------------------------------------------------------
 * 페이지의 일정, 세미나, 지난 모임 기록은 모두 이 파일에서 읽어 옵니다.
 * 레이아웃(index.html, assets/style.css)을 건드리지 않고 이 파일만 고치면 됩니다.
 *
 * 규칙
 * - 날짜는 "YYYY-MM-DD", 시간은 24시간제 "HH:MM" 으로 적습니다.
 * - 요일은 날짜에서 자동으로 계산되므로 적지 않습니다.
 * - 오늘 이후 날짜는 '예정', 지난 날짜는 '지난' 항목으로 자동 분류됩니다.
 *   (모임이 끝나면 따로 옮길 필요 없이 talks 만 채워 주세요.)
 * - 모르는 항목은 비워 두거나 지우면 됩니다.
 */
window.MYSTER = {
  /* 호칭: 이름 뒤에 붙는 호칭입니다. 여기 없는 분은 '선생님'으로 표시됩니다.
   * 한 항목에서만 다르게 쓰려면 그 항목에 honorific: "박사님" 처럼 적어 주세요. */
  honorifics: {
    "임동석": "교수님",
    "이우인": "교수님",
    "배균섭": "교수님",
    "한성필": "교수님",
  },

  /* 프로그램·세미나 제안을 받는 연락처 */
  contact: {
    name: "강주형",
    email: "juhyoung.kang@snu.ac.kr",
  },

  /* 정기 모임 ------------------------------------------------ */
  meetings: [
    {
      no: 1,
      date: "2020-04-21",
      time: "16:00",
      venue: "화상회의 (Remotemeeting)",
      attendees: 20,
      talks: [
        { speaker: "정유성", affiliation: "서울대", title: "Rationalized model selection in physiologically-based pharmacokinetic modeling: Theoretical basis on the rate of tissue distribution" },
        { speaker: "임동석", affiliation: "가톨릭대", title: "Debate on Vz and Vdss" },
      ],
      images: ["assets/myster-poster-2020-04.png", "assets/myster-photo-2020-04.jpg"],
      links: [{ label: "논문 공유", url: "https://github.com/pipetcpt/myster/issues/2" }],
    },
    {
      no: 2,
      date: "2020-06-30",
      time: "16:00",
      venue: "화상회의 (Zoom)",
      attendees: 20,
      talks: [
        { speaker: "이우열", affiliation: "연세대", title: "Methodological aspect of TMDD modeling for the first-in-human dose extrapolation from preclinical data" },
        { speaker: "배균섭", affiliation: "울산대, 서울아산병원", title: "sasLM R package and bioequivalence data analysis" },
      ],
      images: ["assets/myster-poster-2020-06.png"],
    },
    {
      no: 3,
      date: "2022-06-08",
      time: "16:00",
      venue: "서울대학교 약학대학 하나홀",
      online: true,
      attendees: 30,
      talks: [
        { speaker: "배형찬", affiliation: "서울약대", title: "Modeling of equilibrium dialysis for improved estimation of plasma protein binding of drugs and its application to other matrices" },
        { speaker: "차준석", affiliation: "연세의대", title: "오토파지 신호전달경로 모델링" },
      ],
      images: ["https://user-images.githubusercontent.com/6946821/172524587-7f3e5321-210d-4b46-9281-ca47a14cef4a.png"],
    },
    {
      no: 4,
      date: "2022-09-21",
      time: "16:00",
      venue: "가톨릭대학교 성의교정 옴니버스파크 L003",
      online: true,
      attendees: 25,
      talks: [
        { speaker: "최수인", affiliation: "가톨릭의대", title: "Tips on Use of Correct Verb Tenses for Non-Native English-speaking Researchers in Scientific Paper" },
      ],
      images: [
        "https://user-images.githubusercontent.com/6946821/191628522-56b3f79f-089d-49fb-870f-bf32c0feed84.png",
        "https://user-images.githubusercontent.com/6946821/191628303-46bfe6be-bcfe-4d4c-9bcd-9bba336916ec.png",
      ],
    },
    {
      no: 5,
      date: "2022-12-12",
      time: "16:00",
      venue: "서울아산병원 동관 7세미나실",
      online: true,
      attendees: 20,
      talks: [
        { speaker: "배균섭", affiliation: "울산의대", title: "2x2 Table 분석" },
        { speaker: "임동석", affiliation: "가톨릭의대", title: "학회에서 들을 수 없는 교육과 창업 이야기" },
      ],
      images: [
        "https://user-images.githubusercontent.com/6946821/207219915-bf36bc66-9788-42a9-b84f-07378bdb3afc.png",
        "https://user-images.githubusercontent.com/6946821/207220052-a91e2b20-aa8c-4856-a7ce-29f1643e6a85.png",
      ],
    },
    {
      no: 6,
      date: "2023-03-29",
      time: "16:00",
      venue: "세브란스병원 에비슨 의생명연구센터(ABMRC) 1층 세미나실",
      attendees: 25,
      talks: [
        { speaker: "배균섭", affiliation: "울산의대", title: "Likelihood Interval" },
      ],
      images: [
        "https://user-images.githubusercontent.com/6946821/228450589-7153af45-4c77-4912-a759-54a39010e178.png",
        "https://user-images.githubusercontent.com/6946821/228477459-0747ce5b-194b-4dc8-b3b3-f3a5805bc649.png",
      ],
    },
    {
      no: 7,
      date: "2023-11-24",
      time: "16:00",
      venue: "가톨릭대학교 성의교정 옴니버스파크 L004",
      attendees: 25,
      talks: [
        { speaker: "한성필", affiliation: "가톨릭의대", title: "2023 ACoP14 (American Conference on Pharmacometrics): 학회 및 워크샵 주요 내용" },
        { speaker: "최수인", affiliation: "가톨릭의대", title: "Modeling of Microphysiological Systems to Simulate Human Pharmacokinetics" },
      ],
      images: ["assets/myster-banner-2023-11.png"],
      links: [{ label: "ACoP 2023 자료", url: "http://bit.ly/acop2023materials" }],
    },
    {
      no: 8,
      date: "2024-12-05",
      time: "16:00",
      venue: "호텔페이토강남 2층 페이토홀",
      attendees: 25,
      talks: [
        { speaker: "차화준", affiliation: "가톨릭의대 연구원", title: "계량약리학에서의 LLM의 활용" },
        { speaker: "차준석", affiliation: "연세의대 연구원", title: "Phage cocktail PK/PD modeling" },
        { speaker: "강욱", affiliation: "연세의대 연구원", title: "PopPKPD Modeling of G-CSF to Optimize Dosing and Timing for CD34+ Cell Harvesting" },
        { speaker: "최규연", affiliation: "가톨릭의대 연구원", title: "임상시험 분야 LLM의 활용과 관련 연구" },
        { speaker: "강주은", affiliation: "가톨릭의대 연구원", title: "ACoP 2024 학회참관기" },
      ],
    },
    {
      no: 9,
      date: "2027-01-28",
      time: "16:00",
      venue: "서울대학교",
      venueNote: "세부 장소는 추후 안내합니다",
      host: "이우인 교수님 연구실",
      /* 확정 전 프로그램. 확정되면 tentative 를 지우고, 모임이 끝나면 talks 로 옮겨 주세요. */
      program: [
        { speaker: "지수경", affiliation: "서울대", title: "Simcyp을 활용한 escitalopram PK modeling", tentative: true },
        { speaker: "서아란", affiliation: "서울대", title: "Cluster-Gauss Newton Method를 활용한 항체 단백질 modeling", tentative: true },
      ],
    },
    /* 174목: 1월·7월 넷째 주 목요일 오후 4시. 장소와 프로그램은 가까워지면 채웁니다. */
    { no: 10, date: "2027-07-22", time: "16:00", venue: "" },
    { no: 11, date: "2028-01-27", time: "16:00", venue: "" },
    { no: 12, date: "2028-07-27", time: "16:00", venue: "" },
    { no: 13, date: "2029-01-25", time: "16:00", venue: "" },
    { no: 14, date: "2029-07-26", time: "16:00", venue: "" },
    { no: 15, date: "2030-01-24", time: "16:00", venue: "" },
    { no: 16, date: "2030-07-25", time: "16:00", venue: "" },
  ],

  /* 기관별 세미나·특강 ---------------------------------------
   * 각 기관에서 좋은 연자를 모실 때 여기에 추가해 주세요.
   * title 을 모르면 비워 두면 "제목은 추후 안내합니다"로 표시됩니다.
   */
  seminars: [
    {
      date: "2026-11-30",
      time: "16:00",
      speaker: "이재용",
      honorific: "박사님",
      affiliation: "Immunome, USA",
      host: "서울대 이우인 교수님 연구실",
      title: "",
    },
    {
      date: "2026-12-07",
      time: "16:00",
      speaker: "장성훈",
      honorific: "박사님",
      affiliation: "국가임상시험지원재단 단장",
      host: "서울대 이우인 교수님 연구실",
      title: "",
    },
  ],

  /* 운영 ------------------------------------------------------ */
  organizers: [
    { name: "임동석", role: "Moderator" },
    { name: "이우인", role: "Moderator 보조" },
  ],

  /* 기관별 연락 담당(간사). name 이 비어 있으면 '선정 중'으로 표시됩니다. dept(학과·전공)는 선택입니다. */
  liaisons: [
    { org: "서울대학교", name: "강주형", position: "박사과정", role: "연락 총무, 웹사이트 운영" },
    { org: "서울대학교", name: "박희찬", position: "석박통합과정", role: "웹사이트 운영" },
    { org: "가톨릭대학교", name: "박인환", position: "박사과정", dept: "의과학과 AI신약개발규제과학", role: "연락 담당" },
  ],

  /* 참여 기관 */
  institutions: ["가톨릭대", "서울대", "서울아산병원", "울산대", "연세대", "AIMS\u00a0BioScience (Q-fitter)"],
};
