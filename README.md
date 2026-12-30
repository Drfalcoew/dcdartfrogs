# Frog Trading Post

Dart frog community hub at [frogtradingpost.com](https://frogtradingpost.com): the home wall is the feed for posts, discussions, and for-sale listings. Guides, species notes, and the kit shop stay on their own pages.

The kit shop lives at `/shop`. Old kit URLs `/10-gallon` and `/20-gallon` redirect there. The shop still does not sell frogs. Member marketplace sales are between the buyer and the seller.

Canonical host: `https://frogtradingpost.com` (no `www`).

Merging to `main` auto-deploys to S3/CloudFront. If the Supabase env vars are missing, the shop and guides still build, and community pages show an opening-soon state.

## Develop

```bash
npm ci
npm start
```

Copy `.env.example` to `.env.local` and fill in the two Supabase values when you want the community live locally.

## Production build

```bash
npm run build
```

The static site is the `build/` folder. The build writes a rendered `index.html` for every public route, plus `sitemap.xml`, `robots.txt`, and `404.html`.

## Community setup (Drew)

Use the **free** Supabase plan only. No paid add-ons. Transactional email uses one Edge Function (`send-email`) and Resend.

1. Create a free project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor** and run these migrations in order, or use `supabase db push`:
   - `supabase/migrations/20261221000000_community_hub.sql`
   - `supabase/migrations/20261221120000_community_wall.sql`
   - `supabase/migrations/20261221140000_frog_room.sql`
   - later files in `supabase/migrations/`, in filename order
   - `supabase/migrations/20261230210000_dm_message_email.sql` then redeploy the `send-email` Edge Function
   - `supabase/migrations/20261230211000_two_way_sale_feedback.sql`
   The frog room migration adds My Frog Room, Frog of the Week entries and votes, and computes the weekly winner on read. Apply it before merging the matching site deploy.
   After `20261230180000_transactional_email.sql`, deploy the `send-email` function with JWT verification off, set Edge Function secrets `RESEND_API_KEY` and `EMAIL_HOOK_SECRET`, and store the same hook secret in Vault as `email_hook_secret`. Also store the project anon/publishable key in Vault as `email_anon_key` so `pg_net` can call the function. Seed members use `@seed.dcdartfrogs.invalid` and are never emailed.
3. In **Authentication → Providers**, keep Email enabled. Turn on **Google** after you create a Google OAuth client. Authorized redirect URI in Google is the Supabase callback shown on that provider page (`https://<project-ref>.supabase.co/auth/v1/callback`).
4. In **Authentication → URL configuration**:
   - Site URL: `https://frogtradingpost.com`
   - Redirect URLs: `https://frogtradingpost.com/auth/callback`, `https://frogtradingpost.com/**`, and `http://localhost:3000/auth/callback` for local work.
5. In **Project Settings → API**, copy the Project URL and the `anon` `public` key. Do **not** put the `service_role` key in this site or in GitHub.
6. In the GitHub repo, add secrets:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
7. Redeploy `main` (or run the Deploy to AWS S3 workflow) so the static build includes those values.
8. Sign in once on the live site so your profile row exists. Then in the SQL editor, make yourself admin (replace the username if the auto-generated one is different):

```sql
update public.profiles
set role = 'admin'
where username = 'drfalcoew';
```

If you are not sure of the username:

```sql
select username, display_name, role
from public.profiles
order by joined_at;
```

To mark a verified breeder later, use the button on that member’s profile while signed in as admin.

### After the first community deploy

Re-attach `infra/cloudfront-spa-rewrite.js` on distribution `E7V4MAWDY211L` if the live function is still the old copy. Dynamic URLs such as `/forum/t/...`, `/marketplace/<id>`, `/u/<username>`, and `/messages/...` need the SPA fallback in that file. Then invalidate CloudFront if you change the function.

## CloudFront routes

`npm run build` writes files such as `build/guides/index.html`. A direct request for `/guides` still looks up the S3 object `guides` unless CloudFront rewrites it.

Attach `infra/cloudfront-spa-rewrite.js` as a viewer-request CloudFront Function. Then map 403 and 404 to `/404.html` with HTTP status 404.

## Shop path

Kit URLs are built from `SHOP_BASE_PATH` in `src/data/paths.ts`. It is `/shop`.

## Facts left open

- Public city: pages say California. Beaumont is not on the live site.
- No public phone number.
- No street address.
- The kit shop does not sell frogs, fruit fly cultures, or reviews. Members may list those goods themselves under the marketplace rules.
