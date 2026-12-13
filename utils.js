function esc(s) {
  return s.replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
function initials(n) {
  return n
    .split(" ")
    .map(function (w) {
      return w[0];
    })
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

let timeoutToast;
function toast(t) {
  let e = document.getElementById("toast");
  e.textContent = t;
  e.classList.add("show");
  clearTimeout(timeoutToast);
  timeoutToast = setTimeout(function () {
    e.classList.remove("show");
  }, 1600);
}
