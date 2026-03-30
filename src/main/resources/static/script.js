let isLogin = true;
let users = [];
let cart = [];

// SAMPLE FOOD DATA (No backend needed)
const foods = [
    {name: "Pizza", price: 250, img: "https://source.unsplash.com/200x150/?pizza"},
    {name: "Burger", price: 150, img: "https://source.unsplash.com/200x150/?burger"},
    {name: "Biryani", price: 300, img: "https://source.unsplash.com/200x150/?biryani"},
    {name: "Pasta", price: 200, img: "https://source.unsplash.com/200x150/?pasta"}
];

// TOGGLE LOGIN/REGISTER
function toggleForm() {
    isLogin = !isLogin;

    document.getElementById("title").innerText = isLogin ? "Login" : "Register";
    document.getElementById("toggleText").innerText = isLogin
        ? "Don't have account? Register"
        : "Already have account? Login";
}

// SUBMIT LOGIN/REGISTER
function submitForm() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (isLogin) {
        // LOGIN
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            alert("Login Successful");
            showFood();
        } else {
            alert("Invalid Credentials");
        }

    } else {
        // REGISTER
        users.push({username, password});
        alert("Registered Successfully! Please Login");
        toggleForm();
    }
}

// SHOW FOOD PAGE
function showFood() {
    document.getElementById("authPage").style.display = "none";
    document.getElementById("foodPage").style.display = "block";

    loadFoods();
}

// LOAD FOOD
function loadFoods() {
    let output = "";

    foods.forEach(food => {
        output += `
            <div class="card">
                <img src="${food.img}">
                <h3>${food.name}</h3>
                <p>₹ ${food.price}</p>
                <button onclick="addToCart('${food.name}', ${food.price})">
                    Add to Cart
                </button>
            </div>
        `;
    });

    document.getElementById("foodList").innerHTML = output;
}

// ADD TO CART
function addToCart(name, price) {
    cart.push({name, price});
    alert("Added to Cart");
}

// SHOW CART
function showCart() {
    document.getElementById("foodPage").style.display = "none";
    document.getElementById("cartPage").style.display = "block";

    let output = "";
    let total = 0;

    cart.forEach(item => {
        output += `<p>${item.name} - ₹${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("total").innerText = "Total: ₹ " + total;
}

// PLACE ORDER
function placeOrder() {
    alert("Order Placed Successfully!");
    cart = [];

    document.getElementById("cartPage").style.display = "none";
    document.getElementById("foodPage").style.display = "block";
}