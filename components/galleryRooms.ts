import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

export const projects = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));

const categories = [
  { category: ProjectCategory.SHOPIFY, id: 'shopify', color: '#c5fa68', name: '零售展厅', en: 'Retail showroom' },
  { category: ProjectCategory.MINI_PROGRAM, id: 'mini', color: '#78d9ff', name: '移动展厅', en: 'Mobile studio' },
  { category: ProjectCategory.WEB, id: 'web', color: '#b6a3ff', name: '网络控制室', en: 'Web control room' },
  { category: ProjectCategory.H5, id: 'h5', color: '#ffae7e', name: '互动放映厅', en: 'Interactive theater' },
  { category: ProjectCategory.UI_DESIGN, id: 'design', color: '#ffa4d1', name: '设计工作室', en: 'Design studio' },
  { category: ProjectCategory.VIBE_CODING, id: 'vibe', color: '#7aefd2', name: '实验室', en: 'Experiments lab' },
];

export const rooms = categories.map((room) => ({
  ...room,
  exhibits: projects.filter((project) => project.category === room.category),
}));

export type Room = (typeof rooms)[number];
