const products = [
    {
        id: 1,
        name: "Luxury Shampoo",
        price: 12,
        image: "Luxury Shampoo.jpg",
        description: "Healthy hair shampoo for daily use."
    },

    {
        id: 2,
        name: "Carbon Active Soap",
        price: 5,
        image: "Carbon Active Soap.jpg",
        description: "Organic soap for soft skin."
    },

    {
        id: 3,
        name: "Body Lotion",
        price: 10,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop",
        description: "Smooth and fresh body lotion."
    },

    {
        id: 4,
        name: "Hair Oil",
        price: 8,
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1200&auto=format&fit=crop",
        description: "Natural oil for strong hair."
    },

    {
        id: 5,
        name: "Face Cream",
        price: 15,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
        description: "Beauty cream for glowing skin."
    },

    {
        id: 6,
        name: "Luxury Coin Serum ",
        price: 10,
        image: "Luxury Coin.jpg",
        description: "Premium serum for glowing, smooth and healthy skin."
    },

];


const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cart-count");



let cart = [];



function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        productContainer.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card shadow product-card h-100">

                <img src="${product.image}"
                     class="card-img-top product-image"
                     alt="${product.name}">

                <div class="card-body d-flex flex-column">

                    <h5 class="card-title">${product.name}</h5>

                    <p class="card-text">
                        ${product.description}
                    </p>

                    <h6 class="mb-3">$${product.price}</h6>

                    <button class="btn btn-primary mt-auto"
                        onclick="addToCart(${product.id})">

                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
        `;
    });
}



function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if(existing) {
        existing.quantity++;
    }
    else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}



function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item shadow-sm">

            <div class="d-flex justify-content-between align-items-center flex-wrap">

                <div>
                    <h5>${item.name}</h5>
                    <p>
                        Price: $${item.price}
                    </p>
                    <p>
                        Quantity: ${item.quantity}
                    </p>
                </div>

                <div>

                    <button class="btn btn-success btn-sm"
                        onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                    <button class="btn btn-warning btn-sm"
                        onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    totalPrice.innerText = total;

    cartCount.innerText = cart.length;
}



function increaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    item.quantity++;

    updateCart();
}



function decreaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if(item.quantity > 1) {
        item.quantity--;
    }

    updateCart();
}



function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}



searchInput.addEventListener("keyup", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});


const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;


    // RESET ERRORS
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("addressError").innerText = "";
    document.getElementById("paymentError").innerText = "";


    // NAME VALIDATION
    if(name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }


    // EMAIL VALIDATION
    if(email === "") {
        document.getElementById("emailError").innerText = "Email is required";
        isValid = false;
    }


    // ADDRESS VALIDATION
    if(address === "") {
        document.getElementById("addressError").innerText = "Address is required";
        isValid = false;
    }


    // PAYMENT VALIDATION
    if(payment === "") {
        document.getElementById("paymentError").innerText = "Select payment method";
        isValid = false;
    }


    // SUCCESS MESSAGE
    if(isValid) {

        alert("Order Submitted Successfully!");

        checkoutForm.reset();
    }
});


displayProducts(products);

