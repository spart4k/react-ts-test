import React, { useState } from 'react';
import Todo from './components/Todo'
import { ITodo } from "./models/todo.interface"
import { IGroup } from "./models/group.interface"
import Group from './components/Group'
import cl from './style.module.scss'

function App() {
  const [newTodo, setNewTodo] = useState<ITodo>({
    id: Date.now(),
    isDone: false,
    name: '',
    group: 'Без группы',
    date: ''
  });
  const [todos, setTodos] = useState<ITodo[]>([
    {
      id: 0,
      name: 'Сделать todo list',
      group: 'Рабочие дела',
      isDone: false,
      date: '20.05.2015'
    },
    {
      id: 1,
      name: 'Сделать todo list',
      group: 'Рабочие дела',
      isDone: true,
      date: '20.05.2015'
    },
    {
      id: 2,
      name: 'Сделать todo list',
      group: 'Домашние дела',
      isDone: false,
      date: '20.05.2015'
    },
    {
      id: 3,
      name: 'Сделать todo list',
      group: 'Без группы',
      isDone: false,
      date: '20.05.2015'
    }
  ])
  const groups: IGroup[] = [
    {
      'name': 'Без группы',
      'value': 'Без группы'
    },
    {
      'name': 'Домашние дела',
      'value': 'Домашние дела'
    },
    {
      'name': 'Рабочие дела',
      'value': 'Рабочие дела'
    },
  ]
  const createTodo = () => {
    setTodos([...todos, { ...newTodo }])
    clearNewTodo()
  }
  const clearNewTodo = () => {
    const id = Date.now()
    setNewTodo({
      id,
      isDone: false,
      name: '',
      group: 'Без группы',
      date: ''
    })
  }
  const changeTodo = (id: number) => {
    const newTodos: ITodo[] = todos.map((todo: ITodo) =>
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    )
    setTodos(newTodos)
  }
  const removeTodo = (id: number) => {
    const newTodos: ITodo[] = todos.flatMap((todo: ITodo) =>
      todo.id === id ? [] : todo
    )
    setTodos(newTodos)
  }

  return (
    <div className={cl.App}>
      <Todo {...newTodo}/>

      <div className={cl.create}>
        <input value={newTodo.name} onInput={(e) => setNewTodo({...newTodo, name: e.currentTarget.value})} type="text"/>
        <select value={newTodo.group} onInput={(e) => setNewTodo({...newTodo, group: e.currentTarget.value})}>
          {groups.map((group) => (
            <option key={group.value} value={group.value ?? ''}> {group.name}</option>
          ))}
        </select>
        <input value={newTodo.date} onInput={(e) => setNewTodo({...newTodo, date: e.currentTarget.value})} type="date"/>
      </div>

      <button className={cl.createBtn} onClick={createTodo}>Создать</button>

      <div className={cl.groupList}>
        {groups.map((group) => (
          <Group changeTodo={changeTodo} removeTodo={removeTodo} {...group} todos={todos.filter((todo) => todo.group === group.name)} key={group.value}></Group>
        ))}
      </div>
    </div>
  );
}

export default App;
