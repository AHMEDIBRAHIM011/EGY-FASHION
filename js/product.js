
// ==============================
// Products Data
// ==============================

const products = [
    {
        id: 1,
        name: "ترنج بوكس فيت وايد ليج",
        price: 930,
        oldPrice: 1300,
        image: "images/products/product1-1.webp",

        images: [
            "images/products/product1-1.webp",
            "images/products/product1-2.webp",
            "images/products/product1-3.webp",
            "images/products/product1-4.webp"
        ],

        colors: [
            { name: "أسود", value: "Black" },
            { name: "رمادي", value: "Gray" },
            { name: "بيج", value: "Beige" }
        ],

        sizes: ["L", "XL", "2XL"],

        description: `
            ترنج رجالي بكابيشو، ستايل شتوي عملي وشكل شبابي.
            خامة مريحة مناسبة للجو البارد، وتصميم عصري يناسب
            الخروجات والمشاوير اليومية والتمرين.

            <br><br>

            <strong>الخامة:</strong> ميلتون قطن لايت مستورد شتوي.
            <br>
            <strong>المعالجة:</strong> ضد الوبرة والانكماش.
            <br>
            <strong>الإكسسوارات:</strong> مستوردة.
        `
    }
];


// ==============================
// Get Product From URL
// ==============================

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);


// ==============================
// HTML Elements
// ==============================

const productImage = document.getElementById("product-image");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");

const sizeSelect = document.getElementById("size");

const colorOptions = document.getElementById("color-options");
const colorInput = document.getElementById("color");

const quantityInput = document.getElementById("quantity");

const totalPrice = document.getElementById("total-price");

const description = document.querySelector(".product-description");
const thumbnailsContainer = document.getElementById("product-thumbnails");


// Order Summary Elements

const summaryProduct = document.getElementById("summary-product");
const summarySize = document.getElementById("summary-size");
const summaryColor = document.getElementById("summary-color");
const summaryQuantity = document.getElementById("summary-quantity");

const shippingFees = document.getElementById("shipping-fees");
const finalTotal = document.getElementById("final-total");


// ==============================
// Display Product
// ==============================

if (product) {

    // Product Information

    productImage.src = product.image;
    productImage.alt = product.name;

    productName.textContent = product.name;
    productPrice.querySelector(".old-price").textContent =
    `${product.oldPrice.toLocaleString()} EGP`;

productPrice.querySelector(".current-price").textContent =
    `${product.price.toLocaleString()} EGP`;
    description.innerHTML = product.description;

    document.title = `${product.name} | EGY FASHION`;


    // ==============================
    // Product Gallery
    // ==============================

    thumbnailsContainer.innerHTML = product.images.map((image, index) => `
        <div class="thumbnail ${index === 0 ? "active" : ""}"
             data-image="${image}">

            <img src="${image}" alt="${product.name} ${index + 1}">

        </div>
    `).join("");

    const thumbnails = document.querySelectorAll(".thumbnail");

    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener("click", () => {

            productImage.src = thumbnail.dataset.image;

            thumbnails.forEach(item => {
                item.classList.remove("active");
            });

            thumbnail.classList.add("active");

        });

    });


    // ==============================
    // Available Sizes
    // ==============================

    sizeSelect.innerHTML = `
        <option value="">اختر الحجم</option>

        ${product.sizes.map(size => `
            <option value="${size}">${size}</option>
        `).join("")}
    `;


    // ==============================
    // Available Colors
    // ==============================

    const colorMap = {
        Black: "#171717",
        Gray: "#999999",
        Beige: "#d8c5a5"
    };

    colorOptions.innerHTML = "";

    product.colors.forEach((color, index) => {

        const option = document.createElement("button");

        option.type = "button";
        option.className = "color-option";

        option.style.backgroundColor = colorMap[color.value];

        option.title = color.name;
        option.setAttribute("aria-label", color.name);

        if (index === 0) {
            option.classList.add("active");
            colorInput.value = color.name;
        }

        option.addEventListener("click", () => {

            document.querySelectorAll(".color-option").forEach(item => {
                item.classList.remove("active");
            });

            option.classList.add("active");

            colorInput.value = color.name;

            updateOrderSummary();

        });

        colorOptions.appendChild(option);

    });


    // ==============================
    // Update Order Summary
    // ==============================

    function updateOrderSummary() {

        summaryProduct.textContent = product.name;

        summarySize.textContent = sizeSelect.value || "-";

        summaryColor.textContent = colorInput.value || "-";

        summaryQuantity.textContent = quantityInput.value;

    }


    // ==============================
    // Calculate Total Price
    // ==============================

    const quantity = Number(quantityInput.value);

