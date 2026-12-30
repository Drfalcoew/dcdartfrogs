const FROM_ADDRESS = 'Frog Trading Post <hello@frogtradingpost.com>';
const SITE_URL = 'https://frogtradingpost.com';
const SETTINGS_URL = 'https://frogtradingpost.com/settings';
const RESEND_URL = 'https://api.resend.com/emails';

type WelcomePayload = {
  type: 'welcome';
  recipient_id: string;
};

type ReplyPayload = {
  type: 'reply';
  recipient_id: string;
  post_url?: string;
  snippet?: string;
  actor_name?: string;
};

type MessagePayload = {
  type: 'message';
  recipient_id: string;
  conversation_url?: string;
  snippet?: string;
  actor_name?: string;
};

type EmailPayload = WelcomePayload | ReplyPayload | MessagePayload;

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const safeEqual = (left: string, right: string): boolean => {
  if (left.length !== right.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < left.length; i += 1) {
    mismatch |= left.charCodeAt(i) ^ right.charCodeAt(i);
  }
  return mismatch === 0;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const clip = (value: string, max: number): string => {
  const trimmed = value.replace(/\s+/g, ' ').trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
};

const isUnmailable = (username: string | null, email: string | null): boolean => {
  if (!username || /(^|_)seed(_|$)/i.test(username)) {
    return true;
  }
  if (!email || !email.includes('@')) {
    return true;
  }
  const domain = email.split('@')[1]?.toLowerCase() ?? '';
  return (
    domain === 'seed.dcdartfrogs.invalid' ||
    domain.endsWith('.invalid') ||
    domain === 'example.com' ||
    domain === 'example.org' ||
    domain === 'example.net' ||
    domain === 'localhost' ||
    domain === 'invalid' ||
    domain.endsWith('.example') ||
    domain.endsWith('.localhost') ||
    domain.endsWith('.test')
  );
};

const wrapHtml = (title: string, body: string, buttonLabel: string, buttonUrl: string, footer?: string): string => `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#0b1f16;color:#f7fff8;font-family:Nunito Sans,Segoe UI,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0b1f16;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#10281c;border:1px solid #1c3a2c;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:22px 24px 8px;color:#3ee0a0;font-size:13px;letter-spacing:0.16em;text-transform:uppercase;font-weight:700;">
                Frog Trading Post
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 12px;font-family:Georgia,serif;font-size:28px;line-height:1.2;color:#f7fff8;">
                ${escapeHtml(title)}
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 20px;font-size:16px;line-height:1.55;color:#d7eadc;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 28px;">
                <a href="${escapeHtml(buttonUrl)}" style="display:inline-block;background:#3ee0a0;color:#0b1f16;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:999px;">
                  ${escapeHtml(buttonLabel)}
                </a>
              </td>
            </tr>
            ${
              footer
                ? `<tr><td style="padding:0 24px 24px;font-size:13px;line-height:1.5;color:#9bb8a6;">${footer}</td></tr>`
                : ''
            }
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

const welcomeContent = (displayName: string) => {
  const name = displayName.trim() || 'keeper';
  const subject = 'Welcome to Frog Trading Post 🐸';
  const text = [
    `Welcome to Frog Trading Post, ${name}.`,
    '',
    'Post your first frog on the community wall, set up your keeper profile, and check the marketplace.',
    '',
    SITE_URL,
  ].join('\n');
  const html = wrapHtml(
    `Welcome, ${name}.`,
    `<p style="margin:0 0 12px;">Glad you joined the keeper community.</p>
     <p style="margin:0;">Post your first frog on the community wall, set up your keeper profile, and check the marketplace.</p>`,
    'Open Frog Trading Post',
    SITE_URL,
  );
  return { subject, text, html };
};

const messageContent = (actorName: string, snippet: string, conversationUrl: string) => {
  const subject = 'You have a new message on Frog Trading Post';
  const safeActor = actorName.trim() || 'Someone';
  const safeSnippet = clip(snippet, 140);
  const text = [
    `${safeActor} sent you a message.`,
    safeSnippet ? `\n"${safeSnippet}"\n` : '',
    conversationUrl,
    '',
    `Turn off message emails: ${SETTINGS_URL}`,
  ]
    .filter((line, index, lines) => line !== '' || lines[index - 1] !== '')
    .join('\n');
  const html = wrapHtml(
    'You have a new message.',
    `<p style="margin:0 0 12px;">${escapeHtml(safeActor)} sent you a message.</p>
     ${
       safeSnippet
         ? `<p style="margin:0;padding:12px 14px;background:#0b1f16;border-radius:12px;color:#f7fff8;">${escapeHtml(safeSnippet)}</p>`
         : ''
     }`,
    'Open the conversation',
    conversationUrl,
    `You can turn these emails off in <a href="${SETTINGS_URL}" style="color:#3ee0a0;">Settings</a>.`,
  );
  return { subject, text, html };
};

const replyContent = (actorName: string, snippet: string, postUrl: string) => {
  const subject = 'You have new notifications on Frog Trading Post!';
  const safeActor = actorName.trim() || 'Someone';
  const safeSnippet = clip(snippet, 140);
  const text = [
    `${safeActor} replied to your post.`,
    safeSnippet ? `\n"${safeSnippet}"\n` : '',
    postUrl,
    '',
    `Turn off reply emails: ${SETTINGS_URL}`,
  ]
    .filter((line, index, lines) => line !== '' || lines[index - 1] !== '')
    .join('\n');
  const html = wrapHtml(
    'Someone replied to your post.',
    `<p style="margin:0 0 12px;">${escapeHtml(safeActor)} replied to your post.</p>
     ${
       safeSnippet
         ? `<p style="margin:0;padding:12px 14px;background:#0b1f16;border-radius:12px;color:#f7fff8;">${escapeHtml(safeSnippet)}</p>`
         : ''
     }`,
    'View the post',
    postUrl,
    `You can turn these reply emails off in <a href="${SETTINGS_URL}" style="color:#3ee0a0;">Settings</a>.`,
  );
  return { subject, text, html };
};

const serviceRoleKey = (): string | null => {
  const legacy = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (legacy) {
    return legacy;
  }
  const packed = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (!packed) {
    return null;
  }
  try {
    const parsed = JSON.parse(packed) as Record<string, string>;
    return parsed.default ?? Object.values(parsed)[0] ?? null;
  } catch {
    return null;
  }
};

const restHeaders = (key: string): HeadersInit => ({
  apikey: key,
  Authorization: `Bearer ${key}`,
  'Content-Type': 'application/json',
});

const loadRecipient = async (
  supabaseUrl: string,
  key: string,
  recipientId: string,
): Promise<{ email: string; username: string; display_name: string; email_notifications: boolean } | null> => {
  const profileUrl = `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(recipientId)}&select=username,display_name,email_notifications`;
  const profileRes = await fetch(profileUrl, { headers: restHeaders(key) });
  if (!profileRes.ok) {
    throw new Error('Could not load the recipient profile');
  }
  const profiles = (await profileRes.json()) as Array<{
    username: string;
    display_name: string;
    email_notifications: boolean;
  }>;
  const profile = profiles[0];
  if (!profile) {
    return null;
  }

  const userRes = await fetch(`${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(recipientId)}`, {
    headers: restHeaders(key),
  });
  if (!userRes.ok) {
    throw new Error('Could not load the recipient account');
  }
  const user = (await userRes.json()) as { email?: string | null };
  if (!user.email) {
    return null;
  }
  return {
    email: user.email,
    username: profile.username,
    display_name: profile.display_name,
    email_notifications: profile.email_notifications !== false,
  };
};

const sendResend = async (apiKey: string, to: string, subject: string, html: string, text: string): Promise<void> => {
  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM_ADDRESS,
      to: [to],
      subject,
      html,
      text,
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend rejected the message (${response.status}): ${detail.slice(0, 200)}`);
  }
};

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const expected = Deno.env.get('EMAIL_HOOK_SECRET') ?? '';
  const provided = req.headers.get('x-email-hook-secret') ?? '';
  if (!expected || !safeEqual(provided, expected)) {
    return json({ error: 'Unauthorized' }, 401);
  }

  const resendKey = Deno.env.get('RESEND_API_KEY') ?? '';
  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const adminKey = serviceRoleKey();
  if (!resendKey || !supabaseUrl || !adminKey) {
    return json({ error: 'Email is not configured' }, 500);
  }

  let payload: EmailPayload;
  try {
    payload = (await req.json()) as EmailPayload;
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  if (
    !payload ||
    (payload.type !== 'welcome' && payload.type !== 'reply' && payload.type !== 'message') ||
    !payload.recipient_id
  ) {
    return json({ error: 'Invalid payload' }, 400);
  }

  try {
    const recipient = await loadRecipient(supabaseUrl, adminKey, payload.recipient_id);
    if (!recipient || isUnmailable(recipient.username, recipient.email)) {
      return json({ ok: true, skipped: 'unmailable' });
    }

    if (payload.type === 'welcome') {
      const content = welcomeContent(recipient.display_name);
      await sendResend(resendKey, recipient.email, content.subject, content.html, content.text);
      return json({ ok: true, sent: 'welcome' });
    }

    if (!recipient.email_notifications) {
      return json({ ok: true, skipped: 'opted_out' });
    }

    if (payload.type === 'message') {
      const conversationUrl =
        typeof payload.conversation_url === 'string' && payload.conversation_url.startsWith(SITE_URL)
          ? payload.conversation_url
          : `${SITE_URL}/messages`;
      const content = messageContent(payload.actor_name ?? 'Someone', payload.snippet ?? '', conversationUrl);
      await sendResend(resendKey, recipient.email, content.subject, content.html, content.text);
      return json({ ok: true, sent: 'message' });
    }

    const postUrl =
      typeof payload.post_url === 'string' && payload.post_url.startsWith(SITE_URL)
        ? payload.post_url
        : SITE_URL;
    const content = replyContent(payload.actor_name ?? 'Someone', payload.snippet ?? '', postUrl);
    await sendResend(resendKey, recipient.email, content.subject, content.html, content.text);
    return json({ ok: true, sent: 'reply' });
  } catch (error) {
    console.error('send-email failed', error instanceof Error ? error.message : 'unknown error');
    return json({ error: 'Could not send email' }, 500);
  }
});
