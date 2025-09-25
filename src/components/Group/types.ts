import { ITodo } from "../../models/todo.interface";
import { IGroup } from "../../models/group.interface";

export interface GroupProps extends IGroup {
  todos: ITodo[]
  changeTodo: (id: number) => void
  removeTodo: (id: number) => void
}