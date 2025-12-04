import { prisma } from "@/lib/prisma";
import { getUser } from "@/middleware/auth";

export async function GET(req, { params }) {
  const id = Number(params.id);

  const activity = await prisma.activity.findUnique({
    where: { id },
    include: { bookings: true },
  });

  if (!activity)
    return Response.json({ error: "Not found" }, { status: 404 });

  return Response.json({
    ...activity,
    seatsTaken: activity.bookings.length,
  });
}

export async function PUT(req, { params }) {
  const user = await getUser(req);
  if (!user)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(params.id);
  const body = await req.json();

  try {
    const updated = await prisma.activity.update({
      where: { id },
      data: body,
    });

    return Response.json(updated);
  } catch (e) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
}

export async function DELETE(req, { params }) {
  const user = await getUser(req);
  if (!user)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await prisma.activity.delete({ where: { id: Number(params.id) } });
    return Response.json({ message: "Deleted" });
  } catch (e) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
}
