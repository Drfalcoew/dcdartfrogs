-- Allow the send-email Edge Function's backend role to read only the profile fields it needs.
grant select (id, username, display_name, email_notifications) on public.profiles to service_role;
notify pgrst, 'reload schema';
