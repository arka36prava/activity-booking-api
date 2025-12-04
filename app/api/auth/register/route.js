import { prisma } from "@/lib/prisma";
import { hashPassword, generateToken } from "@/lib/auth";

export async function POST(req) {
  const body = await req.json();
  const { name, email, password } = body;

  if (!name || !email || !password) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  const exist = await prisma.user.findUnique({ where: { email } });

  if (exist) {
    return Response.json({ error: "Email already exists" }, { status: 400 });
  }

  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: { name, email, password: hashed },
  });

  const token = generateToken(user);

  return Response.json({ user, token }, { status: 201 });
}
