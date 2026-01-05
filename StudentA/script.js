const homePage = document.getElementById("HomePage");
const registrationPage = document.getElementById("Registration");
const loginPage = document.getElementById("Login");
const logoutPage = document.getElementById("Logout");

const homeButtons = homePage.querySelectorAll("button");
const loginBtn = homeButtons[0];
const registerBtn = homeButtons[1];

const forms = document.querySelectorAll("form");
const homeForm = forms[0];
const registerForm = forms[1];
const loginForm = forms[2];
const Logout = forms[3];

const regName = registrationPage.querySelector("#name");
const regEmail = registrationPage.querySelector("#email");
const regAge = registrationPage.querySelector("#age");
const regPassword = registrationPage.querySelector("#password");
const roleCheckboxes = registrationPage.querySelectorAll(
  "input[type='checkbox']"
);
const error = document.getElementById("error");
const userList = document.getElementById("userList");

const loginEmail = loginPage.querySelector("#email");
const loginPassword = loginPage.querySelector("#password");

let users = JSON.parse(localStorage.getItem("users")) || [];
renderUsers();

registrationPage.style.display = "none";
loginPage.style.display = "none";
logoutPage.style.display = "none";

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  homePage.style.display = "none";
  loginPage.style.display = "block";
});

registerBtn.addEventListener("click", (e) => {
  e.preventDefault();
  homePage.style.display = "none";
  registrationPage.style.display = "block";
});

Logout.addEventListener("click", (e) => {
  e.preventDefault();
  homePage.style.display = "none";
  logoutPage.style.display = "block";
});

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const age = regAge.value.trim();
  const password = regPassword.value.trim();

  let roles = [];
  roleCheckboxes.forEach((cb) => {
    if (cb.checked) roles.push(cb.value);
  });

  if (!name || !email || !age || !password || roles.length === 0) {
    error.textContent = "All fields are required";
    return;
  }

  const emailExists = users.some((u) => u.email === email);
  if (emailExists) {
    error.textContent = "Email already registered";
    return;
  }

  error.textContent = "";

  users.push({ name, email, age, password, roles });
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();

  regName.value = "";
  regEmail.value = "";
  regAge.value = "";
  regPassword.value = "";
  roleCheckboxes.forEach((cb) => (cb.checked = false));
  alert("Registration successful");
  window.location.href = "http://127.0.0.1:5500/Registration/";
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  alert(`Welcome ${user.name} (${user.roles.join(", ")})`);
  window.location.href = "http://127.0.0.1:5500/Registration/";
  renderUsers();
});

Logout.addEventListener("submit", function (e) {
  renderUsers();
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
});

function renderUsers() {
  userList.innerHTML = "";

  users.forEach((user, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${index + 1}. ${user.name} | ${user.email} | Age: ${user.age}
      | Role: ${user.roles.join(", ")}
      <button onclick="deleteUser(${index})"><i class="fa-solid fa-delete-left"></i>delete</button>
    `;
    userList.appendChild(li);
  });
}

function deleteUser(index) {
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}
