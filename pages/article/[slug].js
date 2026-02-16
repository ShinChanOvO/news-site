import Link from 'next/link';
import { getAllArticleSlugs, getArticleData } from '../../lib/articles';
import Head from 'next/head';

export async function getStaticPaths() {
  const paths = getAllArticleSlugs();
  
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const articleData = getArticleData(params.slug);
  
  return {
    props: {
      articleData,
    },
  };
}

export default function Article({ articleData }) {
  if (!articleData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link href="/" className="text-blue-700 hover:underline mt-4 block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{articleData.title} | GULF NEWS</title>
        <meta name="description" content={articleData.description} />
      </Head>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-2 text-blue-700 font-medium text-sm mb-4">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href={`/${(articleData.category || 'news').toLowerCase()}`} className="hover:underline">
              {articleData.category || 'News'}
            </Link>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {articleData.title}
          </h1>

          <div className="flex flex-wrap items-center text-gray-500 text-sm space-x-4 mb-6">
            {articleData.author && (
              <span className="font-medium text-gray-700">By {articleData.author}</span>
            )}
            {articleData.date && (
              <>
                <span>|</span>
                <span>Last updated: {new Date(articleData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </>
            )}
            {articleData.readTime && (
              <>
                <span>|</span>
                <span className="read-time">{articleData.readTime} MIN READ</span>
              </>
            )}
          </div>
        </header>

        {/* Featured Image Placeholder */}
        <div className="bg-gray-200 h-64 md:h-96 rounded-lg mb-8 flex items-center justify-center text-gray-500">
          <span className="text-6xl">📰</span>
        </div>

        {/* Article Description */}
        {articleData.description && (
          <p className="text-xl text-gray-600 font-serif italic mb-8 pb-6 border-b border-gray-200">
            {articleData.description}
          </p>
        )}

        {/* Article Content */}
        <div 
          className="article-content font-serif text-gray-800"
          dangerouslySetInnerHTML={{ __html: articleData.content }}
        />

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          {articleData.tags && articleData.tags.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Related Topics:</h4>
              <div className="flex flex-wrap gap-2">
                {articleData.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Up Next */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-bold text-gray-900 mb-4">Up Next</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/" className="text-blue-700 hover:underline">
                ← Back to Home
              </Link>
              <Link href="/" className="text-blue-700 hover:underline sm:text-right">
                More Articles →
              </Link>
            </div>
          </div>
        </footer>
      </article>
    </>
  );
}
