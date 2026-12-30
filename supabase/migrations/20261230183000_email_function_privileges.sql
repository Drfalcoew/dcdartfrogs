-- Tighten privileges on the transactional email helpers added in
-- 20261230180000_transactional_email.sql.
-- Safe to re-run.

revoke execute on function public.enqueue_welcome_email() from public, anon, authenticated;
revoke execute on function public.enqueue_wall_comment_email() from public, anon, authenticated;
revoke execute on function public.enqueue_forum_reply_email() from public, anon, authenticated;
revoke execute on function public.enqueue_listing_comment_email() from public, anon, authenticated;

alter function public.email_snippet(text) set search_path = public;
