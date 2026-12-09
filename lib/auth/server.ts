import { createNeonAuth } from '@neon/auth/next/server';
import { prisma } from '@/lib/prisma';

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
  },
});

export async function getSession() {
  const { data, error } = await auth.getSession();

  if (error) {
    throw new Error(`Failed to retrieve the authentication session: ${error.message}`);
  }

  if (!data?.user) {
    return null;
  }

  const user = await prisma.user.upsert({
    where: { email: data.user.email },
    create: {
      id: data.user.id,
      email: data.user.email,
      name: data.user.name,
      image: data.user.image,
    },
    update: {},
  });

  return {
    ...data,
    user: {
      ...data.user,
      id: user.id,
    },
  };
}

export type AuthSession = NonNullable<Awaited<ReturnType<typeof getSession>>>;