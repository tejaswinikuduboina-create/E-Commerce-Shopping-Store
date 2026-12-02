console.log("Shopping Store Loaded!");


function removeSingleItem(index) {
   
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product removed!");

    location.reload();
}
function removeItem() {
    localStorage.removeItem("cart");

    alert("All products removed!");

    location.reload();
}
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        localStorage.removeItem("cart");
        window.location.href = "thankyou.html";
    }
}


function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = document.getElementById("cart-items");

    let total = 0;

    if (!items) return;

    items.innerHTML = "";
    if (cart.length === 0) {
    items.innerHTML = "<p>Your cart is empty!</p>";
}

    cart.forEach(function(product,index) {

      items.innerHTML += "<p>" + product.name +
" - ₹" + product.price +
" <button onclick='removeSingleItem(" + index + ")'>Remove</button></p>";

        total += product.price;

    });

    document.getElementById("total").innerText =
    "Total: ₹" + total;
}

if (window.location.pathname.endsWith("cart.html")) {
    displayCart();
}

function addToCart() {

    let productName = localStorage.getItem("selectedProduct");

    let products = {
        "shoes": {
            name: "Running Shoes",
            price: 1499.99
        },
        "stylish wrist watch": {
            name: "Stylish Wrist Watch",
            price: 1999.99
        },
        "wireless headphones": {
            name: "Wireless Headphones",
            price: 999.99
        }
    };

    let product = products[productName];

    if (!product) {
        alert("Product not found!");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";
}
function showProduct() {

    let products = {
        shoes: {
            name: "Running Shoes",
            price: 1499.99,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
            description: "Comfortable and lightweight shoes for everyday wear."
        },

        "stylish wrist watch": {
            name: "Stylish Wrist Watch",
            price: 1999.99,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
            description: "Elegant watch designed for everyday use."
        },

        "wireless headphones": {
            name: "Wireless Headphones",
            price: 999.99,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            description: "Comfortable headphones with a stylish design."
        }
    };

    let selected = localStorage.getItem("selectedProduct");
    let product = products[selected];

    if (!product) return;

    document.getElementById("productImage").src = product.image;
    document.getElementById("productName").innerText = product.name;
    document.getElementById("productPrice").innerText = product.price;
    document.getElementById("productDescription").innerText = product.description;
}

if (window.location.pathname.endsWith("product.html")) {
    showProduct();
}
function openProduct(product) {
    localStorage.setItem("selectedProduct", product);
    window.location.href = "product.html";
}