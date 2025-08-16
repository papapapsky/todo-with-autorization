import type { responseType } from "../ToDoPage";
import { store, deleteNotify } from "../../../store";
import type { NavigateFunction } from "react-router-dom";

type props = {
  setError: (error: string) => void;
  setLoading: (loading: boolean) => void;
  navigate: NavigateFunction;
};

export const deleteAccount = async ({
  setError,
  setLoading,
  navigate,
}: props) => {
  try {
    setError("");
    setLoading(true);
    const response: responseType = await fetch(
      "http://localhost:3000/deleteAccount",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: store.getState().userData.email,
          password: store.getState().userData.password,
        }),
      }
    ).then((res) => res.json());
    if (!response.success && response.message) {
      setError(response.message);
      return;
    }
    store.dispatch(deleteNotify({ state: true }));
    navigate("/");
    setTimeout(() => {
      store.dispatch(deleteNotify({ state: false }));
    }, 2250);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};
