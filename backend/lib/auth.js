import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { createHash, timingSafeEqual } from 'crypto';
const secret = () => { const s = process.env.JWT_SECRET; if (!s || s.length < 32) throw new Error('JWT_SECRET missing'); return new TextEncoder().encode(s); };
export async function isAdmin() {
  try { await jwtVerify((await cookies()).get('token')?.value || '', secret(), { algorithms: ['HS256'] }); return true; }
  catch { return false; }
}
export const same = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
export const cookie = (v, age) => `token=${v}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${age}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;

export const createToken = () => new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('8h').sign(secret());
