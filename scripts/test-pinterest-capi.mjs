import { createHash, randomUUID } from 'node:crypto';

const account = process.env.PINTEREST_AD_ACCOUNT_ID?.trim();
const token = process.env.PINTEREST_ACCESS_TOKEN?.trim();

if (!account || !/^\d+$/.test(account) || !token) {
  console.error(
    'Missing or invalid PINTEREST_AD_ACCOUNT_ID / PINTEREST_ACCESS_TOKEN. Check .env.local.'
  );
  process.exit(1);
}

const eventId = `todals-test-${randomUUID()}`;

const emailHash = createHash('sha256')
  .update('todals-capi-test@example.invalid')
  .digest('hex');

try {
  const response = await fetch(
    `https://api.pinterest.com/v5/ad_accounts/${account}/events?test=true`,
    {
      method: 'POST',

      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        data: [
          {
            event_name: 'page_visit',
            action_source: 'web',
            event_time: Math.floor(Date.now() / 1000),
            event_id: eventId,
            event_source_url: 'https://www.todals.com/',
            opt_out: false,

            user_data: {
              em: [emailHash],
            },
          },
        ],
      }),

      signal: AbortSignal.timeout(15000),
    }
  );

  const raw = await response.text();

  // Prevent credentials from appearing in the terminal.
  const safe = raw.split(token).join('[REDACTED]');

  console.log(`HTTP ${response.status} — test event ${eventId}`);
  console.log(safe);

  let result;

  try {
    result = JSON.parse(raw);
  } catch {
    // Non-JSON response.
  }

  if (!response.ok || result?.num_events_processed !== 1) {
    console.error(
      'Test event acceptance not confirmed. Inspect the response and Pinterest Test events.'
    );

    process.exitCode = 1;
  } else {
    console.log(
      'Pinterest reports one event processed. Confirm it in Test events.'
    );
  }
} catch {
  console.error(
    'Request failed or timed out. Check network connectivity. No live event was sent.'
  );

  process.exitCode = 1;
}