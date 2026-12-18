// SteadyQA E2E suite — Voiceless (https://voiceless.in)
// Non-destructive: every request other than GET/HEAD/OPTIONS is blocked inside the browser,
// so the suite never creates accounts, leads, bookings or analytics events in production.
import { test, expect, type Page, type BrowserContext } from '@playwright/test';

type RouteCheck = { path: string; status?: number; titleIncludes?: string; jsonTrue?: string };
type AppConfig = {
  name: string;
  auth:
    | { kind: 'modal'; open: string; scope: string; signupTab: string }
    | { kind: 'pages'; login: string; signup: string; forgot: string; homeSignIn: string };
  booking: boolean;
  routes: RouteCheck[];
  admin: string[];
  // Hosts that cannot send custom HTTP response headers (e.g. GitHub Pages). Missing headers are annotated, not failed.
  headerPlatformLimitation?: string;
};

const APP: AppConfig = {
  "name": "Voiceless",
  "auth": {
    "kind": "modal",
    "open": "#vlBtnOpenAuth",
    "scope": "#vlAuthModal",
    "signupTab": "#vlAuthModal [data-vltab=\"signup\"]"
  },
  "booking": true,
  "headerPlatformLimitation": "GitHub Pages",
  "routes": [
    {
      "path": "/terms",
      "titleIncludes": "Terms"
    },
    {
      "path": "/terms/"
    },
    {
      "path": "/privacy"
    },
    {
      "path": "/privacy/"
    },
    {
      "path": "/rti",
      "titleIncludes": "RTI"
    },
    {
      "path": "/rti/"
    },
    {
      "path": "/waitlist.html"
    },
    {
      "path": "/check/"
    }
  ],
  "admin": [
    "https://intake.assistarmy.in/api/v1/voiceless/admin/overview"
  ]
};

const REQUIRED_HEADERS = ['content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy'];

async function blockWrites(context: BrowserContext, blocked: string[]) {
  await context.route('**/*', (route) => {
    const m = route.request().method();
    if (m === 'GET' || m === 'HEAD' || m === 'OPTIONS') return route.continue();
    blocked.push(`${m} ${route.request().url()}`);
    return route.abort('blockedbyclient');
  });
}

function watchErrors(page: Page) {
  const errors = { console: [] as string[], page: [] as string[], csp: [] as string[] };
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const t = msg.text();
    if (/ERR_BLOCKED_BY_CLIENT/i.test(t)) return; // our own read-only guard
    if (/content security policy|refused to (load|execute|connect|apply|frame)/i.test(t)) errors.csp.push(t);
    else errors.console.push(t);
  });
  page.on('pageerror', (e) => errors.page.push(e.message));
  return errors;
}

async function cspViolations(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as any).__steadyqaCsp || []);
}

async function anyVisible(page: Page, selector: string): Promise<boolean> {
  const loc = page.locator(selector);
  const n = await loc.count();
  for (let i = 0; i < n; i++) if (await loc.nth(i).isVisible()) return true;
  return false;
}

async function overflow(page: Page) {
  return page.evaluate(() => ({
    scrollWidth: Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0),
    innerWidth: window.innerWidth,
  }));
}

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    (window as any).__steadyqaCsp = [];
    document.addEventListener('securitypolicyviolation', (e) =>
      (window as any).__steadyqaCsp.push(`${e.effectiveDirective || e.violatedDirective} ${e.blockedURI}`),
    );
  });
});

