const productContainer = document.getElementById("products");

// API se products fetch karna
async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        displayProducts(data.products);

    } catch (error) {
        console.log("Error:", error);
    }
}

// Products ko screen par dikhana
function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(product => {

        productContainer.innerHTML += `
            <div class="card">

                <img src="${product.thumbnail}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p>₹ ${product.price}</p>

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

            </div>
        `;

    });

}

// Product details page par bhejna
function viewProduct(id){

    window.location.href = `product.html?id=${id}`;

}

// Function call
fetchProducts();