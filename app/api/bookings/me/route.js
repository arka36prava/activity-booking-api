import { prisma } from "@/lib/prisma";
import { getUser } from "@/middleware/auth";

export async function GET(req) {
  const user = await getUser(req);

  if (!user)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const bookings = await prisma.booking.findMany({
    where: { userId: user.id },
    include: { activity: true },
  });

  return Response.json(bookings);
}