test.describe(`${APP.name} — HTTP, headers and routes`, () => {
  test('GET / and HEAD / return 200', async ({ request }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1280', 'HTTP checks run once');
    const t0 = Date.now();
    const get = await request.get('/');
    testInfo.annotations.push({ type: 'GET / latency', description: `${Date.now() - t0} ms` });
    expect(get.status(), 'GET / status').toBe(200);
    const head = await request.head('/');
    expect(head.status(), 'HEAD / status').toBe(200);
  });

  test('security headers are present', async ({ request }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1280', 'Header checks run once');
    const res = await request.get('/');
    const headers = res.headers();
    const html = await res.text();
    const missing = REQUIRED_HEADERS.filter((h) => !headers[h]);
    if (APP.headerPlatformLimitation) {
      for (const h of missing) {
        const meta =
          (h === 'content-security-policy' && /<meta[^>]+http-equiv=["']Content-Security-Policy["']/i.test(html)) ||
          (h === 'referrer-policy' && /<meta[^>]+name=["']referrer["']/i.test(html));
        testInfo.annotations.push({
          type: 'known platform limitation',
          description: `${h} HTTP header not sent (${APP.headerPlatformLimitation} cannot set custom headers)${meta ? '; delivered via <meta> tag' : ''}`,
        });
      }
      return;
    }
    expect(missing, `missing security headers: ${missing.join(', ')}`).toEqual([]);
  });

  for (const r of APP.routes) {
    test(`route ${r.path} is healthy`, async ({ request }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop-1280', 'Route checks run once');
      const res = await request.get(r.path);
      expect(res.status(), `${r.path} status`).toBe(r.status ?? 200);
      if (r.titleIncludes) {
        const title = ((await res.text()).match(/<title>([^<]*)/i) || [])[1] || '';
        expect(title.toLowerCase()).toContain(r.titleIncludes.toLowerCase());
      }
      if (r.jsonTrue) {
        const json = await res.json();
        expect(json[r.jsonTrue], `${r.path} ${r.jsonTrue}`).toBe(true);
      }
    });
  }

  for (const url of APP.admin) {
    test(`admin API rejects anonymous access: ${url}`, async ({ request }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop-1280', 'Admin checks run once');
      const res = await request.get(url);
      expect([401, 403], `${url} returned ${res.status()}`).toContain(res.status());
    });
  }
});

test.describe(`${APP.name} — browser health`, () => {
  test('home loads with zero console errors, page errors, CSP violations and horizontal overflow', async ({ page, context }, testInfo) => {
    const blocked: string[] = [];
    await blockWrites(context, blocked);
    const errors = watchErrors(page);
    const res = await page.goto('/', { waitUntil: 'load' });
    expect(res?.status(), 'home status').toBe(200);
    await page.waitForTimeout(3000);
    const nav = await page.evaluate(() => {
      const n = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      return n ? { ttfb: Math.round(n.responseStart - n.requestStart), load: Math.round(n.loadEventEnd) } : null;
    });
    if (nav) testInfo.annotations.push({ type: 'timing', description: `TTFB ${nav.ttfb} ms, load ${nav.load} ms` });

    const csp = [...errors.csp, ...(await cspViolations(page))];
    expect(errors.console, 'console errors').toEqual([]);
    expect(errors.page, 'uncaught page errors').toEqual([]);
    expect(csp, 'CSP violations').toEqual([]);
    const o = await overflow(page);
    expect(o.scrollWidth, `horizontal overflow: scrollWidth ${o.scrollWidth} > innerWidth ${o.innerWidth}`).toBeLessThanOrEqual(o.innerWidth);
    if (APP.booking) {
      expect(await page.locator('[data-book-meeting]').count(), 'meeting booking CTA').toBeGreaterThan(0);
    }
  });
});

test.describe(`${APP.name} — auth UX (read-only)`, () => {
  test('Sign In, Create Account, Google Sign-In and Forgot Password are present', async ({ page, context }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-1440', 'Auth UX runs on desktop-1280 and mobile-390');
    const blocked: string[] = [];
    await blockWrites(context, blocked);
    const errors = watchErrors(page);
    const a = APP.auth;

    if (a.kind === 'pages') {
      await page.goto('/', { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      expect(await anyVisible(page, a.homeSignIn), 'Sign In entry on home').toBe(true);

      await page.goto(a.login, { waitUntil: 'load' });
      await page.waitForTimeout(2500);
      expect(await anyVisible(page, 'input[type="email"], input[name="email"], #email'), 'email field').toBe(true);
      expect(await anyVisible(page, 'input[type="password"]'), 'password field').toBe(true);
      expect(await anyVisible(page, 'button[aria-label*="password" i], button:has-text("Show password")'), 'show/hide password').toBe(true);
      expect(await anyVisible(page, 'button:has-text("Google"), .aux-g-btn, iframe[src*="accounts.google.com/gsi"]'), 'Google Sign-In').toBe(true);
      expect(await anyVisible(page, 'a[href*="forgot"], button:has-text("Forgot password")'), 'Forgot Password link').toBe(true);
      expect(await anyVisible(page, 'a[href*="signup"], a:has-text("Create an account")'), 'Create Account link').toBe(true);
      let o = await overflow(page);
      expect(o.scrollWidth).toBeLessThanOrEqual(o.innerWidth);

      await page.goto(a.signup, { waitUntil: 'load' });
      await page.waitForTimeout(2500);
      expect(await anyVisible(page, 'input[type="password"]'), 'signup password field').toBe(true);
      expect(await anyVisible(page, 'button:has-text("Google"), .aux-g-btn'), 'Google sign-up').toBe(true);

      const fr = await page.goto(a.forgot, { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      expect(fr?.status(), 'forgot password page status').toBe(200);
      expect(await anyVisible(page, 'input[type="email"], input[name="email"], #email'), 'forgot password email field').toBe(true);
    } else {
      await page.goto('/', { waitUntil: 'load' });
      await page.waitForTimeout(2000);
      expect(await anyVisible(page, a.open), 'Sign In button').toBe(true);
      await page.locator(a.open).first().click();
      await page.waitForTimeout(2500);
      expect(await anyVisible(page, a.scope), 'auth modal').toBe(true);
      expect(await anyVisible(page, `${a.scope} input[type="password"]`), 'password field').toBe(true);
      expect(await anyVisible(page, `${a.scope} .aux-eye, ${a.scope} button[aria-label*="password" i]`), 'show/hide password').toBe(true);
      expect(await anyVisible(page, `${a.scope} .aux-main-forgot, ${a.scope} :text("Forgot password")`), 'Forgot Password link').toBe(true);
      expect(
        await anyVisible(page, `${a.scope} .aux-g-btn, ${a.scope} button:has-text("Google"), ${a.scope} iframe[src*="accounts.google.com/gsi"]`),
        'Google Sign-In',
      ).toBe(true);

      expect(await anyVisible(page, a.signupTab), 'Create Account tab').toBe(true);
      await page.locator(a.signupTab).first().click();
      await page.waitForTimeout(800);
      expect(await anyVisible(page, `${a.scope} input[type="password"]`), 'Create Account form').toBe(true);

      const loginTab = `${a.scope} [data-sqtab="login"], ${a.scope} [data-tab="login"], ${a.scope} [data-vltab="login"], ${a.scope} #authTabLogin`;
      if (await anyVisible(page, loginTab)) {
        await page.locator(loginTab).first().click();
        await page.waitForTimeout(400);
      }
      await page.locator(`${a.scope} .aux-main-forgot`).first().click();
      await page.waitForTimeout(800);
      expect(await anyVisible(page, '.aux-forgot-form, .aux-forgot'), 'Forgot Password panel (opened, not submitted)').toBe(true);

      const o = await overflow(page);
      expect(o.scrollWidth, 'horizontal overflow with auth modal open').toBeLessThanOrEqual(o.innerWidth);
    }

    const csp = [...errors.csp, ...(await cspViolations(page))];
    expect(errors.console, 'console errors during auth UX').toEqual([]);
    expect(errors.page, 'page errors during auth UX').toEqual([]);
    expect(csp, 'CSP violations during auth UX').toEqual([]);
  });
});
