
export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  company?: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
  leadText?: string; // 新增：手動控制的破題大字
  description?: string; 
  descriptionEn?: string; // 新增：英文描述欄位
  year?: string;      
  developedWith?: string;    
  audioUrls?: string[];
  additionalImages?: string[];
  publicationImages?: string[]; // 新增：發表照片區塊
  publicationCaption?: string; // 新增：發表照片區塊的小字說明
  softwareScreenshots?: string[]; // 新增：軟體截圖區塊
  youtubeIds?: string[]; // 修改：使用陣列支援多個影片
  processImageUrl?: string; // 新增：支援單張長條流程圖
  processImages?: string[]; // 新增：支援多張連續流程圖（解決大圖載入問題）
  workflowSteps?: WorkflowStep[]; // 新增：支援結構化網頁版流程設計
  projectTeam?: string; // 新增：製作團隊資訊
  aspectRatio?: string; // 新增：支援自訂比例（例如 '1477/2080'）
  coverCredit?: string; // 新增：封面照片攝影師補充
}

export interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  color?: string; // 可選：自訂背景色
}

export interface NavigationItem {
  id: string;
  label: string;
}

export enum SectionId {
  LANDING = 'landing',
  HERO = 'hero',
  ABOUT = 'about',
  GALLERY_1 = 'gallery-1',
  PHOTOGRAPHY = 'photography',
  CV = 'cv',
}
