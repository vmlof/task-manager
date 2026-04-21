import type { Task } from "@/types/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";

const BASE_URL = "http://localhost:8000";
const TASKS_QUERY_KEY = ["tasks"] as const;

async function fetchTasks() {
  const res = await fetch(`${BASE_URL}/tasks`);

  if (!res.ok) {
    throw new Error("Falha ao buscar tarefas");
  }

  const data: Task[] = await res.json();
  return data;
}

export function useTasks() {
  const queryClient = useQueryClient();
  const [isSorted, setIsSorted] = useState(false);

  const tasksQuery = useQuery({
    queryKey: TASKS_QUERY_KEY,
    queryFn: fetchTasks,
  });

  const createTaskMutation = useMutation({
    mutationFn: async (newTask: Omit<Task, "id">) => {
      const res = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) {
        throw new Error("Falha ao criar tarefa");
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });

  const updateTaskStatusMutation = useMutation({
    mutationFn: async ({
      taskId,
      newStatus,
    }: {
      taskId: string | number;
      newStatus: Task["status"];
    }) => {
      const res = await fetch(`${BASE_URL}/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Falha ao atualizar status da tarefa");
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: string | number) => {
      const res = await fetch(`${BASE_URL}/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Falha ao excluir tarefa");
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });

  const tasks = useMemo(() => {
    const queryTasks = tasksQuery.data ?? [];

    if (!isSorted) {
      return queryTasks;
    }

    return [...queryTasks].sort((a, b) => {
      const dateA = new Date(a.dueDate).getTime();
      const dateB = new Date(b.dueDate).getTime();
      return dateB - dateA;
    });
  }, [tasksQuery.data, isSorted]);

  const loading = tasksQuery.isPending;

  const createTask = async (newTask: Omit<Task, "id">) => {
    try {
      await createTaskMutation.mutateAsync(newTask);
      return true;
    } catch (error) {
      console.error("Erro ao criar tarefa:", error);
      return false;
    }
  };

  const updateTaskStatus = async (
    taskId: string | number,
    newStatus: Task["status"],
  ) => {
    try {
      await updateTaskStatusMutation.mutateAsync({ taskId, newStatus });
      return true;
    } catch (error) {
      console.error("Erro ao atualizar status da tarefa:", error);
      return false;
    }
  };

  const deleteTask = async (taskId: string | number) => {
    try {
      await deleteTaskMutation.mutateAsync(taskId);
      return true;
    } catch (error) {
      console.error("Erro ao excluir tarefa:", error);
      return false;
    }
  };

  const toggleSortByDueDate = () => {
    setIsSorted((currentValue) => !currentValue);
  };

  return {
    tasks,
    loading,
    isSorted,
    createTask,
    updateTaskStatus,
    deleteTask,
    toggleSortByDueDate,
    refreshTasks: tasksQuery.refetch,
  };
}
