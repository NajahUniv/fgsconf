import { getAllPages, getPageBySlug } from '@/lib/markdown';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SlugPageClient from '@/components/SlugPageClient';
import SlugPageWrapper from '@/components/SlugPageWrapper';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const pagesEn = getAllPages('en');
  
  // Get unique slugs from English pages
  const uniqueSlugs = new Set(
    pagesEn
      .filter((page) => page.slug !== '/')
      .map((page) => page.slug.replace(/^\//, ''))
  );
  
  return Array.from(uniqueSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // Try English first, fallback to Arabic
  let page = getPageBySlug(slug, 'en');
  if (!page) {
    page = getPageBySlug(slug, 'ar');
  }

  if (!page) {
    return {
      title: 'Page Not Found',
    };
  }

  return {
    title: `${page.title} | FGS Conference 2026`,
    description: page.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  
  // Load both English and Arabic versions
  const pageEn = getPageBySlug(slug, 'en');
  const pageAr = getPageBySlug(slug, 'ar');

  if (!pageEn && !pageAr) {
    notFound();
  }

  // Use English as fallback if Arabic doesn't exist
  const finalPageEn = pageEn || pageAr;
  const finalPageAr = pageAr || pageEn;

  if (!finalPageEn || !finalPageAr) {
    notFound();
  }

  return (
    <SlugPageClient
      children={<SlugPageWrapper slug={slug} pageData={finalPageEn} />}
      childrenAr={<SlugPageWrapper slug={slug} pageData={finalPageAr} />}
    />
  );
}
