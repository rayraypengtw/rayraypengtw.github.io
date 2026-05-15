
import { ExperienceItem, GalleryItem, SectionId } from './types';

/**
 * ==========================================
 * 1. 品牌與基礎資訊 (Identity & Logo)
 * ==========================================
 */
export const ARTIST_NAME = "RAYRAY PENG"; 
export const APP_NAME = "Rayray Peng"; 
export const APP_TITLE = "Rayray Peng Portfolio";

// 這裡放您的 Logo 圖片網址
export const NEW_MEDIA_ART_LOGO = "https://emily89717.github.io/Logo_Main.png"; 
export const BACK_HOME_LOGO = "https://emily89717.github.io/Logo_Back.png"; 

/**
 * ==========================================
 * 2. 第三層內容內頁設定 (Level 3 Page Assets)
 * ==========================================
 * 您可以在這裡更換所有內頁的封面圖與 Logo
 */
export const LEVEL3_ASSETS = {
  // 作品集 (Projects)
  projects: {
    coverBg: "https://emily89717.github.io/Cover_Project.jpg",
    logoUrl: NEW_MEDIA_ART_LOGO,
    title: "Projects & Experiments",
    subtitle: "新媒體藝術與我的交匯處",
    tags: ["互動裝置設計", "音樂及音效製作", "人工智慧生成藝術", "平面設計", "公共藝術提案"]
  },
  // 攝影 (Portrait)
  portrait: {
    coverBg: "https://emily89717.github.io/Cover_Portrait.jpg",
    title: "PORTRAIT",
    subtitle: "攝影作品集"
  },
  // 關於我 (About)
  about: {
    coverBg: "https://emily89717.github.io/Cover_About.jpg",
    meAndArrow: "https://emily89717.github.io/About_Arrow.png",
    profilePhoto: "https://emily89717.github.io/About_Profile.jpg",
    title: "Hi! I'm Rayray.",
    subtitle: "你好！我是睿。"
  },
  // 履歷 (Resume/CV)
  cv: {
    coverBg: "https://emily89717.github.io/Cover_Portrait.jpg",
    title: "Resume",
    subtitle: "履歷與經歷"
  }
};

/**
 * ==========================================
 * 3. 首頁文案 (Hero Section Content)
 * ==========================================
 */
export const HERO_CONTENT = {
  badge: "2026 PORTFOLIO",
  location: "TAIPEI / WORLDWIDE",
  mainTitleTop: "VISUAL",
  mainTitleBottom: "CREATOR",
  descriptionTitle: "RAYRAY PENG",
  descriptionBody: `影像創作者｜跨域視覺實踐\nVisual Creator | Interdisciplinary Practice\n\n以攝影為核心，延伸至空間、敘事與感知系統的探索。\nCentered on photography, extending into spatial and perceptual systems.` 
};

/**
 * ==========================================
 * 3. 關於我文案 (About Section Content)
 * ==========================================
 */
export const ABOUT_CONTENT = {
  badge: "// ABOUT_ME",
  mainQuote: "I don’t only create images.",
  subQuote: "I build ideas into projects.",
  paragraphEn: "Hi! I'm Rayray Peng, from Taiwan.\n\nBTW, thank you for being here!\n\nFor my whole life, I've tried to embrace freedom. It's hard, but I want to prove myself so much. I enjoy creating stuff a lot. Using art to communicate is such a wonderful thing; I don't even have to be awkward when speaking like I always am. xd",
  paragraphZh: "你好！我是睿，千禧年生，新竹人。\n\n很開心能以此種形式認識你。\n\n用一句話形容自己的話，我覺得我是個被自由綁架的人（經常讓家母頭痛不已），面對太多選擇我會徬徨，卻又不願被他人決定人生路線，是一個一直在糾結但又樂此不疲的人。\n\n最近喜歡嘗試把藝術當簡單的語言與他人溝通，將藝術轉化為對話的橋樑是一件很有趣的事！就算是同一個物件，你看和我看得到的感想也不盡相同，這就是人類的有趣之處，不是嗎？",
  stats: [
    { label: "Freelance Photographer", value: "03", suffix: "+" },
    { label: "Years Work Experience", value: "02", suffix: "+" }
  ],
  establishedYear: "EST. 2016"
};

