type Status = "Concluída" | "Em andamento" | "Pendente";

export interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: Status;
}
