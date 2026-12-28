window.WUWA_BENCHMARKS = {
  "meta": {
    "sourceTitle": "이정도면 잘키웠다표 - 명조 채널 위키",
    "sourceUrl": "https://arca.live/w/wutheringwaves/%EC%9D%B4%EC%A0%95%EB%8F%84%EB%A9%B4%20%EC%9E%98%ED%82%A4%EC%9B%A0%EB%8B%A4%ED%91%9C",
    "lastModifiedKst": "2026-12-26 19:17:59",
    "license": "CC BY-SA 4.0",
    "characterCount": 48,
    "elements": ["기류", "용융", "응결", "전도", "인멸", "회절"],
    "pureHealerIds": ["shorekeeper", "verina", "monie", "susu", "lily"],
    "referenceLinks": [
      {
        "label": "자세한 에코 세팅글",
        "url": "https://arca.live/b/wutheringwaves/107387981"
      },
      {
        "label": "이잘키표 보는 법",
        "url": "https://arca.live/b/wutheringwaves/150383775"
      }
    ],
    "glossary": {
      "속공": "3코스트 에코 주옵션을 속성 피해 보너스 1개 + 공격력% 1개로 세팅",
      "속속": "3코스트 에코 주옵션을 속성 피해 보너스 2개로 세팅",
      "공공": "3코스트 에코 주옵션을 공격력% 2개로 세팅",
      "43311": "4코스트 1개 + 3코스트 2개 + 1코스트 2개 (코스트 합 12)",
      "44111": "4코스트 2개 + 1코스트 3개 (코스트 합 12)",
      "34311": "3코스트(메인 에코) + 4코스트 + 3코스트 + 1코스트 2개 (코스트 합 12)",
      "33111": "3코스트 2개 + 1코스트 3개 (코스트 합 9, 힐러/서포터 전용)",
      "크확": "크리티컬 확률 (%)",
      "크피": "크리티컬 피해 (%)",
      "공효": "공명 효율 (%)",
      "궁통": "공명 해방(궁극기) 공명 에너지 소모량"
    }
  },
  "schema": {
    "primaryStat": "핵심 스케일링 스탯: 'atk'(공격력), 'hp'(체력), 'def'(방어력), 'er'(공명 효율 전용 힐러/서포터)",
    "energyCost": "공명 해방(궁극기) 공명 에너지 소모량 (0이면 에너지 미사용)",
    "presets": "세팅/돌파별 수치 목표 목록. 각 프리셋은 atk/hp/def/critRate/critDmg(number|null) 및 er({ min, recommended, max?, note })를 포함",
    "weapons": "추천 무기 목록. tag는 위키의 괄호 표기(전무, 상시, 패스, 4성 등) 및 각주 해소 결과",
    "echoSets": "추천 에코 세트 또는 3+2/1+2+2 조합 목록",
    "mainEcho": "위키에서 특정 메인 에코를 명시한 경우의 이름 (미지정 시 null)",
    "echoMainStats": "에코 코스트 배치(layout)별 권장 주옵션 요약(summary)",
    "skillPriority": "스킬 강화 우선순위 배열",
    "notes": "체크 시 참고할 돌파/파티/각주 조건",
    "pureHealerIds": "크리 요구치 제외 토글이 노출되는 퓨어 힐러 ID 목록 (meta.pureHealerIds)"
  },
  "characters": [
    {
      "id": "jiyan",
      "name": "기염",
      "element": "기류",
      "position": "기류 메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "청룡의 천장", "tag": "전무" },
        { "name": "푸른물결의 빛", "tag": "상시" },
        { "name": "가을의 무늬", "tag": "패스" }
      ],
      "echoSets": ["스쳐가는 바람[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 기류피증 / 3코(2): 기류피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2250,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "1체인 이상 시 요구 공효 감소" }
        }
      ],
      "notes": ["1체인에 공명스킬 1회 추가가 있어서 1체인 이상이면 요구 공효 수치가 낮아짐"]
    },
    {
      "id": "ciaccona",
      "name": "샤콘",
      "element": "기류",
      "position": "기류 서포터, 빠른 협주",
      "statNode": "크리피해",
      "skillPriority": ["공명 회로", "공명 해방", "공명 스킬"],
      "weapons": [
        { "name": "숲속의 아리아", "tag": "전무" },
        { "name": "부동의 안개", "tag": "상시" },
        { "name": "화려한 악곡", "tag": "4성" }
      ],
      "echoSets": ["끝없는 하늘[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 기류피증 / 3코(2): 기류피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 275,
          "er": { "min": 120, "recommended": 120, "note": "120 이상 권장" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 1800,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 275,
          "er": { "min": 120, "recommended": 120, "note": "120 이상 권장" }
        }
      ],
      "notes": ["카르티시아 전용 서포터로 사용"]
    },
    {
      "id": "cartethyia",
      "name": "카르티시아",
      "element": "기류",
      "position": "기류 메인딜러, 체력% 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 회로", "공명 해방", "일반공격"],
      "weapons": [
        { "name": "숙명에 맞서는 관", "tag": "전무" },
        { "name": "날카로운 봄", "tag": "카멜" }
      ],
      "echoSets": ["영광이 깃든 바람[44111]"],
      "mainEcho": "플뢰르 드 리스",
      "echoMainStats": [
        { "layout": "44111", "summary": "4코: 크확 / 크피 / 1코: 체% x3 (전무 기준)" },
        { "layout": "43111", "summary": "4코: 크확 / 크피 / 3코: 피증 / 1코: 체% (카멜 전무용)" }
      ],
      "primaryStat": "hp",
      "energyCost": 120,
      "presets": [
        {
          "label": "기본 (44111)",
          "layout": "44111",
          "atk": null,
          "hp": 50000,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": [
        "에코창 메인 4코: 플뢰르 드 리스",
        "샤콘과 기류 방랑자 파티 사용",
        "43111은 카멜 전무용임 전무는 44111"
      ]
    },
    {
      "id": "rover-aero",
      "name": "방랑자 (기류)",
      "element": "기류",
      "position": "기류 서포터",
      "statNode": "치료 효과",
      "skillPriority": ["공명 회로", "공명 해방", "공명 스킬"],
      "weapons": [
        { "name": "혈맹의 약속", "tag": "전무" },
        { "name": "천년의 회류", "tag": "상시" },
        { "name": "행진의 서곡", "tag": "4성" }
      ],
      "echoSets": ["영광이 깃든 바람[43311]", "찬란한 광휘[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 기류피증 / 3코(2): 공퍼 또는 공명효율" }
      ],
      "primaryStat": "atk",
      "energyCost": 150,
      "presets": [
        {
          "label": "피증+공% (43311)",
          "layout": "43311",
          "atk": 1900,
          "hp": null,
          "def": null,
          "critRate": 60,
          "critDmg": 200,
          "er": { "min": 150, "recommended": 150, "note": "피증+공%" }
        },
        {
          "label": "피증+공효 (43311)",
          "layout": "43311",
          "atk": 1900,
          "hp": null,
          "def": null,
          "critRate": 60,
          "critDmg": 200,
          "er": { "min": 200, "recommended": 200, "note": "피증+공효" }
        }
      ],
      "notes": [
        "혈맹의 약속은 메인스토리 클리어시 획득 가능",
        "스킬 및 에코작은 사이클 용 최소 육성 권장",
        "파수인으로 대체 가능",
        "찬란한 광휘 사용시 기존 힐러 세팅 그대로"
      ]
    },
    {
      "id": "iuno",
      "name": "유노",
      "element": "기류",
      "position": "기류 서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "세상 만물의 진리", "tag": "전무" },
        { "name": "팔방의 천추", "tag": "상리요" },
        { "name": "불빛의 심판", "tag": "젠니" },
        { "name": "물결의 파동", "tag": "상시" }
      ],
      "echoSets": [
        "영광의 칼날로 만들어진 왕관[3세트(크피20%)] + 스쳐가는 바람[2세트] or 끝없는 하늘[2세트] or 영광이 깃든 바람[2세트]",
        "떠오르는 구름[43311]"
      ],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 기류피증 / 3코(2): 기류피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 80,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "130 이상 권장" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 80,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "130 이상 권장" }
        }
      ],
      "notes": []
    },
    {
      "id": "qiuyuan",
      "name": "구원",
      "element": "기류",
      "position": "기류 서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "푸른 의지", "tag": "전무" },
        { "name": "날카로운 봄", "tag": "카멜리아" },
        { "name": "솟아오르는 화염", "tag": "장리" },
        { "name": "천년의 회류", "tag": "상시" }
      ],
      "echoSets": [
        "만물의 숨결에 비롯된 울림[3세트] + 스쳐가는 바람[2세트] or 끝없는 하늘[2세트] or 영광이 깃든 바람[2세트]",
        "떠오르는 구름[43311]"
      ],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 기류피증 / 3코(2): 기류피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2350,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "떠오르는 구름 사용 시 요구치 10% 감소" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2050,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "떠오르는 구름 사용 시 요구치 10% 감소" }
        }
      ],
      "notes": ["떠오르는 구름 세트 사용시 파티딜이 더 높고 공명 효율 요구치 10% 감소함"]
    },
    {
      "id": "sigrika",
      "name": "시그리카",
      "element": "기류",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "솔스원의 해석", "tag": "전무" },
        { "name": "불빛의 심판", "tag": "젠니" },
        { "name": "한낮의 의지", "tag": "루크" }
      ],
      "echoSets": ["함의의 소리를 따라[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 공효 또는 공퍼 / 3코(2): 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2600,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 270,
          "er": { "min": 150, "recommended": 150, "note": "부옵으로 공효 35% 이상 확보 시 3코 공퍼 2개 가능" }
        }
      ],
      "notes": [
        "부옵으로 공효 35% 이상 챙길 수 있으면 3코 공퍼 2개 채용 가능",
        "파수인 2돌이면 속성 피증, 공퍼가 우위",
        "공명 스킬도 찍어줄 수 있으면 찍어주셈"
      ]
    },
    {
      "id": "cheongcho",
      "name": "청초",
      "element": "기류",
      "position": "메인 딜러",
      "statNode": "크리피해",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "옥빛 구름", "tag": "전무" }
      ],
      "echoSets": ["악을 씻어내는 마음[43311]"],
      "mainEcho": "하늘의 기관 인형 · 겁살",
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 기류피증 또는 공퍼 / 3코(2): 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 100,
          "critDmg": 230,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "공공 (43311)",
          "layout": "43311",
          "atk": 2700,
          "hp": null,
          "def": null,
          "critRate": 100,
          "critDmg": 230,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": ["메인 에코는 하늘의 기관 인형 · 겁살"]
    },
    {
      "id": "encore",
      "name": "앙코",
      "element": "용융",
      "position": "용융 메인 딜러",
      "statNode": "용융피증",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "꼭두각시의 손", "tag": null },
        { "name": "옥수 비단", "tag": null },
        { "name": "파도의 기록", "tag": null },
        { "name": "청음", "tag": null }
      ],
      "echoSets": ["솟구치는 용암[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 용융피증 / 3코(2): 용융피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 1900,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 270,
          "er": { "min": 120, "recommended": 120, "note": "2체인 이상 시 공효 요구치 감소" }
        }
      ],
      "notes": ["2체인에 공명 에너지 회복이 달려있어서 2체인 이상이면 공효 요구치가 낮아짐"]
    },
    {
      "id": "changli",
      "name": "장리",
      "element": "용융",
      "position": "용융 시너지 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "솟아오르는 화염", "tag": "전무" },
        { "name": "천년의 회류", "tag": "상시" },
        { "name": "야귀의 신념", "tag": "튜닝" }
      ],
      "echoSets": ["솟구치는 용암[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피(2돌 이상 시 고려) / 3코(1): 용융피증 또는 공퍼 / 3코(2): 공퍼(루파 편성 시)" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2500,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": [
        "2체인 이상일 때 4코 주옵 크피 고려 (2체인에 이화 획득시 크리 25% 증가)"
      ]
    },
    {
      "id": "brant",
      "name": "브렌트",
      "element": "용융",
      "position": "용융 서브 딜러, 서포터",
      "statNode": "크리티컬",
      "skillPriority": ["공명 회로", "일반 공격", "공명 해방", "변주 스킬", "공명 스킬"],
      "weapons": [
        { "name": "흔들리지 않는 용기", "tag": "전무" },
        { "name": "날카로운 봄", "tag": "카멜리아" },
        { "name": "천년의 회류", "tag": "상시" },
        { "name": "행진의 서곡", "tag": "4성" }
      ],
      "echoSets": ["파도에 맞선 용기[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 공명효율 / 3코(2): 공명효율 또는 용융피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 175,
      "presets": [
        {
          "label": "명함 (43311)",
          "layout": "43311",
          "atk": 1700,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 220,
          "er": { "min": 250, "recommended": 270, "max": 280, "note": "공격력 1700은 패시브 미적용 기준 / 최대 공효 280" }
        },
        {
          "label": "2체인 (43311)",
          "layout": "43311",
          "atk": 1700,
          "hp": null,
          "def": null,
          "critRate": 55,
          "critDmg": 260,
          "er": { "min": 250, "recommended": 270, "max": 280, "note": "공격력 1700은 패시브 미적용 기준 / 최대 공효 280" }
        }
      ],
      "notes": [
        "공격력 1700은 패시브 미적용 기준",
        "일공피 >> 공%",
        "용융속성 전용 서포터로 사용하거나, 일반공격 피해 버프를 주는 아군과 사용",
        "최대 공효 280"
      ]
    },
    {
      "id": "lupa",
      "name": "루파",
      "element": "용융",
      "position": "용융 시너지 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 해방", "공명 회로", "변주 스킬", "일반 공격", "공명 스킬"],
      "weapons": [
        { "name": "불길", "tag": "전무" },
        { "name": "태평성대", "tag": "금희" },
        { "name": "청룡의 천장", "tag": "기염" },
        { "name": "푸른물결의 빛", "tag": "상시" }
      ],
      "echoSets": ["울부짖는 늑대의 불꽃[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확(정배) 또는 크피(1체인 이상+파수인 편성 시 고려) / 3코(1): 용융피증 / 3코(2): 용융피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "명함 (속공)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 120, "note": "" }
        },
        {
          "label": "명함 (속속)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 120, "note": "" }
        },
        {
          "label": "1체인+파수인 (속공)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 50,
          "critDmg": 310,
          "er": { "min": 120, "recommended": 120, "note": "" }
        },
        {
          "label": "1체인+파수인 (속속)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 50,
          "critDmg": 310,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": [
        "1체인 이상 + 파수인 편성 시 4코 주옵 크피 고려 (1체인에 크확 20% 증가가 있으나 4코 주옵은 크확이 정배)"
      ]
    },
    {
      "id": "galbrena",
      "name": "갈브레나",
      "element": "용융",
      "position": "용융 메인 딜러",
      "statNode": "크리피해",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "얽혀진 빛과 그림자", "tag": "전무" },
        { "name": "죽음과 춤", "tag": "카를로타" },
        { "name": "부동의 안개", "tag": "상시" },
        { "name": "숲속의 아리아", "tag": "샤콘" }
      ],
      "echoSets": [
        "불타는 깃털을 펼친 사냥꾼의 그림자[3세트(크확20%)] + 솟구치는 용암[2세트] or 울부짖는 늑대의 불꽃[2세트]"
      ],
      "mainEcho": "3코 코로사우루스",
      "echoMainStats": [
        { "layout": "34311", "summary": "4코: 크확 / 3코(1): 용융피증 / 3코(2): 용융피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (34311)",
          "layout": "34311",
          "atk": 2550,
          "hp": null,
          "def": null,
          "critRate": 60,
          "critDmg": 285,
          "er": { "min": 120, "recommended": 120, "note": "120 이상 권장" }
        },
        {
          "label": "속속 (34311)",
          "layout": "34311",
          "atk": 2250,
          "hp": null,
          "def": null,
          "critRate": 60,
          "critDmg": 285,
          "er": { "min": 120, "recommended": 120, "note": "120 이상 권장" }
        }
      ],
      "notes": ["메인 에코는 3코 코로사우루스"]
    },
    {
      "id": "monie",
      "name": "모니에",
      "element": "용융",
      "position": "힐러",
      "statNode": "방어력",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "별하늘 연산 측정기", "tag": "전무" },
        { "name": "기묘한 울림", "tag": null }
      ],
      "echoSets": ["빛을 쫓는 별의 고리[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 방어력 / 3코: 공효 또는 방어력 / 1코: 방어력 x2 (기묘한 울림 사용 시 3코 공효 2개 필수)" }
      ],
      "primaryStat": "def",
      "energyCost": 175,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": null,
          "hp": null,
          "def": 3500,
          "critRate": 20,
          "critDmg": null,
          "er": { "min": 240, "recommended": 240, "note": "기묘한 울림 사용 시 3코 공효 2개 필수" }
        }
      ],
      "notes": ["기묘한 울림 사용시 3코 공효 2개 필수"]
    },
    {
      "id": "aimes",
      "name": "에이메스",
      "element": "용융",
      "position": "용융 메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "영원한 샛별", "tag": "전무" },
        { "name": "천년의 회류", "tag": "구상시" },
        { "name": "날카로운 봄", "tag": "카멜리아" },
        { "name": "푸른 의지", "tag": "구원" }
      ],
      "echoSets": ["긴 여정을 떠나는 별[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 용융피증 또는 공퍼 / 3코(2): 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "공공 (43311)",
          "layout": "43311",
          "atk": 2600,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 270,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 270,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": []
    },
    {
      "id": "denia",
      "name": "데니아",
      "element": "용융",
      "position": "서브 딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "위조된 작은별", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "잊혀진 피안의 슬픈 악장", "tag": "플로로" }
      ],
      "echoSets": ["오색찬란한 거품[43311]", "마음을 엮은 꿈의 그림자[34311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 용융피증 또는 공퍼 / 3코(2): 용융피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 275,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 275,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": []
    },
    {
      "id": "gyeongyeon",
      "name": "경연",
      "element": "용융",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "수많은 인도", "tag": "전무" }
      ],
      "echoSets": ["황천길을 밝히는 등불[44111]"],
      "mainEcho": "만와뢰 · 잔해",
      "echoMainStats": [
        { "layout": "44111", "summary": "4코: 크피 x2 / 1코: 체퍼 x3" }
      ],
      "primaryStat": "hp",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (44111)",
          "layout": "44111",
          "atk": null,
          "hp": 50000,
          "def": null,
          "critRate": 45.5,
          "critDmg": 300,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": ["메인 에코는 만와뢰 · 잔해"]
    },
    {
      "id": "anna",
      "name": "안나",
      "element": "용융",
      "position": "서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "악몽의 욕망", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "파도의 기록", "tag": "구상시" }
      ],
      "echoSets": [
        "욕망의 핏빛 가시관[43311][유지]",
        "역광 속 눈부신 서약[43311][파동]",
        "떠오르는 구름[43311][파동]",
        "긴 여정을 떠나는 별[43311][메인딜]"
      ],
      "mainEcho": "4코 폴레모스 (욕망의 핏빛 가시관)",
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 용융피증 / 3코(2): 용융피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 125, "recommended": 125, "note": "125 이상 권장" }
        },
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 125, "recommended": 125, "note": "125 이상 권장" }
        }
      ],
      "notes": [
        "공식 겜안분임 그림자셋 스캠임 주의하셈",
        "욕망의 핏빛 가시관 메인 에코는 4코 폴레모스",
        "조화 유지 모드는 구름셋 비추"
      ]
    },
    {
      "id": "zhezhi",
      "name": "절지",
      "element": "응결",
      "position": "응결 협동 서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "옥수 비단", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "파도의 기록", "tag": null },
        { "name": "청음", "tag": null }
      ],
      "echoSets": ["떠오르는 구름[43311]", "하늘의 합주곡[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 응결피증 / 3코(2): 응결피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 1800,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 290,
          "er": { "min": 130, "recommended": 130, "note": "1체인 이상 시 공효 요구치 감소" }
        }
      ],
      "notes": ["1체인에 공명 에너지 회복이 달려있어서 1체인 이상이면 공효 요구치가 낮아짐"]
    },
    {
      "id": "carlotta",
      "name": "카를로타",
      "element": "응결",
      "position": "응결 메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "죽음의 춤", "tag": "전무" },
        { "name": "부동의 안개", "tag": "상시" },
        { "name": "뇌전", "tag": null }
      ],
      "echoSets": ["냉철한 결단[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코: 응결피증 / 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2350,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 290,
          "er": { "min": 130, "recommended": 130, "note": "파티에 절지가 있을 시 110으로 충분" }
        }
      ],
      "notes": ["파티에 절지가 있을 시 공효 110이면 충분"]
    },
    {
      "id": "lingyang",
      "name": "능양",
      "element": "응결",
      "position": "응결 메인 딜러",
      "statNode": "응결피해",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "불빛의 심판", "tag": "젠니" },
        { "name": "팔방의 천추", "tag": "상리요" },
        { "name": "물결의 파동", "tag": "상시" },
        { "name": "천상의 나선", "tag": "4성" }
      ],
      "echoSets": ["야밤의 서리[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 응결피증 / 3코(2): 응결피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 240,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": ["챈 유일 능양 가이드: https://arca.live/b/wutheringwaves/107766236"]
    },
    {
      "id": "hiyuki",
      "name": "히유키",
      "element": "응결",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "서린 불꽃", "tag": "전무" },
        { "name": "천년의 회류", "tag": "구상시" },
        { "name": "솟아오르는 화염", "tag": "장리" }
      ],
      "echoSets": ["소리 없이 내려앉은 기도의 눈[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 (풀돌 시 공퍼 가능) / 3코(1): 응결피증 또는 공퍼 / 3코(2): 응결피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2500,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "풀돌 4코 공퍼",
          "layout": "43311",
          "atk": 2850,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 215,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": ["풀돌은 4코 공퍼 사용 가능 (공격력: 2850 / 크피: 215%)"]
    },
    {
      "id": "lucilla",
      "name": "루실라",
      "element": "응결",
      "position": "서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "프리즈 프레임", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "옥수 비단", "tag": "절지" }
      ],
      "echoSets": [
        "소리 없이 내려앉은 기도의 눈[34311][서리모드]",
        "떠오르는 구름[43311][에코모드]"
      ],
      "mainEcho": "글로모스 (서리모드 기도셋)",
      "echoMainStats": [
        { "layout": "34311", "summary": "4코: 크피 / 3코(1): 응결피증 / 3코(2): 응결피증 또는 공퍼 (풀돌 시 3코 공공)" }
      ],
      "primaryStat": "atk",
      "energyCost": 0,
      "presets": [
        {
          "label": "속속 (34311)",
          "layout": "34311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 265,
          "er": { "min": 0, "recommended": 0, "note": "공명 에너지 미사용" }
        },
        {
          "label": "속공 (34311)",
          "layout": "34311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 265,
          "er": { "min": 0, "recommended": 0, "note": "공명 에너지 미사용" }
        }
      ],
      "notes": ["서리모드 기도셋 메인 에코는 글로모스", "풀돌이면 3코 공공"]
    },
    {
      "id": "susu",
      "name": "수수",
      "element": "응결",
      "position": "힐러",
      "statNode": "치료 효과 보너스",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "노을에 깃든 이슬", "tag": "전무" },
        { "name": "판타지 변주", "tag": "4성" }
      ],
      "echoSets": ["내려앉은 깃털의 노래[33111]"],
      "mainEcho": "봉정계유",
      "echoMainStats": [
        { "layout": "33111", "summary": "3코: 공효 x2 / 1코: 체퍼 x3" }
      ],
      "primaryStat": "hp",
      "energyCost": 175,
      "presets": [
        {
          "label": "기본 (33111)",
          "layout": "33111",
          "atk": null,
          "hp": 40000,
          "def": null,
          "critRate": 20,
          "critDmg": null,
          "er": { "min": 260, "recommended": 260, "note": "260 이상 권장" }
        }
      ],
      "notes": ["메인 에코는 봉정계유"]
    },
    {
      "id": "yinlin",
      "name": "음림",
      "element": "전도",
      "position": "전도 협동 서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "꼭두각시의 손", "tag": "전무" },
        { "name": "옥수 비단", "tag": "절지" },
        { "name": "파도의 기록", "tag": null },
        { "name": "청음", "tag": null }
      ],
      "echoSets": ["떠오르는 구름[43311]", "하늘의 합주곡[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 전도피증 / 3코(2): 전도피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 1850,
          "hp": null,
          "def": null,
          "critRate": 80,
          "critDmg": 270,
          "er": { "min": 120, "recommended": 120, "note": "2체인 이상 시 공효 요구치 감소" }
        }
      ],
      "notes": ["2체인에 공명 에너지 회복이 달려있어서 2체인 이상이면 공효 요구치가 낮아짐"]
    },
    {
      "id": "calcharo",
      "name": "카카루",
      "element": "전도",
      "position": "전도 메인 딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "태평성대", "tag": null },
        { "name": "청룡의 천장", "tag": null },
        { "name": "푸른 물결의 빛", "tag": null },
        { "name": "가을의 무늬", "tag": null }
      ],
      "echoSets": ["울려퍼지는 뇌음[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 전도피증 / 3코(2): 전도피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "1체인 이상 시 공효 요구치 감소" }
        }
      ],
      "notes": ["1체인에 공명 에너지 회복이 달려있어서 1체인 이상이면 공효 요구치가 낮아짐"]
    },
    {
      "id": "xiangli-yao",
      "name": "상리요",
      "element": "전도",
      "position": "전도 딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 회로", "공명 해방"],
      "weapons": [
        { "name": "팔방의 천추", "tag": "전무" },
        { "name": "물결의 파동", "tag": null },
        { "name": "황금 권갑", "tag": null }
      ],
      "echoSets": ["울려퍼지는 뇌음[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 전도피증 / 3코(2): 전도피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 280,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": []
    },
    {
      "id": "augusta",
      "name": "아우구스타",
      "element": "전도",
      "position": "전도 메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "천둥벼락을 다스리는 권능", "tag": "전무" },
        { "name": "청룡의 천장", "tag": "기염" },
        { "name": "태평성대", "tag": "금희" },
        { "name": "푸른물결의 빛", "tag": "상시" }
      ],
      "echoSets": ["영광의 칼날로 만들어진 왕관[3세트(크피20%)] + 울려퍼지는 뇌음[2세트]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 (2돌: 크리/크피 자유, 풀돌: 크피) / 3코(1): 전도피증 / 3코(2): 전도피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2750,
          "hp": null,
          "def": null,
          "critRate": 73,
          "critDmg": 220,
          "er": { "min": 125, "recommended": 125, "note": "125 이상 권장" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 73,
          "critDmg": 220,
          "er": { "min": 125, "recommended": 125, "note": "125 이상 권장" }
        }
      ],
      "notes": ["2돌파: 4코 크리/크피 자유", "풀돌: 4코 크피"]
    },
    {
      "id": "rebecca",
      "name": "레베카",
      "element": "전도",
      "position": "서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "스컬 스래셔", "tag": "전무" },
        { "name": "부동의 안개", "tag": "구상시" },
        { "name": "위상의 파동", "tag": "신상시" }
      ],
      "echoSets": [
        "꿈을 깨뜨리는 망령의 악몽[1세트(크확15%)] + 끊임없는 잔향[2세트] + 마음을 엮은 꿈의 그림자[2세트]"
      ],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 전도피증 / 3코(2): 전도피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 285,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 285,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        }
      ],
      "notes": ["2세트 속공 써도 됨 큰 차이 안 남"]
    },
    {
      "id": "yeobyeol",
      "name": "여별",
      "element": "전도",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": [
        "합일: 공명 회로, 공명 해방, 변주 스킬 우선",
        "전자: 일반 공격, 공명 회로, 공명 해방 우선"
      ],
      "weapons": [
        { "name": "옥궐에 피는 꽃", "tag": "전무" }
      ],
      "echoSets": ["꿈으로 세상을 비추는 마음[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 전도피증 또는 공퍼 / 3코(2): 전도피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": []
    },
    {
      "id": "swaemyeong",
      "name": "쇄명",
      "element": "전도",
      "position": "서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 회로", "변주 스킬", "일반 공격 = 공명 해방"],
      "weapons": [
        { "name": "적막한 어둠", "tag": "전무" },
        { "name": "날카로운 봄", "tag": "카멜" },
        { "name": "천년의 회류", "tag": "구상시" }
      ],
      "echoSets": ["꿈으로 세상을 비추는 마음[34311]"],
      "mainEcho": "절식백",
      "echoMainStats": [
        { "layout": "34311", "summary": "4코: 크피 / 3코(1): 전도피증 또는 공퍼 / 3코(2): 전도피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (34311)",
          "layout": "34311",
          "atk": 2500,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속속 (34311)",
          "layout": "34311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": ["메인 에코는 절식백"]
    },
    {
      "id": "rover-havoc",
      "name": "방랑자 (인멸)",
      "element": "인멸",
      "position": "인멸 메인 딜러",
      "statNode": "인멸피증",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "천년의 회류", "tag": "상시" },
        { "name": "솟아오르는 화염", "tag": "장리" },
        { "name": "야귀의 신념", "tag": null }
      ],
      "echoSets": ["빛을 삼키는 해[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 270,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": ["6돌 + 상시 직검(or 패스 무기)일 경우 크피 옵션에 집중"]
    },
    {
      "id": "camellya",
      "name": "카멜리아",
      "element": "인멸",
      "position": "인멸 딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 회로", "공명 스킬", "공명 해방", "일반 공격"],
      "weapons": [
        { "name": "날카로운 봄", "tag": "전무" },
        { "name": "천년의 회류", "tag": "상시" },
        { "name": "야귀의 신념", "tag": null }
      ],
      "echoSets": ["빛을 삼키는 해[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2450,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 280,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": []
    },
    {
      "id": "roccia",
      "name": "로코코",
      "element": "인멸",
      "position": "인멸 서브 딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 회로", "공명 해방", "공명 스킬"],
      "weapons": [
        { "name": "희비극", "tag": "전무" },
        { "name": "팔방의 천추", "tag": "상리요" },
        { "name": "물결의 파동", "tag": "상시" },
        { "name": "황금 권갑", "tag": null }
      ],
      "echoSets": ["어둠의 장막[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2250,
          "hp": null,
          "def": null,
          "critRate": 65,
          "critDmg": 280,
          "er": { "min": 130, "recommended": 130, "note": "구름 세트 기용 시 요구치 -10" }
        }
      ],
      "notes": ["구름 세트 기용시 공효 요구치 -10"]
    },
    {
      "id": "cantarella",
      "name": "칸타렐라",
      "element": "인멸",
      "position": "인멸 협동 서브 힐딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "바다의 속삭임", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "파도의 기록", "tag": null },
        { "name": "청음", "tag": null }
      ],
      "echoSets": ["어둠의 장막[43311]", "떠오르는 구름[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 1800,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 280,
          "er": { "min": 130, "recommended": 130, "note": "" }
        }
      ],
      "notes": ["로코코 등과 함께 사용 or 절지 대용으로 사용"]
    },
    {
      "id": "phrolova",
      "name": "플로로",
      "element": "인멸",
      "position": "인멸 협동 메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 해방", "일반 공격", "공명 회로", "변주 스킬", "공명 스킬"],
      "weapons": [
        { "name": "잊혀진 피안의 슬픈 악장", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "파도의 기록", "tag": null },
        { "name": "청음", "tag": null }
      ],
      "echoSets": ["뒤틀린 피안의 꿈[3세트(크확20%)] + 빛을 삼키는 해[2세트] or 어둠의 장막[2세트]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 0,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2500,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 265,
          "er": { "min": 0, "recommended": 0, "note": "공명 에너지 미사용" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 265,
          "er": { "min": 0, "recommended": 0, "note": "공명 에너지 미사용" }
        }
      ],
      "notes": ["로코코 칸타렐라와 함께 사용"]
    },
    {
      "id": "chisa",
      "name": "치사",
      "element": "인멸",
      "position": "인멸 힐러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "쿠모키리(曇斬)", "tag": "전무" },
        { "name": "불길", "tag": "루파" },
        { "name": "푸른물결의 빛", "tag": "상시" }
      ],
      "echoSets": [
        "운명을 붕괴시키는 현[3세트] + 빛을 삼키는 해[2세트] or 어둠의 장막[2세트] or 떠오르는 구름[2세트]"
      ],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 인멸피증 / 3코(2): 공퍼 또는 인멸피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 80,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "2세트 떠오르는 구름 선택 시 공효 맞추기 용이" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 80,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "2세트 떠오르는 구름 선택 시 공효 맞추기 용이" }
        }
      ],
      "notes": ["구원과 마찬가지로 2세트로 떠오르는 구름을 선택해서 공효 맞추는게 정신 건강에 좋음"]
    },
    {
      "id": "yangyang-hyeonryeong",
      "name": "양양·현령",
      "element": "인멸",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "아득히 푸른 하늘", "tag": "전무" }
      ],
      "echoSets": ["내려앉은 깃털의 노래[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 인멸피증 / 3코(2): 인멸피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2000,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2300,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        }
      ],
      "notes": []
    },
    {
      "id": "rover-spectro",
      "name": "방랑자 (회절)",
      "element": "회절",
      "position": "회절 메인딜러 / 회절 서폿",
      "statNode": "회절피증",
      "skillPriority": ["공명 회로", "공명 해방"],
      "weapons": [
        { "name": "천년의 회류", "tag": null },
        { "name": "솟아오르는 화염", "tag": null },
        { "name": "야귀의 신념", "tag": null }
      ],
      "echoSets": ["빛나는 별[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 1850,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 250,
          "er": { "min": 120, "recommended": 120, "note": "3체인 이상 시 공효 요구치 감소" }
        }
      ],
      "notes": ["3체인에 공효 20%가 달려있어서 3체인 이상이면 공효 요구치가 낮아짐"]
    },
    {
      "id": "verina",
      "name": "벨리나",
      "element": "회절",
      "position": "힐러",
      "statNode": "치료 효과 보너스",
      "skillPriority": ["공명 회로", "공명 해방"],
      "weapons": [
        { "name": "판타지 변주", "tag": "4성" },
        { "name": "별의 교향곡", "tag": "파수인" },
        { "name": "심해의 메아리", "tag": "4성" }
      ],
      "echoSets": ["찬란한 광휘[43311]"],
      "mainEcho": "돌아갈 곳이 없는 오류",
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 치료 효과 보너스 / 3코(1): 공효 / 3코(2): 공효" }
      ],
      "primaryStat": "er",
      "energyCost": 175,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": null,
          "hp": null,
          "def": null,
          "critRate": null,
          "critDmg": null,
          "er": { "min": 220, "recommended": 220, "note": "220 이상 권장 (공격력 무관)" }
        }
      ],
      "notes": ["메인 에코는 돌아갈 곳이 없는 오류", "공효만 맞춘다고 생각하고 과투자 ㄴㄴ"]
    },
    {
      "id": "jinhsi",
      "name": "금희",
      "element": "회절",
      "position": "회절 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 회로", "공명 해방"],
      "weapons": [
        { "name": "태평성대", "tag": "전무" },
        { "name": "푸른물결의 빛", "tag": "상시" },
        { "name": "가을의 무늬", "tag": "패스" }
      ],
      "echoSets": ["빛나는 별[43311]", "빛나는 별[44111]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 또는 크피 / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" },
        { "layout": "44111", "summary": "4코: 크확 / 크피" }
      ],
      "primaryStat": "atk",
      "energyCost": 150,
      "presets": [
        {
          "label": "43311",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": null, "recommended": null, "note": "유효옵" }
        },
        {
          "label": "44111",
          "layout": "44111",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 300,
          "er": { "min": null, "recommended": null, "note": "유효옵" }
        }
      ],
      "notes": ["파티원에 협동 공격 캐릭터 추천 ex) 절지, 음림, 연무"]
    },
    {
      "id": "shorekeeper",
      "name": "파수인",
      "element": "회절",
      "position": "힐러",
      "statNode": "치료 효과 보너스",
      "skillPriority": [
        "힐량: 공명 스킬, 공명 해방 우선",
        "딜량: 공명 회로, 변주 스킬 우선"
      ],
      "weapons": [
        { "name": "뭇별의 교향곡", "tag": "전무" },
        { "name": "판타지 변주", "tag": null },
        { "name": "수행자의 증폭기 · 탐색", "tag": null }
      ],
      "echoSets": ["찬란한 광휘[43311]", "찬란한 광휘[43111]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 체퍼 또는 치유보 / 3코(1): 공효 / 3코(2): 공효 / 1코: 체퍼" },
        { "layout": "43111", "summary": "4코: 체퍼 또는 치유보 / 3코: 공효 / 1코: 체퍼" }
      ],
      "primaryStat": "hp",
      "energyCost": 175,
      "presets": [
        {
          "label": "기본",
          "layout": "43311 / 43111",
          "atk": null,
          "hp": 45000,
          "def": null,
          "critRate": null,
          "critDmg": null,
          "er": { "min": 240, "recommended": 240, "note": "딜 세팅일 경우에만 크피 최대한 챙기기" }
        },
        {
          "label": "오류 사용시",
          "layout": "43311 / 43111",
          "atk": null,
          "hp": 45000,
          "def": null,
          "critRate": null,
          "critDmg": null,
          "er": { "min": 230, "recommended": 230, "note": "돌아갈 곳이 없는 오류 사용 시 공효 230" }
        }
      ],
      "notes": ["딜 세팅일 경우에만 크피 최대한 챙겨주기", "1코스트는 체퍼 사용"]
    },
    {
      "id": "phoebe",
      "name": "페비",
      "element": "회절",
      "position": "광학 메인딜러",
      "statNode": "크리피해",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "광휘의 찬송가", "tag": "전무" },
        { "name": "꼭두각시의 손", "tag": "음림" },
        { "name": "옥수비단", "tag": "절지" },
        { "name": "바다의 선물", "tag": null }
      ],
      "echoSets": ["영원의 광채[43311]", "영원의 광채[44111]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "기본 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 280,
          "er": { "min": 120, "recommended": 120, "note": "" }
        }
      ],
      "notes": ["메인딜로 기용할시 서포터로 회랑자 채용"]
    },
    {
      "id": "zani",
      "name": "젠니",
      "element": "회절",
      "position": "광학 메인딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "불빛의 심판", "tag": "전무" },
        { "name": "희비극", "tag": "로코코 전무" },
        { "name": "천상의 나선", "tag": null },
        { "name": "황금 권갑", "tag": null }
      ],
      "echoSets": ["영원의 광채[34311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "34311", "summary": "4코: 크확 (2돌 크피) / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "명함 (속속)",
          "layout": "34311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 280,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "명함 (속공)",
          "layout": "34311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 280,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "2체인 (속속)",
          "layout": "34311",
          "atk": 2100,
          "hp": null,
          "def": null,
          "critRate": 50,
          "critDmg": 320,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "2체인 (속공)",
          "layout": "34311",
          "atk": 2400,
          "hp": null,
          "def": null,
          "critRate": 50,
          "critDmg": 320,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        }
      ],
      "notes": ["2돌파 + 필드 편성시 크확 +20%", "페비와 함께 쓰는걸 추천, 없다면 아쉬운 대로 회랑자"]
    },
    {
      "id": "lynae",
      "name": "린네",
      "element": "회절",
      "position": "회절 서브 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["공명 스킬", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "스펙트럼 블래스터", "tag": "전무" },
        { "name": "부동의 안개", "tag": "상시" },
        { "name": "위상의 파동", "tag": "신규상시" }
      ],
      "echoSets": ["역광 속 눈부신 서약[43311]"],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크피 / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2350,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "130 이상 권장" }
        },
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2050,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 260,
          "er": { "min": 130, "recommended": 130, "note": "130 이상 권장" }
        }
      ],
      "notes": []
    },
    {
      "id": "luuk",
      "name": "루크",
      "element": "회절",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 스킬", "공명 해방"],
      "weapons": [
        { "name": "한낮의 의지", "tag": "전무" },
        { "name": "격동의 조력", "tag": "신상시" },
        { "name": "불빛의 심판", "tag": "젠니" }
      ],
      "echoSets": ["흐르는 금빛 속 진리의 답[34311]"],
      "mainEcho": "3코 트윈 노바 시리즈",
      "echoMainStats": [
        { "layout": "34311", "summary": "4코: 크피 / 3코(1): 회절피증 또는 공퍼 / 3코(2): 회절피증" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속공 (34311)",
          "layout": "34311",
          "atk": 2650,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        },
        {
          "label": "속속 (34311)",
          "layout": "34311",
          "atk": 2350,
          "hp": null,
          "def": null,
          "critRate": 75,
          "critDmg": 260,
          "er": { "min": 120, "recommended": 125, "note": "120 ~ 125" }
        }
      ],
      "notes": [
        "메인 에코는 3코 트윈 노바 시리즈",
        "메인에코로 트윈 노바 · 콜라사르 블레이드 장착시 트윈 노바 · 네뷸러스 캐논도 같이 장착해야 회절 피해 보너스로 바뀌니 주의"
      ]
    },
    {
      "id": "lucy",
      "name": "루시",
      "element": "회절",
      "position": "메인 딜러",
      "statNode": "크리티컬",
      "skillPriority": ["일반 공격", "공명 회로", "공명 해방"],
      "weapons": [
        { "name": "스펙트럴 트리거", "tag": "전무" },
        { "name": "위상의 파동", "tag": "신상시" },
        { "name": "스컬 스래셔", "tag": "레베카" }
      ],
      "echoSets": [
        "꿈을 깨뜨리는 망령의 악몽[1세트(크확15%)] + 끊임없는 잔향[2세트] + 마음을 엮은 꿈의 그림자[2세트]"
      ],
      "mainEcho": null,
      "echoMainStats": [
        { "layout": "43311", "summary": "4코: 크확 / 3코(1): 회절피증 / 3코(2): 회절피증 또는 공퍼" }
      ],
      "primaryStat": "atk",
      "energyCost": 125,
      "presets": [
        {
          "label": "속속 (43311)",
          "layout": "43311",
          "atk": 2200,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 265,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        },
        {
          "label": "속공 (43311)",
          "layout": "43311",
          "atk": 2500,
          "hp": null,
          "def": null,
          "critRate": 70,
          "critDmg": 265,
          "er": { "min": 125, "recommended": 130, "note": "125 ~ 130" }
        }
      ],
      "notes": ["2세트 속공 써도 됨 큰 차이 안 남"]
    },
    {
      "id": "lily",
      "name": "릴리",
      "element": "회절",
      "position": "힐러",
      "statNode": "치료 효과 보너스",
      "skillPriority": ["공명 회로", "공명 해방", "변주 스킬"],
      "weapons": [
        { "name": "럴러바이", "tag": "전무" },
        { "name": "화려한 악곡", "tag": "4성" }
      ],
      "echoSets": ["추억에 붉게 물든 꽃[33111]", "찬란한 광휘[43311]"],
      "mainEcho": "해형살",
      "echoMainStats": [
        { "layout": "33111", "summary": "3코: 공효 x2 / 1코: 체퍼 x3" }
      ],
      "primaryStat": "hp",
      "energyCost": 175,
      "presets": [
        {
          "label": "기본 (33111)",
          "layout": "33111",
          "atk": null,
          "hp": 40000,
          "def": null,
          "critRate": 20,
          "critDmg": null,
          "er": { "min": 260, "recommended": 260, "note": "260 이상 권장" }
        }
      ],
      "notes": ["메인 에코는 해형살"]
    }
  ]
};
window.PURE_HEALER_IDS = window.WUWA_BENCHMARKS.meta.pureHealerIds;
