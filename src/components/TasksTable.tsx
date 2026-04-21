import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";
import { TooltipProvider } from "./ui/tooltip";
import { TaskRow } from "./TaskRow";
import type { Task } from "@/types/types";

const labels = ["título", "descrição", "vencimento", "status"];

interface TasksTableProps {
  tasks: Task[] | null;
  loading: boolean;
  updateTaskStatus: (
    taskId: string | number,
    newStatus: Task["status"],
  ) => Promise<boolean>;
  deleteTask: (taskId: string | number) => Promise<boolean>;
}

function TasksTable({
  tasks,
  loading,
  updateTaskStatus,
  deleteTask,
}: TasksTableProps) {
  if (loading) {
    return <p className="py-10 text-center">Carregando tarefas...</p>;
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-muted-foreground flex flex-col items-center justify-center rounded-lg border border-dashed py-10">
        <p>Não há tarefas cadastradas no momento...</p>
      </div>
    );
  }

  const handleStatusUpdate = async (
    taskId: number,
    newStatus: Task["status"],
  ) => {
    await updateTaskStatus(taskId, newStatus);
  };

  const handleDelete = async (taskId: number) => {
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
      await deleteTask(taskId);
    }
  };

  return (
    <TooltipProvider>
      <Table>
        <TableHeader>
          <TableRow>
            {labels.map((label) => (
              <TableHead key={label} className="capitalize">
                {label}
              </TableHead>
            ))}
            <TableHead className="text-right capitalize">ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onUpdateStatus={handleStatusUpdate}
              onDelete={handleDelete}
            />
          ))}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
}

export default TasksTable;
