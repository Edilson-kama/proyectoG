import { CategoryStat } from '@/lib/types';

export default function CategoryList({ categories }: { categories: CategoryStat[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">Categorías</h2>
      <div className="flex flex-wrap gap-4">
        {categories.map((cat) => (
          <div key={cat.name} className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            <span className="text-sm text-gray-700 dark:text-gray-300">{cat.name}</span>
            <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}