// English is the static default. Translate only labels, leaving the board and controls in place.
(() => {
  const selector = document.querySelector('.languages');
  const buttons = selector.querySelectorAll('button');
  const labels = Array.from(document.querySelectorAll('[data-zh]'), element => ({
    element, en: element.textContent, zh: element.dataset.zh
  }));
  const attributes = [];
  for (const name of ['aria-label', 'title', 'label', 'content', 'href']) {
    for (const element of document.querySelectorAll(`[data-zh-${name}]`)) {
      attributes.push({
        element, name, en: element.getAttribute(name), zh: element.getAttribute(`data-zh-${name}`)
      });
    }
  }

  function render(language) {
    const lang = language === 'zh' ? 'zh-CN' : 'en';
    if (document.documentElement.lang === lang) return;
    document.documentElement.lang = lang;
    for (const label of labels) label.element.textContent = label[language];
    for (const attr of attributes) attr.element.setAttribute(attr.name, attr[language]);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.lang === lang));
  }

  function readLanguage() {
    const language = new URL(location.href).searchParams.get('lang');
    render(language === 'zh' || language === 'zh-CN' ? 'zh' : 'en');
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (button.lang === 'zh-CN') url.searchParams.set('lang', 'zh');
      else url.searchParams.delete('lang');
      history.replaceState(history.state, '', url);
      readLanguage();
    });
  }
  window.addEventListener('popstate', readLanguage);
  readLanguage();
  selector.hidden = false;
})();
