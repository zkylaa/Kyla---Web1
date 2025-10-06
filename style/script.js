document.addEventListener("DOMContentLoaded", function () {
    const cartCount = document.getElementById("cart-count");

    // Ambil data keranjang dari localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Fungsi untuk memperbarui angka di ikon keranjang
    function updateCartDisplay() {
        let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalQuantity;
        cartCount.style.display = totalQuantity > 0 ? "flex" : "none";
    }

    // Fungsi untuk menambahkan produk ke keranjang
    function addToCart(event) {
        const product = event.target.closest(".product");
        const productName = product.querySelector("h3").innerText;
        const productPrice = product.querySelector("p").innerText;
        const productImage = product.querySelector("img").src;

        // Cek apakah produk sudah ada di keranjang
        let existingItem = cart.find(item => item.name === productName);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }

        // Simpan kembali ke localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Perbarui tampilan ikon keranjang
        updateCartDisplay();

        alert(`✅ ${productName} telah ditambahkan ke keranjang!`);
    }

    // Tambahkan event listener ke semua tombol "Add to Cart"
    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", addToCart);
    });

    // Perbarui jumlah item di ikon keranjang saat halaman dimuat
    updateCartDisplay();
});





