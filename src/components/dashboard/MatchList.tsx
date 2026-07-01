import { Match } from '@/lib/types';

export default function MatchList({ matches, title }: { matches: Match[]; title: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">{title}</h2>
      <div className="space-y-2">
        {matches.slice(0, 5).map((match) => (
          <div key={match.id} className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2 last:border-0">
            <div className="flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400">{match.league}</p>
              <p className="font-medium text-gray-800 dark:text-white">{match.homeTeam} vs {match.awayTeam}</p>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold">
                {match.homeScore ?? '-'} - {match.awayScore ?? '-'}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 block">{match.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}