/**
 * ==========================================
 * 4. Urban 作品集設定 (Gallery Urban)
 * ==========================================
 */
export const URBAN_SECTION_CONFIG = {
  title: LEVEL3_ASSETS.projects.title,
  subtitle: LEVEL3_ASSETS.projects.subtitle,
  themeColor: "#E97040",
  coverBg: LEVEL3_ASSETS.projects.coverBg,
  logoUrl: LEVEL3_ASSETS.projects.logoUrl,
  tags: LEVEL3_ASSETS.projects.tags
};

export const GALLERY_URBAN_DATA: GalleryItem[] = [
  { 
    id: 'u1', 
    url: 'https://emily89717.github.io/u1_Main.jpg', 
    title: '融聲共鳴 Free conversation', 
    category: 'Project',
    year: '2023',
    developedWith: 'Processing, Max, XBOX Kinect',
    youtubeIds: ['s5gj0QAT_wE', 'CUimgUFzxJY'], 
    leadText: "⾮語⾔溝通的詩篇——⾝體、聲⾳與影像的共鳴",
    description: ` 我的創作靈感多來自對「溝通恐懼症」的觀察，探索語言之外的連結可能。2023年，我在成功大學科技藝術研究所發表作品《融聲共鳴 Free conversation》，運用Kinect與Processing生成即時聲音，研究肢體語言如何作為語言的替代。並透過參與者體驗與回饋，思考沉浸式藝術中的情感表達。`, 
    descriptionEn: "A research-based installation addressing Communication Apprehension. By using motion-sensing technology to sonify body language, the work explores new possibilities for emotional resonance in immersive environments.",
    additionalImages: [
      'https://emily89717.github.io/u1_Add_1.png',
      'https://emily89717.github.io/u1_Add_2.png'
    ]
  },
  { 
    id: 'u2', 
    url: 'https://emily89717.github.io/u2_Main.jpeg', 
    title: '聲體共鳴 Resonant Bodies', 
    category: 'Project',
    year: '2025',
    developedWith: 'TouchDesigner, OpenPose',
    description: `作品在2025年公開發表於噪流實習。
 
    延續作品「融聲共鳴 Free conversation」，嘗試突破實體裝置（XBOX Kinect）的限制，以開源的OpenPose讀取人體骨架並連接TouchDesigner。將人體作為畫面的觸發器。當人舉手投足之間，畫面皆會透過震動、遠近和切換等特效有所回應。`, 
    descriptionEn: "Optimizing previous research by transitioning from Kinect to open-source OpenPose for markerless skeletal tracking. Using TouchDesigner to map physical movements as real-time triggers for visual vibration, scaling, and scene transitions, eliminating hardware constraints for seamless interaction.",
    publicationImages: [
      'https://emily89717.github.io/u2_Pub_1.jpeg',
      'https://emily89717.github.io/u2_Pub_2.jpeg',
      'https://emily89717.github.io/u2_Pub_3.jpeg'
    ],
    publicationCaption: 'photo by LingZongTing',
    softwareScreenshots: [
      'https://emily89717.github.io/u2_Soft_1.png',
      'https://emily89717.github.io/u2_Soft_2.png'
    ]
  },
  { 
    id: 'u3', 
    url: 'https://emily89717.github.io/u3_Main.jpg', 
    title: '提案設計 Design Proposal ', 
    category: 'Design Proposal ',
    year: '2024-2026',
    developedWith: 'Adobe firefly, Illustrator, Photoshop, AI software',
    coverCredit: 'LingZongTing',
    description: `於穀米機工擔任提案實習生期間，參與公共藝術標案之策略建構與開發流程。投入前期調查、文史整合、概念收斂與提案架構建構，並參與藝術造型研討、民眾參與及藝術教育推廣計畫發想。透過跨領域協作，協助將研究轉譯為具競爭力之公共藝術提案，並推進至決選階段。
    
    資訊揭露已取得穀米團隊授權`,
    descriptionEn:"As a proposal intern at Okome Studio, I developed strategic frameworks and research for public art bids. I integrated concepts, planned community engagement, and created competitive proposals that successfully reached the final selection stage.",
    workflowSteps: [
      {
        id: 'step1',
        number: '1',
        title: '實地場勘與基地分析',
        subtitle: 'SITE SURVEY & ANALYSIS',
        description: '以場地實體勘查丈量與歷史研究作為設計起點。透過對基地的深度理解，挖掘潛在的空間敘事可能性。\nGrounded the proposal in site context and historical research, identifying spatial narrative possibilities.',
       images: [
          'https://emily89717.github.io/u3_Step1_1.jpg',   
          'https://emily89717.github.io/u3_Step1_2.jpg',
          'https://emily89717.github.io/u3_Step1_3.jpg',
          'https://emily89717.github.io/u3_Step1_4.jpg',
        ],
        color: '#E97040'
      },
      {
        id: 'step2',
        number: '2',
        title: '文史爬梳與概念收斂',
        subtitle: 'RESEARCH & CONCEPTUALIZATION',
        description: '善於透過心智圖進行資料整理與概念分類，建立清晰的設計主軸。將零散的歷史碎片拼湊成完整的藝術論述。\nSynthesized research findings into a structured conceptual framework, bridging history and art.',
        images: [
          'https://emily89717.github.io/u3_Step2_1.jpg',
          'https://emily89717.github.io/u3_Step2_2.jpg',
          'https://emily89717.github.io/u3_Step2_3.jpg',
          'https://emily89717.github.io/u3_Step2_4.jpg'
        ],
        color: '#A9BD70'
      },
      {
        id: 'step3',
        number: '3',
        title: '概念發展與草圖轉譯',
        subtitle: 'DESIGN IDEATION & TRANSLATION',
        description: '將研究內容轉化為可溝通的視覺素材。本示意圖節選自《新北市淡水區崁頂市民活動中心新建工程公共藝術設置計劃》提案內容（得標）。\nTranslated research insights into experiential narratives and visual prototypes.',
        images: [
        'https://emily89717.github.io/u3_Step3_1.jpg',
        'https://emily89717.github.io/u3_Step3_2.jpg',
        'https://emily89717.github.io/u3_Step3_3.jpg',
        'https://emily89717.github.io/u3_Step3_4.jpg',
        'https://emily89717.github.io/u3_Step3_5.jpg',
        'https://emily89717.github.io/u3_Step3_6.jpg',
        'https://emily89717.github.io/u3_Step3_7.jpg',
        'https://emily89717.github.io/u3_Step3_8.jpg',
        'https://emily89717.github.io/u3_Step3_9.jpg'
        ],
        color: '#E97040'
      },
      {
        id: 'step4',
        number: '4',
        title: '企劃書撰寫與視覺整合',
        subtitle: 'PROPOSAL WRITING & VISUAL SYNTHESIS',
        description: '負責文字梳理、民眾參與計畫發想、AI 輔助照片生成及平面設計。本示意圖節選自《雲林縣肉品市場整建工程公共藝術計畫》提案內容（未得標）。\nStructured the proposal narrative and developed the written strategy with AI-assisted visuals.',
        images: [
          'https://emily89717.github.io/u3_Step4_1.png',
          'https://emily89717.github.io/u3_Step4_2.png',
          'https://emily89717.github.io/u3_Step4_3.png',
          'https://emily89717.github.io/u3_Step4_4.png',
          'https://emily89717.github.io/u3_Step4_5.png',
          'https://emily89717.github.io/u3_Step4_6.png',
          'https://emily89717.github.io/u3_Step4_7.png',
          'https://emily89717.github.io/u3_Step4_8.png'
        ],
        color: '#A9BD70'
      },
      {
        id: 'step5',
        number: '5',
        title: '模型製作與決選準備',
        subtitle: 'MOCK-UP & FINAL PITCH',
        description: '協助模型製作與決選簡報整合，並於現場參與紀錄與答辯支援。本示意圖節選自《新北市淡水區崁頂市民活動中心新建工程公共藝術設置計劃》提案內容（得標）。\nParticipated in model production and presentation consolidation during the finalist phase.',
        images: [
          'https://emily89717.github.io/u3_Step5_1.png',
          'https://emily89717.github.io/u3_Step5_2.jpg',
          'https://emily89717.github.io/u3_Step5_3.jpg',
          'https://emily89717.github.io/u3_Step5_4.jpg',
          'https://emily89717.github.io/u3_Step5_5.jpg',
        ],
        color: '#A9BD70'
      }
    ],
    additionalImages: [
      'https://emily89717.github.io/u3_Add_1.jpg'
    ]
  },
  { 
    id: 'u4', 
    url: 'https://emily89717.github.io/u4_Main.jpg', 
    title: '音效設計＿凌宗廷《聆聽飛機的聲音》', 
    category: 'Design',
    year: '2025',
    developedWith: 'Max / Ableton Live / VCV Rack',
    audioUrls: [
      'https://emily89717.github.io/u4_Audio_1.mp3',
      'https://emily89717.github.io/u4_Audio_2.mp3',
      'https://emily89717.github.io/u4_Audio_3.mp3',
      'https://emily89717.github.io/u4_Audio_4.mp3',
      'https://emily89717.github.io/u4_Audio_5.mp3'
    ],
    leadText:"聲音設計／執行協力／平面攝影",
    description: `協助將作品移展至桃園兒童美術館。並與軟體設計師協作，將飛機由遠至近的聲音變化轉譯為音樂創作。考量觀眾年齡層較小，在設計音效時大量使用彈跳、回聲及和諧音階以營造童趣感。
    
    資訊揭露已取得穀米團隊授權`, 
    
    descriptionEn: "Sound Design / Execution Support / Still Photography. Collaborated with software designers to translate aircraft acoustic dynamics into generative music algorithms.",
    additionalImages: [
      'https://emily89717.github.io/u4_Add_1.jpg',
      'https://emily89717.github.io/u4_Add_2.jpg',
      'https://emily89717.github.io/u4_Add_3.jpg'
    ],
    projectTeam: `藝術家 ｜凌宗廷
專案管理｜黃潔
軟體設計｜林子敬
裝置色彩設計｜吳子懸
影像製作｜鍾孟媛
聲音設計｜彭歆睿
裝置設計｜陳祉云
執行協力｜彭歆睿、吳伯霖
平面攝影｜彭歆睿`
  },
  { 
    id: 'u5', 
    url: 'https://emily89717.github.io/u5_Main.jpg', 
    title: '燈光動態設計協力＿2025竹北光節 主燈《洄洄》', 
    category: 'Design',
    year: '2025',
    developedWith: 'MadMapper',
    youtubeIds: ['LVlmARLr_ys'],
    description: `2025竹北光節由竹北市公所邀請穀米擔任製作人身份策展。彼時於穀米擔任實習生的我有幸參與執行，協助程式設計師開發主燈動態視覺，運用MadMapper將其結合音樂製作沈浸式的動態展演。
    
    資訊揭露已取得穀米團隊授權`, 
    descriptionEn: "Lighting dynamic design support for the main lantern '洄洄' at the 2025 Zhubei Light Festival.",
    additionalImages: [
      'https://emily89717.github.io/u5_Add_1.jpg',
      'https://emily89717.github.io/u5_Add_2.jpg'
    ],
  projectTeam:`2025竹北光節《水生繁花》
策展人｜竹北市長 鄭朝方
主辦單位｜竹北市公所
製作單位｜穀米機工有限公司
執行單位｜紳昱祥創意有限公司
民眾參與設計單位｜融聲創意有限公司
光環境設計單位｜牧羊人科技藝術有限公司
主燈音樂設計｜鄭乃銓

六大燈區藝術家
《洄洄》曾令理 × 偶然設計
《聲息》周柏慶
《迴響脈動》紀柏豪
《心海朗朗，光明自現》蔡亞倫 × 程元
《半伴》Odyssey 吳冠葳 × 陳煜任 × 張峻瑋
《匯流而上》陳婉宜 × 許珮賢

民眾參與活動
設計單位｜融聲創意有限公司
講座
《城市中的聲景體驗》講者｜施梅紛（臺灣聲景協會 常務理事）
《關於夜晚》講者｜黃仲甫（臺灣暗空協會 副秘書長）、崔芳瑜（臺灣暗空協會 專案）
親子工作坊
《繁花之境：螢光黏土彩繪工作坊》講者｜胡貽斐 Fifi
《微光故事：互動卡片創作工作坊》講者｜胡貽斐 Fifi

穀米製作團隊
藝術總監｜凌宗廷（全區）
專案管理｜黃潔（全區）
裝置設計｜鐘佳諭、吳伯霖（副燈《心海朗朗，光明自現》）
機電設計｜盧昕逸（主燈《洄洄》、副燈《心海朗朗，光明自現》）
燈光設計｜吳子懸、彭歆睿、林子敬（主燈《洄洄》、副燈《心海朗朗，光明自現》）
技術協力｜吳浩宇、戴國峯（全區）
執行協力｜吳浩宇、戴國峯、鄭祖豪、吳伯霖、鐘佳諭、徐薇婷、馬慕恩（全區）
影像導演｜鍾孟媛

展出地點
水圳森林公園，新竹縣竹北市復興二路

展期
2025/2/08（六）-2/23（日）
展出時段｜平日 14:00-22:00｜假日 12:00-23:00`,

  }, 
  { 
    id: 'u6', 
    url: 'https://emily89717.github.io/u6_Main.jpg',
    title: '設計排版協力＿《穀米製 OKOME DON!》', 
    category: 'Design',
    year: '2025',
    developedWith: 'Illustrator, Photoshop, Firefly',
    leadText: "協助第一期《穀米製 OKOME DON!》製作",
    description: `針對公司的首份刊物，團隊成員與我事前做了很多雜誌調查、風格梳理，並經由多次開會討論最適合的品牌視覺與敘事基調。在內容部分，我則負責小專欄的發想和編排，透過輕鬆詼諧的角度帶出公司文化。
    
    《穀米用什麼》經由訪談同事和記錄他們的工作輔助私物，讓閱讀者更貼近穀米的工作日常。
    
    《今日摸魚指數》則由貓咪視角帶出公司的各個角落，並用公費宣傳公司的兩位可愛貓貓。
    
    資訊揭露已取得穀米團隊授權`, 
    descriptionEn: "Design and layout support for 'Okome Don!' .",
    additionalImages: [
      'https://emily89717.github.io/u6_Add_1.jpg',
      'https://emily89717.github.io/u6_Add_2.jpg',
      'https://emily89717.github.io/u6_Add_3.jpg',
      'https://emily89717.github.io/u6_Add_4.jpg',
      'https://emily89717.github.io/u6_Add_5.jpg'
    ],
  },
  { 
    id: 'u7', 
    url: 'https://emily89717.github.io/u7_Main.jpg',
    title: '2026 年曆設計', 
    category: 'Design',
    year: '2026',
    developedWith: 'Illustrator/ Photoshop',
    description: `我很喜歡在每年的年末設計隔年的月曆，除了作為一整年的總結，同時也回顧過去所拍攝的照片。
    
    其中尤為享受為不同月份挑選照片的過程，冬天是清冷且自持的，夏天則是火熱且狂躁的。我會將月曆分送給親朋好友作為賀年禮物，表達過去一年的照顧與感謝之意。`, 
    descriptionEn: "Designing an annual calendar is my year-end ritual for reflection. These calendars are shared with family and friends as a gesture of gratitude.",
    aspectRatio: '1477/2080',
    additionalImages: [
      'https://emily89717.github.io/u7_Calendar_1.jpg',
      'https://emily89717.github.io/u7_Calendar_2.jpg',
      'https://emily89717.github.io/u7_Calendar_3.jpg',
      'https://emily89717.github.io/u7_Calendar_4.jpg',
      'https://emily89717.github.io/u7_Calendar_5.jpg',
      'https://emily89717.github.io/u7_Calendar_6.jpg',
      'https://emily89717.github.io/u7_Calendar_7.jpg',
      'https://emily89717.github.io/u7_Calendar_8.jpg',
      'https://emily89717.github.io/u7_Calendar_9.jpg',
      'https://emily89717.github.io/u7_Calendar_10.jpg',
      'https://emily89717.github.io/u7_Calendar_11.jpg',
      'https://emily89717.github.io/u7_Calendar_12.jpg'
    ],
  },
];

