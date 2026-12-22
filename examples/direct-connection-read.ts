import {
  CloudThinker,
  SurfaceProfile,
  waitForExecution,
} from '@cloudthinker/sdk';

const client = new CloudThinker({
  surface: new SurfaceProfile({
    surface: 'api',
    appName: 'direct-read-example',
    appVersion: '1.0.0',
  }),
});

const targets = await client.connections.targets.list();
const target = targets.items.find((item) => item.read_enabled);
if (target === undefined) {
  throw new Error('No readable Connection target found in this workspace.');
}

const started = await client.connections.reads
  .create(
    {
      targets: [target.prefix],
      script: 'echo "direct read ok"',
      timeout: 120,
      run_in_background: false,
    },
    { retryPolicy: 'no-auto-retry-unknown' },
  )
  .result();

let finalPayload = started.data;
let finalRequestId = started.meta.requestId;

if (started.data.status === 'running') {
  const result = await waitForExecution(async (cursor) => {
    const since = cursor === null ? 0 : Number(cursor);
    const poll = await client.connections.executions
      .get(started.data.id, { since })
      .result();
    return {
      state: poll.data.status,
      cursor:
        poll.data.next_cursor === null || poll.data.next_cursor === undefined
          ? null
          : String(poll.data.next_cursor),
      payload: poll.data,
      meta: poll.meta,
    };
  });
  if (result.finalUpdate !== null) {
    finalPayload = result.finalUpdate.payload;
    finalRequestId = result.finalUpdate.meta?.requestId ?? finalRequestId;
  }
}

console.info(
  JSON.stringify({
    target: target.prefix,
    execution_id: finalPayload.id,
    status: finalPayload.status,
    return_code: finalPayload.return_code,
    request_id: finalRequestId,
  }),
);
