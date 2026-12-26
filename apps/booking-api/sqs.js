const { SQSClient, SendMessageCommand } = require('@aws-sdk/client-sqs');

const REGION = process.env.AWS_REGION || 'us-east-1';
const QUEUE_URL = process.env.SQS_QUEUE_URL || '';

const client = new SQSClient({ region: REGION });

async function publishEvent(type, payload) {
  const body = JSON.stringify({ type, payload, ts: new Date().toISOString() });
  if (!QUEUE_URL) {
    console.log('[sqs-mock]', type, body);
    return { mocked: true };
  }
  await client.send(new SendMessageCommand({ QueueUrl: QUEUE_URL, MessageBody: body }));
  return { mocked: false };
}

module.exports = { publishEvent };
