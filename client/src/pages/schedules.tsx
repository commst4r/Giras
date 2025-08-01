import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Calendar, Clock, MapPin, Plus, Edit3, Trash2, Save, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "match" | "training" | "meeting";
  description?: string;
}

interface EditingEvent {
  id?: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "match" | "training" | "meeting";
  description: string;
}

export default function Schedules() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditingEvent>({
    title: "",
    date: "",
    time: "",
    location: "",
    type: "training",
    description: ""
  });

  const { data: events, isLoading } = useQuery({
    queryKey: ["/api/events"],
  });

  const addEventMutation = useMutation({
    mutationFn: async (newEvent: Omit<Event, "id">) => {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });
      if (!response.ok) throw new Error("Failed to add event");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      setIsAddingNew(false);
      resetForm();
      toast({ title: "تم إضافة الحدث بنجاح" });
    },
    onError: () => {
      toast({ title: "خطأ في إضافة الحدث", variant: "destructive" });
    },
  });

  const updateEventMutation = useMutation({
    mutationFn: async (updatedEvent: Event) => {
      const response = await fetch(`/api/events/${updatedEvent.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEvent),
      });
      if (!response.ok) throw new Error("Failed to update event");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      setEditingId(null);
      resetForm();
      toast({ title: "تم تحديث الحدث بنجاح" });
    },
    onError: () => {
      toast({ title: "خطأ في تحديث الحدث", variant: "destructive" });
    },
  });

  const deleteEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const response = await fetch(`/api/events/${eventId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete event");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({ title: "تم حذف الحدث بنجاح" });
    },
    onError: () => {
      toast({ title: "خطأ في حذف الحدث", variant: "destructive" });
    },
  });

  const resetForm = () => {
    setEditForm({
      title: "",
      date: "",
      time: "",
      location: "",
      type: "training",
      description: ""
    });
  };

  const startEditing = (event: Event) => {
    setEditingId(event.id);
    setEditForm({
      id: event.id,
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      type: event.type,
      description: event.description || ""
    });
  };

  const handleSave = () => {
    if (!editForm.title || !editForm.date || !editForm.time || !editForm.location) {
      toast({ title: "يرجى ملء جميع الحقول المطلوبة", variant: "destructive" });
      return;
    }

    if (isAddingNew) {
      addEventMutation.mutate({
        title: editForm.title,
        date: editForm.date,
        time: editForm.time,
        location: editForm.location,
        type: editForm.type,
        description: editForm.description
      });
    } else if (editingId) {
      updateEventMutation.mutate({
        id: editingId,
        title: editForm.title,
        date: editForm.date,
        time: editForm.time,
        location: editForm.location,
        type: editForm.type,
        description: editForm.description
      });
    }
  };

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

  const getEventTypeLabel = (type: Event["type"]) => {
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

  if (isLoading) {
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
    <div className="max-w-sm mx-auto bg-white min-h-screen shadow-xl" dir="rtl">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-reverse space-x-3">
            <Button
              onClick={() => setLocation("/")}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20 p-2 -mr-2"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Calendar className="h-5 w-5" />
            <h1 className="text-lg font-bold">جدول المواعيد</h1>
          </div>
          <Button
            onClick={() => {
              setIsAddingNew(true);
              resetForm();
            }}
            size="sm"
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-0"
          >
            <Plus className="h-4 w-4 ml-1" />
            إضافة حدث
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-20">
        {/* Add/Edit Form */}
        {(isAddingNew || editingId) && (
          <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">
              {isAddingNew ? "إضافة حدث جديد" : "تعديل الحدث"}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  عنوان الحدث *
                </label>
                <Input
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  placeholder="أدخل عنوان الحدث"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  نوع الحدث *
                </label>
                <Select value={editForm.type} onValueChange={(value: Event["type"]) => setEditForm({ ...editForm, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="training">تدريب</SelectItem>
                    <SelectItem value="match">مباراة</SelectItem>
                    <SelectItem value="meeting">اجتماع</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    التاريخ *
                  </label>
                  <Input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    الوقت *
                  </label>
                  <Input
                    type="time"
                    value={editForm.time}
                    onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  المكان *
                </label>
                <Input
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  placeholder="أدخل مكان الحدث"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  وصف الحدث
                </label>
                <Textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="أدخل وصف الحدث (اختياري)"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  onClick={handleSave}
                  disabled={addEventMutation.isPending || updateEventMutation.isPending}
                  className="flex-1"
                >
                  <Save className="h-4 w-4 ml-1" />
                  {isAddingNew ? "إضافة" : "حفظ"}
                </Button>
                <Button
                  onClick={() => {
                    setIsAddingNew(false);
                    setEditingId(null);
                    resetForm();
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <X className="h-4 w-4 ml-1" />
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Events List */}
        <div className="space-y-4">
          {(!events || events.length === 0) ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">لا توجد أحداث مجدولة</p>
              <p className="text-sm text-gray-400 mt-1">اضغط على "إضافة حدث" لبدء إنشاء جدولك</p>
            </div>
          ) : (
            events.map((event: Event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-right mb-1">
                      {event.title}
                    </h4>
                    {event.description && (
                      <p className="text-sm text-gray-600 text-right">{event.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mr-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(event.type)}`}
                    >
                      {getEventTypeLabel(event.type)}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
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

                <div className="flex gap-2">
                  <Button
                    onClick={() => startEditing(event)}
                    size="sm"
                    variant="outline"
                    className="flex-1"
                  >
                    <Edit3 className="h-4 w-4 ml-1" />
                    تعديل
                  </Button>
                  <Button
                    onClick={() => deleteEventMutation.mutate(event.id)}
                    size="sm"
                    variant="outline"
                    className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    disabled={deleteEventMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4 ml-1" />
                    حذف
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}