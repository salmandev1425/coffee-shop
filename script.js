const buyButtons = document.querySelectorAll(".buy-btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// تحديث العداد
const cartCount = document.getElementById("cartCount");

if (cartCount) {
  cartCount.innerText = cart.length;
}

// إضافة المنتجات
buyButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const card = button.parentElement;

    const product = {
      name: card.querySelector("h3").innerText,
      price: card.querySelector("span").innerText,
      image: card.querySelector("img").src
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    // تحديث الرقم
    cartCount.innerText = cart.length;

    alert("تمت إضافة المنتج إلى السلة ☕");

  });

});