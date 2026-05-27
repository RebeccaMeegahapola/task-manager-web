"use client";

import { useState, useMemo } from "react";
import { ClipboardList, Filter, ListTodo, CheckCircle2, Circle } from "lucide-react";
import TaskItem from "./TaskItem";
import type { Task } from "../lib/api";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdate: (id: string, title: string, description: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

type FilterType = "all" | "active" | "completed";

export default function TaskList({ tasks, onToggle, onUpdate, onDelete }: TaskListProps) {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const filters: { key: FilterType; label: string; icon: typeof ListTodo }[] = [
    { key: "all", label: "All", icon: ListTodo },
    { key: "active", label: "Active", icon: Circle },
    { key: "completed", label: "Completed", icon: CheckCircle2 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-gray-500">
          <Filter size={16} />
          <span className="text-sm font-medium">Filter:</span>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {filters.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                filter === key
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={14} />
              {label}
              {key === "all" && tasks.length > 0 && (
                <span className="ml-0.5 text-xs text-gray-400">({tasks.length})</span>
              )}
              {key === "active" && activeCount > 0 && (
                <span className="ml-0.5 text-xs text-gray-400">({activeCount})</span>
              )}
              {key === "completed" && completedCount > 0 && (
                <span className="ml-0.5 text-xs text-gray-400">({completedCount})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-16">
          <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-400 text-lg font-medium">
            {filter === "all"
              ? "No tasks yet"
              : filter === "active"
              ? "No active tasks"
              : "No completed tasks"}
          </p>
          <p className="text-gray-400 text-sm mt-1">
            {filter === "all" ? 'Add a task above to get started' : "Try a different filter"}
          </p>
        </div>
      ) : (
        <div>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
          <p className="text-center text-xs text-gray-400 mt-4">
            Showing {filteredTasks.length} of {tasks.length} task{tasks.length !== 1 ? "s" : ""}
          </p>
        </div>
      )}
    </div>
  );
}
