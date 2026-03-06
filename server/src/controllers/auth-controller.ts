import { Request, Response } from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import User from "../models/user-model.js"
import { AuthPayload } from "../types/auth-payload.js"

export const login = async (req: Request, res: Response): Promise<void> => {

  const { username, password }: { username: string; password: string } = req.body

  const user = await User.findOne({ username })

  if (!user) {
    res.status(401).json({ message: "Invalid credentials" })
    return
  }

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    res.status(401).json({ message: "Invalid credentials" })
    return
  }

  const payload: AuthPayload = {
    username: user.username
  }

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1h" }
  )

  res.json({ token })
}