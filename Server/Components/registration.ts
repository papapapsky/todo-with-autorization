import { type Request, type Response } from "express";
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

type User = {
  email: string;
  password: string;
  userAccountSaves: { ToDoS: any[] };
};

export const userRegistration = async (req: Request, res: Response) => {
  const { email, password } = req.body as User;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required!" });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ success: false, message: "Password too short (min 6 chars)" });
  }

  try {
    const data = await fs.readFile(UsersSrc, "utf-8");
    const users: User[] = JSON.parse(data);

    if (users.some((u) => u.email === email)) {
      return res
        .status(400)
        .json({ success: false, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({
      email,
      password: hashedPassword,
      userAccountSaves: { ToDoS: [] },
    });

    await fs.writeFile(UsersSrc, JSON.stringify(users, null, 2));
    res.status(201).json({ success: true, message: "User registered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
