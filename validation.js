/* =========================================================
   Shared Email Syntax, DNS MX Domain & Field Validation
   ========================================================= */
(function (global) {
  const DISPOSABLE_DOMAINS = new Set([
    'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
    'tempmail.com', 'temp-mail.org', '10minutemail.com', '10minutemail.net',
    'yopmail.com', 'yopmail.net', 'throwawaymail.com', 'trashmail.com',
    'fakeinbox.com', 'sharklasers.com', 'dispostable.com', 'getnada.com',
    'maildrop.cc', 'mintemail.com', 'moakt.com', 'emailondeck.com',
    'example.com', 'example.org', 'example.net', 'test.com', 'invalid.com'
  ]);

  const DOMAIN_TYPOS = {
    'gmial.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gnail.com': 'gmail.com',
    'gmail.co': 'gmail.com',
    'gmail.con': 'gmail.com',
    'yaho.com': 'yahoo.com',
    'yahoo.co': 'yahoo.com',
    'yahoo.con': 'yahoo.com',
    'hotmial.com': 'hotmail.com',
    'hotmal.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
    'outllok.com': 'outlook.com',
    'icloud.co': 'icloud.com'
  };

  const mxCache = new Map();

  function validateEmailSyntax(raw) {
    const email = String(raw || '').trim().toLowerCase();
    if (!email) {
      return { ok: false, error: 'Please enter your email address.' };
    }
    if (/\s/.test(email)) {
      return { ok: false, error: 'Email address cannot contain spaces.' };
    }

    const parts = email.split('@');
    if (parts.length !== 2) {
      return { ok: false, error: 'Email must contain a single "@" symbol.' };
    }

    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
      return { ok: false, error: 'Please check the username part before "@".' };
    }
    if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) {
      return { ok: false, error: 'Email contains invalid characters before "@".' };
    }

    if (!domain || domain.length > 255 || domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
      return { ok: false, error: 'Please enter a valid email domain.' };
    }

    const labels = domain.split('.');
    if (labels.length < 2) {
      return { ok: false, error: 'Email domain must include a top-level extension (like .com).' };
    }

    const tld = labels[labels.length - 1];
    if (!/^[a-z]{2,24}$/i.test(tld)) {
      return { ok: false, error: `Invalid domain extension ".${tld}".` };
    }

    if (labels.some((lbl) => !lbl || lbl.length > 63 || lbl.startsWith('-') || lbl.endsWith('-') || !/^[a-z0-9-]+$/i.test(lbl))) {
      return { ok: false, error: 'Email domain format is invalid.' };
    }

    if (DOMAIN_TYPOS[domain]) {
      return { ok: false, error: `Did you mean ${local}@${DOMAIN_TYPOS[domain]}?` };
    }

    if (DISPOSABLE_DOMAINS.has(domain)) {
      return { ok: false, error: 'Disposable or placeholder email domains are not allowed.' };
    }

    return { ok: true, email, domain };
  }

  async function verifyDomainMx(domain) {
    if (mxCache.has(domain)) return mxCache.get(domain);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);

      const mxRes = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`, {
        headers: { Accept: 'application/dns-json' },
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (!mxRes.ok) {
        return { ok: true, checked: false };
      }

      const mxData = await mxRes.json();
      // Status 3 = NXDOMAIN (domain does not exist)
      if (mxData.Status === 3) {
        const res = { ok: false, checked: true, error: `Domain "${domain}" does not exist.` };
        mxCache.set(domain, res);
        return res;
      }

      const hasMx = Array.isArray(mxData.Answer) && mxData.Answer.some((a) => a.type === 15 && a.data && !String(a.data).trim().endsWith(' .'));
      if (hasMx) {
        const res = { ok: true, checked: true };
        mxCache.set(domain, res);
        return res;
      }

      // Fallback: check A record (some domains receive mail on A record)
      const aRes = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=A`, {
        headers: { Accept: 'application/dns-json' }
      });
      if (aRes.ok) {
        const aData = await aRes.json();
        const hasA = Array.isArray(aData.Answer) && aData.Answer.some((a) => a.type === 1);
        const res = hasA
          ? { ok: true, checked: true }
          : { ok: false, checked: true, error: `Domain "${domain}" does not appear to accept emails (no MX record found).` };
        mxCache.set(domain, res);
        return res;
      }

      return { ok: true, checked: false };
    } catch (e) {
      // Fail open if DNS-over-HTTPS is blocked by firewall/offline
      return { ok: true, checked: false };
    }
  }

  async function validateEmailFull(raw) {
    const syntax = validateEmailSyntax(raw);
    if (!syntax.ok) return syntax;

    const dns = await verifyDomainMx(syntax.domain);
    if (!dns.ok) return dns;

    return { ok: true, email: syntax.email, domain: syntax.domain, dnsChecked: dns.checked };
  }

  function attachLiveEmailValidation(inputEl, hintEl) {
    if (!inputEl || !hintEl) return;
    let timer = null;
    let seq = 0;

    function setState(state, text) {
      inputEl.classList.remove('field-valid', 'field-invalid');
      hintEl.classList.remove('is-ok', 'is-error');
      hintEl.textContent = text || '';
      if (state === 'ok') {
        inputEl.classList.add('field-valid');
        hintEl.classList.add('is-ok');
      } else if (state === 'error') {
        inputEl.classList.add('field-invalid');
        hintEl.classList.add('is-error');
      }
    }

    inputEl.addEventListener('blur', async () => {
      const val = inputEl.value.trim();
      if (!val) {
        setState('', '');
        return;
      }
      const mySeq = ++seq;
      const syntax = validateEmailSyntax(val);
      if (!syntax.ok) {
        setState('error', syntax.error);
        return;
      }
      setState('', `Verifying domain ${syntax.domain}...`);
      const dns = await verifyDomainMx(syntax.domain);
      if (mySeq !== seq) return;
      if (!dns.ok) {
        setState('error', dns.error);
      } else {
        setState('ok', dns.checked ? `✓ Verified email domain (${syntax.domain})` : '✓ Valid email syntax');
      }
    });

    inputEl.addEventListener('input', () => {
      clearTimeout(timer);
      if (!inputEl.value.trim()) {
        setState('', '');
        return;
      }
      timer = setTimeout(() => {
        const syntax = validateEmailSyntax(inputEl.value);
        if (!syntax.ok) {
          setState('error', syntax.error);
        } else {
          setState('', '');
        }
      }, 450);
    });
  }

  function getCaptchaToken(form) {
    const field = form.querySelector('textarea[name="h-captcha-response"], input[name="h-captcha-response"]');
    return field ? field.value.trim() : '';
  }

  function resetCaptcha() {
    if (global.hcaptcha && typeof global.hcaptcha.reset === 'function') {
      try {
        global.hcaptcha.reset();
      } catch (e) {}
    }
  }

  global.FormGuard = {
    validateEmailSyntax,
    verifyDomainMx,
    validateEmailFull,
    attachLiveEmailValidation,
    getCaptchaToken,
    resetCaptcha
  };
})(window);
