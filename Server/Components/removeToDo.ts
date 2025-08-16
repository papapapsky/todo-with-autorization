import path from "path";
import fs from "fs/promises";
import bcrypt from "bcrypt";
import type { UserWithData } from "../server";
import { type Request, type Response } from "express";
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

export const removeTask = async (req: Request, res: Response) => {
  const { email, password } = req.body as UserWithData;
  const usersList = await fs.readFile(UsersSrc, "utf-8");

  const parsedUsers: UserWithData[] = JSON.parse(usersList);
  const currentUser = parsedUsers.find((u) => u.email === email);
  if (!currentUser) {
    return res.status(401).json({ success: false, message: "user not found" });
  }

  const isValid = await bcrypt.compare(password, currentUser.password);
  if (isValid) {
    const currentUserIndex = parsedUsers.findIndex((u) => u.email === email);
    const updatedToDos = parsedUsers[
      currentUserIndex
    ].userAccountSaves.ToDoS.filter((item) => item.id !== req.body.id);

    parsedUsers[currentUserIndex].userAccountSaves.ToDoS = [...updatedToDos];
    await fs.writeFile(UsersSrc, JSON.stringify(parsedUsers, null, 2));
    res.status(201).json({ data: updatedToDos, success: true });
  } else {
    res.status(401).json({ message: "failed to login", success: false });
  }
};
