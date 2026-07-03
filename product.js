let product = {};

const productDetails = document.getElementById("productDetails");

// URL se product ID lena
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Product fetch karna
async function getProduct() {
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        product = await response.json();

        productDetails.innerHTML = `
            <div class="card">
                <img src="${product.thumbnail}" alt="${product.title}">
                <h2>${product.title}</h2>
                <p>₹ ${product.price}</p>
                <p>${product.description}</p>
                <p>⭐ Rating: ${product.rating}</p>

                <button onclick="addToCart()">Add To Cart</button>
            </div>
        `;
    } catch (error) {
        console.log(error);
    }
}

getProduct();

function addToCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully!");

    window.location.href = "cart.html";
}