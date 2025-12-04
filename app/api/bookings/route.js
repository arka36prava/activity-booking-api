import { prisma } from "@/lib/prisma";
import { getUser } from "@/middleware/auth";

export async function POST(req) {
  const user = await getUser(req);

  if (!user)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { activityId } = await req.json();
  const id = Number(activityId);

  const activity = await prisma.activity.findUnique({
    where: { id },
    include: { bookings: true },
  });

  if (!activity)
    return Response.json({ error: "Not found" }, { status: 404 });

  if (activity.bookings.length >= activity.capacity) {
    return Response.json({ error: "Activity full" }, { status: 400 });
  }

  const exists = await prisma.booking.findUnique({
    where: {
      userId_activityId: { userId: user.id, activityId: id },
    },
  });

  if (exists)
    return Response.json({ error: "Already booked" }, { status: 400 });

  const booking = await prisma.booking.create({
    data: { userId: user.id, activityId: id },
  });

  return Response.json(booking, { status: 201 });
}
