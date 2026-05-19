/* 总类型定义 */

export interface Work {
  //作品
  id: number;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean; //true/falase，作品是否精选
}

export interface UpdateLog {
  //日志
  id: number;
  title: string;
  content: string;
  date: string;
  type: "feature" | "bugfix" | "design" | "content";
}

export interface Contact {
  //联系方式
  platform: string;
  username: string;
  url: string;
  icon: string;
}

//主题切换
export type Theme = "light" | "dark"; //只取这两个值
