let productContainer = document.getElementById('productContainer');

async function fetchProducts() {
    let response = await fetch('https://fakestoreapi.com/products');
    let products = await response.json();
    console.log(products);
    displayProducts(products);
}

function displayProducts(products) {
    products.map((product, index) => {
        const productItem = document.createElement('div');
        productItem.className = 'product-card';
        productItem.innerHTML = `<div class="image-container" id="imageContainer">
                <img src=${product.image} alt="product image" id="image"/>
            </div>
            <div>
                <h2 id="productName">${product.title}</h2>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                <h3 id="price">$${product.price}</h3>
                <p id="category">${product.category}</p>
                </div>
                
            </div>`;
        productContainer.appendChild(productItem);
    })
}
