import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import handler from '../api/chat.js';

const read = (file) =>
  JSON.parse(readFileSync(new URL('../public/data/' + file + '.json', import.meta.url), 'utf8'));

test('each field guide and season uses a credited local photo', () => {
  const photos = read('photos');
  const slugs = new Set(photos.map((p) => p.slug));
  assert.equal(slugs.size, photos.length);
  for (const { slug, source, author, license, caption, category } of photos) {
    assert.ok(caption?.trim(), slug);
    assert.ok(['Lake', 'Village', 'Monastery', 'Mountains'].includes(category), slug);
    assert.ok(source.startsWith('https://commons.wikimedia.org/wiki/File:'));
    assert.ok(author && license);
    const bytes = readFileSync(new URL('../public/asset/' + slug + '.webp', import.meta.url));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
  for (const item of [...read('experiences'), ...read('events')]) {
    assert.ok(slugs.has(item.image), item.image);
    if (item.detail) assert.ok(slugs.has(item.detail), item.detail);
  }
});

test('experience deep links have unique ids', () => {
  const items = read('experiences');
  assert.equal(new Set(items.map((x) => x.id)).size, items.length);
  for (const { id } of items) assert.match(id, /^[a-z0-9-]+$/);
});

test('directory entries have unique bookmark names and secure property links', () => {
  const stays = read('stays');
  assert.equal(new Set(stays.map((s) => s.title.toLowerCase().trim())).size, stays.length);
  for (const stay of stays) {
    assert.ok(stay.title.trim() && stay.desc.trim());
    assert.ok(['Hotel', 'Homestay', 'Camp'].includes(stay.type));
  }
  assert.equal(new Set(stays.map((s) => s.bookingUrl)).size, stays.length);
  for (const stay of stays) assert.equal(new URL(stay.bookingUrl).protocol, 'https:');
});

test('chat rejects invalid requests and signals local fallback without a key', async (t) => {
  const previous = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  t.after(() => {
    if (previous !== undefined) process.env.OPENAI_API_KEY = previous;
  });
  const response = {
    status(n) {
      this.code = n;
      return this;
    },
    json() {
      return this.code;
    },
  };
  assert.equal(await handler({ method: 'GET' }, response), 405);
  assert.equal(
    await handler(
      { method: 'POST', body: { messages: [{ role: 'system', content: 'Test' }] } },
      response,
    ),
    400,
  );
  assert.equal(
    await handler(
      { method: 'POST', body: { messages: [{ role: 'user', content: 'Nako?' }] } },
      response,
    ),
    503,
  );
});
