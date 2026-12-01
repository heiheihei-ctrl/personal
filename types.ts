
export enum ProjectCategory {
  VIBE_CODING = 'Vibe Coding',
  MINI_PROGRAM = '小程序',
  WEB = 'Web',
  H5 = 'H5',
  SHOPIFY = 'Shopify',
  UI_DESIGN = 'UI设计'
}

export interface Project {
  summary: {
    problem: string;
    responsibility: string;
    techStack: string[];
    result: string;
  };
  implementation: string[];
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  coverImage?: string;
  images: string[];
  link: string;
  tags: string[];
  date: string;
}

export function formatProjectDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}年${month}月${day}日`;
}
