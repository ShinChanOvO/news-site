import Link from 'next/link';
import { getSortedArticles } from '../lib/articles';

export async function getStaticProps() {
  const allArticles = getSortedArticles();
  
  return {
    props: {
      allArticles,
    },
  };
}

export default function Home({ allArticles }) {
  const featuredArticle = allArticles[0];
  const otherArticles = allArticles.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Featured Article */}
      {featuredArticle && (
        <section className="mb-12">
          <Link href={`/article/${featuredArticle.slug}`} className="group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-200 h-64 lg:h-96 rounded-lg flex items-center justify-center text-gray-500">
                <span className="text-6xl">📰</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-blue-700 font-medium mb-2 uppercase tracking-wide text-sm">
                  {featuredArticle.category || 'News'}
                </span>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">
                  {featuredArticle.title}
                </h1>
                <p className="text-gray-600 text-lg mb-4 line-clamp-3">
                  {featuredArticle.description}
                </p>
                <div className="text-gray-500 text-sm">
                  {featuredArticle.author && <span>By {featuredArticle.author}</span>}
                  {featuredArticle.date && (
                    <span className="mx-2">|</span>
                  )}
                  {featuredArticle.date && (
                    <span>{new Date(featuredArticle.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  )}
                  {featuredArticle.readTime && (
                    <span className="mx-2">|</span>
                  )}
                  {featuredArticle.readTime && (
                    <span>{featuredArticle.readTime} MIN READ</span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Other Articles */}
      {otherArticles.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-blue-700">
            Latest News
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherArticles.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group">
                <article className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-gray-200 h-48 rounded-t-lg flex items-center justify-center text-gray-500">
                    <span className="text-4xl">📄</span>
                  </div>
                  <div className="p-6">
                    <span className="text-blue-700 font-medium mb-2 block uppercase tracking-wide text-xs">
                      {article.category || 'News'}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {article.description}
                    </p>
                    <div className="text-gray-500 text-xs">
                      {article.date && (
                        <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      )}
                      {article.readTime && (
                        <span className="mx-2">|</span>
                      )}
                      {article.readTime && (
                        <span>{article.readTime} MIN READ</span>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {allArticles.length === 0 && (
        <div className="text-center py-16">
          <span className="text-6xl mb-4 block">📰</span>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">No Articles Yet</h2>
          <p className="text-gray-500">Add your first article to content/articles/</p>
        </div>
      )}
    </div>
  );
}
