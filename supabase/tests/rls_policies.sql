-- Run after local_harness.sql and the community migration.
-- Usage:
--   psql -d dcdartfrogs -v ON_ERROR_STOP=1 -f supabase/tests/rls_policies.sql

\set ON_ERROR_STOP on

-- Seed two members and one admin profile via auth.users (trigger creates profiles).
insert into auth.users (id, email, raw_user_meta_data)
values
  ('11111111-1111-1111-1111-111111111111', 'alice@example.com', '{"full_name":"Alice"}'),
  ('22222222-2222-2222-2222-222222222222', 'bob@example.com', '{"full_name":"Bob"}'),
  ('33333333-3333-3333-3333-333333333333', 'drew@example.com', '{"full_name":"Drew"}')
on conflict (id) do nothing;

update public.profiles set role = 'admin', username = 'drewadmin' where id = '33333333-3333-3333-3333-333333333333';
update public.profiles set username = 'alicefrog' where id = '11111111-1111-1111-1111-111111111111';
update public.profiles set username = 'bobfrog' where id = '22222222-2222-2222-2222-222222222222';

-- Anonymous can read public forum categories and profiles.
set role anon;
select set_config('request.jwt.claim.sub', '', false);
do $$
begin
  if (select count(*) from public.forum_categories) < 7 then
    raise exception 'anon should read seeded categories';
  end if;
  if (select count(*) from public.profiles) < 3 then
    raise exception 'anon should read public profiles';
  end if;
end;
$$;

-- Anonymous cannot insert a thread.
do $$
begin
  begin
    insert into public.threads (category_id, author_id, title, body)
    select id, '11111111-1111-1111-1111-111111111111', 'Anon thread title', 'Nope'
    from public.forum_categories
    limit 1;
    raise exception 'anon insert should have failed';
  exception
    when insufficient_privilege then null;
    when others then
      if sqlerrm like 'anon insert should have failed' then
        raise;
      end if;
  end;
end;
$$;

reset role;

-- Alice can create a thread as herself.
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.threads (category_id, author_id, title, body)
select id, '11111111-1111-1111-1111-111111111111', 'Alice first thread', 'Hello keepers'
from public.forum_categories
where slug = 'general-discussion';

-- Alice cannot create a thread as Bob.
do $$
begin
  begin
    insert into public.threads (category_id, author_id, title, body)
    select id, '22222222-2222-2222-2222-222222222222', 'Forged author thread', 'Nope'
    from public.forum_categories
    limit 1;
    raise exception 'forged author insert should have failed';
  exception
    when others then
      if sqlerrm like 'forged author insert should have failed' then
        raise;
      end if;
  end;
end;
$$;

-- Alice cannot promote herself.
do $$
begin
  begin
    update public.profiles set role = 'admin' where id = '11111111-1111-1111-1111-111111111111';
    if (select role from public.profiles where id = '11111111-1111-1111-1111-111111111111') = 'admin' then
      raise exception 'member should not become admin';
    end if;
  exception
    when others then
      if sqlerrm like 'member should not become admin' then
        raise;
      end if;
  end;
end;
$$;

-- Alice cannot pin her own thread.
do $$
declare
  tid uuid;
begin
  select id into tid from public.threads where title = 'Alice first thread';
  begin
    update public.threads set pinned = true where id = tid;
    if (select pinned from public.threads where id = tid) then
      raise exception 'member should not pin';
    end if;
  exception
    when others then
      if sqlerrm like 'member should not pin' then
        raise;
      end if;
  end;
end;
$$;

reset role;

-- Admin can pin.
set role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', false);
update public.threads set pinned = true where title = 'Alice first thread';
do $$
begin
  if not exists (select 1 from public.threads where title = 'Alice first thread' and pinned) then
    raise exception 'admin should pin';
  end if;
end;
$$;

reset role;

-- Bob cannot read Alice/Bob messages he is not in... first create a conversation as Alice.
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
select public.start_conversation('22222222-2222-2222-2222-222222222222', null);

insert into public.messages (conversation_id, sender_id, body)
select id, '11111111-1111-1111-1111-111111111111', 'Hi Bob'
from public.conversations
where user_low = '11111111-1111-1111-1111-111111111111'
  and user_high = '22222222-2222-2222-2222-222222222222';

