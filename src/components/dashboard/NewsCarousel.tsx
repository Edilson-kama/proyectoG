import { News } from '@/lib/types';

export default function NewsCarousel({ news }: { news: News[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">Noticias</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {news.map((item) => (
          <div key={item.id} className="min-w-[200px] p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
              {item.sport}
            </span>
            <p className="mt-2 text-sm font-medium text-gray-800 dark:text-white">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}