/**
 * ==========================================
 * 6. Portrait 作品集設定
 * ==========================================
 */
export const PORTRAIT_SECTION_CONFIG = {
  title: LEVEL3_ASSETS.portrait.title,
  subtitle: LEVEL3_ASSETS.portrait.subtitle,
  themeColor: "#A9BD70",
  coverBg: LEVEL3_ASSETS.portrait.coverBg
};

export const GALLERY_PORTRAIT_DATA: GalleryItem[] = [
  { 
    id: 'p1', 
    url: 'https://picsum.photos/seed/portrait-1/800/1200', 
    title: 'The Gaze', 
    category: 'Studio', 
    year: '2024',
    developedWith: 'Medium Format Digital',
    description: "肖像攝影的核心在於靈魂的對視。透過特寫捕捉被攝者最真實的情感流露。",
    descriptionEn: "The core of portrait photography lies in the gaze of the soul. Capturing the most authentic emotional flow of the subject through close-ups." 
  },
  { 
    id: 'p2', 
    url: 'https://picsum.photos/seed/portrait-2/800/1200', 
    title: 'Chiaroscuro', 
    category: 'Light', 
    year: '2023',
    developedWith: 'Artificial Lighting',
    description: "古典光影的現代演繹。利用強烈明暗對比營造出戲劇性的空間感。",
    descriptionEn: "A modern interpretation of classical light and shadow. Using strong contrast between light and dark to create a dramatic sense of space." 
  },
];

