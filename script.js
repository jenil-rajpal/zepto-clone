
let cart = [];
let total = 0;

// Add product to cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total = total + price;

    document.getElementById("cart-count").innerText = cart.length;

    displayCart();

    alert(name + " added to cart!");
}

// Display cart products
function displayCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        cartItems.innerHTML +=
            "<p>" + cart[i].name +
            " - ₹" + cart[i].price + "</p>";
    }

    document.getElementById("total").innerText = total;

    if (cart.length == 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }
}

// Show cart
function showCart() {

    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

// Scroll to products
function scrollProducts() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// Search products
document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {

        let productName = products[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (productName.includes(searchValue)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }
    }

});
