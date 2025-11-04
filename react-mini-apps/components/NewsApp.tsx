
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Article } from '../types';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
  </div>
);

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
};

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get<{ results: Article[] }>('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
        setArticles(response.data.results);
      } catch (err) {
        setError('Không thể tải tin tức.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-600 dark:text-blue-400">Tin tức Hàng không Vũ trụ</h2>
      <div className="space-y-8">
        {articles.map(article => (
          <div key={article.id} className="flex flex-col md:flex-row bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <img 
              src={article.image_url} 
              alt={article.title}
              className="w-full md:w-1/3 h-64 md:h-auto object-cover"
            />
            <div className="p-6 flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{formatDate(article.published_at)}</p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{article.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">{article.summary}</p>
              </div>
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-4 text-blue-600 dark:text-blue-400 hover:underline font-semibold self-start"
              >
                Đọc thêm &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsApp;
