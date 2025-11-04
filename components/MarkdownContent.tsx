import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import PaperformEmbed from './PaperformEmbed';

interface MarkdownContentProps {
  content: string;
}

const components = {
  PaperformEmbed,
};

export default async function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-primary-600 hover:prose-a:text-primary-800 prose-strong:text-gray-900 prose-table:w-full prose-th:bg-gray-50 prose-th:font-semibold">
      <MDXRemote 
        source={content} 
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        }}
      />
    </div>
  );
}

