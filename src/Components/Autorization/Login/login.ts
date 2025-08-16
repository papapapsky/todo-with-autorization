import type { Inputs } from "../AutorizationPage";
import type { serverResponse } from "../Registration/registration";

type setServerResponse = (serverResponse: string) => void;
type setServerError = (serverError: boolean) => void;
type setLoading = (loading: boolean) => void;

export const sendLogin = async (
  data: Inputs,
  setServerResponse: setServerResponse,
  setServerError: setServerError,
  setLoading: setLoading
) => {
  setLoading(true);
  setServerResponse("");
  const response: serverResponse = await fetch(
    "http://localhost:3000/userLogin",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.email, password: data.password }),
    }
  ).then((res) => res.json());

  setServerError(!response.success);
  setLoading(false);
  setServerResponse(response.message);
  if (response.success) {
    return true;
  } else {
    return false;
  }
};
