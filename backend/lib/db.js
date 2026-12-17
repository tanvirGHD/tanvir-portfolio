import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
import { MongoClient } from 'mongodb';
import { seed } from './seed';
export const TYPES = Object.keys(seed);
let promise;
export async function database() {
  promise ||= new MongoClient(process.env.MONGODB_URI).connect().catch(e => { promise = null; throw e; });
  return (await promise).db();
}
export async function col() {
  const d = await database(), c = d.collection('items');
  // Remove the old role label from existing profile data.
  await c.updateMany(
    { type: 'profile', 'data.role': /^Team Lead,\s*/i },
    { $set: { 'data.role': 'Web Development' } }
  );
  // seed only once, so deleted items never come back
  try { await d.collection('meta').insertOne({ _id: 'seeded' });
    await c.insertMany(TYPES.flatMap(type => seed[type].map((data, order) => ({ type, data: { ...data, order: String(order + 1) } }))));
  } catch (e) { if (e.code !== 11000) throw e; }
  const meta = d.collection('meta');
  if (!(await meta.findOne({ _id: 'extracurricular-v1' }))) {
    if (await c.countDocuments({ type: 'extracurricular' }) === 0) {
      await c.insertMany(seed.extracurricular.map((data, order) => ({ type: 'extracurricular', data: { ...data, order: String(order + 1) } })));
    }
    await meta.updateOne({ _id: 'extracurricular-v1' }, { $setOnInsert: { _id: 'extracurricular-v1' } }, { upsert: true });
  }
  if (!(await meta.findOne({ _id: 'achievement-copy-v1' }))) {
    await c.updateOne(
      { type: 'achievements', 'data.title': 'Complete Web Development Course', 'data.description': '7 months of focused learning and execution with Programming Hero.' },
      { $set: { 'data.description': '7 months of focused learning and execution.\n\nThis achievement reflects dedication through daily practice, continuous debugging, and persistence across difficult phases. It strengthened my practical development workflow and confidence as a frontend developer.\n\nThe journey sharpened my technical and problem-solving skills, and continues to shape how I build better products.' } }
    );
    await meta.updateOne({ _id: 'achievement-copy-v1' }, { $setOnInsert: { _id: 'achievement-copy-v1' } }, { upsert: true });
  }
  // Blog arrived after the first seed: insert the seeded posts once on
  // existing databases too (never resurrects posts deleted afterwards).
  if (!(await meta.findOne({ _id: 'blog-v1' }))) {
    if (await c.countDocuments({ type: 'blog' }) === 0) {
      await c.insertMany(seed.blog.map((data, order) => ({ type: 'blog', data: { ...data, order: String(order + 1) } })));
    }
    await meta.updateOne({ _id: 'blog-v1' }, { $setOnInsert: { _id: 'blog-v1' } }, { upsert: true });
  }
  return c;
}
