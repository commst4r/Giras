import { Medal } from "lucide-react";

interface Team {
  id: string;
  name: string;
  points: number;
  wins: number;
}

interface TeamRankingsProps {
  teams?: Team[];
  currentTeamId?: string;
}

export default function TeamRankings({ teams, currentTeamId }: TeamRankingsProps) {
  if (!teams) {
    return (
      <section id="team-rankings" className="px-4 mb-6 fade-in">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-bold text-primary flex items-center">
              <Medal className="ml-2 h-5 w-5" />
              ترتيب الفرق
            </h3>
          </div>
          <div className="p-4 space-y-3 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-reverse space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="space-y-1">
                    <div className="h-4 bg-gray-300 rounded w-24"></div>
                    <div className="h-3 bg-gray-300 rounded w-16"></div>
                  </div>
                </div>
                <div className="text-left space-y-1">
                  <div className="h-5 bg-gray-300 rounded w-12"></div>
                  <div className="h-3 bg-gray-300 rounded w-8"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-yellow-500 text-white";
      case 2:
        return "bg-gray-400 text-white";
      case 3:
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  const getRankContainerStyle = (rank: number, isCurrentTeam: boolean) => {
    if (isCurrentTeam) {
      return "bg-gradient-to-r from-primary/10 to-primary/20 border-2 border-primary";
    }
    if (rank === 1) {
      return "bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200";
    }
    return "bg-gray-50";
  };

  return (
    <section id="team-rankings" className="px-4 mb-6 fade-in">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-primary flex items-center">
            <Medal className="ml-2 h-5 w-5" />
            ترتيب الفرق
          </h3>
        </div>
        
        <div className="p-4 space-y-3 max-h-80 overflow-y-auto custom-scroll">
          {teams.map((team, index) => {
            const rank = index + 1;
            const isCurrentTeam = team.id === currentTeamId;
            
            return (
              <div
                key={team.id}
                className={`flex items-center justify-between p-4 rounded-xl ${getRankContainerStyle(rank, isCurrentTeam)}`}
              >
                <div className="flex items-center space-x-reverse space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${getRankBadgeColor(rank)}`}>
                    {rank.toLocaleString('ar-EG')}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{team.name}</p>
                    <p className={`text-sm ${isCurrentTeam ? 'text-primary font-medium' : 'text-gray-600'}`}>
                      {isCurrentTeam ? 'فريقك' : `${team.wins.toLocaleString('ar-EG')} انتصارات`}
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p className={`font-bold text-lg ${isCurrentTeam ? 'text-primary' : 'text-gray-700'}`}>
                    {team.points.toLocaleString('ar-EG')}
                  </p>
                  <p className="text-xs text-gray-500">نقطة</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
