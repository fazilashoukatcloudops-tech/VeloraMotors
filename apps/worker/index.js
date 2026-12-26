require('dotenv').config();
const { SQSClient, ReceiveMessageCommand, DeleteMessageCommand } = require('@aws-sdk/client-sqs');
const { SESv2Client, SendEmailCommand } = require('@aws-sdk/client-sesv2');

const REGION = process.env.AWS_REGION || 'us-east-1';
const QUEUE_URL = process.env.SQS_QUEUE_URL || '';
const FROM_EMAIL = process.env.FROM_EMAIL || 'no-reply@veloramotors.example';

const sqs = new SQSClient({ region: REGION });
const ses = new SESv2Client({ region: REGION });

async function sendEmail(to, subject, body) {
  if (!process.env.SES_ENABLED) {
    console.log('[email-mock]', to, subject, body);
    return;
  }
  await ses.send(new SendEmailCommand({
    FromEmailAddress: FROM_EMAIL,
    Destination: { ToAddresses: [to] },
    Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: body } } } },
  }));
}

function buildMessage(type, payload) {
  if (type === 'test_drive_created') {
    return { subject: 'Test drive booked', body: `Your test drive for ${payload.car_slug} at ${payload.showroom} on ${payload.slot} is pending.` };
  }
  if (type === 'reservation_created') {
    return { subject: 'Reservation confirmed', body: `Your reservation ${payload.reference} for ${payload.car_slug} is confirmed.` };
  }
  return { subject: 'Event', body: JSON.stringify(payload) };
}

async function handleMessage(msg) {
  const data = JSON.parse(msg.Body);
  const { subject, body } = buildMessage(data.type, data.payload);
  const to = data.payload.user_id ? `${data.payload.user_id}@example.com` : 'customer@example.com';
  await sendEmail(to, subject, body);
}

async function loop() {
  if (!QUEUE_URL) {
    console.log('worker: SQS_QUEUE_URL not set, running in mock mode');
    setInterval(() => console.log('worker: tick (mock)'), 30000);
    return;
  }
  console.log('worker: polling', QUEUE_URL);
  while (true) {
    const out = await sqs.send(new ReceiveMessageCommand({
      QueueUrl: QUEUE_URL, MaxNumberOfMessages: 10, WaitTimeSeconds: 20,
    }));
    for (const m of out.Messages || []) {
      try {
        await handleMessage(m);
        await sqs.send(new DeleteMessageCommand({ QueueUrl: QUEUE_URL, ReceiptHandle: m.ReceiptHandle }));
      } catch (e) {
        console.error('worker: failed', e.message);
      }
    }
  }
}

loop().catch((e) => { console.error(e); process.exit(1); });
