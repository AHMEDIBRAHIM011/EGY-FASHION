const products = [
    {
        id: 1,
        name: "Box Fit Wide Leg Hoodie Set",
        price: 930,
        oldPrice: 1300,
        image: "images/products/product1-1.webp",
        colors: [
            { name: "أسود", value: "#171717" },
            { name: "رمادي", value: "#999999" },
            { name: "بيج", value: "#d8c5a5" }
        ],
        sizes: ["L", "XL", "2XL"],
        description: "ترنج رجالي بكابيشو، ستايل شتوي عملي وشكل شبابي. خامة ميلتون قطن لايت مستورد، معالج ضد الوبرة والانكماش، بإكسسوار مستورد."
    },
    {
        id: 2,
        name: "White Oversized T-Shirt",
        price: 400,
        image: "images/products/product2.jpg"
    },
    {
        id: 3,
        name: "Casual Beige Shirt",
        price: 550,
        image: "images/products/product3.jpg"
    },
    {
        id: 4,
        name: "Black Hoodie",
        price: 750,
        image: "images/products/product4.jpg"
    },
    {
        id: 5,
        name: "Classic Blue Jeans",
        price: 650,
        image: "images/products/product5.jpg"
    },
    {
        id: 6,
        name: "Casual Jacket",
        price: 900,
        image: "images/products/product6.jpg"
    }
];

const productsContainer = document.getElementById("products-container");

productsContainer.innerHTML = products.map(product => `
    <div class="product-card">

        <a href="product.html?id=${product.id}" class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </a>

        <div class="product-info">

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description || "Discover this product from our latest collection."}
            </p>

            ${product.colors ? `
                <div class="product-options">
                    <span class="option-title">الألوان المتاحة:</span>

                    <div class="color-options">
                        ${product.colors.map(color => `
                            <span class="color-item">
                                <span class="color-circle"
                                    style="background: ${color.value}">
                                </span>
                                ${color.name}
                            </span>
                        `).join("")}
                    </div>
                </div>
            ` : ""}

            ${product.sizes ? `
                <div class="product-options">
                    <span class="option-title">المقاسات:</span>

                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <span class="size-item">${size}</span>
                        `).join("")}
                    </div>
                </div>
            ` : ""}

            <div class="product-price">
             ${product.oldPrice ? `
              <span class="old-price">
               ${product.oldPrice.toLocaleString()} جنيه
            </span>
            ` : ""}

             <strong class="current-price">
              ${product.price.toLocaleString()} جنيه
             </strong>
           </div>

            <a href="product.html?id=${product.id}" class="product-btn">
                اطلب الآن
            </a>

        </div>
    </div>
`).join("");
