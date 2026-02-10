// Danh sách sản phẩm mẫu
const products = [
    { id: 1, name: "Sản phẩm 01", price: "250.000đ", img: "images/sp1.jpg" },
    { id: 2, name: "Sản phẩm 02", price: "350.000đ", img: "images/sp2.jpg" },
    { id: 3, name: "Sản phẩm 03", price: "450.000đ", img: "images/sp3.jpg" }
];

const container = document.querySelector('.container');

// Tự động hiển thị sản phẩm ra màn hình
products.forEach(item => {
    container.innerHTML += `
        <div class="product-card">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
            <button onclick="addToCart('${item.name}')">Thêm vào giỏ</button>
        </div>
    `;
});

function addToCart(name) {
    alert("Đã thêm " + name + " vào giỏ hàng của bạn!");
}
