/**
 * Progressive enhancement for every form marked [data-cform] (contact and speculative application).
 * While the Web3Forms access key is still the placeholder, nothing is sent: the form says it is being set up.
 */
export function enhanceForms() {
  document.querySelectorAll<HTMLFormElement>('[data-cform]').forEach((form) => {
    if (form.dataset.enhanced) return;
    form.dataset.enhanced = 'true';
    const status = form.querySelector<HTMLElement>('[data-cform-status]')!;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const key = (form.elements.namedItem('access_key') as HTMLInputElement).value;
      if (key.includes('PLACEHOLDER')) { status.textContent = form.dataset.msgNotready!; return; }
      status.textContent = form.dataset.msgSending!;
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const json = await res.json();
        status.textContent = json.success ? form.dataset.msgOk! : form.dataset.msgFail!;
        if (json.success) form.reset();
      } catch { status.textContent = form.dataset.msgFail!; }
    });
  });
}