/**
 * ==========================================
 * 6. 導覽列設定 (Navigation)
 * ==========================================
 */
export const SECTIONS = [
  { id: SectionId.LANDING, label: 'INTRO' },
  { id: SectionId.HERO, label: 'HOME' },
  { id: SectionId.ABOUT, label: 'ABOUT' },
  { id: SectionId.GALLERY_1, label: 'PROJECTS' },
  { id: SectionId.PHOTOGRAPHY, label: 'PHOTOGRAPHY' },
  { id: SectionId.CV, label: 'RESUME' },
];

export const THEME_COLORS = {
  primary: "#E97040",
  secondary: "#A9BD70",
  background: "#FFFFFF", 
  text: "#050505"
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: '1',
    year: '2023 - Present',
    title: 'Senior Freelance Photographer',
    company: 'Self-Employed / 自由接案',
    description: 'Specializing in commercial portraits and brand visual storytelling.',
  },
  {
    id: '2',
    year: '2020 - 2023',
    title: 'Visual Director',
    company: 'LightYear Studio / 工作室',
    description: 'Led a 5-person video team for large-scale ad projects.',
  },
  {
    id: '3',
    year: '2018 - 2020',
    title: 'Photojournalist',
    company: 'Urban Life Magazine / 城市生活雜誌',
    description: 'Covered urban culture and interviews.',
  },
  {
    id: '4',
    year: '2016',
    title: 'BFA in Visual Communication',
    company: 'National Taiwan University of Arts / 台灣藝術大學',
    description: 'Major in Photography and Motion Graphics.',
  },
];

export const CONTACT_INFO = {
  email: "emily89717@gmail.com",
  instagram: "rayray_photooo",
  location: "Taipei, Taiwan",
  phone: ""
};

export const PROJECTS_INTRO_TEXTS = [
  "這邊是我在從服裝設計跨域到科技藝術後所參與的案子。",
  "讀服裝設計的經驗對我來說是很重要的養分，培養了我的美感跟設計品德。今時今日，音樂、閱讀則是我的日常充電站。最近在讀「正是時候讀叔本華」，很欣賞他說藝術是凝視事物的本質，正因為藝術沒有標準答案才會這麼有趣吧！",
  "我的創作跨足互動裝置藝術、音樂及音效製作、人工智慧生成藝術、平面設計，同時也進行公共藝術提案書撰寫和設計發想。跨領域的經驗帶給我不受限的設計風格。我喜歡運用自己的美感，透過不同媒材創作出各種酷酷的東西：）"
];