const shipping = 50;

if (!quantityInput.value || quantity < 1) {
    totalPrice.textContent = "0 EGP";
    shippingFees.textContent = `${shipping} EGP`;
    finalTotal.textContent = `${shipping} EGP`;
    updateOrderSummary();
    return;
}

        const shipping = 50;

        quantityInput.value = quantity;

        const subtotal = product.price * quantity;

        const total = subtotal + shipping;

        totalPrice.textContent = `${subtotal.toLocaleString()} EGP`;

        shippingFees.textContent = `${shipping} EGP`;

        finalTotal.textContent = `${total.toLocaleString()} EGP`;

        updateOrderSummary();

    }


    // ==============================
    // Event Listeners
    // ==============================

    sizeSelect.addEventListener("change", updateOrderSummary);

    quantityInput.addEventListener("input", updateTotal);

    quantityInput.addEventListener("change", updateTotal);

    // ==============================
// Form Validation
// ==============================

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const governorate = document.getElementById("governorate").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();

    // Check Customer Information

    if (!customerName || !phone || !governorate || !city || !address) {
        alert("من فضلك أكمل جميع البيانات المطلوبة.");
        return;
    }

    // Check Egyptian Phone Number

    const phoneRegex = /^01[0125][0-9]{8}$/;

    if (!phoneRegex.test(phone)) {
        alert("من فضلك أدخل رقم هاتف مصري صحيح مكون من 11 رقم.");
        return;
    }

    // Check Product Size

    if (!sizeSelect.value) {
        alert("من فضلك اختر المقاس.");
        return;
    }

    // Check Product Color

    if (!colorInput.value) {
        alert("من فضلك اختر اللون.");
        return;
    }

    const submitButton = orderForm.querySelector('button[type="submit"]');

const orderData = {
    productName: product.name,
    size: sizeSelect.value,
    color: colorInput.value,
    quantity: quantityInput.value,
    productPrice: product.price,
    shippingFees: 50,
    totalPrice: (product.price * Number(quantityInput.value)) + 50,

    customerName,
    phone,
    governorate,
    city,
    address,

    notes: document.getElementById("notes").value.trim()
};

submitButton.disabled = true;
submitButton.textContent = "جاري إرسال الطلب...";

fetch("https://script.google.com/macros/s/AKfycbyRjlGGPCZRpZ-Yj9LFzVZzCPJqM32ZfmhRplg6QVvSqn4qIAgK0U7LEeJkj3n3Sx58/exec", {
    method: "POST",
    body: new URLSearchParams(orderData)
})
.then(response => response.text())
.then(result => {

    if (result.trim() !== "Success") {
        throw new Error("فشل تسجيل الطلب");
    }

    alert("تم تأكيد طلبك بنجاح! شكراً لثقتك في EGY FASHION ❤️");

    orderForm.reset();

})
.catch(error => {

    console.error(error);

    alert("حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.");

})
.finally(() => {

    submitButton.disabled = false;
    submitButton.textContent = "تأكيد الطلب";

});

});
    // ==============================
    // Initial Update
    // ==============================

    updateTotal();

} else {

    document.querySelector(".product-details").innerHTML = `
        <div style="text-align:center; width:100%; padding:50px;">

            <h2>Product Not Found</h2>

            <a href="index.html">Back to Shop</a>

        </div>
    `;

}
