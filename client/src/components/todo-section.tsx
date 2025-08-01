import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Trash2, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";

interface Todo {
  id: string;
  teamId: string;
  text: string;
  completed: boolean;
}

interface TodoSectionProps {
  teamId?: string;
}

export default function TodoSection({ teamId }: TodoSectionProps) {
  const [newTodoText, setNewTodoText] = useState("");
  const { toast } = useToast();

  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ["/api/todos", teamId],
    enabled: !!teamId,
  });

  const createTodoMutation = useMutation({
    mutationFn: async (text: string) => {
      const response = await apiRequest("POST", "/api/todos", {
        teamId,
        text,
        completed: false,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos", teamId] });
      setNewTodoText("");
      toast({
        title: "تمت الإضافة",
        description: "تم إضافة المهمة بنجاح",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "فشل في إضافة المهمة",
        variant: "destructive",
      });
    },
  });

  const updateTodoMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      const response = await apiRequest("PATCH", `/api/todos/${id}`, { completed });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos", teamId] });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos", teamId] });
      toast({
        title: "تم الحذف",
        description: "تم حذف المهمة بنجاح",
      });
    },
  });

  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      createTodoMutation.mutate(newTodoText.trim());
    }
  };

  const handleToggleTodo = (id: string, completed: boolean) => {
    updateTodoMutation.mutate({ id, completed: !completed });
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodoMutation.mutate(id);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  if (!teamId) {
    return null;
  }

  return (
    <section className="px-4 mb-6 slide-in-right">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-primary flex items-center">
            <ClipboardList className="ml-2 h-5 w-5" />
            مهام الفريق
          </h3>
        </div>
        
        {/* Todo input */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex space-x-reverse space-x-2">
            <Input
              type="text"
              placeholder="أضف مهمة جديدة..."
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 text-right"
              dir="rtl"
            />
            <Button
              onClick={handleAddTodo}
              disabled={createTodoMutation.isPending || !newTodoText.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground touch-feedback"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Todo list */}
        <div className="p-4 space-y-3 max-h-64 overflow-y-auto custom-scroll">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-reverse space-x-3 p-3 bg-gray-50 rounded-xl animate-pulse">
                  <div className="w-5 h-5 bg-gray-300 rounded"></div>
                  <div className="flex-1 h-4 bg-gray-300 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : todos && todos.length > 0 ? (
            todos.map((todo) => (
              <div key={todo.id} className="flex items-center space-x-reverse space-x-3 p-3 bg-gray-50 rounded-xl">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => handleToggleTodo(todo.id, todo.completed)}
                  className="w-5 h-5"
                />
                <span className={`flex-1 text-right ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                  {todo.text}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700 p-1 h-auto"
                  disabled={deleteTodoMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <ClipboardList className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>لا توجد مهام حالياً</p>
              <p className="text-sm">أضف مهمة جديدة للبدء</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
