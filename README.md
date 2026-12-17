# Tanvir Portfolio (Next.js + MongoDB)
Node 20+ lagbe.

1. MongoDB Atlas: cluster + database user banan, Network Access a nijer IP add korun.
2. `backend/.env` a MONGODB_URI o ADMIN_PASSWORD boshan. Password a @ # / thakle URL-encode korun.
3. `start-all.cmd` a double click (othoba `npm install` tarpor `npm run dev`). Duitai ekshathe chalu hobe.
4. Website: http://localhost:3000   Admin: http://localhost:3000/admin

- Photo: `frontend/public/photo.png` rakhun. Project screenshot: public/ a rekhe image field a `/name.png` din, othoba https link.
- Database prothom bar nijei apnar data diye bhore jabe.
- Deploy: backend o frontend duita alada Vercel project (Root Directory = backend / frontend).
  Env variable gula Vercel a din; frontend a BACKEND_URL = backend er live URL, tarpor redeploy.
- .env file kokhono GitHub a push korben na.

## Blog, section blocks & analytics

- **Blog** (`/blog`, `/blog/[slug]`): managed in Admin → Blog. Each post has a
  title, slug, excerpt, category, tags, cover image URL, draft/published
  status and a block body (heading / paragraph / button / image / list blocks,
  reorderable with ↑ ↓). Three starter opinion posts are seeded; edit or
  delete them in admin. Drafts never appear on the public site.
- **Section blocks**: Admin → any content section → "Section blocks" adds
  extra heading/paragraph/button/image/list blocks to the end of a homepage
  section (overview, projects, skills, services, experience, about, blog,
  contact). Items and blocks can be reordered; every delete asks for
  confirmation first.
- **Analytics**: Admin → Analytics shows total visits, approximate unique
  visitors, today / last 7 days, top pages and a 14-day chart. Privacy-first:
  only a hashed anonymous visitor id, page path and time are stored — no IP
  addresses, no admin tracking, Do Not Track respected. Needs MongoDB
  connected; shows a graceful empty state otherwise.
- If the backend/MongoDB is unreachable, the public site falls back to the
  seeded content (including the blog) so it is never blank.
