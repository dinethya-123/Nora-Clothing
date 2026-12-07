
/* ==================================
   NORA CLOTHING - JAVASCRIPT
================================== */

// YOUR WHATSAPP NUMBER
const whatsappNumber = "947XXXXXXXX";

// SHOPPING CART
let cart = JSON.parse(localStorage.getItem("noraCart")) || [];

// UPDATE CART
function updateCart() {

    localStorage.setItem("noraCart", JSON.stringify(cart));

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.reduce(
            (total, item) => total + item.quantity, 0
        );
    }

    displayCart();
}

// ADD PRODUCT TO CART
function addToCart(name, price) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to your cart!");
}

// DISPLAY CART
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${escapeHTML(item.name)}</h4>
                    <p>Rs. ${item.price.toLocaleString()} × ${item.quantity}</p>
                </div>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.innerText = "Rs. " + total.toLocaleString();
}

// PREVENT HTML INJECTION IN PRODUCT NAMES
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// REMOVE PRODUCT
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

// OPEN CART
function openCart() {

    const cartSection = document.getElementById("cart");

    if (cartSection) {
        cartSection.style.display = "block";
        cartSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// CLOSE CART
function closeCart() {

    const cartSection = document.getElementById("cart");

    if (cartSection) {
        cartSection.style.display = "none";
    }
}

// WHATSAPP ORDER
function orderWhatsApp() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    if (!/^94\d{9}$/.test(whatsappNumber)) {
        alert("Please add your correct WhatsApp number in the script.");
        return;
    }

    let message = "Hello Nora Clothing! I want to place an order:\n\n";

    let total = 0;

    cart.forEach(item => {

        message += item.name +
            " x " + item.quantity +
            " = Rs. " +
            (item.price * item.quantity).toLocaleString() +
            "\n";

        total += item.price * item.quantity;
    });

    message += "\nTotal: Rs. " + total.toLocaleString();

    const url = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// MOBILE NAVIGATION
function toggleMenu() {

    const nav = document.querySelector("nav");

    if (nav) {
        nav.classList.toggle("active");
    }
}

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        const nav = document.querySelector("nav");

        if (nav) {
            nav.classList.remove("active");
        }
    });
});

// INITIALIZE CART
document.addEventListener("DOMContentLoaded", updateCart);
