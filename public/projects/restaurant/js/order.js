const EMAIL = "jerichossantur@gmail.com";
const $ = (id) => document.getElementById(id);
let cart = loadCart();
let editing = null;
let pin = null;
let marker = null;
let map = null;

// Food picker
["meals", "drinks", "desserts"].forEach((category) => {
  const group = document.createElement("optgroup");
  group.label = category.toUpperCase();
  products.filter((p) => p.category === category)
    .forEach((p) => group.appendChild(new Option(`${p.name} - ₱${p.price}`, p.name)));
  $("food").appendChild(group);
});

const wanted = new URLSearchParams(location.search).get("item");
if (products.some((p) => p.name === wanted)) $("food").value = wanted;

const selected = () => products.find((p) => p.name === $("food").value);
const selects = () => [...$("options").querySelectorAll("select")];
const getQty = () => Number($("qty").value) || 1;
const getPrice = () =>
  selects().reduce((sum, s) => sum + Number(s.selectedOptions[0].dataset.extra), selected().price);

function updateButton() {
  $("add").textContent = `${editing === null ? "Add to Order" : "Save Changes"} - ₱${getPrice() * getQty()}`;
}

function showOptions() {
  const p = selected();
  $("preview").src = p.image;
  $("preview").alt = p.name;
  $("options").innerHTML = p.options.map((group) => `
    <label>${group.label}
      <select>
        ${group.choices.map(([name, extra]) =>
          `<option value="${name}" data-extra="${extra}">${name}${extra ? ` (+₱${extra})` : ""}</option>`
        ).join("")}
      </select>
    </label>`).join("");
  updateButton();
}

$("food").addEventListener("change", () => {
  if (editing !== null) {
    editing = null;
    $("qty").value = 1;
    $("added").textContent = "Edit cancelled. This will be added as a new item.";
  }
  showOptions();
});
$("options").addEventListener("change", updateButton);

$("qty").addEventListener("beforeinput", (e) => {
  if (e.data && /\D/.test(e.data)) e.preventDefault();
});
$("qty").addEventListener("input", () => {
  $("qty").value = $("qty").value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 2);
  updateButton();
});
$("qty").addEventListener("blur", () => {
  if (!$("qty").value) $("qty").value = 1;
  updateButton();
});

$("add").addEventListener("click", () => {
  const p = selected();
  const option = selects().map((s) => s.value).filter((v) => v !== "None").join(", ");
  const item = { name: p.name, option, price: getPrice(), qty: getQty() };
  const wasEditing = editing !== null;
  const position = wasEditing ? editing : cart.length;
  if (wasEditing) cart.splice(editing, 1);

  const found = cart.find((i) => i.name === item.name && i.option === item.option);
  if (found) found.qty += item.qty;
  else cart.splice(position, 0, item);

  editing = null;
  $("qty").value = 1;
  saveCart(cart);
  showCart();
  updateButton();
  $("added").textContent = `${p.name} ${wasEditing ? "updated" : "added"}.`;
});

// Order list
const getTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

