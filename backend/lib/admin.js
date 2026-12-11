import { ObjectId } from 'mongodb';
import { col, TYPES } from './db';
import { isAdmin } from './auth';
import { json, safe } from './http';
// login + type check shared by all admin routes
export const admin = fn => safe(async (req, { params }) => {
  const { type, id } = await params;
  if (![...TYPES, 'messages'].includes(type)) return json({ error: 'Not found' }, 404);
  if (!(await isAdmin())) return json({ error: 'Login required' }, 401);
  if (id && !ObjectId.isValid(id)) return json({ error: 'Bad id' }, 400);
  return fn(req, { c: await col(), type, q: id && { _id: new ObjectId(id), type } });
});
