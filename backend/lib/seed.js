const rows = (keys, list) => list.map(r => Object.fromEntries(r.split('|').map((v,i)=>[keys[i],v])));
export const seed = {
 profile: rows(['name','role','headline','intro','location','phone','email','github','linkedin','facebook','photo','resume'],
  ['Md. Tanvir Ahammad|Web Development|I build storefronts and full-stack products.|MERN apps, Shopify stores and Squarespace websites with clean design and fast, smooth customer journeys.|Dhaka, Bangladesh|+8801744202105|tanvirahammad429@gmail.com||||/photo.png|']),
 skills: [
  ...['HTML5','CSS3','JavaScript','TypeScript','React.js','Next.js','Node.js','Express.js','NestJS','MongoDB','REST APIs','JWT & OAuth','Git & GitHub'].map(name=>({name,group:'MERN / Full-Stack'})),
  ...['Shopify Development','Shopify 2.0','Liquid','Custom Theme Development','Sections & Blocks','Shopify APIs','Payment Integration'].map(name=>({name,group:'Shopify'})),
  ...['Squarespace','Tailwind CSS','Figma & Pixso','Postman','Firebase','Vercel & Netlify'].map(name=>({name,group:'Squarespace & Tools'}))],
 projects: rows(['title','category','description','tags'],[
  'Drunk Tees|Shopify|Custom Liquid sections on the Minimog theme, with AI chat, order tracking and payments.|Shopify, Liquid',
  'MOYA Rituals|Shopify|Storefront built with fully custom Liquid sections to match the brand.|Shopify, Liquid',
  'Made in Bloom|Shopify|Storefront customization for a luxury floral and wedding business.|Shopify, eCommerce UX',
  'Soli Wig Premium|Shopify|Klaviyo email marketing and a 10% first-order discount.|Shopify, Klaviyo',
  'LUMII|Shopify|Pre-launch landing page with Klaviyo email collection.|Shopify, Klaviyo',
  'Waverley Jewellery Co.|Shopify|Exclusive collection access with automatic PIN delivery by email.|Shopify, JavaScript',
  'Sedulo|Squarespace|Squarespace website.|Squarespace','Pawsitive Path Dog Training|Squarespace|Squarespace website.|Squarespace',
  'GWS Insurance|Squarespace|Squarespace website.|Squarespace','Elephant Pressure|Squarespace|Squarespace website.|Squarespace',
  'Reed Teal NCDP|Squarespace|Website for a private boat rental and charter service.|Squarespace',
  'Medical Camp Management System|Full-Stack|Registration, payments, feedback and an admin dashboard for medical camps.|React, Node.js, MongoDB',
  'Car Rent Project|Full-Stack|Explore and compare car models and their specifications.|React, Express.js, MongoDB',
  'Chill Gamer Website|Full-Stack|Explore gaming reviews.|React, Firebase']),
 experience: rows(['title','company','period','description'],[
  'Softvence IT Ltd.|May 2025 - Present|Leading Shopify and Squarespace projects, reviewing code and troubleshooting.',
  'Web Developer Intern|SoftAnglez|March 2025 - July 2025|Full-stack work with React, Express, TypeScript, Tailwind CSS and NestJS.']),
 education: rows(['title','company','period','level'],['Complete Web Development Course|Programming Hero|2024 - Present|Course','Higher Secondary Education|Panchkandi Degree College|2020 - 2022|College','B.Sc. in Computer Science and Engineering|Dhaka International University|2023 - Present|University']),
 extracurricular: rows(['title','organization'],[
  'Executive Member|DIU Computer Programming Club',
  'Executive Member|Dhaka International University BASIS Students’ Forum Chapter',
  'Executive Member|DIU Team at Youth Skill Development Institute Trust'
 ]),
 services: rows(['title','description'],['Web Development|Fast, accessible and responsive websites.','UI/UX Design|Clear, consistent interfaces on desktop and mobile.','Landing Pages|Conversion-focused product and marketing pages.']),
 achievements: rows(['title','description','image'],['Complete Web Development Course|7 months of focused learning and execution.\n\nThis achievement reflects dedication through daily practice, continuous debugging, and persistence across difficult phases. It strengthened my practical development workflow and confidence as a frontend developer.\n\nThe journey sharpened my technical and problem-solving skills, and continues to shape how I build better products.|'])
};
