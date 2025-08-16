import path from "path";
import fs from "fs/promises";
import bcrypt from "bcrypt";
import { fileURLToPath } from "url";
import type { Request, Response } from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UsersSrc: string = path.resolve(
  __dirname,
  "..",
  "..",
  "Users",
  "users.json"
);

type User = {
  email: string;
  password: string;
  userAccountSaves: { ToDoS: any[] };
};

export const userLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body as User;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required!" });
  }

  try {
    const data = await fs.readFile(UsersSrc, "utf-8");
    const users: User[] = JSON.parse(data);

    const user = users.find((u) => u.email === email);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    res.json({ success: true, message: "Login successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
