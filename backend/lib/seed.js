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
  'Softvence IT Ltd.||May 2025 - Present|Leading Shopify and Squarespace projects, reviewing code and troubleshooting.',
  'Web Developer Intern|SoftAnglez|March 2025 - July 2025|Full-stack work with React, Express, TypeScript, Tailwind CSS and NestJS.']),
 education: rows(['title','company','period','level'],['Complete Web Development Course|Programming Hero|2024 - Present|Course','Higher Secondary Education|Panchkandi Degree College|2020 - 2022|College','B.Sc. in Computer Science and Engineering|Dhaka International University|2023 - Present|University']),
 extracurricular: rows(['title','organization'],[
  'Executive Member|DIU Computer Programming Club',
  'Executive Member|Dhaka International University BASIS Students’ Forum Chapter',
  'Executive Member|DIU Team at Youth Skill Development Institute Trust'
 ]),
 services: rows(['title','description'],['Web Development|Fast, accessible and responsive websites.','UI/UX Design|Clear, consistent interfaces on desktop and mobile.','Landing Pages|Conversion-focused product and marketing pages.']),
 achievements: rows(['title','description','image'],['Complete Web Development Course|7 months of focused learning and execution.\n\nThis achievement reflects dedication through daily practice, continuous debugging, and persistence across difficult phases. It strengthened my practical development workflow and confidence as a frontend developer.\n\nThe journey sharpened my technical and problem-solving skills, and continues to shape how I build better products.|']),
 blog: [
 {
  "blocks": [
   {
    "kind": "paragraph",
    "text": "Every few months a new demo makes the rounds: someone describes an app in a sentence and a working product appears. The comments split into two camps — developers are finished, or it is all a toy. After building storefronts and full-stack products with these tools in my daily workflow, I think both camps are missing the actual shape of the change."
   },
   {
    "kind": "heading",
    "text": "Where AI genuinely earns its place"
   },
   {
    "kind": "paragraph",
    "text": "Boilerplate is the obvious win. Scaffolding a form, wiring up a CRUD endpoint, converting a design into a first pass of markup — these are pattern-shaped tasks, and AI is very good at patterns. It is also a tireless first reader: explaining an unfamiliar error, suggesting where a bug might live, drafting the test cases I would otherwise skip when a deadline is close."
   },
   {
    "kind": "paragraph",
    "text": "Used that way, AI compresses the boring middle of a project. The hours it saves are real, and I would not give them back."
   },
   {
    "kind": "heading",
    "text": "Where it quietly falls apart"
   },
   {
    "kind": "paragraph",
    "text": "The trouble starts where the work stops being pattern-shaped. A client says the checkout 'feels slow' — that is not a code problem until someone works out whether it is image weight, a third-party script, or a layout that makes people hesitate. A store owner wants 'a more premium feel' — that is a judgement call about their brand, their customers and their price point. AI can generate ten options for any of these; it cannot tell you which one is right, because 'right' lives outside the codebase."
   },
   {
    "items": "Understanding what the client actually needs, not just what they asked for\nKnowing which trade-off to make when speed, cost and polish collide\nOwning the result when something breaks at the worst possible moment\nDeciding what not to build",
    "kind": "list"
   },
   {
    "kind": "paragraph",
    "text": "That last one matters more than people admit. The most valuable thing I do on many projects is talk a client out of a feature. No model does that for you — it will happily build the feature, and the next one, until the product collapses under its own weight."
   },
   {
    "kind": "heading",
    "text": "My working rule"
   },
   {
    "kind": "paragraph",
    "text": "Let AI draft, let the developer decide. I treat generated code the way I would treat code from a fast, confident junior: useful, worth reviewing line by line, and never merged on trust. The developers who struggle in this era will not be the ones who use AI — they will be the ones who stop understanding their own systems."
   },
   {
    "kind": "paragraph",
    "text": "Writing code was never the whole job. It was the visible part. The invisible part — judgement, ownership, taste — is exactly the part that just became more valuable."
   }
  ],
  "category": "AI & Development",
  "cover": "",
  "excerpt": "AI tools are genuinely useful in my workflow — and genuinely bad at the parts of the job that matter most. A working developer's honest split of where the hype ends.",
  "slug": "ai-can-write-code-it-cant-own-the-product",
  "status": "published",
  "tags": "AI, Development, Craft",
  "title": "AI Can Write Code. It Still Can't Own the Product."
 },
 {
  "blocks": [
   {
    "kind": "paragraph",
    "text": "If you run an online store right now, someone is trying to sell you an AI feature. An AI chatbot, AI product descriptions, AI personalisation, an AI shopping assistant that floats in the corner of every page. Some of these genuinely help customers. A surprising number just add one more thing between the customer and the buy button."
   },
   {
    "kind": "heading",
    "text": "The only question that matters"
   },
   {
    "kind": "paragraph",
    "text": "Before any AI feature goes into a store I build, I ask one question: does this remove a step, a doubt, or a delay for the customer? If yes, it is probably worth testing. If it adds a step — another popup, another conversation, another thing to dismiss — it is decoration wearing a trend's clothing."
   },
   {
    "kind": "heading",
    "text": "Where it removes friction"
   },
   {
    "items": "Answering the same pre-sale questions instantly: sizing, shipping, returns, order status\nHelping customers find the right product when the catalogue is large and filters are clumsy\nDrafting first versions of product copy that a human then edits into the brand's voice\nSummarising long review threads so shoppers can decide faster",
    "kind": "list"
   },
   {
    "kind": "paragraph",
    "text": "Notice the pattern: these work because the customer's intent is already clear. They want an answer or a product, and AI shortens the distance. The technology is invisible; the saved minute is what they feel."
   },
   {
    "kind": "heading",
    "text": "Where it adds friction"
   },
   {
    "kind": "paragraph",
    "text": "The failures share a pattern too. A chatbot that cannot actually check an order, so the customer types their question, gets a generic reply, and ends up emailing anyway — now with extra frustration. AI-generated descriptions that all sound the same, quietly erasing the brand voice the store spent years building. A floating assistant that covers the add-to-cart button on mobile."
   },
   {
    "kind": "paragraph",
    "text": "Customers do not care whether a feature is powered by AI. They care whether buying got easier. A store that loads fast, explains itself clearly and checks out without surprises will outsell a slower store with three AI widgets, every time."
   },
   {
    "kind": "heading",
    "text": "How I would spend the budget"
   },
   {
    "kind": "paragraph",
    "text": "Fix the basics first: speed, product photography, clear shipping and returns information, a checkout with no surprises. Then add AI where customers demonstrably get stuck — and measure whether fewer of them get stuck afterwards. Hype is not a strategy, but neither is ignoring a tool that genuinely helps. The skill is telling the difference, store by store."
   }
  ],
  "category": "E-Commerce",
  "cover": "",
  "excerpt": "Chatbots on every storefront, AI-generated everything — some of it helps customers buy, much of it just decorates. How I judge an AI feature before putting it in a client's store.",
  "slug": "ai-in-ecommerce-friction-vs-hype",
  "status": "published",
  "tags": "AI, Shopify, E-Commerce, UX",
  "title": "AI in E-Commerce: Useful Where It Removes Friction, Hype Where It Adds It"
 },
 {
  "blocks": [
   {
    "kind": "paragraph",
    "text": "When I was learning web development, getting stuck meant reading documentation, searching forums, and sitting with a bug until it made sense. That struggle was slow, and it was also where most of the learning happened. A new developer today can paste the same bug into an AI chat and get a fix in seconds. I am not nostalgic for the slow way — but I do worry about what gets skipped."
   },
   {
    "kind": "heading",
    "text": "The shortcut that costs you later"
   },
   {
    "kind": "paragraph",
    "text": "The risk is not using AI. The risk is accepting answers you could not reproduce or explain. Code you do not understand is code you cannot debug, extend, or defend in a code review — and production has a way of asking questions at the least convenient time. I have seen projects where nobody on the team could explain how their own authentication worked, because it was generated, it worked, and everyone moved on."
   },
   {
    "kind": "heading",
    "text": "Habits that keep you in charge"
   },
   {
    "items": "Ask AI to explain, not just to fix — 'why does this work?' is the most valuable prompt there is\nTry the problem yourself first, even briefly, so you know what you are actually asking\nRead every generated line before it goes in; if you cannot explain it, it does not merge\nRebuild small things by hand occasionally, the way musicians still practise scales\nUse AI to generate practice problems and code reviews, not only solutions",
    "kind": "list"
   },
   {
    "kind": "paragraph",
    "text": "Used like this, AI is the best tutor a developer has ever had: patient, instant, and available at 2 a.m. The same tool used as a vending machine produces fragile skills. The difference is entirely in the habits of the person holding it."
   },
   {
    "kind": "heading",
    "text": "What employers will actually test"
   },
   {
    "kind": "paragraph",
    "text": "Clients and employers are adapting too. The question is shifting from 'can you produce this code?' to 'can you explain this system, find its weak points, and improve it?' Those are understanding questions. AI raises the floor for everyone; understanding is still what raises the ceiling for you."
   },
   {
    "kind": "paragraph",
    "text": "So build with AI, absolutely. Just make sure that when it hands you an answer, you walk away knowing more than you did before you asked."
   }
  ],
  "category": "AI & Development",
  "cover": "",
  "excerpt": "New developers now learn with an AI beside them from day one. That can accelerate everything — or quietly hollow out the understanding the job depends on. Notes on using it well.",
  "slug": "learning-to-build-with-ai-without-letting-it-think-for-you",
  "status": "published",
  "tags": "AI, Learning, Career",
  "title": "Learning to Build With AI Without Letting It Think for You"
 }
],
 blocks: []
};