reset role;

-- A third user cannot read that conversation.
set role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', false);
-- Admin/mod can read conversations per policy. Use a fresh member instead.
reset role;

insert into auth.users (id, email) values ('44444444-4444-4444-4444-444444444444', 'cara@example.com')
on conflict (id) do nothing;
update public.profiles set username = 'carafrog' where id = '44444444-4444-4444-4444-444444444444';

set role authenticated;
select set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', false);
do $$
begin
  if exists (select 1 from public.conversations) then
    raise exception 'outsider should not see conversations';
  end if;
  if exists (select 1 from public.messages) then
    raise exception 'outsider should not see messages';
  end if;
end;
$$;

reset role;

-- Rate limit: Alice cannot create 6 threads in an hour.
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.threads (category_id, author_id, title, body)
select id, '11111111-1111-1111-1111-111111111111', 'Alice thread 2xxx', 'body'
from public.forum_categories where slug = 'general-discussion';
insert into public.threads (category_id, author_id, title, body)
select id, '11111111-1111-1111-1111-111111111111', 'Alice thread 3xxx', 'body'
from public.forum_categories where slug = 'general-discussion';
insert into public.threads (category_id, author_id, title, body)
select id, '11111111-1111-1111-1111-111111111111', 'Alice thread 4xxx', 'body'
from public.forum_categories where slug = 'general-discussion';
insert into public.threads (category_id, author_id, title, body)
select id, '11111111-1111-1111-1111-111111111111', 'Alice thread 5xxx', 'body'
from public.forum_categories where slug = 'general-discussion';

do $$
begin
  begin
    insert into public.threads (category_id, author_id, title, body)
    select id, '11111111-1111-1111-1111-111111111111', 'Alice thread 6xxx', 'body'
    from public.forum_categories where slug = 'general-discussion';
    raise exception 'sixth thread should hit the rate limit';
  exception
    when others then
      if sqlerrm like 'sixth thread should hit the rate limit' then
        raise;
      end if;
  end;
end;
$$;

reset role;

-- Two-way sale feedback: record a buyer, then each party may rate the other once.
insert into public.listings (
  id, seller_id, title, description, category, price_cents, state, shipping, local_pickup, status
) values (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  '11111111-1111-1111-1111-111111111111',
  'Azureus pair listing',
  'Healthy pair ready for a new home.',
  'frogs',
  12000,
  'CA',
  false,
  true,
  'active'
);

set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
select public.start_conversation('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa');
insert into public.messages (conversation_id, sender_id, body)
select id, '22222222-2222-2222-2222-222222222222', 'Is this pair still available?'
from public.conversations
where listing_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
update public.listings
set status = 'sold', buyer_id = '22222222-2222-2222-2222-222222222222'
where id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- Cara cannot rate the seller.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', false);
do $$
begin
  begin
    insert into public.feedback (from_id, to_id, listing_id, rating, stars, comment)
    values (
      '44444444-4444-4444-4444-444444444444',
      '11111111-1111-1111-1111-111111111111',
      'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      'positive',
      5,
      'Nope'
    );
    raise exception 'outsider feedback should have failed';
  exception
    when others then
      if sqlerrm like 'outsider feedback should have failed' then
        raise;
      end if;
  end;
end;
$$;

-- Buyer can rate the seller.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
insert into public.feedback (from_id, to_id, listing_id, rating, stars, comment)
values (
  '22222222-2222-2222-2222-222222222222',
  '11111111-1111-1111-1111-111111111111',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'positive',
  5,
  'Smooth pickup'
);

-- Seller can rate the buyer.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.feedback (from_id, to_id, listing_id, rating, stars, comment)
values (
  '11111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'positive',
  4,
  'Easy buyer'
);

-- A second rating from the buyer is rejected.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$
begin
  begin
    insert into public.feedback (from_id, to_id, listing_id, rating, stars)
    values (
      '22222222-2222-2222-2222-222222222222',
      '11111111-1111-1111-1111-111111111111',
      'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      'neutral',
      3
    );
    raise exception 'second buyer rating should have failed';
  exception
    when others then
      if sqlerrm like 'second buyer rating should have failed' then
        raise;
      end if;
  end;
end;
$$;

reset role;
select 'RLS policy checks passed' as result;
