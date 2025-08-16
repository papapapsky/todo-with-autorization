import { store } from "../../../store";
import type { ToDo } from "../../../../Server/server";

type props = {
  setError: (error: string) => void;
  setLoading: (loading: boolean) => void;
  setToDo: (todos: ToDo[]) => void;
};

export const getToDos = async ({ setError, setLoading, setToDo }: props) => {
  try {
    setError("");
    setLoading(true);
    const response = await fetch("http://localhost:3000/getToDos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: store.getState().userData.email,
        password: store.getState().userData.password,
      }),
    }).then((res) => res.json());

    if (!response.success && response.message) {
      setError(response.message);
      return;
    }
    setToDo(response);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};
