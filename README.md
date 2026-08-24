# 💎 Ikram Jewellers - Showcase Gallery & Admin Console

> **Established since 1960 | Pure Gold & Diamond Jewelry | Faisalabad, Pakistan**

A premium, luxury e-commerce showcase website and administrative console built for **Ikram Jewellers**, revamped using **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

---

## 💻 Tech Stack

* **Frontend Framework:** Next.js 16 (React 19 / App Router)
* **Styling:** Tailwind CSS
* **Language:** TypeScript
* **Database & Auth:** Supabase (PostgreSQL & Supabase Auth)
* **Hosting:** Vercel

---

## ⚙️ Setup & Installation

### 1. Install Dependencies
Ensure you have Node.js v18+ installed. Run the following command in the project root:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory (based on `.env.example`) and fill in your Supabase project credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run Development Server
Start the local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📁 Repository Structure
```bash
├── src/
│   ├── app/                      # Next.js page routes (Main Page & Admin Console)
│   │   ├── admin/                # Admin login & dashboard views
│   │   ├── globals.css           # Global custom stylesheet config
│   │   └── layout.tsx            # Global HTML document template
│   ├── components/               # Shareable React components
│   │   ├── admin/                # Settings Panel, Inventory Table, & Modals
│   │   └── Navbar, Hero, Footer, CollectionSection, ProductCard, etc.
│   └── utils/
│       └── supabase.ts           # Supabase JS SDK client initializations
├── public/                       # Static file assets (brand logos, product pictures)
├── old-vanilla-site/             # Backup of the original static HTML/CSS/JS files
├── package.json                  # Dependencies configuration
└── tsconfig.json                 # TypeScript build settings
```

---

## 🚀 Deployment to Vercel
This project is fully ready to deploy on **Vercel** with zero custom configuration.

1. Create a new project in the [Vercel Dashboard](https://vercel.com/new).
2. Connect your GitHub repository and select the `ij-web-vercel` branch.
3. In the **Environment Variables** section, add:
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. Vercel will automatically build and serve the Next.js app.
