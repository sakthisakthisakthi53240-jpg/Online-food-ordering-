
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;
    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        let li = document.createElement("li");

        li.textContent = item.name + " - ₹" + item.price;

        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food to your cart!");
    } else {
        alert("Your order has been placed successfully!");

        cart = [];
        total = 0;

        displayCart();
    }
}
