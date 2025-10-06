// cart.js

document.addEventListener("DOMContentLoaded", function () {
    const cartItemsList = document.getElementById("cart-items");
    const clearCartBtn = document.getElementById("clear-cart");
    const checkoutBtn = document.getElementById("checkout-btn");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function displayCartItems() {
        cartItemsList.innerHTML = "";

        if (cart.length === 0) {
            cartItemsList.innerHTML = "<p>Keranjang kosong.</p>";
            return;
        }

        cart.forEach((item, index) => {
            const listItem = document.createElement("div");
            listItem.classList.add("cart-item");
            listItem.innerHTML = `
                <img src="${item.image}" width="50">
                <span>${item.name} - ${item.price} (x${item.quantity})</span>
                <button class="remove-item" data-index="${index}">Hapus</button>
            `;
            cartItemsList.appendChild(listItem);
        });

        document.querySelectorAll(".remove-item").forEach(button => {
            button.addEventListener("click", function () {
                removeCartItem(this.getAttribute("data-index"));
            });
        });
    }

    function removeCartItem(index) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCartItems();
    }

    function clearCart() {
        localStorage.removeItem("cart");
        cart = [];
        displayCartItems();
    }

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", clearCart);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function () {
            if (cart.length === 0) {
                alert("⚠ Keranjang masih kosong! Tambahkan produk terlebih dahulu.");
            } else {
                alert("✅ Pesananmu sedang diproses");
                localStorage.removeItem("cart");
                window.location.href = "index.html";
            }
        });
    }

    displayCartItems();
});

// script.js

document.addEventListener("DOMContentLoaded", function () {
    const sendMessageBtn = document.getElementById("send-message");

    if (sendMessageBtn) {
        sendMessageBtn.addEventListener("click", function () {
            alert("✅ Datamu sudah disimpan");
        });
    }
});

