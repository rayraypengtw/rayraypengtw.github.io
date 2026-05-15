
import { GalleryItem } from './types';

/**
 * 💡 照片上傳建議：
 * 你可以將照片上傳到以下免費且穩定的圖床，然後將取得的「直接連結 (Direct Link)」貼到下方的 url 或 photos 陣列中：
 * 1. PostImages (https://postimages.org/) - 選擇 "Direct Link"
 * 2. Imgur (https://imgur.com/) - 需取得以 .jpg 或 .png 結尾的連結
 * 3. GitHub - 如果你有自己的 Repo，也可以直接引用 GitHub 的原始檔案連結
 * 
 * 下方的程式碼已經設定為「自動適應比例」，無論你上傳的是橫圖還是直圖，都會維持原始比例。
 */

export interface PhotographyProject extends GalleryItem {
  shortDesc?: string;
  photos: string[];
  model?: string;
  MUA?: string;
  year?: string;
}

export const PHOTOGRAPHY_DATA: PhotographyProject[] = [
  {
    id: 'p5',
    url: 'https://emily89717.github.io/images/photography/u5/官鳴1.jpg',
    title: 'Eat my heart please',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: 'It is like drifting through a dream:\nwe fall into death,\nand rise once more into life.\nTruth or illusion—\nit weighs on me the same.',
    model: '@guanmingport',
    photos: [
      'https://emily89717.github.io/images/photography/u5/官鳴1.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴3.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴13.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴14.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴15.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴16.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴17.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴18.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴19.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴20.jpg',
      'https://emily89717.github.io/images/photography/u5/官鳴21.jpg'
    ]
  },
  {
    id: 'p2',
    url: 'https://emily89717.github.io/images/photography/u2/三角1.jpg',
    title: '也許光曾存在過',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: '掙扎、撕裂與遺忘被漫長的陰影覆寫，濕氣在黑暗中滋生，將一切掩埋於緩慢爬行的青苔之下。Shadows overwrite the traces of the past; moss spreads through the dampness, burying history in layers of silence.',
    model:'@triangle_03',
    photos: [
      'https://emily89717.github.io/images/photography/u2/三角1.jpg',
      'https://emily89717.github.io/images/photography/u2/三角2.jpg',
      'https://emily89717.github.io/images/photography/u2/三角3.jpg',
      'https://emily89717.github.io/images/photography/u2/三角4.jpg',
      'https://emily89717.github.io/images/photography/u2/三角5.jpg',
      'https://emily89717.github.io/images/photography/u2/三角6.jpg',
      'https://emily89717.github.io/images/photography/u2/三角7.jpg',
      'https://emily89717.github.io/images/photography/u2/三角8.jpg',
      'https://emily89717.github.io/images/photography/u2/三角9.jpg',
      'https://emily89717.github.io/images/photography/u2/三角10.jpg'
    ]
  },
  {
    id: 'p3',
    url: 'https://emily89717.github.io/images/photography/u3/心語1.jpg',
    title: '大阪をちらりと',
    year: '2025',
    category: '素人寫真',
    shortDesc: '與在大阪的好友一起出門散散步！Take a walk with my friend in Osaka.',
    model:'@shinyuu1030',
    photos: [
      'https://emily89717.github.io/images/photography/u3/心語1.jpg',
      'https://emily89717.github.io/images/photography/u3/心語2.jpg',
      'https://emily89717.github.io/images/photography/u3/心語3.jpg',
      'https://emily89717.github.io/images/photography/u3/心語4.jpg',
      'https://emily89717.github.io/images/photography/u3/心語5.jpg',
      'https://emily89717.github.io/images/photography/u3/心語6.jpg',
      'https://emily89717.github.io/images/photography/u3/心語7.jpg',
      'https://emily89717.github.io/images/photography/u3/心語8.jpg',
      'https://emily89717.github.io/images/photography/u3/心語9.jpg',
      'https://emily89717.github.io/images/photography/u3/心語10.jpg',
      'https://emily89717.github.io/images/photography/u3/心語11.jpg',
      'https://emily89717.github.io/images/photography/u3/心語12.jpg',
      'https://emily89717.github.io/images/photography/u3/心語13.jpg',
      'https://emily89717.github.io/images/photography/u3/心語14.jpg',
      'https://emily89717.github.io/images/photography/u3/心語15.jpg'
    ]
  },
  {
    id: 'p4',
    url: 'https://emily89717.github.io/images/photography/u4/和服寫真1.jpg',
    title: 'Kyoto Kyoto!',
    year: '2025',
    category: '素人寫真',
    shortDesc: '紀錄京都發生的美好瞬間，同時也圓滿了我的和服拍攝夢！Kyoto moments caught on camera—finally lived out my dream kimono shoot!',
    model:'Yvonne x Wayne',
    photos: [
      'https://emily89717.github.io/images/photography/u4/和服寫真1.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真2.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真3.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真4.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真5.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真6.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真7.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真8.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真9.jpg',
      'https://emily89717.github.io/images/photography/u4/和服寫真10.jpg'
    ]
  },
  {
    id: 'p1',
    url: 'https://emily89717.github.io/images/photography/u1/20250208-發文-01.jpg',
    title: '頭前溪的夕陽',
    year: '2024',
    category: '素人寫真',
    shortDesc: '在夕陽逐漸落下的頭前溪旁，我們捕捉了最完美的光。Capturing the perfect light along Touqian River at sunset.',
    model:'@lingingggg_',
    MUA:'@jni_.beauty',
    photos: [
      'https://emily89717.github.io/images/photography/u1/20250208-發文-01.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-02.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-03.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-04.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-05.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-06.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-07.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-08.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-09.jpg',
      'https://emily89717.github.io/images/photography/u1/20250208-發文-10.jpg'
    ]
  },
  {
    id: 'p6',
    url: 'https://emily89717.github.io/images/photography/u6/官鳴30.jpg',
    title: 'I Like it as ALWAYS',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: 'In the dark she curls,\nIn the cracks she breathes,\nIn the light she moves.\nMaybe life is just a dance,\nAnd she spins, and spins, and spins…',
    model: '@guanmingport',
    photos: [
      'https://emily89717.github.io/images/photography/u6/官鳴30.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴31.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴32.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴33.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴34.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴35.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴36.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴37.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴38.jpg',
      'https://emily89717.github.io/images/photography/u6/官鳴39.jpg'
    ]
  },
  {
    id: 'p7',
    url: 'https://emily89717.github.io/images/photography/u7/官鳴51.jpg',
    title: '破繭而生',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: '從破繭而出，到緩慢而平實的舒展，\n伴隨著生長痛，那是撕裂，也是綻放的紋路。\nEmergence and a slow unfolding.\nGrowing pains: the scars of tearing that mark the path to bloom.',
    model: '@guanmingport',
    photos: [
      'https://emily89717.github.io/images/photography/u7/官鳴51.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴52.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴53.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴54.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴55.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴56.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴57.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴58.jpg',
      'https://emily89717.github.io/images/photography/u7/官鳴59.jpg'
    ]
  },
  {
    id: 'p8',
    url: 'https://emily89717.github.io/images/photography/u8/雨濃1.jpg',
    title: '今日もよろしくお願いします',
    year: '2025',
    category: '素人寫真',
    shortDesc: '天氣好就加了一百分！\nThe sky shines when it\'s blue.',
    model: '@__yunong',
    photos: [
      'https://emily89717.github.io/images/photography/u8/雨濃1.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃2.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃3.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃4.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃5.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃6.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃7.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃8.jpg',
      'https://emily89717.github.io/images/photography/u8/雨濃9.jpg'
    ]
  },
  {
    id: 'p9',
    url: 'https://emily89717.github.io/images/photography/u9/查理斯1.jpg',
    title: 'ComMANd',
    year: '2025',
    category: '素人棚拍寫真',
    shortDesc: '時尚雜誌封面的模擬設計。Editorial Design: Male-centric Mockup',
    model: '@char1estsai',
    photos: [
      'https://emily89717.github.io/images/photography/u9/查理斯1.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯2.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯3.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯4.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯5.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯6.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯7.jpg',
      'https://emily89717.github.io/images/photography/u9/查理斯8.jpg'
    ]
  },
  {
    id: 'p10',
    url: 'https://emily89717.github.io/images/photography/u10/漂亮姊姊1.jpg',
    title: '城市中有光的角落',
    year: '2025',
    category: '素人寫真',
    shortDesc: '在城市中捕捉動態的瞬間，新竹老城區的散步拍拍之旅！\nHsinchu Old Town photowalk: Capturing urban moments.',
    model: '@weiweichen0723',
    photos: [
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊1.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊2.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊3.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊4.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊5.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊6.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊7.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊8.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊9.jpg',
      'https://emily89717.github.io/images/photography/u10/漂亮姊姊10.jpg'
    ]
  },
  {
    id: 'p11',
    url: 'https://emily89717.github.io/images/photography/u11/閨蜜寫真1.jpg',
    title: 'Next To You',
    year: '2024',
    category: '素人寫真',
    shortDesc: 'I see the love connection between them, and it is truly my honor to capture something so beautiful.\n\nThe moon borrows light from the sun, but in each other’s sky,\nyou are both the sun.',
    model: '@phoebechou__ x @hantiiiii',
    photos: [
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真1.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真2.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真3.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真4.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真5.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真6.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真7.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真8.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真9.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真10.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真11.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真12.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真13.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真14.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真20.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真21.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真22.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真23.jpg',
      'https://emily89717.github.io/images/photography/u11/閨蜜寫真24.jpg'
    ]
  }
];
