const rupees = n => "₹" + n.toLocaleString("en-US");
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);

// Colour rooms
$$("[data-room]").forEach(b => b.addEventListener("click", () => {
  document.documentElement.dataset.room = b.dataset.room;
  $$(".swatches button").forEach(x => x.setAttribute("aria-pressed", x === b));
  const { title, cost, shot } = b.dataset, img = $("#heroImg"), add = $("#heroAdd");
  img.src = `assets/photos/${shot}.jpg`;
  img.alt = $("#heroName").textContent = add.dataset.name = title;
  add.dataset.price = cost;
  add.textContent = `Add to bag, ${rupees(Number(cost))}`;
}));

// Product filters
const filter = cat => {
  $$(".card").forEach(c => c.hidden = cat !== "all" && c.dataset.cat !== cat);
  $$("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === cat));
};
$$("[data-filter]").forEach(b => b.addEventListener("click", () => filter(b.dataset.filter)));
$$("[data-go]").forEach(a => a.addEventListener("click", () => filter(a.dataset.go)));

// Shopping bag
const bag = [];
const drawer = $("#drawer"), shade = $("#shade");
const toggle = open => {
  drawer.classList.toggle("open", open);
  shade.classList.toggle("open", open);
  drawer.inert = !open;
  if (open) $("#close").focus();
};
function draw() {
  $("#count").textContent = bag.length;
  $("#total").textContent = rupees(bag.reduce((sum, i) => sum + i.price, 0));
  $("#lines").replaceChildren(...bag.map((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${item.src}" alt=""><div>${item.name}<br>${rupees(item.price)}</div><button>Remove</button>`;
    li.querySelector("button").onclick = () => { bag.splice(index, 1); draw(); };
    return li;
  }));
  if (!bag.length) $("#lines").innerHTML = "<li>Your bag is empty. Add something you like.</li>";
}
$$("[data-price]").forEach(b => b.addEventListener("click", () => {
  bag.push({ name: b.dataset.name, price: Number(b.dataset.price), src: document.querySelector(`.card button[data-name="${b.dataset.name}"]`).parentElement.querySelector("img").src });
  draw(); toggle(true);
}));
$("#bagBtn").onclick = () => toggle(true);
$("#close").onclick = shade.onclick = () => toggle(false);
addEventListener("keydown", e => e.key === "Escape" && toggle(false));
draw();

// Gentle reveal on scroll
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: .1 });
  $$(".rooms h2, .panels, #shop h2, .story div").forEach(el => { el.classList.add("reveal"); seen.observe(el); });
}
