import { User, Trophy } from "lucide-react";

interface PlayerProfileProps {
  playerData?: {
    player: {
      id: string;
      name: string;
      teamId: string;
    };
    team: {
      id: string;
      name: string;
      points: number;
      wins: number;
    };
  };
}

export default function PlayerProfile({ playerData }: PlayerProfileProps) {
  if (!playerData) {
    return (
      <section className="p-4 fade-in">
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground shadow-lg mb-6 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mb-4"></div>
              <div className="h-6 bg-primary-foreground/20 rounded mb-2"></div>
              <div className="h-4 bg-primary-foreground/20 rounded mb-3 w-3/4"></div>
              <div className="bg-primary-foreground/20 rounded-lg p-3 h-16"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="p-4 fade-in">
      <div className="from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground shadow-lg bg-[#ffffff00] ml-[2px] mr-[2px] mt-[1px] mb-[1px] pt-[23px] pb-[23px]">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {/* Player avatar */}
            <div className="w-16 h-16 bg-primary-foreground rounded-full flex items-center justify-center mb-4 shadow-inner">
              <User className="text-primary h-6 w-6" />
            </div>
            
            <h2 className="text-xl font-bold mb-1">{playerData.player.name}</h2>
            <p className="text-primary-foreground/80 text-sm mb-3">{playerData.team.name}</p>
            
            <div className="bg-primary-foreground/20 rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-90">نقاط الفريق</span>
                <span className="text-2xl font-bold">{playerData.team.points.toLocaleString('ar-EG')}</span>
              </div>
            </div>
          </div>
          
          <div className="mr-4">
            <div className="bg-primary-foreground/20 rounded-full p-4">
              <Trophy className="h-8 w-8 text-yellow-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
