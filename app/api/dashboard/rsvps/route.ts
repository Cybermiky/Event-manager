import { getSession } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getSession();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const userRSVPs = await prisma.rSVP.findMany({
      where: { userId: session.user.id },
      include: {
        event: {
          include: {
            user: {
              select: { name: true },
            },
          },
        },
      },
      orderBy: { event: { date: "asc" } },
    });

    return NextResponse.json(userRSVPs);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to fetch rsvps" },
      { status: 500 }
    );
  }
}
