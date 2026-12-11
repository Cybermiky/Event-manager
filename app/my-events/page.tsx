import EventsList from "@/components/EventsList";
import { getSession } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function MyEventsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; filter?: string }>;
}) {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const displayName = session.user.name || session.user.email;
  const params = await searchParams;
  const where: Prisma.EventWhereInput = { userId: session.user.id };

  if (params.search) {
    where.OR = [
      { title: { contains: params.search, mode: "insensitive" } },
      { description: { contains: params.search, mode: "insensitive" } },
      { location: { contains: params.search, mode: "insensitive" } },
    ];
  }

  if (params.filter === "upcoming") {
    where.date = { gte: new Date() };
  } else if (params.filter === "past") {
    where.date = { lt: new Date() };
  }

  const events = await prisma.event.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: { date: "asc" },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Events</h1>
          <p className="text-muted mt-2">
            Events you&apos;ve created, {displayName}
          </p>
        </div>
        <Link href="/events/create" className="btn-primary">
          Create Event
        </Link>
      </div>

      <EventsList
        events={events}
        searchParams={params}
        isAuthenticated
        searchPath="/my-events"
      />
    </div>
  );
}
