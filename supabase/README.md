# Supabase email authentication setup

1. Open your existing Supabase project.
2. Go to **Authentication → Providers → Email** and enable Email provider. First link existing phone-only users to their email while preserving the same Auth user UUID (see the migration note below); then disable the **Phone** provider so no phone OTP or SMS configuration is used.
3. Enable **Confirm email** to require verification before protected SchemeLocal features are available.
4. Under **Authentication → URL Configuration**, set the Site URL to your deployed frontend origin.
5. Add these Redirect URLs:
   - `http://localhost:5173/auth/callback`
   - Your deployed Vercel origin followed by `/auth/callback`
6. Optional Google sign-in: enable **Google** under Authentication → Providers and configure the OAuth client ID/secret and redirect URI shown by Supabase. Google sign-in is available only after provider setup.
7. Run `migrations/0001_init.sql` if the existing database has not already been initialized.
8. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` on Render, and `VITE_SUPABASE_URL` plus `VITE_SUPABASE_ANON_KEY` on Vercel. The browser must use only the public anon/publishable key.
9. Set `SUPABASE_SERVICE_ROLE_KEY` only on the backend when required by server-side database operations. Never put it in frontend variables or commit it.
10. Set `SUPER_ADMIN_EMAILS` on Render to a comma-separated list of verified administrator email addresses. Existing role assignments in `public.user_roles` are preserved.

## Existing phone-only accounts

Existing profile, application, bookmark and role rows remain attached to their original `auth.users.id`. A newly registered email account receives a new UUID and is not automatically merged with a prior phone-only identity. To preserve an existing citizen's history, link the verified email to that same Supabase Auth user before the citizen creates a separate email account. Do not delete or recreate the existing `auth.users` row. Any administrative migration must verify account ownership and preserve the original UUID.

Signup, password login, confirmation links, password reset and Google OAuth are handled by Supabase Auth. SchemeLocal does not send SMS and does not require Twilio, Vonage, MessageBird or another paid SMS provider.
