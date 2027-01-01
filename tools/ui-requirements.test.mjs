import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const access = read('src/app/features/membership/request-access.component.html');
const accessCode = read('src/app/features/membership/request-access.component.ts');
const accessCss = read('src/app/features/membership/request-access.component.scss');
const users = read('src/app/features/admin/users.component.html');
const usersCss = read('src/app/features/admin/users.component.scss');

test('payment integration backlog includes price, review time, and approval evidence', () => {
  const functions = read('functions/index.js');
  assert.match(functions, /Show the member price and expected review time/);
  assert.match(functions, /Show billing and payment verification details and require deliberate confirmation/);
});

test('access request groups fields and reports invalid inputs beside each required control', () => {
  for (const group of ['About you', 'Billing details', 'Service location']) assert.ok(access.includes(`<legend>${group}</legend>`));
  for (const id of ['name', 'email', 'billingName', 'billingAddressLine1', 'city', 'stateProvince', 'postalCode', 'country']) assert.ok(access.includes(`id=\"${id}\"`));
  assert.match(access, /\[class\.input-error\]="fieldError\('/);
  assert.match(accessCode, /ReactiveFormsModule/);
  assert.match(accessCode, /markAllAsTouched\(\)/);
  assert.match(access, /\[disabled\]="busy\(\)"/);
  assert.match(access, /value="trial"/);
  assert.match(access, /value="monthly"/);
  assert.match(accessCode, /monthlyPrice/);
  assert.match(accessCss, /@media\s*\(min-width:\s*601px\)[\s\S]*\.access-card\s*\{\s*width:\s*min\(80vw,\s*1120px\)/);
});

test('public legal notices contain the approved operator and no setup placeholders', () => {
  const legal = read('src/app/features/legal/legal-page.component.ts');
  assert.match(legal, /SA HUF/);
  assert.match(legal, /Aadhithyan B/);
  assert.match(legal, /Chennai - 600041/);
  assert.doesNotMatch(legal, /\[(?:FULL HUF|FULL LEGAL NAME|BUSINESS ADDRESS|NAME AND DESIGNATION)/);
});

test('membership review exposes request billing and activity details', () => {
  for (const label of ['Requested', 'Billing name', 'Billing address', 'Residence country', 'Service country', 'Customer ID', 'Account created', 'Last sign-in']) assert.ok(users.includes(`<b>${label}</b>`));
  assert.match(read('functions/membership-directory.js'), /billingAddress: customer\?\.billingAddress/);
});

test('account details keep diagnostics in a separate Technical info disclosure', () => {
  const disclosure = users.indexOf('<details class="technical-details"><summary>Technical info</summary>');
  assert.ok(disclosure > users.indexOf('<h4>Profile</h4>'));
  assert.ok(users.indexOf('<h4>Custom claims</h4>') > disclosure);
  assert.ok(users.indexOf('<h4>Account identifiers and tokens</h4>') > disclosure);
});

test('billing editors show actionable errors beside fields', () => {
  const pricing = read('src/app/features/admin/billing.component.html');
  const masters = read('src/app/features/admin/billing-masters.component.html');
  for (const id of ['fee-error', 'date-error']) assert.match(pricing, new RegExp(`id="${id}"[^>]*field-error`));
  for (const id of ['code-error', 'description-error']) assert.match(masters, new RegExp(`class="field-error" id="${id}"`));
  assert.match(pricing, /saveError\(\)/);
  assert.match(masters, /saveError\(\)/);
  assert.match(pricing, /\[formGroup\]="pricingForm"/);
  assert.match(masters, /\[formGroup\]="masterForm"/);
});

test('admin screens have one main heading and mobile cards retain labels', () => {
  assert.equal((read('src/app/features/admin/admin.component.html').match(/<main\b/g) || []).length, 1);
  assert.equal((users.match(/<main\b/g) || []).length, 0);
  for (const label of ['User', 'Role', 'Access', 'Account', 'Email verified', 'Created', 'Last sign-in', 'Actions']) assert.ok(users.includes(`data-label="${label}"`));
  assert.match(users, /subscriptionTier/);
  assert.match(usersCss, /content:attr\(data-label\)/);
});

test('trial users get a time-limited header indicator', () => {
  const layout = read('src/app/shared/components/authenticated-layout.component.html');
  const code = read('src/app/shared/components/authenticated-layout.component.ts');
  assert.match(layout, /Trial access/);
  assert.match(layout, /trialProgress\(user\)/);
  assert.match(code, /30/);
});

test('operational admin text has larger type while decoration stays compact', () => {
  assert.match(usersCss, /\.user-count[^\n]*font-size:13px/);
  for (const file of ['billing.component.scss', 'billing-masters.component.scss', 'invoice-test.component.scss']) {
    assert.match(read('src/app/features/admin/' + file), /font-size:13px/);
  }
});

test('signed-in catalogue uses the same bookshelf as the public home and retains recovery states', () => {
  const css = read('src/app/features/courses/catalogue.component.scss');
  const template = read('src/app/features/courses/catalogue.component.html');
  for (const rule of ['.catalogue-page{', 'app-course-shelf{', '.catalogue-feedback{']) {
    assert.ok(css.includes(rule), `Missing catalogue style: ${rule}`);
  }
  assert.match(template, /<app-course-shelf/);
  assert.match(template, /loadCourses\(true\)/);
  assert.match(read('src/app/features/public/public-home.component.html'), /<app-course-shelf/);
  assert.match(css, /@media\(max-width:767px\)/);
});

test('lesson refresh failures leave loading and expose retry', () => {
  const lesson = read('src/app/features/courses/lesson.component.ts');
  const template = read('src/app/features/courses/lesson.component.html');
  assert.match(lesson, /lessonError = ''/);
  assert.match(lesson, /error: \(\) =>/);
  assert.match(lesson, /retryLesson\(\)/);
  assert.match(template, /Try again/);
  assert.match(read('src/app/core/services/course.service.ts'), /courseData from '\.\.\/\.\.\/\.\.\/assets\/data\/courses\.json'/);
});

test('invoice test screen exposes isolated membership email tests', () => {
  const invoice = read('src/app/features/admin/invoice-test.component.html');
  const service = read('src/app/features/admin/admin-billing.service.ts');
  assert.match(invoice, /Test account-created email/);
  assert.match(invoice, /Test access-approved email/);
  assert.match(invoice, /do not create an account, change access, or write payment history/);
  assert.match(service, /sendMembershipEmailTest/);
});

test('authenticated mobile drawer closes when the document is clicked outside it', () => {
  const layout = read('src/app/shared/components/authenticated-layout.component.ts');
  assert.match(layout, /HostListener\('document:click'/);
  assert.match(layout, /!drawer\?\.contains\(target\) && !toggle\?\.contains\(target\)/);
  assert.match(layout, /mobileOpen = false/);
});

test('membership requests do not expose account-existence responses', () => {
  const backend = read('functions/index.js');
  const requestForm = read('src/app/features/membership/request-access.component.ts');
  assert.match(backend, /membership request suppressed for existing account/);
  assert.doesNotMatch(backend, /An account with this email already exists/);
  assert.doesNotMatch(requestForm, /already-exists/);
});
