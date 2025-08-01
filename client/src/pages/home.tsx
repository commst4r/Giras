import { useQuery } from "@tanstack/react-query";
import { User, Trophy, Home as HomeIcon, Users, TrendingUp, Settings } from "lucide-react";
import PlayerProfile from "@/components/player-profile";
import TodoSection from "@/components/todo-section";
import TeamRankings from "@/components/team-rankings";

export default function Home() {
  const { data: playerData, isLoading: isPlayerLoading } = useQuery({
    queryKey: ["/api/player"],
  });

  const { data: teams, isLoading: isTeamsLoading } = useQuery({
    queryKey: ["/api/teams"],
  });

  if (isPlayerLoading || isTeamsLoading) {
    return (
      <div className="max-w-sm mx-auto min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto bg-white min-h-screen shadow-xl relative" dir="rtl">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-reverse space-x-3">
            <Trophy className="h-5 w-5" />
            <h1 className="text-lg font-bold">إدارة الفريق</h1>
          </div>
          <button className="touch-feedback p-2 rounded-full hover:bg-primary/80 transition-colors">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 custom-scroll overflow-y-auto">
        <PlayerProfile playerData={playerData} />
        <TodoSection teamId={playerData?.player?.teamId} />
        <TeamRankings teams={teams} currentTeamId={playerData?.player?.teamId} />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 right-0 left-0 max-w-sm mx-auto bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around py-2">
          <button className="flex flex-col items-center py-2 px-3 text-primary touch-feedback">
            <HomeIcon className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">الرئيسية</span>
          </button>
          
          <button className="flex flex-col items-center py-2 px-3 text-gray-400 hover:text-primary transition-colors touch-feedback">
            <Users className="h-5 w-5 mb-1" />
            <span className="text-xs">الفريق</span>
          </button>
          
          <button className="flex flex-col items-center py-2 px-3 text-gray-400 hover:text-primary transition-colors touch-feedback">
            <TrendingUp className="h-5 w-5 mb-1" />
            <span className="text-xs">الإحصائيات</span>
          </button>
          
          <button className="flex flex-col items-center py-2 px-3 text-gray-400 hover:text-primary transition-colors touch-feedback">
            <Settings className="h-5 w-5 mb-1" />
            <span className="text-xs">الإعدادات</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
