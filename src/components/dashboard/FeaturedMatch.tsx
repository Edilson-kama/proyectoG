import { Match } from '@/lib/types';

export default function FeaturedMatch({ match }: { match: Match }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-lg shadow-lg text-white">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm uppercase opacity-80">{match.league}</p>
          <h3 className="text-xl font-bold">{match.homeTeam}</h3>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold">
            {match.homeScore} - {match.awayScore}
          </div>
          <span className="text-sm bg-red-500 px-2 py-1 rounded-full inline-block mt-1">
            {match.status === 'live' ? 'EN VIVO' : match.time}
          </span>
        </div>
        <div className="flex-1 text-right">
          <p className="text-sm uppercase opacity-80">{match.league}</p>
          <h3 className="text-xl font-bold">{match.awayTeam}</h3>
        </div>
      </div>
      <p className="text-center text-sm mt-3 opacity-80">AT&T Stadium (Arlington)</p>
    </div>
  );
}