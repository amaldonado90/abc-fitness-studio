function subscribeUser() {
    const emailInput = document.getElementById("subscribeEmail");

    if (!emailInput) return;

    const email = emailInput.value.trim();

    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    localStorage.setItem("subscriberEmail", email);
    alert("Thank you for subscribing!");
    emailInput.value = "";
}

function getCart() {
    const cart = localStorage.getItem("cartItems");
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem("cartItems", JSON.stringify(cart));
}

function addToCart(itemName) {
    const cart = getCart();
    cart.push(itemName);
    saveCart(cart);
    alert("Item added.");
}

function displayCart() {
    const cartContainer = document.getElementById("cartContents");
    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    let html = "<ul>";
    for (let i = 0; i < cart.length; i++) {
        html += "<li>" + cart[i] + "</li>";
    }
    html += "</ul>";

    cartContainer.innerHTML = html;
}

function clearCart() {
    localStorage.removeItem("cartItems");
    displayCart();
}

function processOrder() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Thank you for your order.");
    localStorage.removeItem("cartItems");
    displayCart();
}

window.onload = function () {
    displayCart();
};
function saveFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill out all fields.");
        return;
    }

    const feedback = {
        name: name,
        email: email,
        message: message
    };

    sessionStorage.setItem("customerFeedback", JSON.stringify(feedback));

    alert("Your message has been submitted.");

    document.getElementById("feedbackForm").reset();
}