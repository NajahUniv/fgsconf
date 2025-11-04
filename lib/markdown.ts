import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export interface PageData {
  slug: string;
  title: string;
  description: string;
  updated: string;
  layout: string;
  nav_weight: number;
  content: string;
}

export type Locale = 'en' | 'ar';

function getContentDirectory(locale: Locale = 'en'): string {
  if (locale === 'ar') {
    return path.join(process.cwd(), 'content', 'ar');
  }
  return path.join(process.cwd(), 'content');
}

export function getAllPages(locale: Locale = 'en'): PageData[] {
  const dir = getContentDirectory(locale);
  
  if (!fs.existsSync(dir)) {
    return [];
  }
  
  const fileNames = fs.readdirSync(dir);
  const allPagesData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(dir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug: data.slug || slug,
        title: data.title || '',
        description: data.description || '',
        updated: data.updated || '',
        layout: data.layout || 'default',
        nav_weight: data.nav_weight || 0,
        content,
      };
    });

  return allPagesData.sort((a, b) => a.nav_weight - b.nav_weight);
}

export function getPageBySlug(slug: string, locale: Locale = 'en'): PageData | null {
  const pages = getAllPages(locale);
  return pages.find((page) => page.slug === slug || page.slug === `/${slug}`) || null;
}

export function getPageContent(fileName: string, locale: Locale = 'en'): PageData | null {
  const dir = getContentDirectory(locale);
  const fullPath = path.join(dir, `${fileName}.md`);
  
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: data.slug || fileName,
    title: data.title || '',
    description: data.description || '',
    updated: data.updated || '',
    layout: data.layout || 'default',
    nav_weight: data.nav_weight || 0,
    content,
  };
}

