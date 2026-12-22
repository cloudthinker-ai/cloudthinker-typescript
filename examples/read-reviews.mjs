import { CloudThinker } from '@cloudthinker/sdk';

const client = new CloudThinker();
const token = await client.token.get();
const page = await client.review.reviews.list({ limit: 5 });

console.info(
  JSON.stringify({
    workspace_count: token.workspace_ids.length,
    role: token.role,
    review_count: page.items.length,
    request_id: page.meta.requestId,
  }),
);
