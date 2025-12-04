import { prisma } from "@/lib/prisma";
import { comparePassword, generateToken } from "@/lib/auth";

export async function POST(req) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const match = await comparePassword(password, user.password);
  if (!match) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = generateToken(user);

  return Response.json({ user, token });
}
