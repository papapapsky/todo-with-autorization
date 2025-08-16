import { useEffect, useRef, useState } from "react";
import "./toDoPage.css";
import type { ToDo } from "../../../Server/server";
import { useNavigate } from "react-router-dom";
import trashIcon from "../../../public/trash.png";
import { deleteAccount } from "./ToDoFetches/deleteAccount";
import { getToDos } from "./ToDoFetches/getToDos";
import { addToDo } from "./ToDoFetches/addToDo";
import { ToDoAction } from "./ToDoFetches/toDoAction";

export type responseType = {
  success: boolean;
  data: ToDo[];
  message?: string;
};

export const ToDoPage = () => {
  const [todos, setToDo] = useState<ToDo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    getToDos({ setError: setError, setLoading: setLoading, setToDo: setToDo });
  }, []);

  return (
    <div className="todos-container">
      <div className="systemButtons">
        <button className="quitBtn" onClick={() => navigate("/")}>
          ⮐ Quit
        </button>
        <button
          className="quitBtn deleteAccountBtn"
          onClick={() =>
            deleteAccount({
              setError: setError,
              setLoading: setLoading,
              navigate: navigate,
            })
          }
        >
          ⮐ Delete account
        </button>
      </div>

      <h2 className="todos-title">Your ToDos</h2>
      <input
        ref={inputRef}
        type="text"
        className="todo-input"
        placeholder="Write task name"
      />
      <button
        className="add-todo-btn"
        onClick={() =>
          addToDo({
            inputRef: inputRef,
            setLoading: setLoading,
            setError: setError,
            setToDo: setToDo,
          })
        }
      >
        Add ToDo
      </button>

      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-card">
            <div className="todo-name">
              <span
                className={todo.completed ? "uncompletedTask" : "completed"}
              >
                {todo.name}
              </span>
              <div className="buttons">
                <button
                  className="completeTaskBtn"
                  id={`${todo.id}`}
                  onClick={(event) =>
                    ToDoAction({
                      type: "completeTask",
                      id: Number(event.currentTarget.id),
                      setError: setError,
                      setLoading: setLoading,
                      setToDo: setToDo,
                    })
                  }
                >
                  <p>✔</p>
                </button>
                <button
                  className="removeTaskBtn"
                  id={`${todo.id}`}
                  onClick={(event) =>
                    ToDoAction({
                      type: "removeTask",
                      id: Number(event.currentTarget.id),
                      setError: setError,
                      setLoading: setLoading,
                      setToDo: setToDo,
                    })
                  }
                >
                  <img src={trashIcon} alt="" id={`${todo.id}`} />
                </button>
              </div>
            </div>
            <div
              className={`todo-status ${
                todo.completed ? "completed" : "uncompleted"
              }`}
            >
              {todo.completed ? "Completed" : "Uncompleted"}
            </div>
            <div className="todo-date">id: {todo.id}</div>
          </div>
        ))}
        {loading && (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        )}
        {error && <h3 className="errorMessage">{error}</h3>}
      </div>
    </div>
  );
};
