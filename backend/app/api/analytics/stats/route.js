import { database } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { json, safe } from '@/lib/http';
export const dynamic = 'force-dynamic';

// Protected visitor statistics for the admin dashboard. When MongoDB
// is not connected this returns a graceful empty payload instead of
// an error, so the dashboard still renders.
export const GET = safe(async () => {
  if (!(await isAdmin())) return json({ error: 'Login required' }, 401);
  const empty = { total: 0, unique: 0, today: 0, last7: 0, topPages: [], daily: [], connected: false };
  let views;
  try {
    const db = await database();
    views = db.collection('pageviews');
  } catch {
    return json(empty);
  }

  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start7 = new Date(startToday); start7.setDate(start7.getDate() - 6);
  const start14 = new Date(startToday); start14.setDate(start14.getDate() - 13);

  const [total, uniqueList, today, last7, topPages, dailyRaw] = await Promise.all([
    views.countDocuments({}),
    views.distinct('visitorHash'),
    views.countDocuments({ at: { $gte: startToday } }),
    views.countDocuments({ at: { $gte: start7 } }),
    views.aggregate([
      { $group: { _id: '$path', views: { $sum: 1 } } },
      { $sort: { views: -1 } }, { $limit: 8 }
    ]).toArray(),
    views.aggregate([
      { $match: { at: { $gte: start14 } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$at' } }, views: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]).toArray()
  ]);

  const byDay = Object.fromEntries(dailyRaw.map(d => [d._id, d.views]));
  const daily = Array.from({ length: 14 }, (_, i) => {
    const day = new Date(start14); day.setDate(day.getDate() + i);
    const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    return { date: key, views: byDay[key] || 0 };
  });

  return json({
    total,
    unique: uniqueList.length,
    today,
    last7,
    topPages: topPages.map(p => ({ path: p._id, views: p.views })),
    daily,
    connected: true
  });
});
