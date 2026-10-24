# A Little Birthday Surprise for Yeana 🎀
*Dedicated to Tasnim Hasan Yeana, crafted with love by Anjum Zinat.*

A handcrafted, interactive birthday surprise web application built with React 19, TypeScript, Vite, and Tailwind CSS v4.

---

## 🌟 Key Features

- **Cohesive Pink Aesthetic:** Soft blush pink, rose cream, champagne gold, and deep rose-wine typography.
- **Interactive 3D-Style Birthday Cake:**
  - Plaque inscribed with **“Happy Birthday Yeana”**.
  - 4-step ritual: *Make a Wish* → *Blow Out The Candles* → *Cut the Cake* → *Freshly Served Slice on Porcelain Dessert Plate*.
- **Wax-Sealed Birthday Letter:** A dedicated, personal letter from Anjum Zinat to Yeana.
- **Starlight Fireworks Finale:** Interactive night sky with touch/click sparks and personal signatures.
- **Delicate Cartoon Accent:** Single gentle kitten companion that purrs when tapped.
- **Client-Side Web Audio:** Melodies and sound effects generated entirely with the Web Audio API—no external API keys or secrets required.
- **Mobile-First Design:** Fully optimized for narrow phones and touch devices with $\ge 44\text{px}$ touch targets.

---

## 🛠 Tech Stack & Build Settings

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Animations:** Motion + Canvas Confetti + Web Audio API
- **Build Output Directory:** `dist`
- **Build Command:** `npm run build`
- **Install Command:** `npm install`
- **Development Command:** `npm run dev`

---

## 🚀 Deploying to Vercel via GitHub

### Step 1: Push Code to GitHub
1. Initialize a git repository if you haven't already:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for Yeana's birthday surprise"
   ```
2. Create a new repository on GitHub (e.g., `yeana-birthday-surprise`).
3. Link and push your code:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/yeana-birthday-surprise.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Import into Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New...** → **Project**.
3. Select your GitHub repository (`yeana-birthday-surprise`) and click **Import**.

### Step 3: Configure Build & Deploy Settings
Vercel automatically detects Vite:
- **Framework Preset:** Vite
- **Root Directory:** `./`
- **Build Command:** `npm run build` (or `vite build`)
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### Step 4: Environment Variables
- **No environment variables or API keys are required!**
- All animations, audio synthesizers, interactive cake physics, and letter reveals run entirely in the browser.
- No secrets or keys will ever be exposed.

### Step 5: Click Deploy
Click **Deploy**. Within 30–60 seconds, your project will be live with a production URL (e.g., `https://yeana-birthday-surprise.vercel.app`).
Future commits pushed to the `main` branch will automatically trigger instant preview and production deployments.
