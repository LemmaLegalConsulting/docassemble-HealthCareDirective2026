/* Real-server regression checks for the interview's accessibility integration. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const alkiln = process.env.ALKILN_PATH || '/opt/alkiln/node_modules/@suffolklitlab/alkiln';
const puppeteer = require(path.join(alkiln, 'node_modules/puppeteer'));
const axePath = path.join(alkiln, 'node_modules/axe-core/axe.min.js');
const out = process.env.ACCESSIBILITY_ARTIFACTS || '/evidence/affected';
const server = process.env.SERVER_URL || 'http://server';

(async function () {
  fs.mkdirSync(out, {recursive: true});
  const browser = await puppeteer.launch({headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-dev-shm-usage']});
  const results = {browser: await browser.version(), screens: [], checks: [], interactions: []};
  let page;
  try {
    page = await browser.newPage();
    await page.setViewport({width: 1280, height: 900});
    await page.goto(server + '/interview?i=docassemble.HealthCareDirective2026:data/questions/health_care_directive_2026.yml&new_session=1',
      {waitUntil: 'networkidle2', timeout: 120000});
    await page.waitForSelector('#daquestion h1', {timeout: 120000});

    async function tabTo(selector) {
      for (let i = 0; i < 100; i++) {
        if (await page.evaluate(s => document.activeElement.matches(s), selector)) return;
        await page.keyboard.press('Tab');
      }
      throw Error('Not keyboard reachable: ' + selector);
    }
    async function next() {
      await tabTo('#da-continue-button');
      await page.keyboard.press('Enter');
      await page.waitForNetworkIdle({idleTime: 700, timeout: 120000});
    }
    async function fill(label, value) {
      const found = await page.evaluate(label => {
        document.querySelectorAll('[data-hcd-test]').forEach(e => e.removeAttribute('data-hcd-test'));
        const fields = [...document.querySelectorAll('#daquestion [role=checkbox], #daquestion [role=radio], #daquestion input:not([type=hidden]), #daquestion select, #daquestion textarea')];
        const e = fields.find(e => e.getClientRects().length &&
          [e.getAttribute('aria-label'), ...(e.labels ? [...e.labels].map(l => l.innerText) : [])].some(s => s && s.includes(label)));
        e?.setAttribute('data-hcd-test', 'field');
        return e ? {type: e.type, role: e.getAttribute('role')} : null;
      }, label);
      assert.ok(found, 'Missing field: ' + label);
      await tabTo('[data-hcd-test=field]');
      if (found.role === 'checkbox' || found.role === 'radio') await page.keyboard.press('Space');
      else {
        if (found.type !== 'select-one') {
          await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
        }
        await page.keyboard.type(value);
        if (found.type === 'select-one') await page.keyboard.press('Tab');
      }
    }
    async function audit(id) {
      if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({path: axePath});
      results.axe = await page.evaluate(() => axe.version);
      for (const width of [1280, 640, 320]) {
        await page.setViewport({width, height: 900});
        await new Promise(resolve => setTimeout(resolve, 300));
        const scan = await page.evaluate(async () => {
          const a = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}});
          return {violations: a.violations.map(v => ({rule: v.id, impact: v.impact,
            nodes: v.nodes.map(n => ({target: n.target, summary: n.failureSummary}))})),
            incomplete: a.incomplete.map(v => v.id), passed_rules: a.passes.length};
        });
        const layout = await page.evaluate(() => ({
          viewport: innerWidth, document_width: document.documentElement.scrollWidth,
          footer_links: [...document.querySelectorAll('footer.dafooter a')].filter(e => e.getClientRects().length).map(e => {
            const r = e.getBoundingClientRect(), footer = e.closest('footer').getBoundingClientRect();
            return {name: e.textContent.trim(), left: r.left, right: r.right, bottom: r.bottom, footer_bottom: footer.bottom};
          }),
          download_buttons: [...document.querySelectorAll('#daquestion .al_buttons .al_button')].map(e => {
            const r = e.getBoundingClientRect();
            const badWords = [];
            const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const node = walker.currentNode;
              if (node.parentElement.closest('.visually-hidden,svg')) continue;
              for (const word of node.textContent.matchAll(/\S+/g)) {
                const range = document.createRange();
                range.setStart(node, word.index); range.setEnd(node, word.index + word[0].length);
                const boxes = [...range.getClientRects()];
                if (boxes.length > 1 || boxes.some(b => b.left < r.left - 1 || b.right > r.right + 1)) badWords.push(word[0]);
              }
            }
            return {left: r.left, right: r.right, width: r.width, name: e.innerText.trim(), split_or_clipped_words: badWords};
          })}));
        results.screens.push({id, width, ...scan, layout});
        await page.screenshot({path: path.join(out, `${id}-${width}.png`), fullPage: true});
        assert.equal(scan.violations.filter(v => ['color-contrast', 'aria-allowed-attr'].includes(v.rule)).length, 0,
          `${id} at ${width}: contrast or ARIA regression`);
        assert.ok(layout.document_width <= width + 1, `${id}: page has horizontal overflow at ${width}px`);
        for (const button of layout.download_buttons) {
          assert.ok(button.left >= -1 && button.right <= width + 1, `${id}: download button outside ${width}px viewport`);
          assert.ok(button.width >= 44, 'Download target became too narrow');
          assert.deepEqual(button.split_or_clipped_words, [], 'Download label must remain readable');
        }
        for (const link of layout.footer_links) {
          assert.ok(link.left >= -1 && link.right <= width + 1 && link.bottom <= link.footer_bottom + 1,
            `${id}: footer link must be visible without clipping at ${width}px`);
        }
      }
      await page.setViewport({width: 1280, height: 900});
    }
    async function assertGroup() {
      const group = await page.$eval('.da-field-container-datatype-checkboxes', e => ({
        role: e.getAttribute('role'), required: e.getAttribute('aria-required'),
        label: document.getElementById(e.getAttribute('aria-labelledby'))?.innerText}));
      assert.equal(group.role, 'group'); assert.equal(group.required, null); assert.ok(group.label);
    }

    async function assertIcons() {
      const icons = await page.evaluate(() => ({
        tokens: [...document.querySelectorAll('#daquestion a,footer.dafooter a')].filter(e =>
          /:(sign-in-alt|share-alt-square|info-circle|comment-dots):/.test(e.textContent)).length,
        rendered: [...document.querySelectorAll('.hcd-icon')].map(e => ({
          hidden: e.getAttribute('aria-hidden'), focusable: e.getAttribute('focusable'),
          paths: e.querySelectorAll('path,circle').length, width: e.getBoundingClientRect().width}))
      }));
      assert.equal(icons.tokens, 0, 'No raw icon tokens should reach link labels');
      assert.ok(icons.rendered.length >= 2 && icons.rendered.every(i => i.hidden === 'true' && i.focusable === 'false' && i.paths > 0));
      assert.ok(icons.rendered.filter(i => i.width > 0).length >= 2, 'Visible icons must have nonzero size');
      results.interactions.push({check: 'Decorative SVG icons; link wording retained', ...icons});
    }
    async function assertErrorFocus(role, name) {
      await new Promise(resolve => setTimeout(resolve, 150));
      const info = await page.evaluate(() => {
        const e = document.activeElement;
        const ids = ((e.getAttribute('aria-describedby') || '') + ' ' + (e.getAttribute('aria-errormessage') || '')).split(/\s+/);
        const error = ids.map(id => document.getElementById(id)).find(e => e && e.matches('.invalid-feedback') && e.getClientRects().length);
        const rect = e.getBoundingClientRect();
        const header = document.querySelector('.navbar')?.getBoundingClientRect();
        return {tag: e.tagName, invalid: e.getAttribute('aria-invalid'),
          error: error?.textContent.trim(), error_role: error?.getAttribute('role'),
          above_header: !header || rect.top >= header.bottom, inside_viewport: rect.top >= 0 && rect.bottom <= innerHeight,
          outline_style: getComputedStyle(e).outlineStyle, outline_width: getComputedStyle(e).outlineWidth};
      });
      assert.equal(info.invalid, 'true'); assert.ok(info.error); assert.equal(info.error_role, 'alert');
      assert.ok(info.above_header && info.inside_viewport, 'Focused error control must be visible below the header');
      assert.equal(info.outline_style, 'solid'); assert.ok(parseFloat(info.outline_width) >= 3);
      const session = await page.createCDPSession();
      const tree = await session.send('Accessibility.getFullAXTree');
      const active = tree.nodes.find(n => !n.ignored && n.role?.value === role && n.name?.value.includes(name) &&
        n.properties?.some(p => p.name === 'focused' && p.value.value === true));
      assert.ok(active, 'Correct accessible control must have focus: ' + name);
      assert.ok(active.description?.value.includes(info.error), 'The focused control must expose its error description');
      results.interactions.push({check: 'Validation focus and error association', name, role, ...info, description: active.description.value});
      await session.detach();
    }
    async function assertReviewLabels() {
      const controls = await page.$$eval('#daquestion .da-review-action', links => links.map(e => ({
        name: e.getAttribute('aria-label'), visible: e.innerText.trim(), action: JSON.parse(atob(e.getAttribute('data-action'))).action})));
      assert.ok(controls.length >= 10);
      assert.ok(controls.every(c => c.name && c.name !== 'Edit' && c.visible === c.name));
      assert.equal(new Set(controls.map(c => c.name)).size, controls.length, 'Review names must distinguish every action');
      const session = await page.createCDPSession();
      const tree = await session.send('Accessibility.getFullAXTree');
      const names = tree.nodes.filter(n => !n.ignored && n.role?.value === 'button').map(n => n.name?.value);
      assert.ok(controls.every(c => names.includes(c.name)), 'Contextual names must reach the accessibility tree');
      await session.detach();
      results.interactions.push({check: 'Distinct visible and accessible review names', controls});
      return controls;
    }

    await assertIcons();
    await tabTo('.daterm');
    await new Promise(resolve => setTimeout(resolve, 250));
    if (!(await page.$('.popover.show'))) await page.keyboard.press('Enter');
    await page.waitForSelector('.popover.show', {visible: true, timeout: 5000});
    const helpName = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => ![...document.querySelectorAll('.popover.show')].some(e => e.getClientRects().length), {timeout: 5000});
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), helpName);
    const outline = await page.evaluate(() => ({style: getComputedStyle(document.activeElement).outlineStyle, width: getComputedStyle(document.activeElement).outlineWidth}));
    assert.equal(outline.style, 'solid'); assert.ok(parseFloat(outline.width) >= 3);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.matches('.daterm')), false, 'Tab must leave the dismissed help control');
    results.interactions.push({check: 'Definition opens by keyboard; Escape dismisses without moving focus; Tab continues', outline});
    await audit('introduction');

    await fill('I accept the terms of use', true); await next(); await next();
    await fill('First name', 'Maya'); await fill('Last name', 'Rivera'); await next();
    await fill('Month', 'January'); await fill('Day', '2'); await fill('Year', '1970'); await next();
    await fill('Street address', '123 Example Street'); await fill('City', 'St. Paul');
    await fill('State', 'Minnesota'); await fill('Zip or postal code', '55101'); await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /directive to include/);
    await assertGroup(); await audit('choices');
    await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /directive to include/);
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('#daquestion .invalid-feedback')].some(e =>
      e.getClientRects().length && e.innerText.includes('Please select at least 1.')) &&
      !!document.querySelector('#daquestion input[aria-invalid=true]')),
      'Empty choices must still be rejected');
    await assertErrorFocus('checkbox', 'A health care agent');
    await assertGroup(); await audit('choices-required-error');
    results.checks.push('Empty route rejected; group label and minlength validation retained');
    await fill('Instructions about the health care I want', true); await next();
    for (let i = 0; i < 5; i++) await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /wishes after death/);
    await next();
    assert.match(await page.$eval('#daquestion', e => e.innerText), /Write at least one health care instruction/);
    await assertErrorFocus('textbox', 'Any other health care wishes');
    await audit('blank-wishes-error');
    await fill('Any other health care wishes', 'Keep me comfortable and let my family visit.'); await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /How do you want to sign/);
    assert.equal(await page.$$eval('#daquestion input[type=radio]', fields => fields.some(e => e.checked)), false,
      'Signing route must not be preselected');
    await audit('signing-choice');
    await page.setViewport({width: 320, height: 900});
    await page.waitForSelector('#daDropdownSections', {visible: true});
    await page.waitForFunction(() => {
      const menu = document.querySelector('#daDropdownSections').getBoundingClientRect();
      const header = document.querySelector('.navbar').getBoundingClientRect();
      return menu.top >= header.bottom + 2 && menu.width >= 44 && menu.height >= 44;
    });
    await tabTo('#daDropdownSections'); await page.keyboard.press('Enter');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Open mobile section menu must stay within the viewport');
    await page.keyboard.press('Escape');
    assert.notEqual(await page.$eval('#daDropdownSections', e => e.getAttribute('aria-expanded')), 'true');
    results.checks.push('Mobile section menu fits, opens with Enter, and closes with Escape');
    await page.setViewport({width: 1280, height: 900});
    await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /How do you want to sign/);
    await assertErrorFocus('radio', 'Notary public');
    await audit('signing-required-error');
    await fill('Notary public', true); await next();
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /Review and print/);
    assert.ok(await page.evaluate(() => {
      const reminder = [...document.querySelectorAll('#daquestion strong')].find(e => e.innerText.includes('Print multiple copies'));
      const download = document.querySelector('#daquestion .al_user_bundle a, #daquestion .al_buttons a');
      return reminder && download && !!(reminder.compareDocumentPosition(download) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), 'The printing reminder must appear before document actions');
    await audit('download');
    await assertIcons();
    results.checks.push('Instructions-only error recovery reaches downloads');

    for (const [name, selector] of [['edit', '#daquestion .btn-info'], ['footer', 'footer.dafooter a']]) {
      for (const state of ['hover', 'focus']) {
        if (state === 'hover') await page.hover(selector);
        else await tabTo(selector);
        await new Promise(resolve => setTimeout(resolve, 300));
        const violations = await page.evaluate(async s => (await axe.run(document.querySelector(s), {runOnly: ['color-contrast']})).violations, selector);
        assert.equal(violations.length, 0, name + ' ' + state + ' contrast');
        results.checks.push(name + ' ' + state + ' contrast passed');
      }
    }
    await tabTo('#daquestion .btn-info'); await page.keyboard.press('Enter');
    await page.waitForNetworkIdle({idleTime: 700, timeout: 120000});
    const originalReview = await assertReviewLabels();
    await audit('review');
    await tabTo('.da-review-action[aria-label="Edit your name"]'); await page.keyboard.press('Enter');
    await page.waitForNetworkIdle({idleTime: 700, timeout: 120000});
    assert.match(await page.$eval('#daquestion h1', e => e.innerText), /your name/);
    await next();
    assert.deepEqual(await assertReviewLabels(), originalReview, 'Review labels must survive repeated AJAX navigation');
    await assertIcons();
    const edit = await page.evaluate(() => {
      const e = [...document.querySelectorAll('.da-review-action')].find(e => atob(e.getAttribute('data-action')).includes('directive_choices'));
      e?.setAttribute('data-hcd-review', 'choices'); return !!e;
    });
    assert.ok(edit); await tabTo('[data-hcd-review=choices]'); await page.keyboard.press('Enter');
    await page.waitForNetworkIdle({idleTime: 700, timeout: 120000});
    await assertGroup(); await audit('choices-after-review');
    results.checks.push('Group semantics restored after AJAX review navigation');
    results.status = 'passed';
  } catch (error) {
    results.status = 'failed'; results.error = String(error);
    if (page) {
      results.failure_evidence = await page.evaluate(() => {
        const clone = document.querySelector('#daquestion').cloneNode(true);
        clone.querySelectorAll('code,input[type=hidden]').forEach(e => e.remove());
        return {text: clone.innerText || clone.textContent,
          error_elements: [...document.querySelectorAll('#daquestion [aria-invalid], #daquestion [id$="-error"], #daquestion .invalid-feedback')].map(e => ({
            tag: e.tagName, cls: e.className, text: e.innerText, invalid: e.getAttribute('aria-invalid'), visible: !!e.getClientRects().length}))};
      });
      await page.screenshot({path: path.join(out, 'failure.png'), fullPage: true});
    }
    throw error;
  } finally {
    fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(results, null, 2));
    await browser.close();
  }
  console.log(`Passed focused accessibility checks: ${results.screens.length} viewport scans`);
}()).catch(error => { console.error(error); process.exitCode = 1; });
