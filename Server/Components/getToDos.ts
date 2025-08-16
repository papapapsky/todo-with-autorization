import { type Request, type Response } from "express";
import path from "path";
import fs from "fs/promises";
import bcrypt from "bcrypt";
import type { UserWithData } from "../server";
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

export const getToDos = async (req: Request, res: Response) => {
  const { email, password } = req.body as UserWithData;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }

  const data = await fs.readFile(UsersSrc, "utf-8");
  const usersList: UserWithData[] = JSON.parse(data);

  const currentUser = usersList.find((item) => item.email === email);
  if (!currentUser) {
    return res.status(400).json({ success: false, message: "user not found" });
  }

  const isValid = await bcrypt.compare(password, currentUser.password);
  if (isValid) {
    const userToDoS = currentUser?.userAccountSaves.ToDoS;
    res.status(201).json(userToDoS);
  } else {
    res.status(401).json({ success: false, message: "failed to load data" });
  }
};
