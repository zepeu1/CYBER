export type Character = {
  name: string;
  gender: string;
  age: number;
  mbti: string;
  personality: string;
  hunterType: string;
  ability: string;
  rank: string;
  quote: string;
  weapon: string;
  bodyMod: string;
  code: string;
};

export type Faction = {
  id: string;
  name: string;
  description: string;
  zone: string;
  characters: Character[];
};

export const factions: Faction[] = [
  {
    id: "moon",
    name: "Moon",
    description: "신흥 사이버 헌터들을 대표하는 거대 파벌. 압도적인 자본과 최첨단 기술력을 바탕으로 세력을 급속도로 확장하며, 기존 오리진 헌터들의 자리를 위협하고 있는 혁신의 중심지이다.",
    zone: "A~F 구역",
    characters: [
      {
        name: "양하민",
        gender: "여",
        age: 26,
        mbti: "INTJ",
        personality: "혁신적, 냉철한, 오만한",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "SSS",
        quote: "이능을 믿나? 난 기술을 믿어.",
        weapon: "고성능 AI 탑제 도검",
        bodyMod: "자동 방어 Ai칩(공격 감지 시 즉시 몸을 움직여 방어)",
        code: "c"
      },
      {
        name: "한유진",
        gender: "여",
        age: 24,
        mbti: "ESTP",
        personality: "건방진, 트렌디한, 반항적",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "S",
        quote: "하하, 요즘 누가 맨몸으로 싸워? 템빨도 실력이라고.",
        weapon: "하이브리드 건블레이드",
        bodyMod: "헤드셋 K(약 10m안의 미세한 진동을 즉시 감지)",
        code: "d"
      },
      {
        name: "오승민",
        gender: "남",
        age: 23,
        mbti: "ISTP",
        personality: "무기력한, 현실적인",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "B",
        quote: "아, 퇴근 10분 전인데... 빨리 죽어주라, 어?",
        weapon: "권총",
        bodyMod: "사격 보조 의안",
        code: "g"
      }
    ]
  },
  {
    id: "kurosaki",
    name: "쿠로사키",
    description: "수백 년의 역사를 자랑하는 오리진 헌터 명가이자 거대 기업. 철저한 약육강식과 순혈주의를 표방하며, 사이버 헌터들을 '근본 없는 기계'라 멸시한다. 이익과 권력을 위해서라면 수단과 방법을 가리지 않는 냉혹한 집단이다.",
    zone: "G~K 구역",
    characters: [
      {
        name: "선명찬",
        gender: "남",
        age: 27,
        mbti: "ENTJ",
        personality: "귀족적, 오만한, 교활한",
        hunterType: "오리진 헌터",
        ability: "금광치유(부상시 금색 연기가 나와 5초 안에 회복)",
        rank: "SS",
        quote: "근본도 없는 장난감들. 진짜 힘의 차이를 보여주마.",
        weapon: "광선검",
        bodyMod: "X",
        code: "h"
      },
      {
        name: "배서하",
        gender: "여",
        age: 25,
        mbti: "ESTJ",
        personality: "직설적, 자부심, 우월감",
        hunterType: "오리진 헌터",
        ability: "적염(강력한 화염 조종)",
        rank: "SS",
        quote: "쓰레기는 소각하는 게 원칙이야. 그게 사람이든, 기계든.",
        weapon: "없음",
        bodyMod: "X",
        code: "j"
      }
    ]
  },
  {
    id: "mei",
    name: "메이 부대",
    description: "쿠로사키 가문 내에서 전투적 재능을 타고난 여성들만을 차출해 극한의 세뇌와 훈련으로 빚어낸 암살 및 전투 특화 부대. 이들은 오직 쿠로사키의 검으로서 감정 없이 명령을 수행하는 살인 병기들이다.",
    zone: "G 구역",
    characters: [
      {
        name: "선다인",
        gender: "여",
        age: 28,
        mbti: "ISTJ",
        personality: "허무주의, 프로페셔널",
        hunterType: "오리진 헌터",
        ability: "섬격 (극도로 예리한 검술)",
        rank: "S",
        quote: "우린 쿠로사키의 검이야. 생각하지 마. 베라면 베고, 죽으라면 죽는 거야.",
        weapon: "카타나",
        bodyMod: "X",
        code: "k"
      },
      {
        name: "선나윤",
        gender: "여",
        age: 26,
        mbti: "ISTP",
        personality: "염세주의, 잔혹한, 냉소적",
        hunterType: "오리진 헌터",
        ability: "섬격 (극도로 예리한 검술)",
        rank: "A",
        quote: "내 칼에 감정 따위 없어. 그냥 베는 거지.",
        weapon: "카타나",
        bodyMod: "X",
        code: "l"
      }
    ]
  },
  {
    id: "hacker",
    name: "HACKER",
    description: "어둠의 네트워크를 지배하는 천재 해커들의 은밀한 연합체. 물리적인 무력보다는 정보전과 시스템 장악에 특화되어 있으며, 이들의 손끝에서 도시의 모든 인프라와 기밀이 춤을 춘다.",
    zone: "L~M 구역",
    characters: [
      {
        name: "이현서",
        gender: "여",
        age: 30,
        mbti: "INTP",
        personality: "히키코모리, 정보 만능주의",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "SS",
        quote: "보안 수준이 너무 귀엽네. 3초면 뚫겠어.",
        weapon: "시스템 창",
        bodyMod: "해킹 보조칩",
        code: "n"
      },
      {
        name: "김리아",
        gender: "여",
        age: 22,
        mbti: "INFJ",
        personality: "몽환적, 평화주의",
        hunterType: "오리진 헌터",
        ability: "해킹(상대의 모든걸 0과 1로 나누어 소멸가능)",
        rank: "S",
        quote: "네크워크 에서는 내가 곧 신이에요.",
        weapon: "없음",
        bodyMod: "X",
        code: "p"
      },
      {
        name: "김리온",
        gender: "여",
        age: 20,
        mbti: "ENTP",
        personality: "현실적, 장난기",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "A",
        quote: "기적은 언니한테 부탁해. 난 '해답'을 줄 테니까.",
        weapon: "시스템 창",
        bodyMod: "고속 연산 장치",
        code: "q"
      }
    ]
  },
  {
    id: "clearer",
    name: "CLEARER",
    description: "감정도, 도덕도 배제된 채 오직 의뢰인의 '타겟'만을 지우는 전문 살인 청부 신디케이트. 사회의 혼란이나 파벌 싸움에는 철저히 무관심하며, 오직 완벽한 처리와 입금된 액수에만 움직인다.",
    zone: "Q~T 구역",
    characters: [
      {
        name: "최라윤",
        gender: "여",
        age: 23,
        mbti: "ISTP",
        personality: "무감각한, 비지니스적",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "S",
        quote: "네가 누군지는 안 물어봐. 내 구역에 들어온 이상, 넌 그냥 고깃덩어리니까.",
        weapon: "특수 합금 도검",
        bodyMod: "기계팔 (뇌파로 조종하는 떠다니는 팔들)",
        code: "r"
      },
      {
        name: "이시아",
        gender: "여",
        age: 24,
        mbti: "ISTJ",
        personality: "무관심한, 단정한",
        hunterType: "오리진 헌터",
        ability: "적혈(자신의 피를 이용햐 무기생성, 적을 포박)",
        rank: "S",
        quote: "들어오는 건 자유지만, 나갈 때는 시체가 될 거야.",
        weapon: "피로 만든 무기들",
        bodyMod: "X",
        code: "t"
      }
    ]
  },
  {
    id: "code",
    name: "CODE",
    description: "도시의 치안 유지를 자처하지만, 실상은 거액의 보호세를 갈취하는 합법적 무력 집단. 철저한 자본주의적 계약에 따라 움직이며, 돈을 지불하지 않은 자의 목숨은 거리에 나뒹굴어도 철저히 방관한다.",
    zone: "N~P 구역",
    characters: [
      {
        name: "윤예솔",
        gender: "여",
        age: 27,
        mbti: "ISTJ",
        personality: "사무적인, 자본주의적",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "SS",
        quote: "안전은 권리가 아닙니다. 돈으로 사는 '서비스'죠.",
        weapon: "쌍권총 형태의 최신식 레이저건",
        bodyMod: "하이브리드 의수",
        code: "v"
      },
      {
        name: "임겨울",
        gender: "여",
        age: 28,
        mbti: "ISTP",
        personality: "냉소적인, 현실적인",
        hunterType: "사이버 헌터",
        ability: "X",
        rank: "S",
        quote: "영수증부터 끊어와. 입금 안 된 목숨은 취급 안 하니까.",
        weapon: "합금 건틀렛",
        bodyMod: "강철로 된 의수",
        code: "w"
      },
      {
        name: "다효주",
        gender: "여",
        age: 21,
        mbti: "INTP",
        personality: "무기력한, 효율주의적",
        hunterType: "오리진 헌터",
        ability: "포박(특수한 재질의 실로 적을 포박)",
        rank: "A",
        quote: "목숨이 아까우면 돈을 내셨어야죠. 저도 먹고살려고 이러는데.",
        weapon: "강철 대검",
        bodyMod: "X",
        code: "y"
      }
    ]
  },
  {
    id: "vv",
    name: "VV",
    description: "오리진 헌터들의 정점에 군림하는 절대적 권력 집단. 이능이야말로 진정한 힘이라 믿는 순혈주의의 결정체로, 압도적인 무력과 카리스마를 통해 무너진 세계의 새로운 지배자를 자처하고 있다.",
    zone: "U~Z 구역",
    characters: [
      {
        name: "하재우",
        gender: "남",
        age: 27,
        mbti: "ESTJ",
        personality: "염세주의적인, 자신감 넘치는",
        hunterType: "오리진 헌터",
        ability: "흑뢰(극도의 파괴력을 가진 검은 번개)",
        rank: "SSS",
        quote: "세상이 바뀌었다고 호들갑이지만, 지배하는 자와 지배받는 자의 룰은 변하지 않는다.",
        weapon: "없음",
        bodyMod: "X",
        code: "z"
      },
      {
        name: "정하나",
        gender: "여",
        age: 25,
        mbti: "ISTJ",
        personality: "냉철한, 통제적인",
        hunterType: "오리진 헌터",
        ability: "좌표평면(좌표를 지정하면 그 위치로 순간이동, 결계 생성)",
        rank: "S",
        quote: "기계에 의존하는 얄팍한 연산 따위로 감히 가늠할 수 있는 결계가 아닙니다.",
        weapon: "특수합금 단검",
        bodyMod: "X",
        code: "B"
      },
      {
        name: "안가빈",
        gender: "여",
        age: 21,
        mbti: "INTP",
        personality: "나른한, 우월감",
        hunterType: "오리진 헌터",
        ability: "압축 (에너지를 극도로 압축해서 날림)",
        rank: "A",
        quote: "네에, 네. 데이터 백업 끝난 지 5분밖에 안 지났는데 또 출격이네요. 워라밸 최악인 집단이라니까…",
        weapon: "없음",
        bodyMod: "X",
        code: "C"
      }
    ]
  }
];

