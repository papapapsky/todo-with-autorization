import type { UserWithData } from "../server";
import type { ToDo } from "../server";
import type { Request, Response } from "express";

import path from "path";
import fs from "fs/promises";
import bcrypt from "bcrypt";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UsersSrc: string = path.resolve(
  __dirname,
  "..",
  "..",
  "Users",
  "users.json"
);

export const sendToDos = async (req: Request, res: Response) => {
  const { email, password } = req.body as UserWithData;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }

  const data = await fs.readFile(UsersSrc, "utf-8");
  const usersList: UserWithData[] = JSON.parse(data);

  const currentUserIndex = usersList.findIndex((item) => item.email === email);
  if (currentUserIndex === -1) {
    return res.status(400).json({ success: false, message: "user not found" });
  }

  const isValid = await bcrypt.compare(
    password,
    usersList[currentUserIndex].password
  );
  if (isValid) {
    const ToDoS = usersList[currentUserIndex].userAccountSaves.ToDoS;
    const newToDo: ToDo = {
      id: Date.now(),
      name: req.body.name,
      completed: false,
    };
    if (ToDoS.some((item) => item.name === newToDo.name)) {
      return res
        .status(400)
        .json({ success: false, message: "this name alredy exists" });
    }

    ToDoS.push(newToDo);
    await fs.writeFile(UsersSrc, JSON.stringify(usersList, null, 2));

    res.status(201).json({ success: true, data: ToDoS });
  } else {
    res.status(401).json({ success: false, message: "failed to send data" });
  }
};
