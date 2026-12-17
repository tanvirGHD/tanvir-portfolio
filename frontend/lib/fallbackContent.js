// Offline safety net: mirrors backend/lib/seed.js so the portfolio is never
// blank when the backend/MongoDB is unreachable. Live CMS data always wins
// when the backend responds (see lib/content.js). Edit content in /admin,
// not here — this file only needs updating if the seed itself changes.
const withIds = (type, list) => list.map((item, i) => ({ id: `fallback-${type}-${i + 1}`, order: i + 1, ...item }));

export const fallbackContent = {
  profile: withIds('profile', [{
    name: 'Md. Tanvir Ahammad',
    role: 'Web Development',
    headline: 'I build storefronts and full-stack products.',
    intro: 'MERN apps, Shopify stores and Squarespace websites with clean design and fast, smooth customer journeys.',
    location: 'Dhaka, Bangladesh',
    phone: '+8801744202105',
    email: 'tanvirahammad429@gmail.com',
    github: '', linkedin: '', facebook: '', photo: '', resume: ''
  }]),
  skills: withIds('skills', [
    ...['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'NestJS', 'MongoDB', 'REST APIs', 'JWT & OAuth', 'Git & GitHub'].map(name => ({ name, group: 'MERN / Full-Stack' })),
    ...['Shopify Development', 'Shopify 2.0', 'Liquid', 'Custom Theme Development', 'Sections & Blocks', 'Shopify APIs', 'Payment Integration'].map(name => ({ name, group: 'Shopify' })),
    ...['Squarespace', 'Tailwind CSS', 'Figma & Pixso', 'Postman', 'Firebase', 'Vercel & Netlify'].map(name => ({ name, group: 'Squarespace & Tools' }))
  ]),
  projects: withIds('projects', [
    { title: 'Drunk Tees', category: 'Shopify', description: 'Custom Liquid sections on the Minimog theme, with AI chat, order tracking and payments.', tags: 'Shopify, Liquid' },
    { title: 'MOYA Rituals', category: 'Shopify', description: 'Storefront built with fully custom Liquid sections to match the brand.', tags: 'Shopify, Liquid' },
    { title: 'Made in Bloom', category: 'Shopify', description: 'Storefront customization for a luxury floral and wedding business.', tags: 'Shopify, eCommerce UX' },
    { title: 'Soli Wig Premium', category: 'Shopify', description: 'Klaviyo email marketing and a 10% first-order discount.', tags: 'Shopify, Klaviyo' },
    { title: 'LUMII', category: 'Shopify', description: 'Pre-launch landing page with Klaviyo email collection.', tags: 'Shopify, Klaviyo' },
    { title: 'Waverley Jewellery Co.', category: 'Shopify', description: 'Exclusive collection access with automatic PIN delivery by email.', tags: 'Shopify, JavaScript' },
    { title: 'Sedulo', category: 'Squarespace', description: 'Squarespace website.', tags: 'Squarespace' },
    { title: 'Pawsitive Path Dog Training', category: 'Squarespace', description: 'Squarespace website.', tags: 'Squarespace' },
    { title: 'GWS Insurance', category: 'Squarespace', description: 'Squarespace website.', tags: 'Squarespace' },
    { title: 'Elephant Pressure', category: 'Squarespace', description: 'Squarespace website.', tags: 'Squarespace' },
    { title: 'Reed Teal NCDP', category: 'Squarespace', description: 'Website for a private boat rental and charter service.', tags: 'Squarespace' },
    { title: 'Medical Camp Management System', category: 'Full-Stack', description: 'Registration, payments, feedback and an admin dashboard for medical camps.', tags: 'React, Node.js, MongoDB' },
    { title: 'Car Rent Project', category: 'Full-Stack', description: 'Explore and compare car models and their specifications.', tags: 'React, Express.js, MongoDB' },
    { title: 'Chill Gamer Website', category: 'Full-Stack', description: 'Explore gaming reviews.', tags: 'React, Firebase' }
  ]),
  experience: withIds('experience', [
    { title: 'Softvence IT Ltd.', company: '', period: 'May 2025 - Present', description: 'Leading Shopify and Squarespace projects, reviewing code and troubleshooting.' },
    { title: 'Web Developer Intern', company: 'SoftAnglez', period: 'March 2025 - July 2025', description: 'Full-stack work with React, Express, TypeScript, Tailwind CSS and NestJS.' }
  ]),
  education: withIds('education', [
    { title: 'Complete Web Development Course', company: 'Programming Hero', period: '2024 - Present', level: 'Course' },
    { title: 'Higher Secondary Education', company: 'Panchkandi Degree College', period: '2020 - 2022', level: 'College' },
    { title: 'B.Sc. in Computer Science and Engineering', company: 'Dhaka International University', period: '2023 - Present', level: 'University' }
  ]),
  extracurricular: withIds('extracurricular', [
    { title: 'Executive Member', organization: 'DIU Computer Programming Club' },
    { title: 'Executive Member', organization: 'Dhaka International University BASIS Students’ Forum Chapter' },
    { title: 'Executive Member', organization: 'DIU Team at Youth Skill Development Institute Trust' }
  ]),
  services: withIds('services', [
    { title: 'Web Development', description: 'Fast, accessible and responsive websites.' },
    { title: 'UI/UX Design', description: 'Clear, consistent interfaces on desktop and mobile.' },
    { title: 'Landing Pages', description: 'Conversion-focused product and marketing pages.' }
  ]),
  achievements: withIds('achievements', [{
    title: 'Complete Web Development Course',
    description: '7 months of focused learning and execution.\n\nThis achievement reflects dedication through daily practice, continuous debugging, and persistence across difficult phases. It strengthened my practical development workflow and confidence as a frontend developer.\n\nThe journey sharpened my technical and problem-solving skills, and continues to shape how I build better products.',
    image: ''
  }]),
  blog: withIds('blog', [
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
]),
  blocks: [],
  messages: []
};
