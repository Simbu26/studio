'use server';

import { cookies } from 'next/headers';
import { users } from '@/lib/data';
import type { User } from '@/lib/definitions';
import { redirect } from 'next/navigation';

const SESSION_COOKIE_NAME = 'certitrack_session';

type SessionPayload = {
  userId: string;
  expires: Date;
};

export async function createSession(userId: string) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const session: SessionPayload = { userId, expires };

  cookies().set(SESSION_COOKIE_NAME, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires,
    sameSite: 'lax',
    path: '/',
  });
}

export async function getSessionUser(): Promise<User | null> {
  const sessionCookie = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;

  try {
    const session: SessionPayload = JSON.parse(sessionCookie);
    
    // Check if session is expired
    if (new Date(session.expires) < new Date()) {
      await destroySession();
      return null;
    }

    const user = users.find(u => u.id === session.userId);
    if (!user) {
        await destroySession();
        return null;
    }
    // Omit password from user object
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  } catch (error) {
    console.error('Invalid session cookie:', error);
    await destroySession();
    return null;
  }
}

export async function destroySession() {
  cookies().set(SESSION_COOKIE_NAME, '', { expires: new Date(0), path: '/' });
}


export async function verifySession(role?: 'student' | 'staff', redirectTo?: string) {
  const user = await getSessionUser();

  if (!user) {
    redirect(redirectTo || '/');
  }

  if (role && user.role !== role) {
    redirect(redirectTo || (user.role === 'student' ? '/student/dashboard' : '/staff/dashboard'));
  }
  
  return user;
}
