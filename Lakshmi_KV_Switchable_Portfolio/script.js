// Each HTML file includes the other view so switching works offline.
const initialView = document.body.dataset.view;
const main = document.querySelector('main');
const footer = document.querySelector('footer');
const navigation = document.querySelector('.view-switch');
const pages = {};
pages[initialView] = main.innerHTML;
const alternate = document.querySelector('template');
pages[alternate.dataset.view] = alternate.innerHTML;

function currentView() {
  const name = location.hash.slice(1);
  return Object.hasOwn(pages, name) ? name : initialView;
}

function showView() {
  const view = currentView();
  const label = view === 'resume' ? 'Résumé' : 'Bio-data';
  if (document.body.dataset.view !== view) {
    main.innerHTML = pages[view];
    main.style.setProperty('--enter', view === 'resume' ? '-14px' : '14px');
    main.classList.remove('entering');
    void main.offsetWidth;
    main.classList.add('entering');
    window.scrollTo(0, 0);
  }
  document.body.dataset.view = view;
  document.title = 'Lakshmi KV | ' + label;
  for (const link of navigation.querySelectorAll('a')) {
    if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  footer.querySelector('span').textContent = 'Lakshmi KV · ' + label;
  footer.querySelector('button').textContent = 'Print ' + label.toLowerCase();
}

for (const link of navigation.querySelectorAll('a')) {
  link.href = '#' + link.dataset.view;
}
navigation.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const view = event.key === 'ArrowLeft' ? 'resume' : 'biodata';
  const link = navigation.querySelector('[data-view="' + view + '"]');
  link.focus();
  link.click();
});
window.addEventListener('hashchange', showView);
const printButton = footer.querySelector('button');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());
showView();
