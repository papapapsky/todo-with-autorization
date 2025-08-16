import type { Inputs } from "../AutorizationPage";

export type serverResponse = {
  hashedPass: string;
  success: boolean;
  message: string;
};

type setServerResponse = (serverResponse: string) => void;
type setServerError = (serverError: boolean) => void;
type setLoading = (loading: boolean) => void;

export const sendRegistration = async (
  data: Inputs,
  setServerResponse: setServerResponse,
  setServerError: setServerError,
  setLoading: setLoading
) => {
  setLoading(true);
  setServerResponse("");
  const response: serverResponse = await fetch(
    "http://localhost:3000/userRegistration",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email,
        password: data.password,
      }),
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
