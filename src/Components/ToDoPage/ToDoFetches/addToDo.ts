import type { RefObject } from "react";
import { store } from "../../../store";
import type { ToDo } from "../../../../Server/server";
import type { responseType } from "../ToDoPage";

type props = {
  inputRef: RefObject<HTMLInputElement | null>;
  setLoading: (loading: boolean) => void;
  setError: (loading: string) => void;
  setToDo: (todos: ToDo[]) => void;
};

export const addToDo = async ({
  inputRef,
  setLoading,
  setError,
  setToDo,
}: props) => {
  if (!inputRef.current || inputRef.current.value === "") {
    return;
  }

  try {
    setLoading(true);
    setError("");
    const response: responseType = await fetch(
      "http://localhost:3000/sendToDos",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: store.getState().userData.email,
          password: store.getState().userData.password,
          name: inputRef.current.value,
        }),
      }
    ).then((res) => res.json());

    if (!response.success && response.message) {
      setError(response.message);
      return;
    }
    setToDo(response.data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};
