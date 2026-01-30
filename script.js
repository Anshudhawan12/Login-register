const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

let items = [];

/* LOGIN */
function login(e) {
  e.preventDefault();
  const user = username.value;
  const pass = password.value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    localStorage.setItem("role", "admin");
    window.location.href = "dashboard.html";
  } else {
    msg.innerText = "❌ Not an admin";
  }
}

/* PROTECT DASHBOARD */
if (window.location.pathname.includes("dashboard")) {
  if (localStorage.getItem("role") !== "admin") {
    alert("Unauthorized!");
    window.location.href = "index.html";
  }
}

/* ADD ITEM */
function addItem() {
  const input = document.getElementById("item");
  if (!input.value.trim()) return;

  items.push(input.value);
  input.value = "";
  renderItems(items);
}

/* DELETE ITEM */
function deleteItem(index) {
  items.splice(index, 1);
  renderItems(items);
}

/* FILTER ITEMS */
function filterItems() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = items.filter(item =>
    item.toLowerCase().includes(query)
  );
  renderItems(filtered);
}

/* RESET ITEMS */
function resetItems() {
  items = [];
  document.getElementById("search").value = "";
  renderItems(items);
}

/* RENDER */
function renderItems(arr) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  arr.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item}
      <button onclick="deleteItem(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

/* LOGOUT */
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}
