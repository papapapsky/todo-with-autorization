import type { responseType } from "../ToDoPage";
import type { ToDo } from "../../../../Server/server";
import { store } from "../../../store";

type props = {
  id: number;
  type: string;
  setError: (error: string) => void;
  setLoading: (loading: boolean) => void;
  setToDo: (todos: ToDo[]) => void;
};

export const ToDoAction = async ({
  id,
  type,
  setError,
  setLoading,
  setToDo,
}: props) => {
  if (!id) {
    return;
  }
  try {
    setError("");
    setLoading(true);
    const response: responseType = await fetch(
      `http://localhost:3000/${
        type === "removeTask" ? "removeTask" : "completeTask"
      }`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: store.getState().userData.email,
          password: store.getState().userData.password,
          id: id,
        }),
      }
    ).then((res) => res.json());
    if (!response.success && response.message) {
      setError(response.message);
      return;
    }
    setToDo(response.data);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};
