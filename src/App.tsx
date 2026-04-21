import { TaskDialog } from "./components/TaskDialog";
import TasksTable from "./components/TasksTable";
import { useTasks } from "./hooks/useTasks";
import { Button } from "./components/ui/button";
import { ArrowDownAZ, RotateCcw } from "lucide-react";

function App() {
  const {
    tasks,
    loading,
    isSorted,
    toggleSortByDueDate,
    updateTaskStatus,
    deleteTask,
  } = useTasks();

  return (
    <div className="m-5 flex items-center justify-center">
      <div className="m-5 w-full max-w-4xl">
        <header className="mb-5 flex items-center justify-between">
          <TaskDialog />
          <Button
            variant={isSorted ? "default" : "outline"}
            onClick={toggleSortByDueDate}
            className="gap-2"
          >
            {isSorted ? (
              <>
                <RotateCcw className="size-4" />
                Remover Ordenação
              </>
            ) : (
              <>
                <ArrowDownAZ className="size-4" />
                Ordenar por Vencimento
              </>
            )}
          </Button>
        </header>
        <TasksTable
          tasks={tasks}
          loading={loading}
          updateTaskStatus={updateTaskStatus}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;
