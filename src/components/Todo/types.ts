import { ITodo } from "../../models/todo.interface";

export interface TodoProps extends ITodo {
  onToggle?: (id: number) => void;
  onRemove?: (id: number) => void;
}