// Auto-verified official audio catalog from Tamkang University CLC 《時代華語》 Modern Chinese Books 1–5
// Source: https://sites.google.com/clc.tku.edu.tw/modernchinese-official/音檔

export type AudioTrackCategory =
  | 'dialogue'
  | 'reading'
  | 'vocabulary'
  | 'grammar'
  | 'phonetics'
  | 'workbook'
  | 'mock'
  | 'other';

export interface ModernChineseTrack {
  id: string;
  filename: string;
  category: AudioTrackCategory;
  label: string;
}

export interface ModernChineseLessonAudio {
  key: string;
  book: 1 | 2 | 3 | 4 | 5;
  lesson: number;
  titleZh: string;
  titleEn: string;
  folderId: string;
  tracks: ModernChineseTrack[];
}

export interface ModernChineseBookMeta {
  book: 1 | 2 | 3 | 4 | 5;
  titleZh: string;
  titleEn: string;
  cefr: string;
  folderId: string;
  sitePageSlug: string;
}

export interface StageAudioMatchConfig {
  primaryLessonKey: string;
  relatedLessonKeys: string[];
  featuredFilenames: string[];
  matchNote: string;
}

export const TKU_OFFICIAL_SITE_URL =
  'https://sites.google.com/clc.tku.edu.tw/modernchinese-official/';

export const TKU_OFFICIAL_AUDIO_PAGE_URL =
  'https://sites.google.com/clc.tku.edu.tw/modernchinese-official/%E9%9F%B3%E6%AA%94';

export const MODERN_CHINESE_BOOKS: ModernChineseBookMeta[] = [
  {
    book: 1,
    titleZh: '時代華語 第一冊',
    titleEn: 'Modern Chinese Book 1',
    cefr: 'Novice – A1',
    folderId: '1CVddKzozDowy0q7GpTdtKibkrLn4EsV1',
    sitePageSlug: '第一冊',
  },
  {
    book: 2,
    titleZh: '時代華語 第二冊',
    titleEn: 'Modern Chinese Book 2',
    cefr: 'A2 Foundation',
    folderId: '1403LNSgSM32XSJn8-a-XmUyFEKGKH9AT',
    sitePageSlug: '第二冊',
  },
  {
    book: 3,
    titleZh: '時代華語 第三冊',
    titleEn: 'Modern Chinese Book 3',
    cefr: 'B1 Intermediate',
    folderId: '1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd',
    sitePageSlug: '第三冊',
  },
  {
    book: 4,
    titleZh: '時代華語 第四冊',
    titleEn: 'Modern Chinese Book 4',
    cefr: 'B2 Upper-Intermediate',
    folderId: '1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi',
    sitePageSlug: '第四冊',
  },
  {
    book: 5,
    titleZh: '時代華語 第五冊',
    titleEn: 'Modern Chinese Book 5',
    cefr: 'B2+ – C1 Advanced',
    folderId: '1p5WtReZuLor0aXWerhW_v0TFXFidN23G',
    sitePageSlug: '第五冊',
  },
];

