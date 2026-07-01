'use client';
import { Sport } from '@/lib/types';

export default function Sidebar({ sports }: { sports: Sport[] }) {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto hidden md:block">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Deportes</h2>
      <ul className="space-y-2">
        {sports.map((sport) => (
          <li key={sport}>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300">
              {sport}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}