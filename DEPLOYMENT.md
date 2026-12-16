# Website ko live karne ki poori guide (pehli baar ke liye)

Is project ke **3 hisse** hain, aur teeno alag jagah live hote hain:

| Hissa | Kya hai | Kahan live karein (free se shuru) | Example address |
|---|---|---|---|
| Database | MongoDB (data yahan save hota hai) | **MongoDB Atlas** | — |
| `backend/` | API / server | **Render** (ya Railway) | `https://api.clientsite.com` |
| `owc/` | Public website | **Vercel** (ya Netlify) | `https://clientsite.com` |
| `owc-admin-panel-v2/` | Admin panel | **Vercel** (alag project) | `https://admin.clientsite.com` |

Shuru karne se pehle chahiye: GitHub account, MongoDB Atlas account, Render account, Vercel account, aur client ka domain (jaise `clientsite.com`, GoDaddy/Namecheap se ~$10-15 saal).

> **Sabse pehle:** purani `.env` zip mein MongoDB ka password likha tha. Atlas mein jakar us database user ka password **badal do** (Database Access -> Edit -> new password). Purana password ab safe nahi.

---

## Step 0 — Code GitHub par daalo
1. GitHub par naya **private** repository banao (jaise `one-window-craft`).
2. Pura `One-Window-Craft` folder usme upload/push karo. `.env` file kabhi push nahi karni (`.gitignore` is se bachata hai, phir bhi check karo).

## Step 1 — MongoDB Atlas (database)
1. atlas.mongodb.com par account banao -> **Create a free cluster** (M0).
2. **Database Access** -> Add user -> username + **lamba random password** (sirf letters/numbers rakho taake connection string mein dikkat na ho). Role: *Read and write to any database*.
3. **Network Access** -> Add IP address -> `0.0.0.0/0` (Render ka IP badalta rehta hai, is liye sab allow; security password + user se hoti hai).
4. **Connect -> Drivers** se connection string copy karo. Aise dikhti hai:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/one-window-craft`
   `USER` aur `PASSWORD` apne wale lagao, aur `.net/` ke baad database ka naam (`one-window-craft`) zaroor likho.

## Step 2 — Backend Render par
1. render.com -> **New -> Web Service** -> GitHub repo select karo.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. **Environment Variables** (ye sab daalo):

| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI` | Step 1 wali connection string |
| `JWT_SECRET` | lamba random text (kam az kam 48 characters). Banane ke liye apne computer par: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CORS_ORIGINS` | abhi khali na chhodo: `https://clientsite.com,https://admin.clientsite.com` (domain Step 4 mein lagega; pehle Vercel ke temporary addresses bhi comma se laga sakte ho) |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | **tumhara** owner login (apna Gmail + strong password) |
| `CLIENT_NAME`, `CLIENT_EMAIL`, `CLIENT_PASSWORD` | client ka login (client ka Gmail + strong password) |

4. Deploy dabao. Pehli baar chalte hi server khud default content aur dono logins bana deta hai (logs mein `[setup] created ...` dikhega).
5. Test: browser mein `https://tumhara-backend.onrender.com/api/health` kholo. `{"ok":true,"db":true}` aana chahiye.

Note: Free plan 15 minute idle rehne par so jata hai, pehla visitor 30-50 second intezar karega. Client ki live site ke liye Render ka paid plan (~$7/month) lo, ya free **UptimeRobot** se har 5 minute `/api/health` ping karwao.

## Step 3 — Website aur Admin Panel Vercel par
Vercel par **do alag projects** banao (same repo, alag folder):

**Website**
- Import repo -> **Root Directory:** `owc` -> Framework: Vite
- Environment Variable: `VITE_API_URL` = `https://tumhara-backend.onrender.com/api`
- Deploy.

**Admin panel**
- Dobara import same repo -> **Root Directory:** `owc-admin-panel-v2` -> Framework: Vite
- Environment Variable: `VITE_API_URL` = `https://tumhara-backend.onrender.com/api` (same)
- Deploy.

> Environment variable badalne ke baad **Redeploy** karna padta hai, warna purani value chalti rahegi.

Ab dono ke Vercel addresses (`xxx.vercel.app`) ko Render mein `CORS_ORIGINS` mein daal do (comma se alag, aakhir mein `/` nahi), phir backend ko redeploy karo.

## Step 4 — Apna domain lagana
1. Domain khareedo (Namecheap/GoDaddy).
2. Vercel -> website project -> **Settings -> Domains** -> `clientsite.com` add karo. Vercel bata dega kaunsa DNS record (A ya CNAME) domain ke DNS panel mein daalna hai. Wahi karo.
3. Admin project mein `admin.clientsite.com` add karo (CNAME).
4. Render -> backend -> **Settings -> Custom Domains** -> `api.clientsite.com`, aur wahi CNAME DNS mein.
5. Teeno jagah HTTPS (SSL) **khud lag jata hai**, kuch nahi karna.
6. Ab `VITE_API_URL` ko `https://api.clientsite.com/api` kar do (dono Vercel projects mein), `CORS_ORIGINS` ko `https://clientsite.com,https://admin.clientsite.com` kar do, aur teeno ko redeploy karo.
7. DNS ko phailne mein kuch minute se 24 ghante lag sakte hain.

