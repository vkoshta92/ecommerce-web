import { compare } from "bcryptjs";
import { connectToDatabase } from "./mongodb";

export async function verifyUser(email: string, password: string) {
  const client = await connectToDatabase();
  const users = client.db().collection("users");
  const user = await users.findOne({ email });
  if (!user) return null;

  const isValid = await compare(password, user.password);
  if (!isValid) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
}
