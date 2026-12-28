// Newsletter sign-up: posts to the Google Form "EA Denmark Newsletter Signup".
// The site is static, so these browser checks are the only spam protection.
// Anything caught sees the normal success message, so bots don't learn why they failed.
(() => {
  const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc6V4o9vOMVLaLlCwn15SxRj-6_1pJQiSkM5wyE2MCCe1RA3g/formResponse';
  const NAME_ENTRY = 'entry.1067840490';
  const EMAIL_ENTRY = 'entry.977339127';
  const MIN_FILL_MS = 3000;
  const REPEAT_MS = 60000;
  const STORAGE_KEY = 'newsletter-last';

  const form = document.querySelector('[data-newsletter-form]');
  if (!form) return;

  const renderedAt = Date.now();
  const button = form.querySelector('button[type="submit"]');
  const status = form.parentElement.querySelector('.newsletter-status');

  // Kept in sessionStorage so a repeat after a page reload is caught too.
  // Storage can be blocked by browser settings; the form must still work then.
  const isRepeat = (email) => {
    try {
      const last = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      return !!last && last.email === email && Date.now() - last.at < REPEAT_MS;
    } catch {
      return false;
    }
  };
  const remember = (email) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ email, at: Date.now() }));
    } catch {}
  };

  const isSpamName = (name) => name.length > 60 || /http|:\/\/|graph\.org/i.test(name);

  const showSuccess = () => {
    form.classList.add('is-done');
    status.textContent = status.dataset.success;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = '';

    const name = form.elements.namedItem('name').value.trim();
    const email = form.elements.namedItem('email').value.trim();
    const decoy = form.elements.namedItem('website').value;
    const emailKey = email.toLowerCase();

    if (decoy || Date.now() - renderedAt < MIN_FILL_MS || isSpamName(name) || isRepeat(emailKey)) {
      showSuccess();
      return;
    }

    try {
      // Google Forms sends no CORS headers, so the response can't be read:
      // only a network failure shows up as an error.
      await fetch(FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({ [NAME_ENTRY]: name, [EMAIL_ENTRY]: email }),
      });
      remember(emailKey);
      showSuccess();
    } catch {
      status.textContent = status.dataset.error;
      button.disabled = false;
    }
  });

  // The button starts disabled so nothing can be submitted before this script runs.
  button.disabled = false;
})();
