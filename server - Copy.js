let cart = JSON.parse(localStorage.getItem("cart")) || [];


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = cart.length;
}

function displayCart() {
    const itemsList = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");

    if (!itemsList || !totalEl) return;

    itemsList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
            ${escapeHtml(item.name)} - ₹${item.price}
            <button class="remove-btn" onclick="removeItem(${index})">X</button>
        `;
        itemsList.appendChild(li);
    });

    totalEl.textContent = "₹" + total;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
window.removeItem = function(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        saveCart();
        updateCartCount();
        displayCart();
    }
};

function addItem(name, price) {
    price = parseInt(price) || 0;
    cart.push({ name, price });
    saveCart();
    updateCartCount();
    const cartBox = document.getElementById("cart-box");
    if (cartBox && cartBox.style.display === "block") displayCart();
}
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    const addCartButtons = document.querySelectorAll(".add-cart");

    addCartButtons.forEach(btn => {
        if (btn.id === "close-cart") return;

        btn.addEventListener("click", (event) => {
            const nameAttr = btn.getAttribute("data-name");
            const priceAttr = btn.getAttribute("data-price");

            if (nameAttr && priceAttr) {
                addItem(nameAttr, priceAttr);
                alert(nameAttr + " added to cart!");
                return;
            }


            let card = event.target.closest(".card");
            if (!card) {
                card = event.target.parentElement;
            }

            if (card) {
                const titleEl = card.querySelector("h3");
                const priceEl = card.querySelector("p");
                const itemName = titleEl ? titleEl.textContent.trim() : "Item";
                const itemPrice = priceEl ? parseInt(priceEl.textContent.replace(/[^\d]/g, "")) || 0 : 0;

                addItem(itemName, itemPrice);
                alert(itemName + " added to cart!");
            }
        });
    });

    const openCartEl = document.getElementById("open-cart") || document.querySelector(".cart-icon");
    if (openCartEl) {
        openCartEl.addEventListener("click", () => {
            displayCart();
            const cartBox = document.getElementById("cart-box");
            if (cartBox) cartBox.style.display = "block";
        });
    }

    const closeBtn = document.getElementById("close-cart");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            const cartBox = document.getElementById("cart-box");
            if (cartBox) cartBox.style.display = "none";
        });
    }
    const cartBox = document.getElementById("cart-box");
    if (cartBox && cartBox.style.display === "block") displayCart();
});

// menu button
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// Toggle Menu
menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});
''
// Show section
function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
    document.getElementById(id).style.display = "block";

    // close popup menu
    menu.classList.remove("show");
}

const buyBtn = document.getElementById("buy-btn");
const buyPopup = document.getElementById("buy-popup");
const popupOk = document.getElementById("popup-ok");

if (buyBtn) {
    buyBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        buyPopup.style.display = "flex";

        cart = [];
        saveCart();
        updateCartCount();
        displayCart();
    });
}

if (popupOk) {
    popupOk.addEventListener("click", () => {
        buyPopup.style.display = "none";
        document.getElementById("cart-box").style.display = "none";
    });
}