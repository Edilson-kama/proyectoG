import { sports, news, matches, featuredMatch, popularLeagues, categoryStats } from '@/lib/data';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import NewsCarousel from '@/components/dashboard/NewsCarousel';
import MatchList from '@/components/dashboard/MatchList';
import FeaturedMatch from '@/components/dashboard/FeaturedMatch';
import StatsCard from '@/components/dashboard/StatsCard';
import CategoryList from '@/components/dashboard/CategoryList';

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar con deportes */}
      <Sidebar sports={sports} />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Resultadosss" />
        
        <main className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Noticias */}
          <NewsCarousel news={news} />

          {/* Partidos de hoy con filtro de deporte (opcional) */}
          <MatchList matches={matches} title="Partidos de hoy" />

          {/* Partido destacado (Costa de Marfil vs Noruega) */}
          <FeaturedMatch match={featuredMatch} />

          {/* Estadísticas y categorías */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCard title="Costa de Marfil" value="90'" />
            <StatsCard title="Noruega" value="2" />
            <StatsCard title="Línea de partido" value="Francia · México · Ecuador" />
          </div>

          {/* Categorías (goles, partidos destacados) */}
          <CategoryList categories={categoryStats} />
        </main>
      </div>
    </div>
  );
}
