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
