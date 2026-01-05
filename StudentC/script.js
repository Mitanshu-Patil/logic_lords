const btn1 = document.querySelector("#promise");
const btn2 = document.querySelector("#async");
const btn3 = document.querySelector("#promiseAll");

const showData = document.querySelector(".data");
const showDataUsingAsync = document.querySelector(".asyncData");
const promiseAllData = document.querySelector(".asyncData");
const error1 = document.querySelector(".err1");
const error2 = document.querySelector(".err2");

btn1.addEventListener("click", () => {
  //clear old data
  showDataUsingAsync.innerHTML = "";

  //create loader
  const load = document.createElement("h2");
  load.innerHTML = `<h2>...loading</h2>`;
  showData.appendChild(load);

  //feching and storing data in localstorage
  fetch("https://dummyjson.com/products")
    .then((response) => response.json())
    .then((data) => {
      load.style.display = "none";
      localStorage.setItem("productData", JSON.stringify(data));
      const newElement = document.createElement("div");
      const storageData = JSON.parse(localStorage.getItem("productData"));

      //rendering data on UI
      storageData.products.forEach((p) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product-card");
        productDiv.innerHTML = `
                    <img src="${p.images}" alt="">
        <h2>${p.title}</h2>
        <p>${p.brand}</p>
        <p>${p.description}</p>
        
        `;

        showData.appendChild(productDiv);
      });
    })
    .catch((error) => {
      load.style.display = "none";
      error1.textContent = error;
    });
});

// showData.appendChild(newElement)

//using async
btn2.addEventListener("click", () => {
  showData.innerHTML = "";
  const load = document.createElement("h2");
  async function fetchUser() {
    try {
      load.innerHTML = `<h2>...loading</h2>`;
      showDataUsingAsync.appendChild(load);
      const response = await fetch("https://dummyjson.com/products");
      if (!response.ok) {
        console.log(`error:${response.error}`);
      }
      const data = await response.json();
      localStorage.setItem("data", JSON.stringify(data));
      const newElement = document.createElement("div");
      const storageData = JSON.parse(localStorage.getItem("data"));
      storageData.products.forEach((p) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product-card");
        productDiv.innerHTML = `
                    <img src="${p.images}" alt="">
        <h2>${p.title}</h2>
        <p>${p.brand}</p>
        <p>${p.description}</p>
        `;
        showDataUsingAsync.appendChild(productDiv);
      });
    } catch (error) {
      load.style.display = "none";
      error2.textContent = error;
    } finally {
      load.style.display = "none";
    }
  }
  fetchUser();
});

//promise.all

const url1 = "https://api.escuelajs.co/api/v1/products";
const url2 = "https://fakestoreapi.com/products";

promiseAll.addEventListener("click", () => {
  async function promiseAll() {
    showData.innerHTML = "";
    showDataUsingAsync.innerHTML=""
    const load = document.createElement("h2");
    try {
      load.innerHTML = `<h2>...loading</h2>`;
      promiseAllData.appendChild(load);
      const newElement = document.createElement("div");

      Promise.all([
        fetch(url1).then((response) => response.json()),
        fetch(url2).then((response) => response.json()),
      ]).then(([url1, url2]) => {
        const newApi = [...url1, ...url2];
        console.log(newApi);
        newApi.forEach((p) => {
          const productDiv = document.createElement("div");
          productDiv.classList.add("product-card");
          productDiv.innerHTML = `
                  
        <h2>${p.title}</h2>
        <p>${p.price}</p>
        <p>${p.description}</p>
        `;
          promiseAllData.appendChild(productDiv);
        });
      });
    } catch (error) {
      load.style.display = "none";
      console.log(error);
    } finally {
      load.style.display = "none";
    }
  }
  promiseAll();
});

//context input
const contextInput = document.querySelector("input");
const msgBtn = document.querySelector("#msg");

contextInput.addEventListener("input", () => {
  const num = contextInput.value.trim();
  const isNum = Number(num);
  if (isNum >= 1 && isNum <= 100000) {
    msgBtn.textContent = "Pay";
  } else {
    msgBtn.textContent = "Send Message";
  }
});