function editItem(index) {
  const item = cart[index];
  if (!products.some((p) => p.name === item.name)) return;
  editing = index;
  $("food").value = item.name;
  showOptions();
  const saved = item.option.split(", ");
  selects().forEach((s) => {
    const match = [...s.options].find((o) => saved.includes(o.value));
    if (match) s.value = match.value;
  });
  $("qty").value = item.qty;
  updateButton();
  $("added").textContent = `Editing ${item.name}.`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function removeItem(index) {
  const [removed] = cart.splice(index, 1);
  editing = null;
  $("qty").value = 1;
  saveCart(cart);
  showCart();
  updateButton();
  $("added").textContent = `${removed.name} removed.`;
}

function showCart() {
  $("cart").innerHTML = cart.length ? "" : "<li>Your order is empty.</li>";
  cart.forEach((item, i) => {
    const product = products.find((p) => p.name === item.name);
    const row = document.createElement("li");
    row.innerHTML = `
      <img class="thumb" src="${product ? product.image : ""}" alt="${item.name}">
      <span><b>${item.name}</b><br><small>${item.option}</small><br>Qty: ${item.qty}<br>₱${item.price * item.qty}</span>
      <div class="actions">
        <button class="edit" type="button">Change Options</button>
        <button class="remove" type="button">Remove</button>
      </div>`;
    row.querySelector(".edit").addEventListener("click", () => editItem(i));
    row.querySelector(".remove").addEventListener("click", () => removeItem(i));
    $("cart").appendChild(row);
  });
  $("total").textContent = getTotal();
  $("gcashTotal").textContent = getTotal();
}

// Name and phone
const formatName = (text) => text
  .replace(/[^\p{L} .'-]/gu, "")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/(^|[ -])(\p{L})/gu, (m, before, letter) => before + letter.toUpperCase());

$("name").addEventListener("blur", () => ($("name").value = formatName($("name").value)));
$("phone").addEventListener("input", (e) => (e.target.value = e.target.value.replace(/\D/g, "")));

// Address card
function showPlace() {
  const parts = $("area").value.split(",").map((p) => p.trim()).filter(Boolean);
  $("placeTitle").textContent = parts[0] || "No location yet";
  $("placeText").textContent = parts.slice(1).join(", ") || "Locate, search or tap the map.";
}

function setAddress(full) {
  $("area").value = full
    .split(", ")
    .filter((p) => p !== "Philippines" && p !== "Central Luzon" && !/^\d{4}$/.test(p))
    .join(", ");
  showPlace();
}

$("editPlace").addEventListener("click", () => {
  const open = $("area").style.display === "block";
  $("area").style.display = open ? "none" : "block";
  $("editPlace").textContent = open ? "Edit" : "Done";
});
$("area").addEventListener("input", showPlace);

// Map
if (window.L) {
  map = L.map("map").setView([14.8139, 121.0453], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  map.on("click", (e) => setPin(e.latlng.lat, e.latlng.lng));
} else {
  $("map").textContent = "Map unavailable. Tap Edit to type your address.";
}

function placeMarker(lat, lng) {
  pin = { lat, lng };
  if (!map) return;
  if (marker) marker.setLatLng([lat, lng]);
  else marker = L.marker([lat, lng]).addTo(map);
  map.setView([lat, lng], 16);
}

async function setPin(lat, lng) {
  placeMarker(lat, lng);
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
    const data = await response.json();
    if (data.address?.country_code !== "ph") throw new Error();
    setAddress(data.display_name);
    $("status").textContent = "";
  } catch {
    setAddress("");
    $("status").textContent = "Address not found. Tap Edit to type it.";
  }
}

$("locate").addEventListener("click", () => {
  if (!navigator.geolocation) {
    $("status").textContent = "Location is not supported.";
    return;
  }
  $("status").textContent = "Finding your location...";
  navigator.geolocation.getCurrentPosition(
    (position) => setPin(position.coords.latitude, position.coords.longitude),
    () => ($("status").textContent = "Please allow location, or search your address."),
    { enableHighAccuracy: true, timeout: 15000 }
  );
});

async function searchAddress() {
  const query = $("search").value.trim();
  if (!query) return;
  $("status").textContent = "Searching...";
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&countrycodes=ph&limit=1&q=${encodeURIComponent(query)}`);
    const [result] = await response.json();
    if (!result) throw new Error();
    placeMarker(Number(result.lat), Number(result.lon));
    setAddress(result.display_name);
    $("status").textContent = "";
  } catch {
    $("status").textContent = "No result. Try your barangay and city.";
  }
}

$("find").addEventListener("click", searchAddress);
$("search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchAddress();
  }
});

// Payment
function showPayment() {
  $("gcash").style.display = $("payment").value === "GCash" ? "flex" : "none";
}
$("payment").addEventListener("change", showPayment);

// Invoice
function showInvoice(order) {
  $("invNumber").textContent = `TOH-${Date.now().toString().slice(-6)}`;
  $("invDate").textContent = new Date().toLocaleString("en-PH");
  $("invName").textContent = order.name;
  $("invPhone").textContent = order.phone;
  $("invAddress").textContent = order.address;
  $("invPayment").textContent = order.payment;
  $("invItems").innerHTML = order.items.map((i) =>
    `<tr><td>${i.qty} x ${i.name}<br><small>${i.option}</small></td><td>₱${i.price * i.qty}</td></tr>`
  ).join("");
  $("invTotal").textContent = `₱${order.total}`;
  document.body.classList.add("done");
  window.scrollTo(0, 0);

  let seconds = 15;
  const countdown = setInterval(() => {
    $("timer").textContent = `Returning to menu in ${seconds}s`;
    if (seconds-- <= 0) window.location.replace("index.html");
  }, 1000);

  $("print").addEventListener("click", () => {
    clearInterval(countdown);
    $("timer").textContent = "";
    window.print();
  });
}

// Send order
$("orderForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = formatName($("name").value);
  const phone = $("phone").value;
  const area = $("area").value.trim();
  const house = $("house").value.trim();
  const payment = $("payment").value;

  let problem = "";
  if (!cart.length) problem = "Please add an item first.";
  else if (name.replace(/[^\p{L}]/gu, "").length < 2) problem = "Please enter your name.";
  else if (!/^09\d{9}$/.test(phone)) problem = "Enter an 11-digit number starting with 09.";
  else if (!area) problem = "Set your delivery location.";
  else if (!house) problem = "Enter your house, block and lot.";
  else if (!payment) problem = "Select a payment mode.";

  if (problem) {
    $("status").textContent = problem;
    alert(problem);
    return;
  }

  $("send").disabled = true;
  $("status").textContent = "Sending your order...";

  const order = {
    name,
    phone,
    address: `${house}, ${area}`,
    payment,
    items: [...cart],
    total: getTotal()
  };

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: "New Food Order",
        Name: order.name,
        Phone: order.phone,
        Address: order.address,
        Map: pin ? `https://www.google.com/maps?q=${pin.lat},${pin.lng}` : "Not pinned",
        Payment: order.payment,
        Notes: $("notes").value || "None",
        Order: order.items.map((i) => `${i.qty} x ${i.name} (${i.option}) = ₱${i.price * i.qty}`).join("\n"),
        Total: `₱${order.total}`
      })
    });
    const data = await response.json();
    if (String(data.success) !== "true") throw new Error(data.message);

    cart = [];
    saveCart(cart);
    alert("Order successful!");
    showInvoice(order);
  } catch (error) {
    $("status").textContent = `Order not sent: ${error.message}`;
    alert(`Order not sent: ${error.message}`);
    $("send").disabled = false;
  }
});

window.addEventListener("pageshow", () => {
  cart = loadCart();
  showCart();
});

showOptions();
showPayment();
showCart();