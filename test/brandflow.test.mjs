import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { once } from 'node:events';
import { chromium } from 'playwright-core';
import { createDemo } from './server.mjs';

const diwali = '/campaigns/diwali';
const summer = '/campaigns/summer';
const early = Date.parse('2027-06-30T18:00:00+05:30');
const late = Date.parse('2027-10-31T23:59:59+05:30');
const errors = [];

test('BrandFlow with the EDS loader', async (t) => {
  const server = createDemo().listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const baseURL = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  t.after(() => browser.close());
  console.log('Browser', browser.version());

  async function open(path, width, now, scale = 1) {
    const page = await browser.newPage({
      baseURL, viewport: { width, height: Math.round(900 / scale) }, deviceScaleFactor: scale,
    });
    page.setDefaultTimeout(5000);
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('response', (res) => {
      if (!res.ok()) errors.push(res.status() + ' ' + res.url());
    });
    await page.clock.setFixedTime(now);
    await page.goto(path);
    await page.waitForSelector('footer .footer[data-block-status="loaded"]');
    await page.waitForSelector('header nav');
    await page.evaluate(() => document.fonts.ready);
    return page;
  }

  async function fits(page) {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }

  const destinations = new Set();
  for (const path of [diwali, summer]) {
    for (const [width, columns, scale] of [[360, 1, 1], [768, 2, 1], [1440, 4, 1], [720, 2, 2]]) {
      await t.test(path + ' ' + width + 'px @' + scale, async () => {
        const page = await open(path, width, (path === diwali ? late : early) - 450126000, scale);
        await fits(page);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('.product-grid li').count(), 4);
        assert.equal(await page.locator('.product-grid picture source').count(), 4);
        const grid = await page.locator('.product-grid ul').evaluate((el) => getComputedStyle(el).gridTemplateColumns);
        assert.equal(grid.split(' ').length, columns);
        assert.equal(await page.locator('.campaign-banner.reverse').count(), Number(path === summer));
        const photo = await page.locator('.campaign-image img').boundingBox();
        const copy = await page.locator('.campaign-copy').boundingBox();
        assert.ok(photo.height > 150);
        if (width >= 760) assert.equal(photo.x < copy.x, path === summer);
        assert.equal(await page.locator('.campaign-faq summary').count(), 2);
        assert.equal(await page.locator('#offer-terms').count(), 1);
        assert.equal(await page.locator('.campaign-link').getAttribute('href'), '/collections');
        assert.equal(await page.locator('.offer-clock').getAttribute('aria-hidden'), 'true');
        await page.evaluate(async () => {
          await Promise.all([...document.images].map((img) => {
            img.loading = 'eager';
            return img.decode();
          }));
        });
        assert.ok(await page.evaluate(() => [...document.images].every((img) => img.alt && img.width)));
        const ratio = await page.locator('.product-grid img').first().boundingBox();
        assert.ok(Math.abs(ratio.width / ratio.height - 0.8) < 0.01);
        if (process.env.SCREENSHOTS && scale === 1 && width !== 768) {
          mkdirSync('docs/screenshots', { recursive: true });
          await page.screenshot({ path: 'docs/screenshots/' + path.split('/').pop() + '-' + width + '.jpg',
            type: 'jpeg', quality: 88, fullPage: true });
        }
        if (width === 360) {
          await page.keyboard.press('Tab');
          assert.ok(await page.locator('.nav-hamburger button:focus').count());
          await page.keyboard.press('Enter');
          assert.equal(await page.locator('nav').getAttribute('aria-expanded'), 'true');
          await page.keyboard.press('Escape');
          assert.equal(await page.locator('nav').getAttribute('aria-expanded'), 'false');
        }
        const stops = [];
        for (let n = 0; n < 18; n += 1) {
          await page.keyboard.press('Tab');
          const stop = await page.evaluate(() => {
            const el = document.activeElement;
            return [el.tagName, el.getAttribute('href'), getComputedStyle(el).outlineStyle];
          });
          stops.push(stop);
          if (stop[0] === 'SUMMARY') break;
        }
        assert.equal(stops.at(-1)[0], 'SUMMARY');
        assert.ok(stops.some(([, href]) => href === '/collections'));
        assert.ok(stops.some(([, href]) => href === '/products/brass-diya-set'));
        assert.ok(stops.every(([, , outline]) => outline !== 'none'));
        await page.keyboard.press('Space');
        assert.equal(await page.locator('details[open]').count(), 1);
        const links = await page.locator('a').evaluateAll((a) => a.map((el) => el.getAttribute('href')));
        links.forEach((link) => destinations.add(link));
        await page.locator('.campaign-link').click();
        await page.waitForURL(baseURL + '/collections');
        await page.close();
      });
    }
  }

  await t.test('200% CSS zoom, failed image and an expired promotion', async () => {
    const page = await open(diwali, 1440, late);
    await page.evaluate(() => { document.documentElement.style.zoom = '200%'; });
    await fits(page);
    assert.equal(await page.locator('.offer-clock').count(), 0);
    assert.match(await page.locator('.offer-countdown').innerText(), /has ended/);
    await page.locator('.campaign-image img').evaluate((img) => {
      img.closest('picture').querySelector('source').remove();
      img.src = 'data:image/png;base64,AA==';
    });
    await page.locator('.campaign-image').waitFor({ state: 'detached' });
    assert.ok(await page.locator('h1').isVisible());
    await page.locator('.campaign-link').click();
    await page.waitForURL(baseURL + '/collections');
    await page.close();
  });

  await t.test('Follow every distinct link and verify heading targets', async () => {
    destinations.add('/');
    for (const href of destinations) {
      assert.match(href, /^\/(?!\/)/);
      const page = await open(href, 360, early);
      assert.equal(await page.locator('h1').count(), 1);
      if (href.includes('#')) assert.equal(await page.locator('#' + href.split('#')[1]).count(), 1);
      await fits(page);
      const links = await page.locator('a').evaluateAll((a) => a.map((el) => el.getAttribute('href')));
      links.forEach((link) => destinations.add(link));
      await page.close();
    }
    assert.ok(destinations.has('/products/brass-diya-set'));
    assert.ok(destinations.has('/campaigns/diwali#offer-terms'));
  });

  await t.test('Independent clocks, exact expiry, past, invalid, missing cells and rich answers', async () => {
    const page = await open('/edge-cases', 360, early - 1000);
    const timers = page.locator('.offer-countdown');
    assert.equal(await timers.count(), 5);
    assert.equal(await page.locator('.offer-countdown[hidden]').count(), 3);
    assert.equal(await page.locator('.offer-clock').count(), 2);
    assert.equal(await timers.nth(1).locator('b').last().textContent(), '01');
    assert.equal(await timers.first().locator('time').getAttribute('datetime'), '2027-10-31T23:59:59+05:30');
    await page.clock.setFixedTime(early);
    await timers.nth(1).locator('.offer-clock').waitFor({ state: 'detached' });
    assert.match(await timers.nth(1).innerText(), /Expired B/);
    assert.match(await timers.first().innerText(), /Active A/);
    await page.clock.setFixedTime(late + 1);
    await page.reload();
    await page.waitForSelector('details');
    assert.equal(await page.locator('.offer-clock').count(), 0);
    assert.match(await timers.first().innerText(), /Expired A/);
    assert.ok(await page.locator('h1').isVisible());
    assert.equal(await page.locator('main img, .campaign-link').count(), 0);
    assert.equal(await page.locator('details').count(), 1);
    assert.equal(await page.locator('details strong').textContent(), 'Yes');
    assert.equal(await page.locator('details a').getAttribute('href'), '/');
    assert.equal(await page.locator('.product-grid li').count(), 2);
    await fits(page);
    await page.close();
  });

  await t.test('Authored text and destinations survive without JavaScript', async () => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(diwali);
    assert.ok(await page.locator('h1').isVisible());
    assert.ok(await page.locator('.product-grid a[href="/products/brass-diya-set"]').isVisible());
    assert.equal(await page.locator('.offer-countdown').isVisible(), false);
    await page.close();
  });
  assert.deepEqual(errors, []);
});
