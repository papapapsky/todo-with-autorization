import "bootstrap/dist/css/bootstrap.min.css";
import "./autorization.css";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { sendRegistration } from "./Registration/registration";
import { sendLogin } from "./Login/login";
import { useNavigate } from "react-router-dom";
import { store, setData } from "../../store";
import { useSelector } from "react-redux";
import type { deleteAccountRootState } from "../../store";

export type Inputs = {
  email: string;
  password: string;
};

export const AutorizationPage = () => {
  const [autorizationType, setAutorizationType] = useState<string>("");
  const [serverError, setServerError] = useState<boolean>(false);
  const [serverResponse, setServerResponse] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const showNotify = useSelector(
    (state: deleteAccountRootState) => state.deleteNotify.showNotify
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
    try {
      if (autorizationType === "register") {
        const registrationResponse = await sendRegistration(
          data,
          setServerResponse,
          setServerError,
          setLoading
        );
        if (registrationResponse) {
          store.dispatch(
            setData({ email: data.email, password: data.password })
          );
          navigate("/toDos");
        }
      } else if (autorizationType === "login") {
        const loginResponse = await sendLogin(
          data,
          setServerResponse,
          setServerError,
          setLoading
        );
        if (loginResponse) {
          store.dispatch(
            setData({ email: data.email, password: data.password })
          );
          navigate("/toDos");
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container py-4">
      <h1>Please Log In</h1>
      <form
        className="border p-4 rounded shadow-sm"
        style={{ maxWidth: "500px", margin: "auto" }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            {...register("email", { required: true })}
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
          <div id="emailHelp" className="form-text">
            We'll never share your email with anyone else.
          </div>
        </div>
        {errors.email && <h3>Email is required!</h3>}

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            {...register("password", { required: true })}
            type="text"
            className="form-control"
            id="exampleInputPassword1"
          />
        </div>
        {errors.password && <h3>Password is required!</h3>}

        <button
          type="submit"
          className="btn btn-primary"
          onClick={() => setAutorizationType("login")}
        >
          Login
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          onClick={() => setAutorizationType("register")}
        >
          Register
        </button>
      </form>
      {serverResponse && (
        <h2 className={serverError ? "errorMessage" : "noErrorMessage"}>
          {" "}
          {serverResponse}
        </h2>
      )}
      {loading && (
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      )}
      {showNotify && (
        <h2 className="noErrorMessage">
          {" "}
          {store.getState().deleteNotify.notify}
        </h2>
      )}
    </div>
  );
};
