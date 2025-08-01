import { Calendar, Clock, MapPin } from "lucide-react";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "match" | "training" | "meeting";
}

// Sample events data - in a real app this would come from the backend
const sampleEvents: Event[] = [
  {
    id: "1",
    title: "مباراة ضد فريق النجوم",
    date: "2025-08-05",
    time: "17:00",
    location: "ملعب النادي الرئيسي",
    type: "match"
  },
  {
    id: "2", 
    title: "تدريب جماعي",
    date: "2025-08-03",
    time: "16:30",
    location: "ملعب التدريب",
    type: "training"
  },
  {
    id: "3",
    title: "اجتماع الفريق",
    date: "2025-08-07",
    time: "19:00",
    location: "قاعة الاجتماعات",
    type: "meeting"
  },
  {
    id: "4",
    title: "مباراة ودية",
    date: "2025-08-10",
    time: "18:00",
    location: "ملعب خارجي",
    type: "match"
  }
];

export default function SchedulesSection() {
  const getEventTypeColor = (type: Event["type"]) => {
    switch (type) {
      case "match":
        return "bg-red-50 text-red-700 border-red-200";
      case "training":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "meeting":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getEventTypeIcon = (type: Event["type"]) => {
    switch (type) {
      case "match":
        return "مباراة";
      case "training":
        return "تدريب";
      case "meeting":
        return "اجتماع";
      default:
        return "حدث";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    };
    return new Intl.DateTimeFormat("ar-SA", options).format(date);
  };

  return (
    <section id="schedules-section" className="px-4 mb-6 fade-in">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-primary flex items-center">
            <Calendar className="h-5 w-5 ml-2" />
            جدول المواعيد
          </h3>
        </div>
        
        <div className="p-4">
          <div className="space-y-4">
            {sampleEvents.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-gray-900 text-right flex-1">
                    {event.title}
                  </h4>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(
                      event.type
                    )}`}
                  >
                    {getEventTypeIcon(event.type)}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-end">
                    <span className="mr-2">{formatDate(event.date)}</span>
                    <Calendar className="h-4 w-4" />
                  </div>
                  
                  <div className="flex items-center justify-end">
                    <span className="mr-2">{event.time}</span>
                    <Clock className="h-4 w-4" />
                  </div>
                  
                  <div className="flex items-center justify-end">
                    <span className="mr-2">{event.location}</span>
                    <MapPin className="h-4 w-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}