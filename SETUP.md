# Setup guide: turning on the admin page and the backend

You only do this once. After that, you use the admin page for all updates.

## Part 1: Create the database (Supabase)
1. Go to **supabase.com** and click **Start your project**. Sign up with your email.
2. Click **New project**. Name it `coral-montessori`. Choose a database password and **save it somewhere safe**. Pick the region closest to India if it is listed. Click **Create project** and wait a few minutes.
3. In the left menu, open **SQL Editor**, click **New query**. Open the file `supabase/schema.sql` from your project, copy everything, paste it into the box, and click **Run**. You should see "Success".

## Part 2: Connect the website
4. In the left menu, open **Project Settings**, then **API**. Copy:
   - **Project URL** (starts with `https://`)
   - **anon public** key (a long text starting with `eyJ`). Do **not** copy the "service_role" key.
5. On GitHub, open `js/config.js`, click the pencil icon, and replace `PASTE_PROJECT_URL_HERE` and `PASTE_ANON_PUBLIC_KEY_HERE` with the two values, keeping the quotation marks. Click **Commit changes**. Vercel updates the site automatically.

## Part 3: Create your admin login
6. In Supabase, open **Authentication**, then **Users**, and click **Add user** (or **Invite**). Enter your email and a strong password, and tick "auto confirm" if offered.
7. Still in **Authentication**, open the settings and turn **off** "Allow new users to sign up". This stops anyone else from creating an account.

## Part 4: Log in
8. Go to **coralmontessori.in/admin.html**. Enter your email and password and click **Log in**.

## Uploading campus photos
1. Log in to the admin page and open the **Campus photos** tab.
2. Click **Choose files**, pick the photos from your computer, and click **Upload photos**. Hold Ctrl (or Command on a Mac) to select several at once.
3. The photos appear on the **Campus** page within a minute. Use **Caption** to add a label, or **Delete** to remove one.

Tip: resize large phone photos before uploading. Free storage is 1 GB in total, so very large videos use it up quickly. For long videos, upload them to YouTube and paste the link into the news item instead.

## Things to know
- **Free plan limits:** 1 GB of file storage, 500 MB of database, and a project that can pause after a period of inactivity. If the site ever shows an error after a quiet period, open the Supabase dashboard and restore the project. Upgrading to the Pro plan costs $25 per month. I checked these limits on Supabase's pricing page, but check it yourself before relying on them.
- **Forgot your password:** there is no reset button on the login screen yet. Ask me to add one, or ask me to reset it for you in Supabase.
- **Keep your password private.** Anyone with it can change the website.