export const MODERN_CHINESE_AUDIO_CATALOG: ModernChineseLessonAudio[] = [
  {
    "key": "B1-L00",
    "book": 1,
    "lesson": 0,
    "titleZh": "中文基礎",
    "titleEn": "Chinese Basics: Pinyin, Tones & Classroom Expressions",
    "folderId": "1lIHhM3tCi60Ug1yG9fw0K8kAdrhvB2yj",
    "tracks": [
      {
        "id": "1HAbVfIJ5h2xqlQEUq4PGLAyVcIJsa_3F",
        "filename": "B1-00-1.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #01 (中文基礎)"
      },
      {
        "id": "1At9dDm0aqUoofQ3sM-g-tQw0-BcunPUR",
        "filename": "B1-00-10.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #10 (中文基礎)"
      },
      {
        "id": "1rG1OnGE6q2iyJPhY5c_7h4EXqjvF5ioU",
        "filename": "B1-00-11.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #11 (中文基礎)"
      },
      {
        "id": "1ftkzbrj7yXIVm5RIV5ZKhybG5UAP6KIK",
        "filename": "B1-00-12.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #12 (中文基礎)"
      },
      {
        "id": "1RnmJ0jJJgBr_-Pmu7US3AurxLIAQTdET",
        "filename": "B1-00-13.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #13 (中文基礎)"
      },
      {
        "id": "1X8qSu6V2kVw4xAZqwXWa0IllwmOiAba5",
        "filename": "B1-00-14.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #14 (中文基礎)"
      },
      {
        "id": "1v55lbX3NtiRdTdil_He9F3V9bdUwMpEt",
        "filename": "B1-00-15.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #15 (中文基礎)"
      },
      {
        "id": "1LU0WyCnfd5w3ggWvcoNOp-hdkruBEHof",
        "filename": "B1-00-16.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #16 (中文基礎)"
      },
      {
        "id": "1WRwxEVaMHAms2iFzglfr87JIlveiwzbS",
        "filename": "B1-00-17.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #17 (中文基礎)"
      },
      {
        "id": "1UU0ZnbXxnMbCsoLIZT-t1bhfk3jq7bAB",
        "filename": "B1-00-18.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #18 (中文基礎)"
      },
      {
        "id": "1XCSRRGyd8XavRfmo3swz_TG1c-3mr5PQ",
        "filename": "B1-00-2.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #02 (中文基礎)"
      },
      {
        "id": "1BfnMqMUdFN_wirVRO5MvBGcvXhhUyfnS",
        "filename": "B1-00-3.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #03 (中文基礎)"
      },
      {
        "id": "1QCSDZs-se4vDWCTPcneMzLLLWpL69RNz",
        "filename": "B1-00-4.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #04 (中文基礎)"
      },
      {
        "id": "14lkVBuGpNNWVTVO7hoYxkKZlk7ZPwr5c",
        "filename": "B1-00-5.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #05 (中文基礎)"
      },
      {
        "id": "1Aiss0tl5xFp8b2Vzby89NMD-CLRvldCF",
        "filename": "B1-00-6.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #06 (中文基礎)"
      },
      {
        "id": "1oOvj7PDWnGbQl8r0v2qDnvl9DmY_qse4",
        "filename": "B1-00-7.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #07 (中文基礎)"
      },
      {
        "id": "1i0EHq-k44PbZKst-8I04tiqSairvO4-T",
        "filename": "B1-00-8.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #08 (中文基礎)"
      },
      {
        "id": "1HKk9pzKeQNbF3UH-RkTiD4Ht92of1uGK",
        "filename": "B1-00-9.mp3",
        "category": "phonetics",
        "label": "Foundations Audio #09 (中文基礎)"
      }
    ]
  },
  {
    "key": "B1-L01",
    "book": 1,
    "lesson": 1,
    "titleZh": "新同學",
    "titleEn": "New Classmate",
    "folderId": "1OTrAUzAg-zgHognGtnB3dEPwdNrG_Xmn",
    "tracks": [
      {
        "id": "17_lRbDp5E1uVdBzCszjIVNhLk4lwv-2G",
        "filename": "B1-01-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1X6cGIFVdShCzCBj49RNzQThUwzq2bcff",
        "filename": "B1-01-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "10I89BXrIc-J8vVyN_x_KrXHCTaKvxkWq",
        "filename": "B1-01-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1IPAQx-F45N1X6W3rUCqEx5WcimcOFwAK",
        "filename": "B1-01-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1joLLYw7YHCFEsIM_IPU0vE6xdGw105go",
        "filename": "B1-01-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "19Cu1_3kubLUD8Xk1RCBnO9UH187jBhcF",
        "filename": "B1-01-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1e1QcjFNugGzorAbIwQzPe6c9eJwFmLD6",
        "filename": "B1-01-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1NF1kDwpj_g5gYLPvLEyW3zXgqaMOtwpd",
        "filename": "B1-01-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "15wbIgdZFPRPIeqOOFmMLTQvwEKMcDW2x",
        "filename": "B1-01-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1svjAXenH7iRl4HYqw-qHE31tb-JVKDfq",
        "filename": "B1-01-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "16c_kJjxgmLQrsf41xaVrx1BQeKflhuPO",
        "filename": "B1-01-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L02",
    "book": 1,
    "lesson": 2,
    "titleZh": "你幾點去學校？",
    "titleEn": "What Time Do You Go to School?",
    "folderId": "1qUAJIeK-DRNCAOPrCFjjnFryCvI7jwsi",
    "tracks": [
      {
        "id": "1uHcPZ_Jxu5OwJ9ngj7hVJoAkMFs7oQ80",
        "filename": "B1-02-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1uLPyEKqXfCaeJshy8d8Pw9aji_jRB-pJ",
        "filename": "B1-02-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1VVYUIQJGf5uxhCMPGMpuV-qusJLOrnyX",
        "filename": "B1-02-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1tbakvTlNbHqarJsunMN-18tI1m4fQjj1",
        "filename": "B1-02-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1VKjHaFOlIbzMPPBuqxBHorPOw7ZQcIst",
        "filename": "B1-02-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1uUPJTxDLFkNaqhf2MO6R9Ff1qhUKssF3",
        "filename": "B1-02-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1NyyWxQn0AQWEcNpBq4udBHHaUanAiXe7",
        "filename": "B1-02-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1_aP7pFDYn8AbfPCSb9dhdXa5bUlehY7p",
        "filename": "B1-02-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1MTTDQ8hgq_dvmK-BZgJIvixsNEaF7alv",
        "filename": "B1-02-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1GyI3Hxhobf73SzUcJzQQ2cG-ZKEbyoX5",
        "filename": "B1-02-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1ThbPk-2mcMlPPimnDBQhKBVf8SF2Lkd9",
        "filename": "B1-02-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L03",
    "book": 1,
    "lesson": 3,
    "titleZh": "買生日禮物",
    "titleEn": "Buying a Birthday Gift",
    "folderId": "1C4icAR90Bf-QojdgaBjYDsJEcPisvGz_",
    "tracks": [
      {
        "id": "16-dpK6okKwiIiXrsc-JMJ-pq4ouL6CLW",
        "filename": "B1-03-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1ECzSFjke3D0KJrdff3ZiTsQ40YV0mjMV",
        "filename": "B1-03-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1Darejzwx-yKAiy3P_B7CpfMNc22prOmp",
        "filename": "B1-03-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1UVRp8YrpCqSu9WTeF_gIBwyu86_MT0R9",
        "filename": "B1-03-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1Csf4C0Gn2qnmei0s5s319hlxlAN_7iN2",
        "filename": "B1-03-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1ae87-kRv9NkPJuXRa1xGyiEl1EKajG6z",
        "filename": "B1-03-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1UT-YJEQcDcydfxoOOmYH9h2J599A5qAd",
        "filename": "B1-03-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1h4C2GUF7qQ3iqb9a_PlNA1ikMkJZDpX4",
        "filename": "B1-03-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1g3BvMOsZP3i8ZRRkb98h9rwM4UOXi5c6",
        "filename": "B1-03-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1XAYR21N7uUzqOMPMdEuJq_d5410ah6ku",
        "filename": "B1-03-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1T-LzOXA3XMrIIa5ujtmf6LPeSLimYqDp",
        "filename": "B1-03-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L04",
    "book": 1,
    "lesson": 4,
    "titleZh": "你要咖啡還是茶？",
    "titleEn": "Do You Want Coffee or Tea?",
    "folderId": "1oI8sXw1CdhRVTmB1UWmEAslA4BuvHC6g",
    "tracks": [
      {
        "id": "1oJX2nr6YNW_PnMAX7LCFivEHpwvRPEi1",
        "filename": "B1-04-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1L3yN8tM3fII3Be_A6bSQ2H0Mn0b_qxPH",
        "filename": "B1-04-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1uN0rY-eM8IbTaHPv3IY46nb-G89a2Ztv",
        "filename": "B1-04-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1Zq9lsztVEuYKAWPpN10xHdBZ1xVZexzs",
        "filename": "B1-04-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1-8oDd3IbKEt620a0Lyf2m4RuvkWxq_24",
        "filename": "B1-04-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1zOvK5g4uztcnnUXFGidIqsZfsFmRSJ97",
        "filename": "B1-04-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1Jz87oVTgGUWh5DSNAQKgUxxxBUw8w16l",
        "filename": "B1-04-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1RYv2m3-Dbs4A9V_SRj4kBaf5k6N7bQ0t",
        "filename": "B1-04-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1Y9-FmFOp1AsMdTHfGkubWirOZmsbVoaJ",
        "filename": "B1-04-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1dr2R6WNhuktYZ8fvFrC4fUI9Iw5QsnzM",
        "filename": "B1-04-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "12rK_HemsJTww1zVgZQ2mz0CdgC4pI6wz",
        "filename": "B1-04-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L05",
    "book": 1,
    "lesson": 5,
    "titleZh": "我的錢包在哪裡？",
    "titleEn": "Where Is My Wallet?",
    "folderId": "1_foC2yAEJvdN5XlGmOK3dKGHLoKWIFd6",
    "tracks": [
      {
        "id": "1rncZRq4iMc7_pRZwgO2tS4-m46rBDcJ9",
        "filename": "B1-05-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1ymqhQT4Fc7jgM8V6V9lhYBCm6JxqJTGz",
        "filename": "B1-05-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "19NQSBgW_hfqu2ZZMUdqwrihXlPIVSZzk",
        "filename": "B1-05-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1muXAOsGJZAKnAMASiDGpxttVCs1qExz1",
        "filename": "B1-05-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1u9Q98oHYfGagqdbZpspbxwXj6j8HWq-k",
        "filename": "B1-05-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1cknUvvtB8qjVUYKkEkrzqtA5VH-EuzRg",
        "filename": "B1-05-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1mRtbBLrsKCmvFnhp422lRycyKFJzYRdU",
        "filename": "B1-05-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1usBdWaGtsh1yz_zFTeOEoBkQ9KizI4uk",
        "filename": "B1-05-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1ETBWrDiLg8YI2lnT7MY0BzS94GO5W6MV",
        "filename": "B1-05-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1smzInRVUkfDbTRlug6U5CO61wYDc034p",
        "filename": "B1-05-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1O8i4IH0xT0IGIB3JW_uwplQTTxVHhp4W",
        "filename": "B1-05-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L06",
    "book": 1,
    "lesson": 6,
    "titleZh": "週末去打網球吧！",
    "titleEn": "Let's Play Tennis This Weekend!",
    "folderId": "1yES5fyjUn981PbUscoIzQYbaKFpvBfNs",
    "tracks": [
      {
        "id": "1GMNbUhhJbNUXiWrl4rvM7Obtxg9yPqVQ",
        "filename": "B1-06-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "14qevT1Tb9uuXBeRhBqImwmq3VLlNfGn6",
        "filename": "B1-06-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1BFZ4273ZbV8kdym8NgGzekH5m2AsUlrf",
        "filename": "B1-06-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1-g4uyOWkba8HaYVx8_ydEXCKERgv7GpO",
        "filename": "B1-06-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "109sMLC0cNVcWU8XI28bUtAsPfcDJu-O_",
        "filename": "B1-06-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1cYwlOE1xLaB4-Z2EZqLd0muX7tJO9jqH",
        "filename": "B1-06-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1RRcRZaelJ97KelFi8bzOn_GQ2zVCSBVq",
        "filename": "B1-06-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1x5pAkOGPNP1KkJ8SLuztnSO6SoeH6A7G",
        "filename": "B1-06-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1YaoovhXfcGYTHu-aH4sWDHqRx4xA2IhJ",
        "filename": "B1-06-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "16m3t5uj2cBNCCUHqwKsxejixCyRROAcJ",
        "filename": "B1-06-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1nUsnxb5iGCmPDiSWiAIBQe4Iix3y0tfG",
        "filename": "B1-06-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L07",
    "book": 1,
    "lesson": 7,
    "titleZh": "怎麼到飯店去？",
    "titleEn": "How Do You Get to the Hotel?",
    "folderId": "1f8XI-fzeX1cFmW4OeB7zs9MdSaszV8qK",
    "tracks": [
      {
        "id": "1zIPbe7y5l5sWTvUG6m8Fal55bWGaxCra",
        "filename": "B1-07-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1l0TNjXOQeVddkce0Ewt5I-_kvkrdrHcy",
        "filename": "B1-07-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1JfM45_dGtmw-Cgwn45l5OcHSXbYAF6iF",
        "filename": "B1-07-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1DURSzQz_0cZpTMOkPQCIiTGVPdmL12-b",
        "filename": "B1-07-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1tmfCNXzzviVykr7oc3diLbN1EGApqZo4",
        "filename": "B1-07-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1ZFjZKpA9AyZH5b1tTsEbIxj-6JR-hcmP",
        "filename": "B1-07-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1u9gW9dLwaaGqbcsDPxRxLHSbeslmSH_b",
        "filename": "B1-07-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "13D0kRIobX9woSUMMocqx6Noz4CDYqqhM",
        "filename": "B1-07-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1NBM32hetSzF1WDBLs9tHOfd8PNLEdIWX",
        "filename": "B1-07-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1ZrmcOrj_syw1WDpefkj15U_xzWiYBeFc",
        "filename": "B1-07-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1cBVHmA90nFZ5E-ZRoyD317NzYc9NGoJN",
        "filename": "B1-07-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1xs6b17qpbggOWM7xHwPwvhGmyyjMQ4WU",
        "filename": "B1-07-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L08",
    "book": 1,
    "lesson": 8,
    "titleZh": "這條裙子真好看",
    "titleEn": "This Skirt Looks Really Nice",
    "folderId": "1ToEjwJPfqclDjuJ2-JkChAmUkU4mJkWn",
    "tracks": [
      {
        "id": "1Yx4dw4_L6gbhuakYBtyhuDKGhq70dTrH",
        "filename": "B1-08-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1Bt3iNgXDyf_9tGooulThPzQlHsnqHmxT",
        "filename": "B1-08-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1iyftgHJJK6Al-keVt-huhctIsgkcgJrg",
        "filename": "B1-08-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1Pp0AJtWGdyO7tpyTVL3-TbZlhImhGQaH",
        "filename": "B1-08-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1gMcTsmvM1xW6AhoNU55YiyjZNMcnQeHL",
        "filename": "B1-08-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "100REoS2FbokQrvlTWd6Wo7L6zOMXW_t0",
        "filename": "B1-08-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1C6Z_A4Z4FRjnoElHNSoEaX3K0xt6qqky",
        "filename": "B1-08-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1O_1thJXl09DZT2LCwOSW8DfNjzUSlDFk",
        "filename": "B1-08-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1elV1pV3KY1RoP5w6BHIemLjq56Vru6t5",
        "filename": "B1-08-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1D_YeQLCXg-lsOa5ms8HpOxXtIuiVq-Kc",
        "filename": "B1-08-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1q4to9B7qYbPwsBiiC1NjsjCkDE-CyMqd",
        "filename": "B1-08-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1i8csyiNxMObD2CHSDvrUk9gNCPX7Y9n1",
        "filename": "B1-08-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L09",
    "book": 1,
    "lesson": 9,
    "titleZh": "我的中文課",
    "titleEn": "My Chinese Class",
    "folderId": "1gdzmkg5JE9UF6Yit2AxbxJnrBKWtbmMy",
    "tracks": [
      {
        "id": "1kZG1sW-iHrvxGJnmvA15oq7fy67G4bFb",
        "filename": "B1-09-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1_kHXN1nZ-eSHGYsLJ9XPjfsaGfeuSrIi",
        "filename": "B1-09-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1Ik6HJjZfHbwriSrclL5VXp3XDOqhwiYh",
        "filename": "B1-09-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1K5_X9JfObRUEH9ym9Ti3Jm8junGpF0Qe",
        "filename": "B1-09-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1qbey5NWiVp7isS8-EVWwSPEza5aZDFA2",
        "filename": "B1-09-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "16u1GjgZ80BkTYdfWSft8fOIwLo4m3rDZ",
        "filename": "B1-09-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1RgwjiUk_sqNfcnteftPDP8krUIN5Zgf_",
        "filename": "B1-09-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1iJPwDHTo-wlLJug9W7YRm28HETJX7_Pb",
        "filename": "B1-09-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1BUgaNM4JmbXKjAYC3DgBt-jim2q5BGNI",
        "filename": "B1-09-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1izO39t9IXq1Q2hAd7BPCmS0NPPBwn01L",
        "filename": "B1-09-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "12xwIoM_8yW4LI3mT6nKDjT2H1-FWvtL7",
        "filename": "B1-09-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1g0I2yiNhPvz65xO681tP3bpcP-PzWrZz",
        "filename": "B1-09-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L10",
    "book": 1,
    "lesson": 10,
    "titleZh": "最近感冒的人很多",
    "titleEn": "Many People Caught a Cold Lately",
    "folderId": "1jmh7VUZDes0VO6TESczDCdHg-YHh20Ku",
    "tracks": [
      {
        "id": "19swY9Bt-7oecnJ2CsJstyDpsccDPr-XT",
        "filename": "B1-10-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1SPHI5_c0AOgkesh7OX2kGJLxZsXWetX8",
        "filename": "B1-10-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1uIhF4UCBe_o7zGPzfr5Pv6e7N_81VVtN",
        "filename": "B1-10-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1sWn2oD34eVZqlFWqErXQBfBo2JzVkvWQ",
        "filename": "B1-10-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1AHdQnJ-MzFkaCb521ltXgGheJy21wFXL",
        "filename": "B1-10-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1rK76HzWPsrBTbgYYRYkA9Z_VqttFtaMC",
        "filename": "B1-10-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "18Kp2v0wSK0n0lojgQgcUnLRA2sUeU9qe",
        "filename": "B1-10-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1JVCYVhQDuT1c77GjX85h1DdlcOYYPfLo",
        "filename": "B1-10-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "12m_2WmOznHkfWrBtDDELYFgbupebpKV2",
        "filename": "B1-10-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1I9_97v7kaTJAlitefWUdLtNTEVfc-O-5",
        "filename": "B1-10-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1z8TKI5DakVyrZIOnhYvRyMZEOU0sMkPm",
        "filename": "B1-10-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1VnQKa3amxkFRMv6S7v_jCEIIzVRF6t2Z",
        "filename": "B1-10-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L11",
    "book": 1,
    "lesson": 11,
    "titleZh": "你們是怎麼認識的？",
    "titleEn": "How Did You Meet?",
    "folderId": "19jc6gOe0AP5SN2YaVO88zKpDK0R2UuYi",
    "tracks": [
      {
        "id": "1No3s8xzPXFq3PZ4rNwNiSWOD_IFFg8Jm",
        "filename": "B1-11-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1GVv7re1LnqxKeXRLMHk9P6NrTG2s963E",
        "filename": "B1-11-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1NJeyXTRY7cFl4vWRepUxCVhhY8aFLbdi",
        "filename": "B1-11-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1y0I7H16Xa5U0grE8JDL1-jrnAJlTeppj",
        "filename": "B1-11-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1M2uCRKTARCKHeKaGaacDDs1rUg53YEmO",
        "filename": "B1-11-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1K7KIPRpRkeapB-IUmsz385igVlcLWSkJ",
        "filename": "B1-11-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "149dMK6ZDkWRiueYyLpBuJUrkhJMS3c_T",
        "filename": "B1-11-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "19DhtLs0Jbh_TuJ-JktZw8japH2i3MGE9",
        "filename": "B1-11-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1Z2T6sbyG2gPa0_jWyeQ8Y-utRYtOIoGE",
        "filename": "B1-11-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1DuL4EgAmTsecfwHarr4zON0G0SsKfveM",
        "filename": "B1-11-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1Dd90lGiPgY9rNZ6goFjwz_eNiQMJSdP4",
        "filename": "B1-11-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1gHzE5YzHrJLdPcLxoeVTSxk2LCAyt2KW",
        "filename": "B1-11-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L12",
    "book": 1,
    "lesson": 12,
    "titleZh": "你想做什麼工作？",
    "titleEn": "What Job Do You Want to Do?",
    "folderId": "14F3SdhNNImbD3obn4mFggLeJWWbLk9PK",
    "tracks": [
      {
        "id": "1BpiR5e4hJr1l2c-RSIvExdksYjhLk-a-",
        "filename": "B1-12-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1KgeTiFMr6GG_7w28HgwGbm24Yy-vEVyb",
        "filename": "B1-12-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1nJst9oaMOko-AecV8a-sSvyAo0pw1FU7",
        "filename": "B1-12-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "16F7QjD7cB3MmeaPJPF4kiSSbIlPeDZI5",
        "filename": "B1-12-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1AspLDuE_2l3vDvjI7JvGjOoh2kQKhF5U",
        "filename": "B1-12-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1QGeF2168M7khEGrCGbc5MbBK6s1z_MpZ",
        "filename": "B1-12-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "19EpPvAnIeILvrq4dFXH7QBIRfc6Gh22l",
        "filename": "B1-12-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "13ysES76IXa2aNg8-toWlhj7aoCLhZfYR",
        "filename": "B1-12-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1BbujOmQm5WQk3pg38kW9-oxYX3u7YBY7",
        "filename": "B1-12-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1_WVEZmvwqIBkrMPtMddp_5pmBmRSHY9v",
        "filename": "B1-12-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1mHOPFVWzRtIDux2fdAHwIG9g1LMeBtwg",
        "filename": "B1-12-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1EeRrGUmSH3bcrCW90J4T--kIocSq76T1",
        "filename": "B1-12-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L13",
    "book": 1,
    "lesson": 13,
    "titleZh": "用手機上網",
    "titleEn": "Going Online with a Smartphone",
    "folderId": "1iV4-muH76FqcRh_-zWx2yM0IW8cvGc10",
    "tracks": [
      {
        "id": "1w16aVaj9pcp6lDSUq3Y2azHVyL6PIVZ7",
        "filename": "B1-13-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1nDu-F087ggPvGEn7iETx_g_e1pYn4dqo",
        "filename": "B1-13-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "16QDnl9JvgjCymDOdtrFl8MIGwM--THDJ",
        "filename": "B1-13-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "14JKSE_YJc-31Tn7R580uEfIWwJ-lZ1y-",
        "filename": "B1-13-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1GXnE4XH9kapDa1ZSePnpUxn01hP6MZUz",
        "filename": "B1-13-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1rPUldift3IrX135D6YdqT4in7ItKQiKo",
        "filename": "B1-13-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1rF2_EZui6zXfrY7DXt91lfqjtYd6qstu",
        "filename": "B1-13-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "10ryec-OT2N4xQi_ZJiOQncXjs1eMUQLT",
        "filename": "B1-13-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1JECD3cyd2W65qDVQVlrHoZWWcP5XDWY9",
        "filename": "B1-13-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1MTv8fcZEm3nNmIpdi9lmX_avZMhiJnCh",
        "filename": "B1-13-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1oXrfkAMwTfGyGJClrxTvqdN2Y8FHckFq",
        "filename": "B1-13-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1umepL9iXW92mZ3npUFgPHNkDz6xuLJ7I",
        "filename": "B1-13-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L14",
    "book": 1,
    "lesson": 14,
    "titleZh": "跨年活動",
    "titleEn": "New Year's Eve Activities",
    "folderId": "19hiyTrlvIFCi-bFzTzdCSqHGKKavMGS1",
    "tracks": [
      {
        "id": "1IBUd1OfZtMtIl8j0d_6mIvIpkLuHgVj8",
        "filename": "B1-14-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1y_r461LBugw7q0GUu5hqcZtPYi3yl4rs",
        "filename": "B1-14-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1L4021sJ25vssDOPiS3VK_vdh8nYfJUX4",
        "filename": "B1-14-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "13Ma9Bvx2I1FkClBEbDxG22CO_t1GgTRK",
        "filename": "B1-14-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1AgNUWNC5Db22ism76JYEoxcMODzdLBb5",
        "filename": "B1-14-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1JX8seVdBKzivvaaDNmEtZGkKudrIIg20",
        "filename": "B1-14-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1v2SIGjr67_yqqdadippdXA187zsMJYT4",
        "filename": "B1-14-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "11Ee-8ZQO3934RJM-40K5tvMn_-Pro-Cu",
        "filename": "B1-14-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1wAd84H7CyETpNgZ5VmYfXzn4FcJSiatu",
        "filename": "B1-14-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1DWwAPbC3D3HG4QqUkoZQmlbX6y3Pp4b5",
        "filename": "B1-14-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1d8zL-3obFwSTRH1IpG7oruANZhHro-b1",
        "filename": "B1-14-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1aOYyn0qrgABN2xdbVz612SbeE6ZgCcqy",
        "filename": "B1-14-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L15",
    "book": 1,
    "lesson": 15,
    "titleZh": "十二生肖",
    "titleEn": "The Twelve Chinese Zodiac Animals",
    "folderId": "1L175gjHFcn7UmRthVUo_GfnO3x3AvFad",
    "tracks": [
      {
        "id": "1FwKO8MQ3EHAfVn37EWAoMAjBz4N2THbF",
        "filename": "B1-15-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1xEeGvys7xglyXOy6qQAZIbH3l1Hfnroq",
        "filename": "B1-15-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1fnOWWIuSTOgf37uwSTy9bVn5FSfMhs5c",
        "filename": "B1-15-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "10aHRgs4UOlxi2UahPXAlzqvpADmXiv6B",
        "filename": "B1-15-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1SQYpnVV4XOqkTeU8nX-fJcd5evwKeuG-",
        "filename": "B1-15-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1ttekW6xwJnFbpjnkre-1x4AsYdNoXk9T",
        "filename": "B1-15-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1dGOykKxaNScsdzB47sEyeJw6YJTXrnGd",
        "filename": "B1-15-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1avJh7lGs0zMZGOB1IxlJDvd7hiLYMx_p",
        "filename": "B1-15-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1FHMO_ANjTPgnJV5tOKDirtbNhw4YIhXv",
        "filename": "B1-15-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1_U23vz9Zpnu5kJ5ctoTitIXtV9IGGZ_V",
        "filename": "B1-15-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1MTR0oxbyYnKqbrSylILCNclvesZwzOC2",
        "filename": "B1-15-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1n2Dsql2zjTQTY8D1pdRdYW5ChnDIF_kT",
        "filename": "B1-15-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-L16",
    "book": 1,
    "lesson": 16,
    "titleZh": "在台灣旅行",
    "titleEn": "Traveling in Taiwan",
    "folderId": "180NoISHcrFpfzm_UgCRBPRDCdsxanwgq",
    "tracks": [
      {
        "id": "1RABFMz0IGrpR-L3b7Lv6QbvrxOt0Fzan",
        "filename": "B1-16-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 1 (對話1)"
      },
      {
        "id": "1MslALJQadXvZVyunqKIXhmnF4cF_LLDG",
        "filename": "B1-16-2-1.mp3",
        "category": "dialogue",
        "label": "Dialogue 2 (對話2)"
      },
      {
        "id": "1w3rtM_3tIMgBU8uBPtK0n5FoRmpKOutA",
        "filename": "B1-16-3-1.mp3",
        "category": "reading",
        "label": "Short Reading Passage (短文)"
      },
      {
        "id": "1MpJIhPqW1XKo1kg50WMFkmtPb4Jj8cfT",
        "filename": "B1-16-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 1 (生詞1)"
      },
      {
        "id": "1xkQH3vhxpZlWtbOyu4Mq1VcwlkB3x2wQ",
        "filename": "B1-16-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary 2 (生詞2)"
      },
      {
        "id": "1oF39cTttpAxzwXyQ8EtLVfFhFVnF_1fX",
        "filename": "B1-16-3-2.mp3",
        "category": "vocabulary",
        "label": "Reading Vocabulary (短文生詞)"
      },
      {
        "id": "1r5TRB1WNe3Uy1U72m4jMNASwwtWu-M0e",
        "filename": "B1-16-1-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 1 (語法例句1)"
      },
      {
        "id": "1YgHI6G4-nMzp7PUkcUzuFXgyQlxwPR_F",
        "filename": "B1-16-2-3.mp3",
        "category": "grammar",
        "label": "Grammar & Examples 2 (語法例句2)"
      },
      {
        "id": "1FBup-l96lk5AfXJtTzwsQwJUHt30_zgl",
        "filename": "B1-16-A.mp3",
        "category": "workbook",
        "label": "Workbook Listening A (作業本聽力)"
      },
      {
        "id": "1XObES7gLdJKXYztng09_bKiclXmbb0KL",
        "filename": "B1-16-B.mp3",
        "category": "workbook",
        "label": "Workbook Listening B (作業本聽力)"
      },
      {
        "id": "1KvcxTrp3MwGN44FDStT8FMNO1gWGJJls",
        "filename": "B1-16-C.mp3",
        "category": "workbook",
        "label": "Workbook Listening C (作業本聽力)"
      },
      {
        "id": "1S3kNHgy5jac2-E6QIqwIGZnvDP6EOvyV",
        "filename": "B1-16-D.mp3",
        "category": "workbook",
        "label": "Workbook Listening D (作業本聽力)"
      }
    ]
  },
  {
    "key": "B1-EX",
    "book": 1,
    "lesson": 99,
    "titleZh": "第1冊 模擬試題與複習",
    "titleEn": "Book 1 Mock Tests & Listening Reviews",
    "folderId": "1CVddKzozDowy0q7GpTdtKibkrLn4EsV1",
    "tracks": [
      {
        "id": "1WNbgmA4wBXf-0cuUtifGdb4r0fKwFEdr",
        "filename": "B1-Test1-1.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test1-1)"
      },
      {
        "id": "1BFVX4fYmw8O7tm3os1QN9_IO88yW0PlP",
        "filename": "B1-Test1-2.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test1-2)"
      },
      {
        "id": "12QH0evYGV69LhTMxYHdwuEC1xlL4EHFI",
        "filename": "B1-Test1-3.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test1-3)"
      },
      {
        "id": "1oIbc2nFkWzBABvKeRKBO4FFAz9xumwPO",
        "filename": "B1-Test2-1.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test2-1)"
      },
      {
        "id": "1AO_vA4DW8zajsFYltZlbn1DjnE394Jlw",
        "filename": "B1-Test2-2.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test2-2)"
      },
      {
        "id": "1Vk2ylvPcklTMHiBcUIepH80KHIkLhBf7",
        "filename": "B1-Test2-3.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test2-3)"
      },
      {
        "id": "1yyuCs-n_l5HRJPJirmdXyxfjWY9rm_wi",
        "filename": "B1-Test2-4.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B1-Test2-4)"
      }
    ]
  },
  {
    "key": "B2-L01",
    "book": 2,
    "lesson": 1,
    "titleZh": "認識新朋友",
    "titleEn": "Meeting New Friends",
    "folderId": "1rt7gKOwTMeiwgSeVbbFJKep-uJTNijun",
    "tracks": [
      {
        "id": "1DW_8KjNeu9d2i2lSJqJfYYX_smdGPzzN",
        "filename": "B2-01-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1NQTBjEW_J4LeJefXrAniYBZ00c-b-iqq",
        "filename": "B2-01-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "15nm_OJ4Kahfz8CJyw6nK8FJTpQdtwYgb",
        "filename": "B2-01-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1fg0sdp21c2z4YnX_valRXFI6muavK1Tq",
        "filename": "B2-01-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1U7Tl0mMTaHRgnVRuQ72IQUFfHp01wWfh",
        "filename": "B2-01-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L02",
    "book": 2,
    "lesson": 2,
    "titleZh": "我得做家事",
    "titleEn": "I Have to Do Chores",
    "folderId": "1i5DvzK9jfzu9eS4T_xbNuIaXCernPiUu",
    "tracks": [
      {
        "id": "1e7XsmgCtBfuMDhjPK9NXJBb8uv2vPBts",
        "filename": "B2-02-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1nS1_rsa621G9lX1rHcSFNR505j0RelDY",
        "filename": "B2-02-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1iI_dGtP9TuWycBHBL_tWbUadapAeNxO4",
        "filename": "B2-02-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1RIs_dd87R_m4rJxIVPDjlQ9I32dH56s3",
        "filename": "B2-02-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1j3cn5Ma_xLfZoqiQ7Ip25E-ps4Vgk75R",
        "filename": "B2-02-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L03",
    "book": 2,
    "lesson": 3,
    "titleZh": "我要租房子",
    "titleEn": "I Want to Rent an Apartment",
    "folderId": "1UsdRbFXg7N2BF1SFr_KdSbyQknAmc2HT",
    "tracks": [
      {
        "id": "1AWJyc9GUrQ9ww-Rq2RqduzYrSE68fGPl",
        "filename": "B2-03-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1d2LxuQfD7C11Ya1nD1fYfryIrEv-kKj6",
        "filename": "B2-03-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1cbXWn1w2xhf5JN4kSfpcaQJLpLUJDm44",
        "filename": "B2-03-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1ysGxxZcofbQwlbFLUuYFualWs3MaoTZU",
        "filename": "B2-03-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1hcBSKe4lXljoNfxZ8drmtK4dul5aJDu-",
        "filename": "B2-03-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L04",
    "book": 2,
    "lesson": 4,
    "titleZh": "逛夜市真有趣",
    "titleEn": "Strolling the Night Market Is Fun",
    "folderId": "17vqPOJTDLyxcHJe8JA6nKLYeZ5W9Eq9I",
    "tracks": [
      {
        "id": "1S0nA-O2GA5RPodL5Ww4l7b4rBZUhnVAn",
        "filename": "B2-04-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1IYVn9crW4DeGg6QL_vVTpJNmfT9pafIH",
        "filename": "B2-04-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1-OUDY0-lus8mJS8jMNPcTcpAoclFkOMg",
        "filename": "B2-04-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1oh0ByOpGhFAR3vGRS0htZqVjbIgBuCie",
        "filename": "B2-04-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Zii-m1PNHFtP9mQcWYl6WoErpojmQCYO",
        "filename": "B2-04-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L05",
    "book": 2,
    "lesson": 5,
    "titleZh": "歡迎到我家來玩",
    "titleEn": "Welcome to Visit My Home",
    "folderId": "16hINbelKgP5h96E0uR8jQYK6BaVf6qnH",
    "tracks": [
      {
        "id": "1tvHNHgPwkwZcAB8ZjffKfPCx71QMPxGw",
        "filename": "B2-05-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1bzHDCxpjMjvLpZeQLNoMZVYPyQ5oxxPg",
        "filename": "B2-05-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1w6vSl_NaJOlHx0EEgjicYsUXXyf_K0Ds",
        "filename": "B2-05-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1Icj3BMBveh8aDTP_hJucxBrMdJZctYGZ",
        "filename": "B2-05-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1uNO0ZrhUzuWvlfPw-6T63sb7TqQe05J9",
        "filename": "B2-05-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L06",
    "book": 2,
    "lesson": 6,
    "titleZh": "我們去KTV唱歌吧！",
    "titleEn": "Let's Go Sing at KTV!",
    "folderId": "1C-JS3RY7fUYwd7yiu4OYe6z5PDnKbnO-",
    "tracks": [
      {
        "id": "1J1Xb4JJqW-tvPYLLd0I1kFnPrMUZY4iX",
        "filename": "B2-06-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1G2B21gPifJL9FDY4V-bOtETGqND9op9H",
        "filename": "B2-06-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1P7h877dM4lwgAL3ICl4f1OwUHn98rMK3",
        "filename": "B2-06-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "164NG7m5FgSY7zQQGJZkueESMbO-ckUTI",
        "filename": "B2-06-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1jAoLjRImXuXGobdWltP2u7FbjdsI3Nlv",
        "filename": "B2-06-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L07",
    "book": 2,
    "lesson": 7,
    "titleZh": "坐火車到花蓮去旅行",
    "titleEn": "Taking the Train to Hualien",
    "folderId": "1kaYzvBiHCGXJDdL79k_f1c1q02Y0_nsk",
    "tracks": [
      {
        "id": "1bBj7MjUXJneCwKPAlMOzWXPNxHiL5Sd-",
        "filename": "B2-07-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1b3g2-KCpfYsRydf3G1v-mXKPnB4nc6WJ",
        "filename": "B2-07-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1mknIuNkSEwugS2Sg6fz7GSZ8JS8Bcp4f",
        "filename": "B2-07-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "19RFuyAB5kCJHkofgD6JTEDK5tNQA3ZlN",
        "filename": "B2-07-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1d51Z8QVYd4rUC0ln6PQ73LToGBzpuEzG",
        "filename": "B2-07-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L08",
    "book": 2,
    "lesson": 8,
    "titleZh": "請給我貼紙，我要換史努比！",
    "titleEn": "Collectible Stickers & Snoopy",
    "folderId": "1FBlVUGvNFraPjnZiZTFfEoAOUuI9vd5H",
    "tracks": [
      {
        "id": "14SM716zcbmPwhkgDIVOigyaqM4Z-nr6t",
        "filename": "B2-08-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "19SwUS9vvTYOrzHfQdDxkd_NMLNTb_aup",
        "filename": "B2-08-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1m3ASHrHYlWt0mbzr-4c_nLClgh_pgOGC",
        "filename": "B2-08-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1cNm5XuKVf7zWW_6coiicOlp7BCjOa0bG",
        "filename": "B2-08-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Lqa_ux76cL5fBGk1wp2sHCv-ch1tLAks",
        "filename": "B2-08-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L09",
    "book": 2,
    "lesson": 9,
    "titleZh": "你怕考試嗎？",
    "titleEn": "Are You Afraid of Exams?",
    "folderId": "1GWjVJwAJkqJhDSJUTqqPkSs4H9rcHev9",
    "tracks": [
      {
        "id": "13bY20Zsn-vDJmWAYLE9VyVTYNHJ33NGZ",
        "filename": "B2-09-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "183YVW_1B1jGOdzb2VsfjryykFDCxBZ__",
        "filename": "B2-09-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1jqXHjrZGX8QMKbu-j_Y9qsqkvnJCBdMh",
        "filename": "B2-09-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "12URLZC-bOVst9QVYpGNt-vPN1ktf_5lp",
        "filename": "B2-09-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1oAe3s90xl6pvE-n8NCUWUJuXJgXw9JxL",
        "filename": "B2-09-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L10",
    "book": 2,
    "lesson": 10,
    "titleZh": "下課後一起去健身吧！",
    "titleEn": "Let's Work Out After Class!",
    "folderId": "1EzIGlPy1i9nlzEBZFKyYz8M78xQCxcXk",
    "tracks": [
      {
        "id": "1H7dmH877ntO229IilIU-adQYSf532rO_",
        "filename": "B2-10-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1JBNKSOcLFYX_DBfJuu8M1c2_Ta7OfaDU",
        "filename": "B2-10-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1Eqx-YwP3JzPUIsZnsuteaIKSKrKYR0Gn",
        "filename": "B2-10-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1YCfdkDgecAdFab8G1ptltIJVwVroJFAR",
        "filename": "B2-10-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1cUEq5OipyIsOdyOWyiDadiHg49kejSYO",
        "filename": "B2-10-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L11",
    "book": 2,
    "lesson": 11,
    "titleZh": "你想參加哪一個社團？",
    "titleEn": "Which Club Do You Want to Join?",
    "folderId": "1AiddwN4TINPK_DX3SZc4ja09XxdWAs98",
    "tracks": [
      {
        "id": "1ZU3UsKDS6E7MiMXNGtv-Si7cOHklYeLO",
        "filename": "B2-11-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1WyFw_4ZTnJIXX4RBMfa1HkMdU49h-5Ka",
        "filename": "B2-11-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1Vc7X32D1okNHLKHxVmHrhHMPFeW-3qsz",
        "filename": "B2-11-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1dIzMk6byghNURe8gR9s1OMgQexQeiZ5t",
        "filename": "B2-11-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "13ZBfwXNbhQsRk2rRV33yu8PKmLxlRmN5",
        "filename": "B2-11-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L12",
    "book": 2,
    "lesson": 12,
    "titleZh": "小職員？大老闆？",
    "titleEn": "Junior Staff or Big Boss?",
    "folderId": "1_Iy704QAJ-wz5TW36hw75SSNupB0AGYA",
    "tracks": [
      {
        "id": "1mMB7ALOuPTtOUc-2F2kDaBbYLoZX-zQR",
        "filename": "B2-12-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1WX7yVcOHNm5g5ILF3q9gU0JI1t7jELsY",
        "filename": "B2-12-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1hkEAP_GrsLRqo67b2q4j98keCowzsL3I",
        "filename": "B2-12-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1lSaOv4DAmL71oGfKbEkW7H7sCPPrBelC",
        "filename": "B2-12-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1IoDWEL7cnfyoB4xkbkn8K8ab5Pog-gZZ",
        "filename": "B2-12-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L13",
    "book": 2,
    "lesson": 13,
    "titleZh": "我要買筆電",
    "titleEn": "I Want to Buy a Laptop",
    "folderId": "1fgJqellLsbFhbFh2OYodkwqfeEoKufz5",
    "tracks": [
      {
        "id": "1ZQfyn1pvZSS7ByBV6GlTZtG_8QmbX7a9",
        "filename": "B2-13-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Ddl2iFp4JoxcMKBPjUxQD5K1XRZXDLuT",
        "filename": "B2-13-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1olbbEsjoOveCZem4K0oU5ZCipu85PLw5",
        "filename": "B2-13-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "14os3vHds8Ec2GOMJrnz6XiRg_GH3Szn1",
        "filename": "B2-13-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1LEdsMBxYVVpdRq4lGzbhi37i_vpE-ZWD",
        "filename": "B2-13-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L14",
    "book": 2,
    "lesson": 14,
    "titleZh": "年年有「魚」",
    "titleEn": "Abundance Year After Year",
    "folderId": "1jH6tb30pBqsrcUeEpqcCUcmxMsKXiMEL",
    "tracks": [
      {
        "id": "17DyLJWdooww5q4jhN5Twar_X9CbfIvVm",
        "filename": "B2-14-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "11hxWtMIy5bbVfWtsk4nlIj637OvpXqMw",
        "filename": "B2-14-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "18wS41O_JVM3beH_jIgv6ZXnWvY9E0Cw8",
        "filename": "B2-14-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1SrxZToxWIR_ybhsCRMhmK6V5WxaErNfD",
        "filename": "B2-14-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1emrOKAY1cpp6FgweG56aVABmupnj0GzW",
        "filename": "B2-14-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L15",
    "book": 2,
    "lesson": 15,
    "titleZh": "孔子不知道的事",
    "titleEn": "Things Confucius Didn't Know",
    "folderId": "1wJhXfhLauCEANYgx_u0tAby7sdRdtk4O",
    "tracks": [
      {
        "id": "1O4OqgehqF2Lk3VBzstE_rDTvfs6d_VpW",
        "filename": "B2-15-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1rD8LEf465EIplr6TSyqtGJEhosAAWUIL",
        "filename": "B2-15-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1w7JSA0zlJm9n54aQI_8W83Fs1Pp0jGUG",
        "filename": "B2-15-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1eBJD7vdDe_Bo5fL68ghYvEhMda_fT5kZ",
        "filename": "B2-15-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1pvuguDMNoa8fv62zBHuU8CdnOXwjbyaP",
        "filename": "B2-15-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-L16",
    "book": 2,
    "lesson": 16,
    "titleZh": "世界各國的朋友",
    "titleEn": "Friends from Around the World",
    "folderId": "1TQQLGa64uOy-dv9HEsvgIr3K8Hih-MPV",
    "tracks": [
      {
        "id": "1nLV9Rg45jO1UVJINBjuFtASvdLyOnbQe",
        "filename": "B2-16-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "15iCL5gCLn4e4-NcX5zJ2YLV2E5_L_vRD",
        "filename": "B2-16-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1LmGBW-6fyELOinjIuhdZqqOW4w6ohaUB",
        "filename": "B2-16-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1EreJjCS3xpAMFmXAj_Q4U66jz9EHXJjk",
        "filename": "B2-16-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1gSY-ByEqpb6ClD69xtjVNPG9ic0N1xIg",
        "filename": "B2-16-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B2-EX",
    "book": 2,
    "lesson": 99,
    "titleZh": "第2冊 模擬試題與複習",
    "titleEn": "Book 2 Mock Tests & Listening Reviews",
    "folderId": "1403LNSgSM32XSJn8-a-XmUyFEKGKH9AT",
    "tracks": [
      {
        "id": "14TMEWNxRA2TRwZN4WekdyKrP5wbfGIzS",
        "filename": "B2-EX-1-A.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-1-A)"
      },
      {
        "id": "1gvG_n4pWZORAInbzkq7QyJJwNuWdYZcu",
        "filename": "B2-EX-1-B.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-1-B)"
      },
      {
        "id": "1WTZpKzhyvKcjU_oDmddmJ3vHqbx_G39f",
        "filename": "B2-EX-2-A.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-2-A)"
      },
      {
        "id": "1SydX3SXD21OG4rThEZwx75Wg1u8v8yt0",
        "filename": "B2-EX-2-B.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-2-B)"
      },
      {
        "id": "1XplVcE4moX1az3l1q60h29GnWjkJEP4a",
        "filename": "B2-EX-3-A.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-3-A)"
      },
      {
        "id": "1ok1YWHhPwW1LUtToDCR8R6gPU0201SCH",
        "filename": "B2-EX-3-B.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-3-B)"
      },
      {
        "id": "11orqTU2-OKwu1EGqdY4cJl8eoczqlikC",
        "filename": "B2-EX-4-A.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-4-A)"
      },
      {
        "id": "1lUzjif_jRzF1tIH3vZ0ORdCdaEorXwi5",
        "filename": "B2-EX-4-B.mp3",
        "category": "mock",
        "label": "Review / Mock Test (B2-EX-4-B)"
      }
    ]
  },
  {
    "key": "B3-L01",
    "book": 3,
    "lesson": 1,
    "titleZh": "我的夢想",
    "titleEn": "My Dream",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1paacCXcKJ9pfiP3lCSJoRxYIqnSYkAtl",
        "filename": "B3-01-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "122Qq5rfM_q5W8SRHqz4csqiE3oxayRA8",
        "filename": "B3-01-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "11M1r5UDI-CNd6FWnP72JxHtqnLE2vlNS",
        "filename": "B3-01-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1BMpDHDGu-6H58HNmTlg2N68uiFJK6dkA",
        "filename": "B3-01-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "157nd758DnN_F_QxYqhXbtsCAJoLauX3H",
        "filename": "B3-01-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L02",
    "book": 3,
    "lesson": 2,
    "titleZh": "便利商店真方便",
    "titleEn": "Convenience Stores Are So Convenient",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1XEMpti7NxKUPY-omrjCIIwyqcyyUFmZ0",
        "filename": "B3-02-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1tu21dbdRlzVGD1htcMS3uxOT0-PJSTEs",
        "filename": "B3-02-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1iBuBcfH61sUq9hEsNVQsb4mGXRytqJ0g",
        "filename": "B3-02-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1Q89pWAcfN8T3v9cLYHzZaU_G9SQrl73A",
        "filename": "B3-02-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1MBmRL-NxUJeuXxODYbn-fh_7b8VUYdgY",
        "filename": "B3-02-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L03",
    "book": 3,
    "lesson": 3,
    "titleZh": "貨比三家不吃虧",
    "titleEn": "Comparison Shopping Pays Off",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1oegL4IcZM7bHuE63o9r6tyMmosXwLs7c",
        "filename": "B3-03-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "15PAwLxw2aYX633ZGw-ebNoR37BLnJcLn",
        "filename": "B3-03-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1cmBlAugwhxS39auC66pE3ryR1IPW_BKi",
        "filename": "B3-03-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1QpQUYf2KXYoguzrTuPGpriw2zXXyapkd",
        "filename": "B3-03-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1EUmafAsJmjwJAWEPZVAiyhG6b3KN9Et8",
        "filename": "B3-03-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L04",
    "book": 3,
    "lesson": 4,
    "titleZh": "孩子滿月了",
    "titleEn": "The Baby's Full-Month Celebration",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1ePvpeG0xUJicLffdX3vAB1LNI9UrkuyY",
        "filename": "B3-04-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1ELtwPqRX9rZHcc5_8I2l5m5VUDry_nta",
        "filename": "B3-04-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1ZFtizUW-UOGdFO0pNJTifd9LeiQIvEf0",
        "filename": "B3-04-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1SK_uEkLr0IiJsrR1LTXOOpNVjsPHXwWu",
        "filename": "B3-04-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Nvn2aXUxRnTiBdm2AUY6yejBtlB13y_n",
        "filename": "B3-04-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L05",
    "book": 3,
    "lesson": 5,
    "titleZh": "地震和颱風",
    "titleEn": "Earthquakes and Typhoons",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1fQHqfs6wL5uLn0zL0XEELDIEMd2TZ8bs",
        "filename": "B3-05-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1tD34FIBPPfj098c2NFCOEUic3dnns63F",
        "filename": "B3-05-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1gL4VN0Rk1FuwViRsw5ZZZUz6BYcZkrbV",
        "filename": "B3-05-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1Ljb961R_GuEaPoHv2yK1jXDb3gkjOKZf",
        "filename": "B3-05-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1kE-keqUfH8lwVTCwkQmEez3ftLFIT38Z",
        "filename": "B3-05-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L06",
    "book": 3,
    "lesson": 6,
    "titleZh": "休閒新生活",
    "titleEn": "New Lifestyle & Leisure",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "12TvoDzya2iaq1UZUqGZzmPtI81c-CDGk",
        "filename": "B3-06-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Ao644zkr1VETVA1iwEI7uXFcZ1sDSIlM",
        "filename": "B3-06-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1pIFl7gLPflyW5ml4DyMWHct3TToYcu8j",
        "filename": "B3-06-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1SPZJNofC6YRvDf34zS5clp1myRv16wy4",
        "filename": "B3-06-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1qyXhOpFKfSim09rPDgBBRunX8vK58J2k",
        "filename": "B3-06-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L07",
    "book": 3,
    "lesson": 7,
    "titleZh": "背包客的旅行",
    "titleEn": "Backpacker Travel",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1FKH5qxN2gQeyiJ9cJ3LlhxNpM2IqCsQb",
        "filename": "B3-07-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1g0cy99UB5wjYU6e6zZZudiCh5wthmM5l",
        "filename": "B3-07-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "11Ek_Gcsi2avds5QWXMSsjPijkvMwZz1b",
        "filename": "B3-07-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1HoAQwh9uS3lnBaOJpSDRJPX-_TejHhrL",
        "filename": "B3-07-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1ueigQZotapjDQh9lyfSShtLFk_tAQvpw",
        "filename": "B3-07-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L08",
    "book": 3,
    "lesson": 8,
    "titleZh": "穿著和品味",
    "titleEn": "Attire and Taste",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1DMtIrwAK9dQ4hiZDDAheytZvzMoSVHFH",
        "filename": "B3-08-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Vh8hBtyYo01jJqz5oAgid_iGv_JkWI42",
        "filename": "B3-08-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "15SGuxl_QNEDtvn2Eps2CWFXKL3os6YXb",
        "filename": "B3-08-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1wkm4s9MgZWhjD8eIH9qHX79rUuy7bw0g",
        "filename": "B3-08-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "19rhiF75X2coBDDnTzCFbnDYewUIOoLS4",
        "filename": "B3-08-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L09",
    "book": 3,
    "lesson": 9,
    "titleZh": "誰說得念大學才有未來？",
    "titleEn": "Who Says You Need College for a Future?",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "10gNbbNyK8-0yFdvnWjQIVA8nd50MS50O",
        "filename": "B3-09-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1g8y-EstxLzITwIXPpSw7meGlHGDOKbRj",
        "filename": "B3-09-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1xfJsqjPeviFrUcNDR4GP5DDKN9yw9ba0",
        "filename": "B3-09-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1KP_i986Ird_bGFwv8UHFhgeA-eSJC9Sz",
        "filename": "B3-09-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "13HCiqIz0v8BJlrzIWPFQENGaFIg9nU88",
        "filename": "B3-09-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1jUQKB5Qjs0wU0xLkJSwcO8Co9DArTMJu",
        "filename": "B3-09-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1lk7uHgK-Sy6ZznVACdWRbNsV984ADj34",
        "filename": "B3-09-3.mp3",
        "category": "workbook",
        "label": "Workbook Listening 3 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L10",
    "book": 3,
    "lesson": 10,
    "titleZh": "健康檢查不麻煩",
    "titleEn": "Health Checkups Aren't a Hassle",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1eNBoDM2LWFZet7WuNgj66kwSl5NEDhAG",
        "filename": "B3-10-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Z6J8o2XBUy9DtxyPmEq2O-jJ20S3CbyT",
        "filename": "B3-10-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1oxv08-JCqsKmZeod_JSLLcUzRMuBl_X_",
        "filename": "B3-10-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1ptTrVJQ8qI7oYxfj8K1A4St9u-LhdDjQ",
        "filename": "B3-10-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1CEV1f2ue5VK8clM2Zgf-K9Tv-uaqFg9v",
        "filename": "B3-10-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1WnX7SRaginSsu-WZ8QsIoNY6Gl4LQUK3",
        "filename": "B3-10-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1dXYvxiF7zFaap6EAzk56TSFozIKqB7x6",
        "filename": "B3-10-3.mp3",
        "category": "workbook",
        "label": "Workbook Listening 3 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L11",
    "book": 3,
    "lesson": 11,
    "titleZh": "網路交友要小心",
    "titleEn": "Be Careful Making Friends Online",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1bFtafpax26H_1vWIUpiKPYsM99jdnkXc",
        "filename": "B3-11-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1HAwjlAzpyCJY58zPq7uaf8_FnDlHUGpu",
        "filename": "B3-11-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1rGVewEsHyr7EiyAgmF0tKmSiVxrtQnm7",
        "filename": "B3-11-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1-UT7GcySQGP7kP499h5mavQQBh7mn3bI",
        "filename": "B3-11-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1eqZLuCygx_KB_OLl989UffhIc9o4nqby",
        "filename": "B3-11-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1-17XwgxyLNOMNLfap6vNiLHUW9hT7w3Q",
        "filename": "B3-11-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L12",
    "book": 3,
    "lesson": 12,
    "titleZh": "你有面試的經驗嗎？",
    "titleEn": "Do You Have Interview Experience?",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1ev4WWq7dB59ZcpPqRo_cCSdXCKh_Aq81",
        "filename": "B3-12-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1oJ1LLu2U6mECCF1ZXbPqjSwje9tQlojq",
        "filename": "B3-12-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "16j0chcJK_pKFq09X6-RV0gIcy80xlD3J",
        "filename": "B3-12-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "11umdziwV0tx8iFbIYpAB1LQaN_xLfPM_",
        "filename": "B3-12-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "15zzDgwX5Ru2SBWyYZ6-_W8fY829iRxId",
        "filename": "B3-12-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1y9ASR6DaLoogMQqz5bbvZt20ctpZPLQK",
        "filename": "B3-12-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L13",
    "book": 3,
    "lesson": 13,
    "titleZh": "雲端科技真便利",
    "titleEn": "Cloud Technology Is Convenient",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1Fcr3TQ8lRl1uXhFpLJ4kr3w3PD4kJrPY",
        "filename": "B3-13-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1acVUxDIKHMJlHmnq1jyLzLvUM5xAPnXF",
        "filename": "B3-13-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1RU7no9f2PBr3fkgz0S6Nh_TOW8-ZHodu",
        "filename": "B3-13-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1-t2D9OmOAnwzRKUe1ZOEqzBYJAQV7o5w",
        "filename": "B3-13-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1jclRdhWAjBDDwmSVh17DOjOiQmI7F6V_",
        "filename": "B3-13-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1KUnxPtW18esyGuEtHdA5gonAgjU_Jr6A",
        "filename": "B3-13-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1Iu-q4l6Dt4dM29-vi15B-2O-WnsKabvh",
        "filename": "B3-13-3.mp3",
        "category": "workbook",
        "label": "Workbook Listening 3 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L14",
    "book": 3,
    "lesson": 14,
    "titleZh": "七夕情人節的故事",
    "titleEn": "The Story of Qixi Valentine's Day",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1r7o8pO4PMAADC2bdJkZ8VaZUD10yzG1U",
        "filename": "B3-14-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "175rIds5R-g-qxiwzVypOrBLLNV4TCkbF",
        "filename": "B3-14-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "16cap8mas7Lp54j0Itaz_uu135mV_3caV",
        "filename": "B3-14-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1UlIS5I3_Pjwu4QIijzdAbRV-cLqKpqMZ",
        "filename": "B3-14-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1H0cn69KcK_XFww9hUE_RYGwdSonC1btO",
        "filename": "B3-14-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1B_zXFgBgyra1WUuFxOq5vagVXabGBGcb",
        "filename": "B3-14-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1YNO_uiAuG7caPjeZ24cK6bTDaljuMU9D",
        "filename": "B3-14-3.mp3",
        "category": "workbook",
        "label": "Workbook Listening 3 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L15",
    "book": 3,
    "lesson": 15,
    "titleZh": "去淡水參觀古蹟",
    "titleEn": "Visiting Historic Sites in Tamsui",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1VvD5gqElazP4jo_fSLGCVlYXkUSMm9HS",
        "filename": "B3-15-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1HnNk5GdPltH3tfCCeWYy7AOJWoz7s7KA",
        "filename": "B3-15-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1lT-gvYddXxy8LlWeHB6MFe5Y5MRNbUyt",
        "filename": "B3-15-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1rhIId8_43NgZkeDvcKWc6Zvs-EknWtnM",
        "filename": "B3-15-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1IpruTM-Dl7IUv1is6x-O6oc9AOywNXb8",
        "filename": "B3-15-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1WjX-R27krH1Y_LRHm2gXWR6cfxJENcOn",
        "filename": "B3-15-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1qLIoGLYWHHHoN4CGSgLjU2-vUFZ0yyD_",
        "filename": "B3-15-3.mp3",
        "category": "workbook",
        "label": "Workbook Listening 3 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B3-L16",
    "book": 3,
    "lesson": 16,
    "titleZh": "愛惜食物從你我做起",
    "titleEn": "Cherishing Food Starts with Us",
    "folderId": "1n0fdZ3K3sIYRyUXxvc87NnPmdaKyv4Fd",
    "tracks": [
      {
        "id": "1QjVu-5laPdLSuJ-0kfECvpaNabCuxS81",
        "filename": "B3-16-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1eZwMu_vh5XbPmcm9M7Y5CwfOvkvOTJYn",
        "filename": "B3-16-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "12hxjO75B2f6oWPWItdytn4Z02HkXgRim",
        "filename": "B3-16-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1lXyITvNvz2qdijlppI5rlRSrWqJ06Sdg",
        "filename": "B3-16-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Jofi_qwbDDMOzAlZhWLQQIQLo4l0-TLB",
        "filename": "B3-16-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1vR1T0eeWgH4NYqfxcwO6rzfiACVfdG0L",
        "filename": "B3-16-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L01",
    "book": 4,
    "lesson": 1,
    "titleZh": "好久不見",
    "titleEn": "Long Time No See",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1oK-rG1sh7GSbvVoCoEDvuLwWQYMeFQc8",
        "filename": "B4-01-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1qt1OoM5C7DIDB3oDl92Z3ASSYNs45Snh",
        "filename": "B4-01-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1AmYKcQJ9A4B7dKS80lRtxwKNwbbuTmvx",
        "filename": "B4-01-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1Ai9iCxn5R_Q3IDkLdkWoegQsbUeAHIAy",
        "filename": "B4-01-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1I1GTuZJ0ljSBvwMEWQysxNekPleIpHh4",
        "filename": "B4-01-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1wLQoPuSjc_1kUyCJcKGmg05OxOXVZzUZ",
        "filename": "B4-01-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L02",
    "book": 4,
    "lesson": 2,
    "titleZh": "到銀行辦事",
    "titleEn": "Running Errands at the Bank",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1SrgxEG0mn7eGhpSbYmeq7104s1JM4tYO",
        "filename": "B4-02-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1ooGIm66_DeK1L7Yjc--f65QhsQdmyId8",
        "filename": "B4-02-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1KzdscOLK5qyguCh_l48yMBopvj7CVut5",
        "filename": "B4-02-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1GYL_YaMBP1t9JDOZL35HyS8UiYbzbA1H",
        "filename": "B4-02-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1X1koShGhZk6R4s5D_7b4wEND3a7OqdRk",
        "filename": "B4-02-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1_aHkE2gk1ZYpwoZ00xR_-V-eBBw3mNnE",
        "filename": "B4-02-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L03",
    "book": 4,
    "lesson": 3,
    "titleZh": "網路購物停看聽",
    "titleEn": "Stop, Look & Listen in Online Shopping",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "17EDi0T1U8eTSnrW_a5e9iFC37Wn6EeiW",
        "filename": "B4-03-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1GI4SVVSCFu1QdBYFXs4Vpd9iXCyFnHaF",
        "filename": "B4-03-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1b2skR-l66QW_LGTeqqZBUAZgNRq3uFYr",
        "filename": "B4-03-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1t_ZY2jztdPtFidolnn35weLgGcxshr3h",
        "filename": "B4-03-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "18sWS-OwvnaUzhuIj-lQWembpq7MXnnL7",
        "filename": "B4-03-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1Hgu9aT7LE5LXe4Gf56JBKp58iEy_tJnI",
        "filename": "B4-03-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L04",
    "book": 4,
    "lesson": 4,
    "titleZh": "飲一口好茶",
    "titleEn": "A Sip of Fine Tea",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1yq-YWm7kNmwo-LwA1s7dpLgGNW8i2_dO",
        "filename": "B4-04-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1cVYGcFxDCxtdfZ4dgPnVNzY-fhVpTZS3",
        "filename": "B4-04-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "17oIJHtncD4Zcvi--cY8yrEaF7OP50R8z",
        "filename": "B4-04-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1WPmAVNB-3nfAqO0bSYWCj4o5hjOI8f6X",
        "filename": "B4-04-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1dEo8Jvtxyq-4kqmMhVI2gsvHr10Qvwuy",
        "filename": "B4-04-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1eC2cA3OdI1LgpZUFwZN_gfSJg0KuWnbA",
        "filename": "B4-04-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L05",
    "book": 4,
    "lesson": 5,
    "titleZh": "資源回收你我他",
    "titleEn": "Recycling for Everyone",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1izzCAa0SHxCb4aQQX7TpRtfnjAMD_2-G",
        "filename": "B4-05-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1dgvdWtueqEa7HD1vjdIr3EeCDFYo-Tl7",
        "filename": "B4-05-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "15mo8_XC83-7cHevCyJPR6iwVwjG3Stez",
        "filename": "B4-05-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "12TTfAfppWE6A_ZBgmQbYhDAjVSyfG8G2",
        "filename": "B4-05-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "16s9sWMrSl4mHoavHNoX_nhTqWZFXwA1S",
        "filename": "B4-05-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1QBEbC2-vtNRBOBnQY50PMT3vEjTzc4B5",
        "filename": "B4-05-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L06",
    "book": 4,
    "lesson": 6,
    "titleZh": "看演唱會樂趣多",
    "titleEn": "The Joy of Concerts",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1ncPM-_jxSsUFQ-XXEITcBHjgAC29iwqy",
        "filename": "B4-06-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1-fQsrHTRJCbqCM1-pco1MPDY00PAsDog",
        "filename": "B4-06-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1d69xiRTIwCIWFL2g54yar4wdRzB2ZczI",
        "filename": "B4-06-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1LXxd-DaNXDg4sbp_2bM86UUpQxTOHsxG",
        "filename": "B4-06-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1FoWbwzsF2plZiAMejEF1-IrLsfVmfiku",
        "filename": "B4-06-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1ECiqKD7kub7-_M0lDRjGrwTzmsYHsFlt",
        "filename": "B4-06-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L07",
    "book": 4,
    "lesson": 7,
    "titleZh": "全家自助旅遊去",
    "titleEn": "Family DIY Travel",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1Zs9NV2pfedwEb22v4pO4q0yNxESZXTkQ",
        "filename": "B4-07-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1KceKQeGCQ3yDnPkgXrb_YL6Ymq3iqv0g",
        "filename": "B4-07-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1AE2AiviuhubSH0gRzHdOUIYh3HleoGdU",
        "filename": "B4-07-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1LR4YUTfCirchBCpdc9bg7bsjy4lzIBpk",
        "filename": "B4-07-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      },
      {
        "id": "1zEj8xZC9SPgReqhJIvUoZTGrfTGYsZ-P",
        "filename": "B4-07-1-1.MP3",
        "category": "other",
        "label": "B4-07-1-1.MP3"
      },
      {
        "id": "1L4Qb6T-OgejQuILOHn5rCW2z8GzaJ6Hf",
        "filename": "B4-07-1-2.MP3",
        "category": "other",
        "label": "B4-07-1-2.MP3"
      }
    ]
  },
  {
    "key": "B4-L08",
    "book": 4,
    "lesson": 8,
    "titleZh": "快工作，慢生活",
    "titleEn": "Work Fast, Live Slow",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "13XvqQI8a4QY23vQzyOdHgcfi0Yz3R9oi",
        "filename": "B4-08-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "10HoU-sLmQE7B3T_xBgLS4UU0Tu95Gjvg",
        "filename": "B4-08-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1bh8PQ0wTF9d3WMPsNevzdyH5qHcg8VWC",
        "filename": "B4-08-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "13JtcJfTIEg_9r-jrlvbCBy0ZymbQWlQv",
        "filename": "B4-08-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "18ijaQh1T93vGzFgNrdNz-e7mFUvUAdRW",
        "filename": "B4-08-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "16uH-8w_r6IL_cqcoUHfTGa_M3oST-hD7",
        "filename": "B4-08-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L09",
    "book": 4,
    "lesson": 9,
    "titleZh": "放手讓孩子做自己",
    "titleEn": "Letting Children Be Themselves",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1g-JkNAttuJFbIGDj77QkyfWEo66zaBrO",
        "filename": "B4-09-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1ylbO49HSC-AZf-sf0UMwpROC-s4fK3Nk",
        "filename": "B4-09-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1tDA7lK4vPmgu0oBd6nxbc1lO0zqy1nDA",
        "filename": "B4-09-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1ofvpW1QbargnmMYiTAjCdaJ7RkasRQfg",
        "filename": "B4-09-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1-ZWaDDsHn_nI7zn1KhXmqEa9cSQbs4tz",
        "filename": "B4-09-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1VIt_j6e6JUli0LQuqZnRclRxYv_Milkw",
        "filename": "B4-09-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L10",
    "book": 4,
    "lesson": 10,
    "titleZh": "不幸中的大幸",
    "titleEn": "A Blessing in Disguise",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1iwXyp0EWaH4OIfqrPC8RoKd7RSxYyxAa",
        "filename": "B4-10-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1-oTy2MjrzMpi3hxPbJjMgyP90eBVOYyQ",
        "filename": "B4-10-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1KlPRyZqI9OLgSYD_H6Bo6la8BKuzsA1d",
        "filename": "B4-10-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "16fHN83XpaE8dWeMUIBBRIuuzFywiVvlL",
        "filename": "B4-10-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1_gMOLj9_G55qLCJzkiZlO7N3aImL2-fL",
        "filename": "B4-10-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1OfWanTEBo8eruAeDYA3EaWaIL1AO8-FO",
        "filename": "B4-10-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L11",
    "book": 4,
    "lesson": 11,
    "titleZh": "辦喜事，喝喜酒",
    "titleEn": "Celebrating Weddings",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1hb1fPfp9nVAxGkdE5cgnYI7jQpB_Gcyj",
        "filename": "B4-11-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1D0i7FvLk6NIUd4ByV5TdzosHdCgwbEUG",
        "filename": "B4-11-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1zZQAjtCY6GH3x8RLGOOSRyvZPSMKMOIq",
        "filename": "B4-11-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1XuHBY1zOCtnKtU-3-4utX4PwIavZcx_J",
        "filename": "B4-11-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1TtGMnqrUz9tpsompLZpgTXjCnKkKzqim",
        "filename": "B4-11-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1PJju78W1d3I3qrln9mLnijy3F6xI-uD2",
        "filename": "B4-11-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L12",
    "book": 4,
    "lesson": 12,
    "titleZh": "各行各業大家談",
    "titleEn": "Discussing All Walks of Life",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1eZatY9sxcWOCDOlsWW9bMbhGNpAgxvT7",
        "filename": "B4-12-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1FqEjw1rsRsFYbLxo0UIQE-7FpUd25zOr",
        "filename": "B4-12-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1NYajE6h_D6IiR68oybDfUJ4dthLmKs3u",
        "filename": "B4-12-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1RjlVokRzXpizhpprBPG-R6AZHOh7OYWO",
        "filename": "B4-12-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "15rBEKnphIUdOjozVg75FAxZiKspcPumL",
        "filename": "B4-12-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1IHJV9OWfWFevBADurHu7wFnC2Wn2z3wW",
        "filename": "B4-12-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L13",
    "book": 4,
    "lesson": 13,
    "titleZh": "參觀機器人科技展",
    "titleEn": "Visiting the Robotics Tech Expo",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1lAiI_ztzmWtLaO8ebCX38vZ7bB1O31C9",
        "filename": "B4-13-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Yk2ml5NmOlwvjcZgxsHPpTFCsfG4f1Rh",
        "filename": "B4-13-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1gAQJ31B_soCzDm5T_ZJq8cVcvfR22ErC",
        "filename": "B4-13-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1Po2dLCO66DId7aHjaNWN7IIea8T0RIWd",
        "filename": "B4-13-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Fl-wl5NH8Wy27kvfHlf0goIDTpciTaLL",
        "filename": "B4-13-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1xhnio2_ADRP_H7nmjjhghuBgsIsyHWcx",
        "filename": "B4-13-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L14",
    "book": 4,
    "lesson": 14,
    "titleZh": "做月餅，慶中秋",
    "titleEn": "Making Mooncakes for Mid-Autumn Festival",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "19WSY68jvH0xLzbkAFtaRUaoFP4Bxj59N",
        "filename": "B4-14-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1iuy4unxN3PUBjOYoECUkuhwwg9u9gJOl",
        "filename": "B4-14-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1m99RYQzmiC6z8m3hpqYDE9moicr0Ls_i",
        "filename": "B4-14-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1jqKGI7wsTvxPoh-SyLy0Z4xErA-Ssbye",
        "filename": "B4-14-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "146NEQjFjOfp0O0QfKHFXmlQgTNJGVXty",
        "filename": "B4-14-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1y--StRYdSpFkdFN3c65q2wMAsAB0LN6Y",
        "filename": "B4-14-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L15",
    "book": 4,
    "lesson": 15,
    "titleZh": "到臺北故宮一遊",
    "titleEn": "A Visit to the National Palace Museum",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "16PdHqkFDjLAu8W7gbU45_x0-KIMjZ63l",
        "filename": "B4-15-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1LdH_bca2xdm0DRsOqkVLeV6R4KMmSiLe",
        "filename": "B4-15-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "12FJtffL2yesuYukaANWJcyYGUEloNf8R",
        "filename": "B4-15-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1V9HvO8Ptv0Um845yDf-ZDvyqCQQQgTkR",
        "filename": "B4-15-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "14vAm_2_Fjg4QtOdl7tO5Tvokw8AEH68x",
        "filename": "B4-15-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1HVOYjgEyKz8d7R4Owm6Mw3jigYfFNT0M",
        "filename": "B4-15-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B4-L16",
    "book": 4,
    "lesson": 16,
    "titleZh": "看奧運，聊體育",
    "titleEn": "Watching the Olympics & Sports",
    "folderId": "1Ip69F_ra4zU-yBiMmTNmlnlvjLMuMdLi",
    "tracks": [
      {
        "id": "1lCnEaw3YSzBp1z68pOeKiwmYMe92v_qh",
        "filename": "B4-16-1-1.mp3",
        "category": "dialogue",
        "label": "Dialogue I (對話一)"
      },
      {
        "id": "1Lz78kwS9hEvdgBKnZKg_s22dw0brgG3A",
        "filename": "B4-16-2-1.mp3",
        "category": "reading",
        "label": "Dialogue II / Reading (對話二與短文)"
      },
      {
        "id": "1XTzRGFId8tZjojJozMNt0GJuq9KuHCvQ",
        "filename": "B4-16-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1SSgLR2KHi6jDmNkdl9nQJ0yJgCTmso8x",
        "filename": "B4-16-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1GuRsOMbPKlGVYX7ZziC97dYhP5pGlgjR",
        "filename": "B4-16-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      },
      {
        "id": "1uG5eIbCL8Zavme4aDe8_yCzH1tlQWBgY",
        "filename": "B4-16-2.mp3",
        "category": "workbook",
        "label": "Workbook Listening 2 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L01",
    "book": 5,
    "lesson": 1,
    "titleZh": "我的未來不是夢",
    "titleEn": "My Future Is Not a Dream",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1MYiwpzKRmwSjV5dgec0KxUNHKYnHQXMN",
        "filename": "B5-01-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1C-h4DXWhM3EuQmE-D9S2C056W_Z4h1cT",
        "filename": "B5-01-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1BmR73C86ivPhLujMhP031-FTTOAK75rL",
        "filename": "B5-01-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1miHzOZ9JGJ3EY-Pq3UQ8UT8tSlcnZBG2",
        "filename": "B5-01-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1kTfqZ2alJuI9MlNBsijwV5yEyuunSrfL",
        "filename": "B5-01-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L02",
    "book": 5,
    "lesson": 2,
    "titleZh": "生活不簡單",
    "titleEn": "Life Isn't Simple",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "14Q6AStlr81cG-WUL9HJ7yozKAnJvtTrK",
        "filename": "B5-02-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1ITpHoanZz8-DjvJGSWRq0aRZYqfr7Bhq",
        "filename": "B5-02-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "11APKqx4oa2bP5aJ-L1iGxxR5NgWfGPhG",
        "filename": "B5-02-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "15pBpUbdb9voV5qzBnd3d07lfoiU5cpg1",
        "filename": "B5-02-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "10oG-90CaaujjgH8FFKWKlRGBhbrLls4x",
        "filename": "B5-02-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L03",
    "book": 5,
    "lesson": 3,
    "titleZh": "不出門也能買遍全世界",
    "titleEn": "Shop the World Without Leaving Home",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "15GhwuhEcziffqhcF6NiBMI5wWd7YlkVd",
        "filename": "B5-03-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "16uf3KDiN_s7-OSF06bHreC59u4SmTOeH",
        "filename": "B5-03-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1yzTWDYEQmMPsCy1_PjvUBxTy60D1Y30m",
        "filename": "B5-03-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1JYkWRMVCNVKGEw2pMUI8Aq1SrzQ6_UoS",
        "filename": "B5-03-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "15oxnbrAVxvA7emQXKeMPMON7i2W5f9T2",
        "filename": "B5-03-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L04",
    "book": 5,
    "lesson": 4,
    "titleZh": "禮貌與禮儀",
    "titleEn": "Politeness and Etiquette",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "13uT0cYbcuSWdN82dbfivspkpa-74Sglt",
        "filename": "B5-04-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1xzMeLeK6SFqcEoKff0d0OxYSBURVyzwp",
        "filename": "B5-04-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1C-8o8sVhX3Y2lpWjQybvqD3XLaj8xRaE",
        "filename": "B5-04-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1toOu1qksOsEyFGM3VmvKXXlJX8x6Iq4r",
        "filename": "B5-04-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1oudJToyrVGFg-ytVT_0l-qw4JwEa7kkp",
        "filename": "B5-04-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L05",
    "book": 5,
    "lesson": 5,
    "titleZh": "愛地球就是愛自己",
    "titleEn": "Loving Earth Is Loving Yourself",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1AwTt2-KkgSr9GWEDRAjv0UM9bQOnCQsV",
        "filename": "B5-05-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "12wKegie4BH6nWj9SO08110W0kcruJcF4",
        "filename": "B5-05-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1duVF4p8Se4DAZThGOyaJmFHK-OxxeD8Q",
        "filename": "B5-05-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "16z_3rjWhqmRTcyzbLkGbKZVG0He8f0yW",
        "filename": "B5-05-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1JdXK1xyk7lMZaHERNFGeZS7kD7KO72c4",
        "filename": "B5-05-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L06",
    "book": 5,
    "lesson": 6,
    "titleZh": "不只是遊戲",
    "titleEn": "More Than Just a Game",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1KXkHXqy-6HfmMLP07xyiITUYXIV9Z4Tj",
        "filename": "B5-06-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "18WuJPjD3ddFyF5uL_oWTC2R-yJLo2Huf",
        "filename": "B5-06-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1UutpxXj54ofgyDoTY_QcMteuenyNk5T9",
        "filename": "B5-06-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "12avR-rHn-cbOMHzAX1ugr7WULUiM-yYs",
        "filename": "B5-06-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1s8EbHHEbB_eB7DZM_Kbi8IUUwJAOF0Xh",
        "filename": "B5-06-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L07",
    "book": 5,
    "lesson": 7,
    "titleZh": "臺灣的鐵道",
    "titleEn": "Taiwan's Railways",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1hnJYGTahm7I5bg6yE9izgxP9pxV7hoSo",
        "filename": "B5-07-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1ZOt-MpXYl4wbrE5FU66vbU2IwS4hkQfO",
        "filename": "B5-07-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "11T7_ktVDra8WPjmnw-pDmZoXhOmBmlt_",
        "filename": "B5-07-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1djHg-tc73CE7oPKrm9k95kSLWAr5_2rp",
        "filename": "B5-07-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1vbpIilhmsIzE7uRdo7SbORJ-mBRlcbiT",
        "filename": "B5-07-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L08",
    "book": 5,
    "lesson": 8,
    "titleZh": "自然就是美",
    "titleEn": "Natural Is Beautiful",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1o0NRmcawvALz9wnJn8nmndbCtZ0gC0pN",
        "filename": "B5-08-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1fnRZWimEgpgOx_dS8SULtem1--IjU1T3",
        "filename": "B5-08-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1-cnaGo2EiZKpJqtxQSYoLq0KpAQ7cZbH",
        "filename": "B5-08-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1f1-509VfnIyPDD6idqx2tLWiRVcCFVF-",
        "filename": "B5-08-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "13ftY5UeeHePc1vfGfFTcweedpQKz38EM",
        "filename": "B5-08-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L09",
    "book": 5,
    "lesson": 9,
    "titleZh": "運用網路，學習零距離",
    "titleEn": "Learning Without Distance via the Internet",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1D8fyfEkgpuFBDqJ-eagFZc5r_ev35SnC",
        "filename": "B5-09-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1M_7lIjngIDyluV-uCsLpWNTl39y8F96S",
        "filename": "B5-09-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1_D5ZP2MKVmorvTl6IBibKDxRB7oey4mg",
        "filename": "B5-09-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1NaNMzbHkT8smgJcOwloDjs7cbYCoKNTC",
        "filename": "B5-09-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1rOl3juzcSK3y8tkIqhQ_y6OHZnbNi8Js",
        "filename": "B5-09-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L10",
    "book": 5,
    "lesson": 10,
    "titleZh": "吃得安心又放心",
    "titleEn": "Eating Safely with Peace of Mind",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1lLh9o1frOTmjIdmZ1NmHzrb7KXaoNj23",
        "filename": "B5-10-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1Kd88B8mBfZGgljkxyXJP_W8UIBQjsjhf",
        "filename": "B5-10-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1FtnduqIYvZuAlTikXjdXqL3KORgame8F",
        "filename": "B5-10-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1FfML_JtDVf80wYbSlAnf0Zn_jjQhkh4B",
        "filename": "B5-10-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1saVd82aE8aazuhb8Hlg6Nbs10QopN2nd",
        "filename": "B5-10-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L11",
    "book": 5,
    "lesson": 11,
    "titleZh": "感情這條路",
    "titleEn": "The Path of Relationships",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1C6YfsI6RJPK0Csapc9GK-UJdjrS2Ao9X",
        "filename": "B5-11-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1Uq8wx-ppWpEiWNOf5XpMzCIc7CSZDZ7s",
        "filename": "B5-11-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1OZe3s2jLf-cLwpVIeN0-sSPgFsI07hQe",
        "filename": "B5-11-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1HWq_Tj9sSIy1bArcSPgNB87ny9KXIFqf",
        "filename": "B5-11-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "13nO6PL8WvoBUr3_XCJhx9fcbhXTuq7kd",
        "filename": "B5-11-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L12",
    "book": 5,
    "lesson": 12,
    "titleZh": "工作環境與工作態度",
    "titleEn": "Work Environment & Work Attitude",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1fbUk8o559rwD4O6DFJpWA6nsBv0IYXWA",
        "filename": "B5-12-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1VWiURQfMOerACFJCwcT7sqH-Ap0JMnMC",
        "filename": "B5-12-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1GVZsWFUvcBwcQtHGmsE3iQdt8Yc6eVno",
        "filename": "B5-12-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1t9BjYMtX4p-55LCvwc9RpIgjmikLGmRd",
        "filename": "B5-12-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1LhgpBr4MV1hQpTUCQmEMdNefCiY43_yE",
        "filename": "B5-12-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L13",
    "book": 5,
    "lesson": 13,
    "titleZh": "網路與生活",
    "titleEn": "The Internet and Daily Life",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1VyaCm4J7yhmceMbnAFMYnvsqDXx4w8gL",
        "filename": "B5-13-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1Xb7sZoc6mdOUTg1viJAVHH3BvmN2-xe3",
        "filename": "B5-13-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1FxVnK0GTXV3HpUsFLVDLgmGrdbtSg-4G",
        "filename": "B5-13-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1mKZ0Zm0FJtwBsYmtyIIY2sofFU_Hk2cY",
        "filename": "B5-13-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "12L_XzU8nckWktequ77qMJMjASiFH2t5s",
        "filename": "B5-13-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L14",
    "book": 5,
    "lesson": 14,
    "titleZh": "歡喜慶元宵",
    "titleEn": "Joyfully Celebrating the Lantern Festival",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1Yz_z4iBVTZ_TqRACHz--8cN1KmrhooKT",
        "filename": "B5-14-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1TNMvzbJAL_9Aowzulxt45TWizd2RfZxO",
        "filename": "B5-14-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1d7uE8Ii5CUFPLCpz_eozKN6N7kmUoVPM",
        "filename": "B5-14-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1ChJMnRiIwwGDhasG4F15g6-PleAWUxST",
        "filename": "B5-14-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1Wr0n_53Qzi7Hl24OwnfokwecivIZ8W5z",
        "filename": "B5-14-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L15",
    "book": 5,
    "lesson": 15,
    "titleZh": "做自己人生的導演",
    "titleEn": "Directing Your Own Life",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1MXjsKo2I6gDTLxSEpo9L51IxA6Zn3xVH",
        "filename": "B5-15-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1pAQvbRgWqOIoLOaVLXU_WvuB5AGCK3sk",
        "filename": "B5-15-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1SO82AWu00q4q3a8wvKysD_jEYMsk1BHT",
        "filename": "B5-15-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1c5XcOuwawxiLOEjHVRMls77Y4edrCBAs",
        "filename": "B5-15-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1rQCC9RiqUOGTNl3FO3VvMH-tssW2V2CA",
        "filename": "B5-15-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  },
  {
    "key": "B5-L16",
    "book": 5,
    "lesson": 16,
    "titleZh": "全球人口危機",
    "titleEn": "Global Population Crisis",
    "folderId": "1p5WtReZuLor0aXWerhW_v0TFXFidN23G",
    "tracks": [
      {
        "id": "1FbUWUFda2YdKKpcUktKwM-jzJ732wObI",
        "filename": "B5-16-1-1.mp3",
        "category": "dialogue",
        "label": "Text I: Dialogue / Reading (課文一)"
      },
      {
        "id": "1oAjAw8Y4Ahsviq8jXUruig_6kMXXxLO7",
        "filename": "B5-16-2-1.mp3",
        "category": "reading",
        "label": "Text II: Reading Passage (課文二)"
      },
      {
        "id": "1g5O_0bSKtg5NVRi7eH-1tltekjpu0Awj",
        "filename": "B5-16-1-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary I (生詞一)"
      },
      {
        "id": "1gPqxnTc6kznLdVhWRFVYo-rOQOYWJaLG",
        "filename": "B5-16-2-2.mp3",
        "category": "vocabulary",
        "label": "Vocabulary II (生詞二)"
      },
      {
        "id": "1lKTfjjQ6xQIYIxNWSy1KDcAYqvzsODOm",
        "filename": "B5-16-1.mp3",
        "category": "workbook",
        "label": "Workbook Listening 1 (作業本聽力)"
      }
    ]
  }
];

export const STAGE_TO_MODERN_CHINESE_AUDIO: Record<string, StageAudioMatchConfig> = {
  "Intro": {
    "primaryLessonKey": "B1-L00",
    "relatedLessonKeys": [
      "B1-L01"
    ],
    "featuredFilenames": [
      "B1-00-1.mp3",
      "B1-00-2.mp3",
      "B1-00-3.mp3",
      "B1-00-4.mp3"
    ],
    "matchNote": "Book 1 Lesson 0 (中文基礎): Tones, Pinyin initials/finals, and classroom expressions."
  },
  "Stage1": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B1-L00"
    ],
    "featuredFilenames": [
      "B1-01-1-1.mp3",
      "B1-01-1-2.mp3",
      "B1-01-1-3.mp3",
      "B1-01-A.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 (新同學): Dialogue 1 & Vocabulary 1 — greetings, surnames, and introductions."
  },
  "Stage2": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B2-L01"
    ],
    "featuredFilenames": [
      "B1-01-2-1.mp3",
      "B1-01-2-2.mp3",
      "B1-01-2-3.mp3",
      "B1-01-B.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 (新同學): Dialogue 2 & Vocabulary 2 — classmates and characteristics."
  },
  "Stage3": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B2-L16"
    ],
    "featuredFilenames": [
      "B1-01-2-1.mp3",
      "B1-01-2-2.mp3",
      "B1-01-3-1.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 (新同學): Nationalities, question particles (嗎/呢), and classmate reading."
  },
  "Stage4": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B1-L04"
    ],
    "featuredFilenames": [
      "B1-01-3-1.mp3",
      "B1-01-3-2.mp3",
      "B1-04-1-1.mp3",
      "B1-04-1-2.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 Reading & Lesson 4 (你要咖啡還是茶？): Likes, tea, and Taiwanese drinks."
  },
  "Stage5": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B1-L00"
    ],
    "featuredFilenames": [
      "B1-01-3-1.mp3",
      "B1-01-3-2.mp3",
      "B1-01-C.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 Short Reading (短文) & Workbook Listening C — courtesy & comprehension."
  },
  "N1_Checkpoint": {
    "primaryLessonKey": "B1-L01",
    "relatedLessonKeys": [
      "B1-L00",
      "B1-EX"
    ],
    "featuredFilenames": [
      "B1-01-1-1.mp3",
      "B1-01-2-1.mp3",
      "B1-01-3-1.mp3",
      "B1-01-A.mp3",
      "B1-01-B.mp3",
      "B1-01-C.mp3"
    ],
    "matchNote": "Book 1 Lesson 1 Complete Review: Dialogues 1–2, Reading, Vocab, and Workbook Listening."
  },
  "N2_Stage1": {
    "primaryLessonKey": "B1-L02",
    "relatedLessonKeys": [
      "B1-L01"
    ],
    "featuredFilenames": [
      "B1-02-1-1.mp3",
      "B1-02-1-2.mp3",
      "B1-02-2-1.mp3",
      "B1-02-3-1.mp3",
      "B1-02-A.mp3"
    ],
    "matchNote": "Book 1 Lesson 2 (你幾點去學校？): Telling time, daily routines, and clock numbers."
  },
  "N2_Stage2": {
    "primaryLessonKey": "B1-L05",
    "relatedLessonKeys": [
      "B1-L11",
      "B2-L03",
      "B2-L05"
    ],
    "featuredFilenames": [
      "B1-05-1-1.mp3",
      "B1-05-1-2.mp3",
      "B2-03-1-1.mp3",
      "B2-05-1-1.mp3"
    ],
    "matchNote": "Book 1 Lesson 5 (我的錢包在哪裡？), Lesson 11 (你們是怎麼認識的？) & Book 2 Lessons 3/5: Family, locations, and residence."
  },
  "Novice_Final": {
    "primaryLessonKey": "B1-L02",
    "relatedLessonKeys": [
      "B1-L01",
      "B1-L04",
      "B1-L05",
      "B1-EX"
    ],
    "featuredFilenames": [
      "B1-01-3-1.mp3",
      "B1-02-3-1.mp3",
      "B1-Test1-1.mp3",
      "B1-Test1-2.mp3"
    ],
    "matchNote": "Book 1 Lessons 1–2, 4–5 + TOCFL Band A Mock Test 1 listening sections."
  },
  "A1_Part1": {
    "primaryLessonKey": "B1-L03",
    "relatedLessonKeys": [
      "B1-L04",
      "B1-L08",
      "B2-L13"
    ],
    "featuredFilenames": [
      "B1-03-1-1.mp3",
      "B1-03-1-2.mp3",
      "B1-03-2-1.mp3",
      "B1-03-3-1.mp3",
      "B1-03-A.mp3"
    ],
    "matchNote": "Book 1 Lesson 3 (買生日禮物), Lesson 4 (你要咖啡還是茶？) & Lesson 8 (這條裙子真好看): Shopping, currency, asking prices, and gifts."
  },
  "A1_Stage2": {
    "primaryLessonKey": "B1-L09",
    "relatedLessonKeys": [
      "B1-L06",
      "B1-L12",
      "B1-L13"
    ],
    "featuredFilenames": [
      "B1-09-1-1.mp3",
      "B1-09-1-2.mp3",
      "B1-09-3-1.mp3",
      "B1-09-A.mp3"
    ],
    "matchNote": "Book 1 Lesson 9 (我的中文課), Lesson 6 (週末去打網球吧！), Lesson 12 (你想做什麼工作？) & Lesson 13 (用手機上網): University life, studying Mandarin, and campus skills."
  },
  "A1_Checkpoint": {
    "primaryLessonKey": "B1-L09",
    "relatedLessonKeys": [
      "B1-L03",
      "B1-L06",
      "B1-L08",
      "B1-EX"
    ],
    "featuredFilenames": [
      "B1-03-3-1.mp3",
      "B1-09-3-1.mp3",
      "B1-Test2-1.mp3",
      "B1-Test2-2.mp3"
    ],
    "matchNote": "Book 1 Lessons 3, 6, 8 & 9 + TOCFL Band A Mock Test 2 listening review."
  },
  "A2_Stage1": {
    "primaryLessonKey": "B2-L15",
    "relatedLessonKeys": [
      "B1-L14",
      "B1-L15",
      "B2-L14",
      "B3-L15",
      "B4-L15"
    ],
    "featuredFilenames": [
      "B2-15-1-1.mp3",
      "B2-15-1-2.mp3",
      "B2-15-2-1.mp3",
      "B4-15-1-1.mp3"
    ],
    "matchNote": "Book 1 Lesson 14 (跨年活動), Lesson 15 (十二生肖), Book 2 Lesson 15 & Book 4 Lesson 15: Culture, zodiac & exhibitions."
  },
  "A2_Stage2": {
    "primaryLessonKey": "B2-L07",
    "relatedLessonKeys": [
      "B1-L07",
      "B1-L16",
      "B4-L05"
    ],
    "featuredFilenames": [
      "B2-07-1-1.mp3",
      "B2-07-1-2.mp3",
      "B1-07-1-1.mp3",
      "B4-05-1-1.mp3"
    ],
    "matchNote": "Book 1 Lesson 7 (怎麼到飯店去？), Lesson 16 (在台灣旅行) & Book 2 Lesson 7: Public transit, directions & traveling in Taiwan."
  },
  "A2_Stage3": {
    "primaryLessonKey": "B2-L10",
    "relatedLessonKeys": [
      "B1-L06",
      "B1-L10",
      "B3-L10"
    ],
    "featuredFilenames": [
      "B2-10-1-1.mp3",
      "B2-10-1-2.mp3",
      "B1-10-1-1.mp3",
      "B3-10-1-1.mp3"
    ],
    "matchNote": "Book 1 Lesson 10 (最近感冒的人很多), Lesson 6 (週末去打網球吧！) & Book 2 Lesson 10: Health & exercise."
  },
  "A2_Checkpoint": {
    "primaryLessonKey": "B2-EX",
    "relatedLessonKeys": [
      "B1-L14",
      "B1-L15",
      "B1-L16",
      "B2-L07",
      "B2-L10",
      "B2-L15"
    ],
    "featuredFilenames": [
      "B2-EX-1-A.mp3",
      "B2-EX-2-A.mp3",
      "B2-EX-3-A.mp3",
      "B2-EX-4-A.mp3"
    ],
    "matchNote": "Book 2 Unit Listening Reviews (EX-1 to EX-4) & Lessons 7, 10, 15."
  },
  "B1_Stage1": {
    "primaryLessonKey": "B2-L04",
    "relatedLessonKeys": [
      "B4-L04",
      "B3-L16"
    ],
    "featuredFilenames": [
      "B2-04-1-1.mp3",
      "B2-04-1-2.mp3",
      "B4-04-1-1.mp3",
      "B3-16-1-1.mp3"
    ],
    "matchNote": "Book 2 Lesson 4 (逛夜市真有趣), Book 4 Lesson 4 (飲一口好茶) & Book 3 Lesson 16: Cuisine & hospitality."
  },
  "B1_Stage2": {
    "primaryLessonKey": "B3-L09",
    "relatedLessonKeys": [
      "B3-L12",
      "B3-L01"
    ],
    "featuredFilenames": [
      "B3-09-1-1.mp3",
      "B3-09-1-2.mp3",
      "B3-12-1-1.mp3",
      "B3-01-1-1.mp3"
    ],
    "matchNote": "Book 3 Lesson 9 (誰說得念大學才有未來？) & Lesson 12 (面試經驗): Critical thinking & experience."
  },
  "B1_Stage3": {
    "primaryLessonKey": "B3-L11",
    "relatedLessonKeys": [
      "B4-L01",
      "B4-L11"
    ],
    "featuredFilenames": [
      "B3-11-1-1.mp3",
      "B3-11-1-2.mp3",
      "B4-01-1-1.mp3",
      "B4-11-1-1.mp3"
    ],
    "matchNote": "Book 3 Lesson 11 (網路交友要小心) & Book 4 Lessons 1/11: Communication, empathy & social ties."
  },
  "B1_Checkpoint": {
    "primaryLessonKey": "B3-L12",
    "relatedLessonKeys": [
      "B3-L09",
      "B3-L11",
      "B3-L16"
    ],
    "featuredFilenames": [
      "B3-09-2-1.mp3",
      "B3-11-2-1.mp3",
      "B3-12-2-1.mp3",
      "B3-16-2-1.mp3"
    ],
    "matchNote": "Book 3 Band B1 Mastery Readings & Listening Tests across Lessons 9, 11, 12, 16."
  },
  "B1_Advanced": {
    "primaryLessonKey": "B4-L03",
    "relatedLessonKeys": [
      "B5-L03",
      "B5-L13"
    ],
    "featuredFilenames": [
      "B4-03-1-1.mp3",
      "B4-03-1-2.mp3",
      "B5-03-1-1.mp3",
      "B5-13-1-1.mp3"
    ],
    "matchNote": "Book 4 Lesson 3 (網路購物停看聽) & Book 5 Lessons 3/13: Media, internet & discernment."
  },
  "B2_Stage1": {
    "primaryLessonKey": "B4-L13",
    "relatedLessonKeys": [
      "B3-L13",
      "B4-L12",
      "B5-L12"
    ],
    "featuredFilenames": [
      "B4-13-1-1.mp3",
      "B4-13-1-2.mp3",
      "B4-12-1-1.mp3",
      "B5-12-1-1.mp3"
    ],
    "matchNote": "Book 4 Lesson 13 (機器人科技展), Lesson 12 (各行各業) & Book 5 L12: Tech & workplace."
  },
  "B2_Stage2": {
    "primaryLessonKey": "B5-L05",
    "relatedLessonKeys": [
      "B4-L05",
      "B5-L16"
    ],
    "featuredFilenames": [
      "B5-05-1-1.mp3",
      "B5-05-1-2.mp3",
      "B4-05-1-1.mp3",
      "B5-16-1-1.mp3"
    ],
    "matchNote": "Book 5 Lesson 5 (愛地球就是愛自己), Book 4 L5 & Book 5 L16: Ecology & global sustainability."
  },
  "B2_Stage3": {
    "primaryLessonKey": "B5-L04",
    "relatedLessonKeys": [
      "B4-L08",
      "B5-L15"
    ],
    "featuredFilenames": [
      "B5-04-1-1.mp3",
      "B5-04-1-2.mp3",
      "B4-08-1-1.mp3",
      "B5-15-1-1.mp3"
    ],
    "matchNote": "Book 5 Lesson 4 (禮貌與禮儀), Book 4 Lesson 8 & Book 5 Lesson 15: Formal expressions & idioms."
  },
  "B2_Final": {
    "primaryLessonKey": "B4-L12",
    "relatedLessonKeys": [
      "B4-L03",
      "B4-L05",
      "B4-L13"
    ],
    "featuredFilenames": [
      "B4-03-2-1.mp3",
      "B4-05-2-1.mp3",
      "B4-12-2-1.mp3",
      "B4-13-2-1.mp3"
    ],
    "matchNote": "Book 4 Comprehensive B2 Certification Audio across Lessons 3, 5, 12, and 13."
  },
  "C1_Stage1": {
    "primaryLessonKey": "B5-L01",
    "relatedLessonKeys": [
      "B5-L02",
      "B5-L09"
    ],
    "featuredFilenames": [
      "B5-01-1-1.mp3",
      "B5-01-1-2.mp3",
      "B5-02-1-1.mp3",
      "B5-09-1-1.mp3"
    ],
    "matchNote": "Book 5 Lesson 1 (我的未來不是夢), Lesson 2 (生活不簡單) & Lesson 9: Academic discourse."
  },
  "C1_Stage2": {
    "primaryLessonKey": "B5-L08",
    "relatedLessonKeys": [
      "B5-L14",
      "B5-L15"
    ],
    "featuredFilenames": [
      "B5-08-1-1.mp3",
      "B5-08-1-2.mp3",
      "B5-14-1-1.mp3",
      "B5-15-1-1.mp3"
    ],
    "matchNote": "Book 5 Lesson 8 (自然就是美), Lesson 14 (歡喜慶元宵) & Lesson 15: Literary aesthetics."
  },
  "C1_Final": {
    "primaryLessonKey": "B5-L15",
    "relatedLessonKeys": [
      "B5-L01",
      "B5-L05",
      "B5-L08",
      "B5-L16"
    ],
    "featuredFilenames": [
      "B5-01-2-1.mp3",
      "B5-05-2-1.mp3",
      "B5-08-2-1.mp3",
      "B5-15-2-1.mp3",
      "B5-16-2-1.mp3"
    ],
    "matchNote": "Book 5 Capstone Essays (課文二) across Lessons 1, 5, 8, 15, and 16."
  }
};

export function getAudioProxyUrl(fileId: string): string {
  return `/api/tku-audio/${encodeURIComponent(fileId)}`;
}

export function getDriveFileViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

export function getDriveFolderUrl(folderId: string): string {
  return `https://drive.google.com/drive/folders/${folderId}`;
}

export function getLessonByKey(key: string): ModernChineseLessonAudio | undefined {
  return MODERN_CHINESE_AUDIO_CATALOG.find((item) => item.key === key);
}

export function getStageOfficialAudioFolderUrl(stageId: string): string {
  const match = STAGE_TO_MODERN_CHINESE_AUDIO[stageId];
  const lesson = match ? getLessonByKey(match.primaryLessonKey) : undefined;
  const folderId = lesson?.folderId || MODERN_CHINESE_BOOKS[0].folderId;
  return getDriveFolderUrl(folderId);
}

export interface ResolvedStageAudio {
  primaryLesson: ModernChineseLessonAudio;
  relatedLessons: ModernChineseLessonAudio[];
  matchNote: string;
  folderUrl: string;
  featuredTracks: Array<ModernChineseTrack & { lessonKey: string; lessonLabel: string }>;
  dialogueTracks: Array<ModernChineseTrack & { lessonKey: string; lessonLabel: string }>;
  vocabTracks: Array<ModernChineseTrack & { lessonKey: string; lessonLabel: string }>;
  otherTracks: Array<ModernChineseTrack & { lessonKey: string; lessonLabel: string }>;
}

export function getStageMatchedAudio(stageId: string): ResolvedStageAudio | null {
  const cfg = STAGE_TO_MODERN_CHINESE_AUDIO[stageId];
  if (!cfg) return null;

  const primaryLesson = getLessonByKey(cfg.primaryLessonKey);
  if (!primaryLesson) return null;

  const relatedLessons = cfg.relatedLessonKeys
    .map((k) => getLessonByKey(k))
    .filter((x): x is ModernChineseLessonAudio => Boolean(x));

  const combinedLessons = [primaryLesson, ...relatedLessons];
  const featuredSet = new Set(cfg.featuredFilenames);

  const annotate = (lesson: ModernChineseLessonAudio, t: ModernChineseTrack) => ({
    ...t,
    lessonKey: lesson.key,
    lessonLabel: lesson.lesson === 99 ? `Book ${lesson.book} Review` : `B${lesson.book}·L${lesson.lesson} ${lesson.titleZh}`,
  });

  const allAnnotated = combinedLessons.flatMap((l) => l.tracks.map((t) => annotate(l, t)));
  const featuredTracks = allAnnotated.filter((t) => featuredSet.has(t.filename));
  const dialogueTracks = primaryLesson.tracks
    .filter((t) => t.category === 'dialogue' || t.category === 'reading' || t.category === 'phonetics')
    .map((t) => annotate(primaryLesson, t));
  const vocabTracks = primaryLesson.tracks
    .filter((t) => t.category === 'vocabulary' || t.category === 'grammar')
    .map((t) => annotate(primaryLesson, t));
  const otherTracks = primaryLesson.tracks
    .filter((t) => t.category === 'workbook' || t.category === 'mock' || t.category === 'other')
    .map((t) => annotate(primaryLesson, t));

  return {
    primaryLesson,
    relatedLessons,
    matchNote: cfg.matchNote,
    folderUrl: getDriveFolderUrl(primaryLesson.folderId),
    featuredTracks,
    dialogueTracks,
    vocabTracks,
    otherTracks,
  };
}

export function getStagesForLessonKey(lessonKey: string): string[] {
  return Object.entries(STAGE_TO_MODERN_CHINESE_AUDIO)
    .filter(([, cfg]) => cfg.primaryLessonKey === lessonKey || cfg.relatedLessonKeys.includes(lessonKey))
    .map(([stageId]) => stageId);
}
