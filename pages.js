const pages = new Map(); // name -> { el, render }
const pageStack = [];    // 열린 페이지 이름들

function addPage(name, el, render) {
  pages.set(name, { el, render });
}

function pushPage(name, params) {
  const p = pages.get(name);
  if (!p) return console.warn("Unregistered Page:", name);
  if (pageStack.includes(name)) return; // 중복 열기 방지

  pageStack.push(name);
  p.el.style.zIndex = 100 + pageStack.length;

  setTimeout(function () {
    if (!pageStack.includes(name)) return; // 그 사이 닫혔으면 열지 않음
    document.body.appendChild(p.el);
    if (p.render) p.render(params);
  }, 100);
}

function popPage() {
  const name = pageStack.pop();
  if (name) pages.get(name).el.remove();
}

function closePage(name) {
  const i = pageStack.indexOf(name);
  if (i === -1) return;
  pageStack.splice(i, 1);
  pages.get(name).el.remove();
}