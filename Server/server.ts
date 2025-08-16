import express from "express";
import cors from "cors";

type User = { email: string; password: string };
export type ToDo = { id: number; name: string; completed: boolean };
export type UserWithData = User & { userAccountSaves: { ToDoS: ToDo[] } };

const PORT = 3000;
const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// подключаем все маршруты
import { sendToDos } from "./Components/sendToDo.ts";
import { removeTask } from "./Components/removeToDo.ts";
import { userRegistration } from "./Components/registration.ts";
import { userLogin } from "./Components/login.ts";
import { getToDos } from "./Components/getToDos.ts";
import { deleteAccount } from "./Components/deleteAccount.ts";
import { completeTask } from "./Components/completeToDo.ts";

app.post("/sendToDos", sendToDos);
app.post("/removeTask", removeTask);
app.post("/userRegistration", userRegistration);
app.post("/userLogin", userLogin);
app.post("/getToDos", getToDos);
app.post("/deleteAccount", deleteAccount);
app.post("/completeTask", completeTask);

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