## Step 5 — Live test (checklist)
- [ ] Website khuli, services mein **Brand Scaling** dikh rahi hai, Product Selling nahi.
- [ ] Contact form bharo -> admin mein **Contact Queries** mein aaya.
- [ ] Owner login se admin mein sab menu dikhte hain.
- [ ] Client login se sirf **Blog Posts, Pricing Plans, Contact Queries, My Account** dikhte hain.
- [ ] Client ne blog likha/publish kiya -> website ke Blog page par aaya.
- [ ] Client ne pricing card badla -> home page par badla.
- [ ] Owner ne **Page Headings** mein heading badli -> website par badli.
- [ ] Mobile par website aur admin dono theek.

## Step 6 — Client ko handover
1. Client ko sirf admin ka link aur uska login do. **Owner wala login kisi ko mat do.**
2. Client pehli baar login karke **My Account** se apna password badle.
3. Password bhool jaye to Owner admin -> **Client Access** -> edit -> naya password.
4. Client ka access band karna ho to Client Access mein "Login enabled" off kar do (turant band ho jata hai).
5. Client ko batao: Blog (likho/edit/delete), Pricing cards (price, features badlo), Contact Queries (dekho, status badlo, delete).

## Optional — Nayi query par e-mail alert
Backend ke environment variables mein daalo: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=` (Gmail), `SMTP_PASS=` (Google **App Password**, normal password nahi: Google Account -> Security -> 2-Step Verification -> App passwords), `NOTIFY_EMAIL=` (jis par alert chahiye). Na daalo to bhi queries admin mein aati rehti hain.

---

# Security (hack se bachao)

Koi bhi website 100% "hack-proof" nahi hoti, lekin ye cheezein is project mein pehle se lagi hain aur ye tumhein karni hain.

**Code mein pehle se maujood**
- Passwords bcrypt se hash hote hain (asli password kahin save nahi hota).
- Login par rate limit (ek IP se 15 minute mein 20 koshish), taake password guess na ho sake.
- Roles backend mein check hote hain: client API se bhi owner wala data nahi dekh/badal sakta.
- Disabled ya delete kiya hua login turant kaam karna band kar deta hai.
- Contact form par spam protection (hidden field + limit), aur form mein jo likha jaye wo HTML ki tarah kabhi nahi chalta.
- Sirf apne domains se API call ho sakti hai (CORS), helmet security headers, 2MB request limit.
- Upload mein sirf images (SVG band, kyunke us mein script ho sakti hai).
- Public API sirf wahi data deti hai jo site par dikhna chahiye (SMTP wagaira nahi).
- Admin panel Google search mein nahi aayega (`noindex`).

**Ye tumhein karna hai**
1. Purana MongoDB password badlo (upar bataya).
2. `JWT_SECRET` lamba aur random rakho, kabhi kisi ko mat batao. Badlo ge to sab logout ho jayenge (ye theek hai).
3. Owner aur client dono ke password lambe aur alag alag rakho (12+ characters). Wahi password kisi aur site par mat lagao.
4. `.env` kabhi GitHub, WhatsApp ya screenshot mein na jaye. Keys sirf Render/Vercel ke Environment Variables mein.
5. **2-Step Verification (2FA)** on karo: GitHub, MongoDB Atlas, Render, Vercel, aur domain wale account par. Zyada tar hack yahin se hote hain.
6. Domain par **auto-renew** on rakho, warna domain koi aur kharid sakta hai.
7. Atlas mein **Backups** check karo (free cluster mein limited hain; paid mein automatic). Kam az kam mahine mein ek baar export le lo.
8. Mahine mein ek baar backend aur dono frontend folders mein `npm audit` chalao aur `npm update` karo.
9. Admin ka link website par kahin mat do aur sirf client ko do.
10. Agar shak ho ke login leak hua hai: Client Access se password badlo aur `JWT_SECRET` badal kar redeploy karo.

---

# Aam masle

| Masla | Wajah / hal |
|---|---|
| `npm run dev` nahi chalta | Ab `nodemon` use hota hai. `backend` mein dobara `npm install` chalao, phir `npm run dev`. |
| Admin/website mein "Failed to fetch" ya CORS error | Backend ke `CORS_ORIGINS` mein us site ka exact address nahi (http/https aur trailing `/` ka dhyan). Badal kar redeploy. |
| Website khulti hai lekin data purana/default dikhta hai | `VITE_API_URL` galat ya redeploy nahi kiya. |
| Login par "Invalid email or password" | `ADMIN_*`/`CLIENT_*` env sirf tab login banate hain jab wo email pehle se na ho. Password bhool gaye ho to owner ke liye `npm run seed:reset` mat chalao (ye content mita deta hai); Atlas mein us user ko delete karke backend restart karo. |
| Pehli request bohot der leti hai | Render free plan so jata hai (upar dekho). |
| Website par kisi page ko refresh karne par 404 | `owc/vercel.json` maujood hona chahiye (hai). |
