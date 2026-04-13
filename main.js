const inp = document.querySelector(".inp");
let allProducts = [];

const list = document.getElementById("list");

function renderProducts(products) {
  list.innerHTML = "";
  products.forEach((product) => {
    list.innerHTML += `
      <div class="product_card">
        <img class="product_img" src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="product__price">${product.price ? product.price + " $" : ""}</p>
        <p>${product.brand}-${product.category}</p>
        <p>Stock: ${product.stock}</p>
        <button class="product_btn">Buy now</button>
      </div>
    `;
  });
}

async function getData() {
  let response = await fetch("http://localhost:3000/products");
  let data = await response.json();
  allProducts = data;
  renderProducts(allProducts);
}
getData();

inp.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = allProducts.filter((product) =>
    product.name.toLowerCase().includes(value),
  );
  renderProducts(filtered);
});

var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: { delay: 2500, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
});

async function getSwiper() {
  let response = await fetch("http://localhost:3000/swipers");
  let data = await response.json();

  const swiperWrapper = document.querySelector(".swiper-wrapper");
  swiperWrapper.innerHTML = "";

  data.forEach((image) => {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");

    const img = document.createElement("img");
    img.classList.add("swiper_img");
    img.src = image.img;
    img.alt = "";

    slide.appendChild(img);
    swiperWrapper.appendChild(slide);
  });

  swiper.update();
}

getSwiper();
