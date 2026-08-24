# 💎 Ikram Jewellers - Showcase Gallery & Admin Console

> **Established since 1960 | Pure Gold & Diamond Jewelry | Faisalabad, Pakistan**

A premium, luxury e-commerce showcase website and administrative console built for **Ikram Jewellers**, revamped using **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

---

## 💻 Tech Stack & Database

This project uses **Supabase** (PostgreSQL & Supabase Auth) as its primary database and authentication provider. 

### Why can't I see data in my Supabase project?
If you just set up a new Supabase project, your database is empty. You need to:
1. **Initialize the Schema:** Run the SQL script to create the required tables and security policies.
2. **Configure Auth & Create Admin Account:** Create your administrator user account.
3. **Seed Database:** Click the "Seed Database" button inside the admin console to load all product data.

---

## 🗄️ Database Setup Instructions

Follow these steps to initialize your database inside your Supabase console:

### Step 1: Run the Database Schema
1. Open the [supabase_schema.sql](supabase_schema.sql) file located in the root of this project.
2. Copy its contents.
3. Go to your **Supabase Dashboard** > Select your Project.
4. Click on the **SQL Editor** in the left sidebar.
5. Click **New Query**, paste the SQL code, and click **Run**.
*(This creates the `products`, `settings`, and `users` tables, configures Row Level Security (RLS) policies, and inserts default configurations).*

### Step 2: Set Up Admin Account & Credentials
To access the admin panel and seed/manage inventory, you need to create a whitelisted admin account:

#### Recommended Demo / Admin Credentials:
* **Email:** `admin@ikram-jewellers.com`
* **Password:** `AdminSecure123!`

#### Setup Steps:
1. In your **Supabase Dashboard**, go to **Authentication** (User icon) > **Users**.
2. Click **Add User** > **Create User**.
3. Enter the email `admin@ikram-jewellers.com` and password `AdminSecure123!`. Uncheck *Auto-confirm user?* or confirm the email directly. Click **Save**.
4. Once created, copy the **User ID (UUID)** (e.g., `550e8400-e29b-41d4-a716-446655440000`) for the new user.
5. Go back to the **SQL Editor** and run the following query to whitelist this user ID as an administrator:
   ```sql
   insert into public.users (id, "isAdmin")
   values ('YOUR_USER_UUID_HERE', true);
   ```
   *(Make sure to replace `YOUR_USER_UUID_HERE` with the actual copied UUID).*

---

## ⚙️ Local Setup & Installation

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
Open [http://localhost:3000](http://localhost:3000) in your web browser. Go to `/admin` to log in using the created admin account.

### 4. Seed Product Data
1. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin).
2. Log in using `admin@ikram-jewellers.com` and `AdminSecure123!`.
3. Inside the dashboard sidebar, click the **Seed Database** button.
*(This will automatically populate your live Supabase database tables with all the high-quality jewelry products).*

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
├── supabase_schema.sql           # Database tables and RLS security policies script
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
