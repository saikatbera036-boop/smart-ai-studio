# Smart AI Studio — ওয়েবসাইট প্রকাশের গাইড (Render)

## আগে যা লাগবে
- একটি GitHub repository এবং Render account
- Node.js 20+ সমর্থিত web service
- OpenAI API ব্যবহারের অনুমোদিত account ও secret API key
- প্রকাশনা/পেমেন্ট/অ্যাকাউন্টের কাজের জন্য অভিভাবক বা দায়িত্বশীল প্রাপ্তবয়স্কের সহায়তা

## ধাপ
1. ZIP extract করে `Smart_AI_Studio_V15_Project`-এর ভেতরের সব ফাইল GitHub repository-তে upload করো। `node_modules` বা `.env` upload করবে না।
2. Render-এ New → Blueprint (বা Web Service) বেছে repository connect করো।
3. Blueprint ব্যবহার করলে `render.yaml`-এর settings review করো। Web Service হলে Root Directory ফাঁকা রাখো, Build Command `npm install`, Start Command `npm start`।
4. Environment Variables/Secrets-এ `OPENAI_API_KEY` নামে key যোগ করো। আসল key কখনো chat, HTML, GitHub বা public ZIP-এ দেবে না।
5. Deploy শেষ হলে `https://তোমার-সাইট/api/health` খুলে `ok: true` আছে কি না দেখো।
6. সাইট খুলে সাধারণ UI, ছবি আপলোড/এডিটর এবং API generation flow পরীক্ষা করো। Generation পরীক্ষা করলে API খরচ হতে পারে।
7. HTTPS, domain, usage budget, moderation, privacy policy, support email ও data handling যাচাই না করে public launch কোরো না।

## সমস্যা হলে
- Build fail: Render-এর build log দেখো; Node 20+ নিশ্চিত করো।
- Health endpoint fail: deploy log ও service status দেখো।
- AI generation fail: secret variable-এর নাম `OPENAI_API_KEY` কি না, API account access/verification ও billing status পরীক্ষা করো। Key কারও সঙ্গে share কোরো না।
- HTML ফাইল ফোনে খুললে AI generation নাও চলতে পারে; backend সহ hosted URL ব্যবহার করতে হবে।

এই নির্দেশিকা starter project-এর জন্য। Hosting provider-এর UI/নীতি বদলাতে পারে।
