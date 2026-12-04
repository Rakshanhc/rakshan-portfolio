import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO_DATA } from '../data/portfolioData';
import {
  buildMailtoHref,
  isPlaceholderEmail,
  mergePortfolioData,
  sanitizeExternalUrl,
} from './portfolioState';

test('sanitizeExternalUrl accepts https/http and blocks unsafe schemes', () => {
  assert.equal(sanitizeExternalUrl('https://github.com/Rakshanhc'), 'https://github.com/Rakshanhc');
  assert.equal(sanitizeExternalUrl('github.com/Rakshanhc'), 'https://github.com/Rakshanhc');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeExternalUrl(''), '');
  assert.equal(sanitizeExternalUrl('   '), '');
});

test('sanitizeExternalUrl normalizes http links safely', () => {
  assert.equal(sanitizeExternalUrl('http://example.com/cert'), 'http://example.com/cert');
});

test('isPlaceholderEmail detects default example placeholder vs custom address', () => {
  assert.equal(isPlaceholderEmail('your.email@example.com'), true);
  assert.equal(isPlaceholderEmail(''), true);
  assert.equal(isPlaceholderEmail('hello@rakshanhc.dev'), false);
});

test('buildMailtoHref formats mailto links safely with optional subject', () => {
  assert.equal(buildMailtoHref('hello@rakshanhc.dev'), 'mailto:hello@rakshanhc.dev');
  assert.equal(
    buildMailtoHref('hello@rakshanhc.dev', 'Project Inquiry'),
    'mailto:hello@rakshanhc.dev?subject=Project%20Inquiry',
  );
  assert.equal(buildMailtoHref('invalid-email'), 'mailto:');
});

test('mergePortfolioData preserves defaults while applying partial nested overrides', () => {
  const merged = mergePortfolioData(DEFAULT_PORTFOLIO_DATA, {
    contact: {
      ...DEFAULT_PORTFOLIO_DATA.contact,
      email: 'rakshan@customdomain.dev',
    },
    experience: {
      ...DEFAULT_PORTFOLIO_DATA.experience,
      certificateUrl: 'https://example.org/cert/123',
    },
  });

  assert.equal(merged.contact.email, 'rakshan@customdomain.dev');
  assert.equal(merged.contact.linkedinUrl, DEFAULT_PORTFOLIO_DATA.contact.linkedinUrl);
  assert.equal(merged.experience.certificateUrl, 'https://example.org/cert/123');
  assert.equal(merged.projects.length, 5);
  assert.equal(merged.education.length, 3);
  assert.equal(merged.certifications.length, 5);
});
