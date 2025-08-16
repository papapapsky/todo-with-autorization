import path from "path";
import fs from "fs/promises";
import bcrypt from "bcrypt";
import { type Request, type Response } from "express";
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

export const deleteAccount = async (req: Request, res: Response) => {
  const { email, password } = req.body as UserWithData;

  if (!password || !email) {
    return res.status(401).json({ success: false, message: "user not found" });
  }

  const usersList = await fs.readFile(UsersSrc, "utf-8");
  const parsedUsers: UserWithData[] = JSON.parse(usersList);
  const currentUser = parsedUsers.find((item) => item.email === email);

  if (!currentUser) {
    return res.status(401).json({ success: false, message: "user not found" });
  }

  const isValid = await bcrypt.compare(password, currentUser.password);
  if (!!isValid) {
    const newUsers = parsedUsers.filter((item) => item.email !== email);
    fs.writeFile(UsersSrc, JSON.stringify(newUsers, null, 2));
    res.status(201).json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "user not found" });
  }
};
