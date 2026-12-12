import path from 'node:path';
import { mkdir, writeFile, unlink } from 'fs/promises';
import { isAdmin } from '@/lib/auth';
import { json, safe } from '@/lib/http';

export const runtime = 'nodejs';

export const POST = safe(async req => {
  if (!(await isAdmin())) return json({ error: 'Login required' }, 401);

  const form = await req.formData();
  const file = form.get('resume');
  if (!(file instanceof File)) return json({ error: 'Please choose a PDF file.' }, 400);
  if (file.type !== 'application/pdf') return json({ error: 'Only PDF files are allowed.' }, 400);
  if (file.size > 10 * 1024 * 1024) return json({ error: 'PDF must be smaller than 10 MB.' }, 400);

  const dir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(dir, { recursive: true });
  const destination = path.join(dir, 'resume.pdf');
  await writeFile(destination, Buffer.from(await file.arrayBuffer()));

  return json({ url: '/uploads/resume.pdf', name: file.name || 'resume.pdf' });
});

export const DELETE = safe(async () => {
  if (!(await isAdmin())) return json({ error: 'Login required' }, 401);
  await unlink(path.join(process.cwd(), 'public', 'uploads', 'resume.pdf')).catch(() => {});
  return json({ ok: true });
});
