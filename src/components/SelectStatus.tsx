import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectStatusProps {
  value?: string;
  onValueChange?: (value: string) => void;
}

export function SelectStatus({ value, onValueChange }: SelectStatusProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Defina o status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Status</SelectLabel>
          <SelectItem value="Pendente">Pendente</SelectItem>
          <SelectItem value="Em andamento">Em andamento</SelectItem>
          <SelectItem value="Concluída">Concluída</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
