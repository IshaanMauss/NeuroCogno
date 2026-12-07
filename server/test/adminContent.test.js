import test from 'node:test';
import assert from 'node:assert/strict';
import { SiteContent } from '../src/models/SiteContent.js';
import { leadBulkActionSchema, leadAdvancedSearchSchema, issueResolutionSchema, siteContentSchema } from '../src/utils/validators.js';
import { csrfProtection } from '../src/middleware/security.js';

test('content slot identity follows placement and order edits', async () => {
  const item = new SiteContent({
    key: 'insights.card.example', section: 'insights', type: 'carousel_item',
    label: 'Example', placement: 'Insight photo wall', order: 0
  });
  await item.validate();
  assert.equal(item.slotKey, 'insights:carousel_item:insight-photo-wall:0');
  item.set({ placement: 'Insight photo wall', order: 3 });
  await item.validate();
  assert.equal(item.slotKey, 'insights:carousel_item:insight-photo-wall:3');
});

test('bulk CRM edits require bounded valid IDs and action details', () => {
  const id = '507f1f77bcf86cd799439011';
  assert.equal(leadBulkActionSchema.safeParse({ action: 'assign_tag', leadIds: [id] }).success, false);
  assert.equal(leadBulkActionSchema.safeParse({ action: 'change_priority', leadIds: [id], data: { priority: 'critical' } }).success, false);
  assert.equal(leadBulkActionSchema.safeParse({ action: 'archive', leadIds: Array(101).fill(id) }).success, false);
  assert.equal(leadBulkActionSchema.safeParse({ action: 'assign_tag', leadIds: [id], data: { tag: 'Follow up' } }).success, true);
});

test('content API rejects unknown sections and malformed keys', () => {
  const base = { key: 'insights.card.123', section: 'insights', type: 'image', label: 'Example' };
  assert.equal(siteContentSchema.safeParse(base).success, true);
  assert.equal(siteContentSchema.safeParse({ ...base, section: 'admin' }).success, false);
  assert.equal(siteContentSchema.safeParse({ ...base, key: '../admin' }).success, false);
  assert.equal(siteContentSchema.safeParse({ ...base, url: 'javascript:alert(1)' }).success, false);
  assert.equal(siteContentSchema.safeParse({ ...base, imageUrl: '//external.example/image.png' }).success, false);
});

test('advanced search bounds page sizes, query text, and dates', () => {
  assert.equal(leadAdvancedSearchSchema.safeParse({ query: 'a'.repeat(121) }).success, false);
  assert.equal(leadAdvancedSearchSchema.safeParse({ limit: 1000 }).success, false);
  assert.equal(leadAdvancedSearchSchema.safeParse({ dateFrom: '2026-12-10', dateTo: '2026-12-01' }).success, false);
  assert.equal(leadAdvancedSearchSchema.safeParse({ page: 2, limit: 25, source: 'appointment_form' }).success, true);
});

test('issue resolution accepts only a boolean action', () => {
  assert.equal(issueResolutionSchema.safeParse({ resolved: true }).success, true);
  assert.equal(issueResolutionSchema.safeParse({ resolved: 'yes' }).success, false);
});

test('admin mutation requires the signed CSRF cookie and matching header', () => {
  const protect = csrfProtection();
  const response = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
  let accepted = false;
  const request = {
    method: 'PATCH', path: '/site-content/507f1f77bcf86cd799439011', ip: '127.0.0.1',
    body: {}, signedCookies: { csrf_token: 'test-token' },
    get(name) { return name === 'X-CSRF-Token' ? this.headerToken : undefined; }
  };
  protect(request, response, () => { accepted = true; });
  assert.equal(response.statusCode, 403);
  assert.equal(accepted, false);
  request.headerToken = 'test-token';
  protect(request, response, () => { accepted = true; });
  assert.equal(accepted, true);
});
