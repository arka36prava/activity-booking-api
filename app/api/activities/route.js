import { prisma } from "@/lib/prisma";
import { getUser } from "@/middleware/auth";

export async function GET() {
  const activities = await prisma.activity.findMany({
    include: { bookings: true },
  });

  const formatted = activities.map((a) => ({
    ...a,
    seatsTaken: a.bookings.length,
  }));

  return Response.json(formatted);
}

export async function POST(req) {
  const user = await getUser(req);

  if (!user)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();
  const { title, description, date, capacity } = data;

  if (!title || !capacity)
    return Response.json({ error: "Missing fields" }, { status: 400 });

  const activity = await prisma.activity.create({
    data: {
      title,
      description: description || "",
      date: date ? new Date(date) : null,
      capacity: Number(capacity),
    },
  });

  return Response.json(activity, { status: 201 });
}
