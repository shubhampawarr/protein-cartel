import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { password } = await request.json();

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { success: false, message: 'Invalid password' },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    success: true,
    message: 'Login successful',
  });

  response.cookies.set('admin-auth', 'true', {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return response;
}