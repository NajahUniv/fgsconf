import { getAllPages, getPageBySlug } from '@/lib/markdown';
import MarkdownContent from '@/components/MarkdownContent';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const pages = getAllPages();
  
  return pages
    .filter((page) => page.slug !== '/')
    .map((page) => ({
      slug: page.slug.replace(/^\//, ''),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);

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

// Map of page backgrounds
const pageBackgrounds: Record<string, string> = {
  objectives: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=80',
  registration: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80',
  program: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920&q=80',
  committees: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80',
  awards: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=1920&q=80',
  sponsors: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80',
  contact: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80',
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const backgroundImage = pageBackgrounds[slug] || pageBackgrounds.objectives;

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-gray-900 via-primary-900 to-gray-900 text-white py-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-white"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-300">
              {page.title}
            </h1>
            {page.description && (
              <p className="mt-4 text-xl text-gray-300">{page.description}</p>
            )}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 -mt-16 relative z-10">
          <MarkdownContent content={page.content} />
        </div>
      </div>
    </div>
  );
}
