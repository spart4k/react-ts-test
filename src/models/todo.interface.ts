export interface ITodo {
  id: number;
  name: string;
  isDone: boolean;
  group?: string;
  description?: string;
  date: string;
}