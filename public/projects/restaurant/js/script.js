function updateCount() {
  const count = loadCart().reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("count").textContent = count;
}

products.forEach((p) => {
  const card = document.createElement("article");
  card.className = "item";
  card.innerHTML = `
    <div class="photo">
      <span style="font-size:14px">Put photo: ${p.image}</span>
      <img src="${p.image}" alt="${p.name}" onerror="this.remove()">
    </div>
    <div class="info">
      <h3>${p.name}</h3>
      <p>${p.text}</p>
      <strong>₱${p.price}</strong>
      <a class="button" href="order.html?item=${encodeURIComponent(p.name)}">Order Now</a>
    </div>`;
  document.querySelector(`[data-category="${p.category}"]`).appendChild(card);
});

// Nav highlight
const links = document.querySelectorAll('nav a[href^="#"]');
let clicked = false;
let timer;

function setActive(href) {
  links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === href));
}

function release(delay) {
  clearTimeout(timer);
  timer = setTimeout(() => (clicked = false), delay);
}

function highlight() {
  if (clicked) {
    release(150);
    return;
  }

  const line = document.querySelector(".navbar").offsetHeight + 60;
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 5;
  let current = "";

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (document.querySelector(href).getBoundingClientRect().top <= line) current = href;
  });

  setActive(atBottom ? "#contact" : current);
}

links.forEach((link) =>
  link.addEventListener("click", () => {
    clicked = true;
    setActive(link.getAttribute("href"));
    release(1200);
  })
);

window.addEventListener("scroll", highlight);
window.addEventListener("pageshow", () => {
  updateCount();
  highlight();
});