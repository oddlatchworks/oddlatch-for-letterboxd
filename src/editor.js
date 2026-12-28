// Adds formatting buttons and a preview to the boxes for reviews, comments, list descriptions and list notes.
(async () => {
  const NOTE = 'dialog textarea[name="note"]';
  const BOXES = `textarea#frm-review, textarea.reviewfield, textarea#frm-list-description, textarea.notes-field, textarea[name="comment"], ${NOTE}`;
  const ALLOWED = ['A', 'B', 'BLOCKQUOTE', 'EM', 'I', 'STRONG'];
  const make = OddlatchSettings.make;
  const editors = new Map();

  // Goes through the browser's own typing, so undo works and Letterboxd notices the change.
  function replace(box, from, to, text) {
    box.focus();
    box.setSelectionRange(from, to);
    if (document.execCommand('insertText', false, text)) return;
    box.setRangeText(text, from, to, 'end');
    box.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // The selected text without the spaces around it, which tags shouldn't include.
  function selection(box) {
    let { selectionStart: from, selectionEnd: to } = box;
    while (from < to && /\s/.test(box.value[from])) from++;
    while (to > from && /\s/.test(box.value[to - 1])) to--;
    return { from, to, text: box.value.slice(from, to) };
  }

  // Wraps the selected text in a tag, or takes the tag off if it is already there.
  function toggle(box, tag) {
    const { from, to, text } = selection(box);
    const open = `<${tag}>`;
    const close = `</${tag}>`;
    if (box.value.slice(0, from).endsWith(open) && box.value.startsWith(close, to)) {
      const start = from - open.length;
      if (text) replace(box, start, to + close.length, text);
      else {
        box.focus();
        box.setSelectionRange(start, to + close.length);
        document.execCommand('delete');
      }
      box.setSelectionRange(start, start + text.length);
    } else if (text.startsWith(open) && text.endsWith(close)) {
      const inside = text.slice(open.length, -close.length);
      replace(box, from, to, inside);
      box.setSelectionRange(from, from + inside.length);
    } else {
      replace(box, from, to, open + text + close);
      box.setSelectionRange(from + open.length, from + open.length + text.length);
    }
  }

  // A full web address, or nothing if it isn't one.
  function webAddress(text) {
    const typed = text.trim();
    if (!typed || /\s/.test(typed)) return '';
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(typed) ? typed : `https://${typed}`);
      return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : '';
    } catch {
      return '';
    }
  }

  // Rebuilds the text from only the tags Letterboxd allows. Nothing else is copied over.
  function render(text) {
    const page = new DOMParser().parseFromString(text, 'text/html');
    const copy = (from, into) => {
      for (const node of from.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) into.append(node.data);
        if (node.nodeType !== Node.ELEMENT_NODE || /^(SCRIPT|STYLE)$/.test(node.tagName)) continue;
        if (!ALLOWED.includes(node.tagName)) {
          copy(node, into);
          continue;
        }
        const element = document.createElement(node.tagName);
        if (node.tagName === 'A') {
          const address = webAddress(node.getAttribute('href') ?? '');
          if (address) Object.assign(element, { href: address, target: '_blank', rel: 'noopener noreferrer' });
        }
        copy(node, element);
        into.append(element);
      }
    };
    const result = document.createDocumentFragment();
    copy(page.body, result);
    // Quotes have their own spacing, so blank lines beside them would double it.
    for (const quote of result.querySelectorAll('blockquote')) {
      const { previousSibling: before, nextSibling: after } = quote;
      if (before?.nodeType === Node.TEXT_NODE) before.data = before.data.trimEnd();
      if (after?.nodeType === Node.TEXT_NODE) after.data = after.data.trimStart();
    }
    return result;
  }

  function add(box) {
    const bar = make('div', 'oddlatch-editor');
    const tools = make('div', 'oddlatch-editor-tools');
    tools.setAttribute('role', 'toolbar');
    tools.setAttribute('aria-label', 'Formatting');
    const mac = /mac/i.test(navigator.platform);
    const button = (into, text, name, key, action) => {
      const element = make('button', '', text);
      element.type = 'button';
      if (name) {
        element.title = key ? `${name} (${mac ? '⌘' : 'Ctrl+'}${key.toUpperCase()})` : name;
        element.setAttribute('aria-label', name);
      }
      // Keeps the text selected while a button is clicked.
      element.addEventListener('mousedown', (event) => event.preventDefault());
      element.addEventListener('click', action);
      into.append(element);
      return element;
    };

    const address = make('div', 'oddlatch-editor-link');
    address.hidden = true;
    const field = make('input', '');
    field.type = 'text';
    field.inputMode = 'url';
    field.placeholder = 'Paste a web address';
    field.setAttribute('aria-label', 'Web address');
    address.append(field);
    let target;
    function askForLink() {
      if (!address.hidden) return closeLink();
      target = selection(box);
      field.value = /^(https?:\/\/|www\.)/i.test(target.text) ? target.text : '';
      field.removeAttribute('aria-invalid');
      address.hidden = false;
      field.focus();
    }
    function closeLink() {
      address.hidden = true;
      box.focus();
      box.setSelectionRange(target.from, target.to);
    }
    function addLink() {
      const url = webAddress(field.value);
      if (!url) {
        field.setAttribute('aria-invalid', 'true');
        field.focus();
        return;
      }
      address.hidden = true;
      const open = `<a href="${url}">`;
      const text = target.text || field.value.trim();
      replace(box, target.from, target.to, `${open}${text}</a>`);
      box.setSelectionRange(target.from + open.length, target.from + open.length + text.length);
    }
    // Enter would otherwise save the form, and Escape would close the whole pop-up.
    field.addEventListener('keydown', (event) => {
      event.stopPropagation();
      if (event.key !== 'Enter' && event.key !== 'Escape') return;
      event.preventDefault();
      if (event.key === 'Enter') addLink();
      else closeLink();
    });
    field.addEventListener('input', () => field.removeAttribute('aria-invalid'));

    const formats = [
      button(tools, 'B', 'Bold', 'b', () => toggle(box, 'b')),
      button(tools, 'I', 'Italic', 'i', () => toggle(box, 'i')),
      button(tools, 'Link', 'Link', 'k', askForLink),
      button(tools, 'Quote', 'Quote', '', () => toggle(box, 'blockquote')),
    ];
    formats[0].classList.add('oddlatch-editor-bold');
    formats[1].classList.add('oddlatch-editor-italic');
    button(address, 'Add link', '', '', addLink);
    button(address, 'Cancel', '', '', closeLink);

    const preview = make('div', 'oddlatch-editor-preview');
    preview.hidden = true;
    preview.tabIndex = 0;
    preview.setAttribute('role', 'region');
    preview.setAttribute('aria-label', 'Preview');
    preview.classList.toggle('oddlatch-editor-light', box.matches(NOTE));
    const look = button(tools, 'Preview', '', '', () => showPreview(preview.hidden));
    look.classList.add('oddlatch-editor-look');
    look.setAttribute('aria-pressed', 'false');

    function showPreview(on) {
      if (on === !preview.hidden) return;
      if (on) {
        // Measured first, so the pop-up doesn't change size.
        preview.style.height = `${box.offsetHeight}px`;
        const empty = !box.value.trim();
        preview.replaceChildren(empty ? 'Nothing to preview yet.' : render(box.value.trim()));
        preview.classList.toggle('oddlatch-editor-empty', empty);
        address.hidden = true;
      }
      preview.hidden = !on;
      box.classList.toggle('oddlatch-editor-away', on);
      for (const format of formats) format.disabled = on;
      look.textContent = on ? 'Edit' : 'Preview';
      look.setAttribute('aria-pressed', String(on));
    }
    // Goes back to writing once the pop-up closes, so the next one never opens on an old preview.
    const closing = new ResizeObserver(() => {
      if (!preview.hidden && !preview.offsetParent) showPreview(false);
    });
    closing.observe(preview);

    const shortcut = (event) => {
      if (!(mac ? event.metaKey : event.ctrlKey) || event.altKey || event.shiftKey) return;
      const index = ['b', 'i', 'k'].indexOf(event.key.toLowerCase());
      if (index < 0) return;
      event.preventDefault();
      formats[index].click();
    };
    box.addEventListener('keydown', shortcut);
    // Posting a comment empties its box and keeps it on the page, so an old preview would stay.
    const { form } = box;
    const posted = () => showPreview(false);
    form?.addEventListener('submit', posted);

    bar.append(tools, address);
    box.before(bar);
    box.after(preview);
    editors.set(box, {
      bar,
      remove() {
        showPreview(false);
        closing.disconnect();
        box.removeEventListener('keydown', shortcut);
        form?.removeEventListener('submit', posted);
        bar.remove();
        preview.remove();
      },
    });
  }

  let on = false;
  // Letterboxd finishes building the list page after it loads. Anything added before that could be
  // thrown away, so this waits for it, but not for more than a few seconds.
  const seen = new WeakMap();
  let timer = 0;
  function ready(box) {
    const form = box.closest('.list-editor form');
    if (!form || form.classList.contains('-initial-hydration-complete')) return true;
    if (!seen.has(form)) seen.set(form, Date.now());
    if (Date.now() - seen.get(form) > 4000) return true;
    clearTimeout(timer);
    timer = setTimeout(check, 250);
    return false;
  }

  // Pop-ups only put their box on the page while they are open, so this checks as things change.
  function check() {
    for (const [box, editor] of editors) {
      if (on && box.isConnected && editor.bar.nextSibling === box) continue;
      editor.remove();
      editors.delete(box);
    }
    if (!on) return;
    for (const box of document.querySelectorAll(BOXES)) if (!editors.has(box) && ready(box)) add(box);
  }
  const page = new MutationObserver(check);

  function apply({ textToolbar }) {
    on = textToolbar;
    page.disconnect();
    check();
    if (on) page.observe(document.body, { childList: true, subtree: true });
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not add the text toolbar:', error));
