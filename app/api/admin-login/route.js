import { NextResponse } from 'next/server';

// In production, use environment variables and proper authentication
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'HMBAdmin@2024' // Change this in production
};

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // In production, use proper session management with JWT or NextAuth
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        token: Buffer.from(`${username}:${Date.now()}`).toString('base64')
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Login failed' },
      { status: 500 }
    );
  }
}
