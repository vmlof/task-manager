import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "./ui/dropdown-menu";
import type { Task } from "@/types/types";

interface TaskActionsProps {
  task: Task;
  onUpdateStatus: (taskId: number, newStatus: Task["status"]) => Promise<void>;
  onDelete: (taskId: number) => Promise<void>;
}

export function TaskActions({
  task,
  onUpdateStatus,
  onDelete,
}: TaskActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8">
          <MoreHorizontalIcon />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Alterar status</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              {(["Pendente", "Em andamento", "Concluída"] as const).map(
                (status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => onUpdateStatus(task.id, status)}
                  >
                    {status}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => onDelete(task.id)}
        >
          Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
