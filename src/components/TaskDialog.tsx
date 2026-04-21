import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DatePicker } from "./DatePicker";
import { SelectStatus } from "./SelectStatus";
import { useTasks } from "@/hooks/useTasks";
import type { Task } from "@/types/types";

export function TaskDialog() {
  const [open, setOpen] = useState(false);
  const { createTask } = useTasks();
  const { register, handleSubmit, control, reset } = useForm<Omit<Task, "id">>({
    defaultValues: {
      title: "",
      description: "",
      status: "Pendente",
    },
  });

  const onSubmit = async (data: Omit<Task, "id">) => {
    const success = await createTask(data);
    if (success) {
      reset();
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">Cadastrar nova tarefa</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Cadastre uma nova tarefa</DialogTitle>
            <DialogDescription>
              Preencha os campos abaixo para adicionar uma nova tarefa à sua
              lista.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="py-4">
            <Field>
              <Label htmlFor="title">Título</Label>
              <Input
                id="title"
                {...register("title", { required: true })}
                placeholder="Título da tarefa"
              />
            </Field>
            <Field>
              <Label htmlFor="description">Descrição</Label>
              <Input
                id="description"
                {...register("description", { required: true })}
                placeholder="Descrição da tarefa"
              />
            </Field>
            <Field>
              <Label htmlFor="date">Data</Label>
              <Controller
                control={control}
                name="dueDate"
                rules={{ required: true }}
                render={({ field }) => (
                  <DatePicker
                    date={field.value ? new Date(field.value) : undefined}
                    setDate={(date) => field.onChange(date?.toISOString())}
                  />
                )}
              />
            </Field>
            <Field>
              <Label htmlFor="status">Status</Label>
              <Controller
                control={control}
                name="status"
                rules={{ required: true }}
                render={({ field }) => (
                  <SelectStatus
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
