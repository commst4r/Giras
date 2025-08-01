import { User, Trophy, MessageCircle, Phone, Users, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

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

interface Teammate {
  id: string;
  name: string;
  teamId: string;
  phoneNumber?: string;
}

export default function PlayerProfile({ playerData }: PlayerProfileProps) {
  const [showTeammates, setShowTeammates] = useState(false);
  
  const { data: teammates } = useQuery({
    queryKey: ["/api/teammates", playerData?.player?.teamId],
    enabled: !!playerData?.player?.teamId && showTeammates,
  });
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
      <div className="from-primary to-primary/80 rounded-2xl p-6 shadow-lg ml-[2px] mr-[2px] mt-[1px] mb-[1px] pt-[23px] pb-[23px] text-[#f5efe2] bg-[#1e5631]">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {/* Player avatar */}
            <div className="w-16 h-16 bg-primary-foreground rounded-full flex items-center justify-center mb-4 shadow-inner">
              <User className="text-primary h-6 w-6" />
            </div>
            
            <h2 className="text-xl font-bold mb-1">{playerData.player.name}</h2>
            <button 
              onClick={() => setShowTeammates(true)}
              className="text-primary-foreground/80 text-sm mb-3 hover:text-primary-foreground transition-colors flex items-center gap-2 touch-feedback"
            >
              <span>{playerData.team.name}</span>
              <Users className="h-4 w-4" />
            </button>
            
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

      {/* Teammates Modal */}
      {showTeammates && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            {/* Modal Header */}
            <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                <h3 className="text-lg font-bold">أعضاء الفريق</h3>
              </div>
              <button
                onClick={() => setShowTeammates(false)}
                className="p-2 hover:bg-primary-foreground/20 rounded-full transition-colors touch-feedback"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 max-h-[60vh] overflow-y-auto" dir="rtl">
              {teammates && teammates.length > 0 ? (
                <div className="space-y-3">
                  {teammates.map((teammate: Teammate) => (
                    <div key={teammate.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-medium text-gray-800">{teammate.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {teammate.phoneNumber && (
                          <>
                            <a
                              href={`https://wa.me/${teammate.phoneNumber.replace(/[^0-9]/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors touch-feedback"
                            >
                              <MessageCircle className="h-4 w-4" />
                            </a>
                            <a
                              href={`tel:${teammate.phoneNumber}`}
                              className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors touch-feedback"
                            >
                              <Phone className="h-4 w-4" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>لا توجد بيانات الأعضاء</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