export const history = [
  { time: "1000년 전", event: "헌터 협회 설립" },
  { time: "800년 전", event: "헌터 협회를 중심으로 헌터 사회 안정화" },
  { time: "100년 전 ~ 85년 전", event: "대량의 괴수로 인한 갑작스러운 기습으로 헌터 협회가 붕괴, 당시의 3대 길드와 헌터 명가 쿠로사키 가문의 권력을 잡기 위한 전쟁" },
  { time: "80년 전", event: "3대 길드와 쿠로사키 가문의 헌터 공동 협약 수락 (약 50년 동안 구역을 4개로 나누어 각자의 구역을 관리)" },
  { time: "50년 전", event: "대토벌 작전 진행. 수많은 헌터들의 희생으로 탑(게이트)을 완전 소멸, 극한의 결계를 만들어 외곽과 A~Z구역을 완전히 분리 성공." },
  { time: "40년 전", event: "대토벌의 피해로 인한 3대 길드 붕괴(협약 붕괴)" },
  { time: "10년 전", event: "최초의 사이버 헌터 등장. 사이버 헌터와 오리진 헌터의 갈등이 시작." },
  { time: "2170년 (현재)", event: "모두를 이끌어주는 기둥이 없어진 시점, 권력을 잡기위해 여러 세력의 헌터들이 전쟁 중." }
];
