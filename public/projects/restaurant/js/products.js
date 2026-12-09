const opt = (label, choices) => ({ label, choices });

const spice = opt("Spice level", [["Not Spicy", 0], ["Mild", 0], ["Extra Spicy", 0]]);
const rice = opt("Rice", [["No Rice", 0], ["Plain Rice", 20], ["Garlic Rice", 25]]);
const size = opt("Size", [["Regular", 0], ["Large", 15]]);
const ice = opt("Ice", [["Regular Ice", 0], ["Less Ice", 0], ["No Ice", 0]]);
const sugar = opt("Sweetness", [["Regular Sweet", 0], ["Less Sweet", 0]]);

const products = [
  { category: "meals", name: "Chicken Adobo", price: 120, image: "images/Adobo.jpg", text: "Chicken in soy sauce, vinegar and garlic.",
    options: [opt("Style", [["With Sauce", 0], ["Dry Adobo", 0]]), opt("Add-on", [["None", 0], ["Boiled Egg", 15]]), rice] },
  { category: "meals", name: "Pork Sinigang", price: 150, image: "images/sinigang.jpg", text: "Sour tamarind soup with pork and vegetables.",
    options: [opt("Sourness", [["Regular Sour", 0], ["Extra Sour", 0], ["Less Sour", 0]]), opt("Add-on", [["None", 0], ["Extra Vegetables", 25]]), rice] },
  { category: "meals", name: "Pork Sisig", price: 140, image: "images/sisig.jpg", text: "Sizzling chopped pork with onion.",
    options: [spice, opt("Topping", [["No Egg", 0], ["With Egg", 15], ["With Mayo", 10]]), rice] },
  { category: "drinks", name: "Iced Tea", price: 45, image: "images/icedtea.jpg", text: "Cold and refreshing house blend.",
    options: [size, ice, sugar] },
  { category: "drinks", name: "Calamansi Juice", price: 50, image: "images/calamansi.jpg", text: "Freshly squeezed and lightly sweet.",
    options: [size, ice, sugar] },
  { category: "drinks", name: "Buko Juice", price: 55, image: "images/buko.jpg", text: "Chilled young coconut drink.",
    options: [size, ice, opt("Add-on", [["None", 0], ["Extra Buko Strips", 15]])] },
  { category: "desserts", name: "Halo-Halo", price: 90, image: "images/halohalo.jpg", text: "Shaved ice with sweet toppings and milk.",
    options: [size, opt("Topping", [["No Extra", 0], ["Ube Ice Cream", 25], ["Extra Leche Flan", 20]])] },
  { category: "desserts", name: "Leche Flan", price: 70, image: "images/lecheflan.jpg", text: "Creamy caramel custard.",
    options: [opt("Serving", [["Half Tray", 0], ["Whole Tray", 60]])] },
  { category: "desserts", name: "Turon", price: 40, image: "images/turon.jpg", text: "Crispy banana roll.",
    options: [opt("Filling", [["Banana Only", 0], ["With Langka", 5], ["With Cheese", 10]]), opt("Caramel", [["With Caramel", 0], ["No Caramel", 0]])] }
];

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}