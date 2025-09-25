import React, { FC } from "react";

import Todo from "../Todo";
import {GroupProps} from "./types";
import cl from './style.module.scss'

const Group: FC<GroupProps> = ({ todos, changeTodo, removeTodo }) => {
  return (
    <div className={cl.group}>
      <div className={cl.todoList}>
        {todos.map((todo) =>
          <Todo onToggle={changeTodo} onRemove={removeTodo} key={todo.id} {...todo}/>
        )}
      </div>
    </div>
  );
};

export default Group;