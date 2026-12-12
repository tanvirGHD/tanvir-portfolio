import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
import { MongoClient } from 'mongodb';
import { seed } from './seed';
export const TYPES = Object.keys(seed);
let promise;
async function db() {
  promise ||= new MongoClient(process.env.MONGODB_URI).connect().catch(e => { promise = null; throw e; });
  return (await promise).db();
}
export async function col() {
  const d = await db(), c = d.collection('items');
  // Remove the old role label from existing profile data.
  await c.updateMany(
    { type: 'profile', 'data.role': /^Team Lead,\s*/i },
    { $set: { 'data.role': 'Web Development' } }
  );
  // seed only once, so deleted items never come back
  try { await d.collection('meta').insertOne({ _id: 'seeded' });
    await c.insertMany(TYPES.flatMap(type => seed[type].map((data, order) => ({ type, data: { ...data, order: String(order + 1) } }))));
  } catch (e) { if (e.code !== 11000) throw e; }
  return c;
}
