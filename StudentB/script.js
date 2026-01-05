let cartsContainer = document.querySelector(".cartsContainer");
const input = document.querySelector("input");
let selectOption = document.getElementById("mySelect");
// const options = selectOption.options;
// console.log(options[0].value)
let allProducts = [];

fetch("https://dummyjson.com/products")
  .then((res) => {
    if (!res.ok) throw new Error("Something went Wrong");
    return res.json();
  })
  .then((data) => {
    allProducts = data.products;
    showData(allProducts); // Initially show all products
    getAllProducts(allProducts);
  })
  .catch((err) => console.log(err));

function showData(products) {
  cartsContainer.innerHTML = "";

  products.forEach((product, ind) => {
    let cart = document.createElement("div");
    cart.className = "cart";

    cart.innerHTML = `
                <h2>${product.title}</h2>
                <img src="${product.thumbnail}" alt="${product.title}">
                <p>${product.description}</p>
                <div class="buttons">
                    <span>$${product.price}</span>
                    <button>Buy Product</button>
                </div>
            `;

    let jsonObj = {
      title: product.title,
      image: product.thumbnail,
      description: product.description,
      price: product.price,
    };
    let arrProducts = [];
    arrProducts.push(jsonObj);
    localStorage.setItem("product" + ind, JSON.stringify(arrProducts));
    cartsContainer.appendChild(cart);
  });
}

function debounce(fn, delay) {
  let timerId = null;
  return function (...args) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

let searchbyUser = "";
function saveInput(value) {
  //assume that api is called to save this input
  // console.log(value);
  searchbyUser = value;
  fetchProducts();
}

function fetchProducts() {
  let filteredProducts = allProducts;
  if (!searchbyUser) {
    showData(allProducts);
  } else {
    filteredProducts = allProducts.filter((product) =>
      product.title.toLowerCase().includes(searchbyUser.toLowerCase())
    );

    showData(filteredProducts);
  }
  filterByPrice(filteredProducts);
}
const debounceSaveInput = debounce(saveInput, 2000);
input.addEventListener("input", () => {
  //   saveInput(input.value);
  debounceSaveInput(input.value);
});

function getAllProducts(products) {
  let fetchArr = [];
  for (let i = 0; i < products.length; i++) {
    let productData = JSON.parse(localStorage.getItem(`product${i}`));
    fetchArr.push(productData[0].title);
  }

  console.log(fetchArr);
}

function filterByPrice(filteredProducts) {
  selectOption.addEventListener("change", () => {
    let sortedProducts;
    if ("High to Low" === selectOption.value) {
      sortedProducts = filteredProducts.sort((a, b) => b.price - a.price);
    } else if ("Low to High" === selectOption.value) {
      sortedProducts = filteredProducts.sort((a, b) => a.price - b.price);
    } else {
      sortedProducts = filteredProducts;
    }
    showData(sortedProducts);
  });
}
