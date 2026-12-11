/* Mobile enhancement only. The server-rendered form remains usable if this file fails. */
(() => {
  const hero = document.querySelector('.hero--home');
  if (hero) {
    const chrome = [...document.querySelectorAll('.topbar,.hdr')];
    const sizeHero = () => hero.style.setProperty('--home-chrome-height', `${chrome.reduce((height, element) => height + element.getBoundingClientRect().height, 0)}px`);
    sizeHero();
    if (typeof ResizeObserver !== 'undefined') chrome.forEach((element) => new ResizeObserver(sizeHero).observe(element));
  }
  const forms = [...document.querySelectorAll('form[data-mobile-quote]')];
  if (!forms.length || typeof HTMLDialogElement === 'undefined') return;
  const mobile = matchMedia('(max-width: 760px)');
  let active = null;
  const entries = forms.map((form) => {
    const entry = document.createElement('div');
    entry.className = 'qw-entry';
    entry.hidden = true;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--green btn--lg';
    button.textContent = 'Get My Free Quote';
    entry.append(button);
    form.before(entry);
    button.addEventListener('click', () => open(form, button));
    return { form, entry };
  });

  function open(form, opener, plan) {
    if (!mobile.matches || active) return;
    const select = form.elements.namedItem('plan');
    if (plan) {
      const option = [...select.options].find((o) => o.value.startsWith(plan));
      if (option) select.value = option.value;
    }
    const children = [...form.childNodes], marker = document.createComment('quote-form-position');
    const original = { noValidate: form.noValidate, submit: form.querySelector('[type=submit]').innerHTML };
    form.before(marker);
    const dialog = document.createElement('dialog');
    dialog.className = 'quote-wizard';
    dialog.setAttribute('aria-label', 'Your free turf cleaning quote');
    document.body.append(dialog);
    dialog.append(form);
    form.hidden = false;
    form.noValidate = true;
    form.classList.add('is-quote-wizard');

    const head = document.createElement('div');
    head.className = 'qw-head';
    head.innerHTML = '<div><strong>Your free quote</strong><span class="qw-count" aria-live="polite"></span></div><button class="qw-close" type="button" aria-label="Close quote form">×</button><div class="qw-progress" aria-hidden="true"><span></span></div>';
    const body = document.createElement('div');
    body.className = 'qw-body';
    const definitions = [
      { title: 'What does your turf need?', names: ['plan'], hint: 'Choose one. Brian can help you decide.' },
      { title: 'Where is the turf?', names: ['zip'], hint: 'Your ZIP code helps us check the service area.' },
      { title: 'What’s your name?', names: ['name'], hint: 'So Brian knows who to ask for.' },
      { title: 'How can Brian reach you?', names: ['phone', 'email'], hint: 'A phone number is all we need. Email is optional.' },
      { title: 'Anything else?', names: ['message'], hint: 'Optional: size, pets or problem spots.' },
    ];
    const fields = definitions.map((d) => d.names.map((name) => form.elements.namedItem(name).closest('.field')));
    const steps = definitions.map((d, index) => {
      const step = document.createElement('section');
      step.className = 'qw-step';
      step.dataset.quoteStep = String(index + 1);
      const title = document.createElement('h2');
      title.tabIndex = -1;
      title.textContent = d.title;
      const hint = document.createElement('p');
      hint.className = 'qw-hint';
      hint.textContent = d.hint;
      step.append(title, hint);
      if (index === 0) {
        const choices = document.createElement('div');
        choices.className = 'qw-choices';
        choices.setAttribute('role', 'group');
        choices.setAttribute('aria-label', d.title);
        choices.append(form.querySelector('[data-quote-options]').content.cloneNode(true));
        step.append(choices);
        fields[0][0].hidden = true;
        choices.querySelectorAll('[data-quote-plan]').forEach((choice) => {
          choice.setAttribute('aria-pressed', String(choice.dataset.quotePlan === select.value));
          choice.addEventListener('click', () => {
            select.value = choice.dataset.quotePlan;
            go(1);
          });
        });
        const preset = document.createElement('p');
        preset.className = 'qw-preset';
        if (![...choices.children].some((c) => c.dataset.quotePlan === select.value)) preset.textContent = `Selected: ${select.value}`;
        step.append(preset);
      }
      step.append(...fields[index]);
      body.append(step);
      return step;
    });
    const footer = document.createElement('div');
    footer.className = 'qw-footer';
    const fine = form.querySelector('.form__fine'), error = form.querySelector('.form__msg--err');
    const nav = document.createElement('div');
    nav.className = 'qw-nav';
    const back = document.createElement('button'), next = document.createElement('button');
    back.type = next.type = 'button';
    back.className = 'btn btn--ghost';
    next.className = 'btn btn--green';
    back.textContent = 'Back';
    next.textContent = 'Next →';
    const submit = form.querySelector('[type=submit]');
    submit.textContent = 'Send my request';
    nav.append(back, next, submit);
    footer.append(error, fine, nav);
    const success = document.createElement('div');
    success.className = 'qw-success';
    success.hidden = true;
    success.tabIndex = -1;
    const successTitle = document.createElement('h2');
    successTitle.textContent = 'You’re all set.';
    const ok = form.querySelector('.form__msg--ok');
    const done = document.createElement('button');
    done.className = 'btn btn--green';
    done.type = 'button';
    done.textContent = 'Done';
    const call = document.createElement('a');
    call.href = form.dataset.phone;
    call.className = 'btn btn--ghost';
    call.textContent = 'Call Brian';
    success.append(successTitle, ok, call, done);
    form.append(head, body, footer, success);
    let current = 0;

    function go(index, focus = true) {
      current = index;
      steps.forEach((step, i) => { step.hidden = i !== current; });
      head.querySelector('.qw-count').textContent = `Step ${current + 1} of ${steps.length}`;
      head.style.setProperty('--progress', `${(current + 1) / steps.length * 100}%`);
      back.hidden = current === 0;
      next.hidden = current === steps.length - 1;
      submit.hidden = current !== steps.length - 1;
      fine.hidden = current !== steps.length - 1;
      error.hidden = true;
      body.scrollTop = 0;
      body.querySelectorAll('[data-quote-plan]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.quotePlan === select.value)));
      if (focus) steps[current].querySelector('h2').focus({ preventScroll: true });
    }
    function valid(index) {
      const controls = fields[index].flatMap((field) => [...field.querySelectorAll('input,select,textarea')]);
      const invalid = controls.find((control) => !control.checkValidity());
      if (!invalid) return true;
      go(index, false);
      invalid.reportValidity();
      return false;
    }
    const captureSubmit = (event) => {
      if (current !== steps.length - 1) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (valid(current)) go(current + 1);
      } else if (!definitions.every((_, i) => valid(i))) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    const sent = () => {
      body.hidden = footer.hidden = true;
      head.querySelector('.qw-count').textContent = 'Request sent';
      head.style.setProperty('--progress', '100%');
      success.hidden = false;
      ok.hidden = false;
      success.focus({ preventScroll: true });
    };
    const viewport = () => {
      dialog.style.setProperty('--quote-height', `${window.visualViewport?.height || innerHeight}px`);
      dialog.style.setProperty('--quote-top', `${window.visualViewport?.offsetTop || 0}px`);
    };
    const close = (navigate = true) => {
      dialog.close();
      form.replaceChildren(...children);
      fields.flat().forEach((field) => { field.hidden = false; });
      fine.hidden = false;
      ok.hidden = error.hidden = true;
      submit.hidden = false;
      submit.innerHTML = original.submit;
      form.noValidate = original.noValidate;
      form.classList.remove('is-quote-wizard');
      marker.replaceWith(form);
      dialog.remove();
      form.removeEventListener('submit', captureSubmit, true);
      form.removeEventListener('quote:sent', sent);
      window.visualViewport?.removeEventListener('resize', viewport);
      window.visualViewport?.removeEventListener('scroll', viewport);
      document.documentElement.classList.remove('quote-open');
      active = null;
      sync();
      if (navigate && location.pathname === '/quote/') location.assign('/');
      else opener?.focus({ preventScroll: true });
    };
    back.addEventListener('click', () => go(current - 1));
    next.addEventListener('click', () => { if (valid(current)) go(current + 1); });
    head.querySelector('.qw-close').addEventListener('click', () => close());
    done.addEventListener('click', () => close());
    dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
    form.addEventListener('submit', captureSubmit, true);
    form.addEventListener('quote:sent', sent);
    window.visualViewport?.addEventListener('resize', viewport);
    window.visualViewport?.addEventListener('scroll', viewport);
    active = { close };
    document.documentElement.classList.add('quote-open');
    viewport();
    dialog.showModal();
    go(0);
  }

  function sync() {
    if (!mobile.matches && active) active.close(false);
    entries.forEach(({ form, entry }) => {
      if (!form.classList.contains('is-quote-wizard')) form.hidden = mobile.matches;
      entry.hidden = !mobile.matches;
    });
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || !mobile.matches || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !(url.pathname === '/quote/' || url.pathname === location.pathname && url.hash === '#quote')) return;
    event.preventDefault();
    open(forms[0], link, url.searchParams.get('plan'));
  });
  mobile.addEventListener('change', sync);
  sync();
  if (mobile.matches && location.pathname === '/quote/') open(forms[0], null, new URLSearchParams(location.search).get('plan'));
})();
