import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trophy, Home as HomeIcon, Calendar } from "lucide-react";
import PlayerProfile from "@/components/player-profile";
import TodoSection from "@/components/todo-section";
import TeamRankings from "@/components/team-rankings";
import SchedulesSection from "@/components/schedules-section";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  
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
        <SchedulesSection />
        <TeamRankings teams={teams} currentTeamId={playerData?.player?.teamId} />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 right-0 left-0 max-w-sm mx-auto bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around py-3">
          <button 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveTab("home");
            }}
            className={`flex flex-col items-center py-2 px-4 transition-colors touch-feedback ${
              activeTab === "home" ? "text-primary" : "text-gray-400 hover:text-primary"
            }`}
          >
            <HomeIcon className="h-5 w-5 mb-1" />
            <span className={`text-xs ${activeTab === "home" ? "font-medium" : ""}`}>الرئيسية</span>
          </button>
          
          <button 
            onClick={() => {
              const schedulesSection = document.getElementById('schedules-section');
              if (schedulesSection) {
                schedulesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setActiveTab("schedules");
              }
            }}
            className={`flex flex-col items-center py-2 px-4 transition-colors touch-feedback ${
              activeTab === "schedules" ? "text-primary" : "text-gray-400 hover:text-primary"
            }`}
          >
            <Calendar className="h-5 w-5 mb-1" />
            <span className={`text-xs ${activeTab === "schedules" ? "font-medium" : ""}`}>المواعيد</span>
          </button>
          
          <button 
            onClick={() => {
              const rankingsSection = document.getElementById('team-rankings');
              if (rankingsSection) {
                rankingsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setActiveTab("rankings");
              }
            }}
            className={`flex flex-col items-center py-2 px-4 transition-colors touch-feedback ${
              activeTab === "rankings" ? "text-primary" : "text-gray-400 hover:text-primary"
            }`}
          >
            <Trophy className="h-5 w-5 mb-1" />
            <span className={`text-xs ${activeTab === "rankings" ? "font-medium" : ""}`}>الترتيب</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
