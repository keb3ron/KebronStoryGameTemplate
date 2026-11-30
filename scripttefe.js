const body = document.querySelector("body"),
  nav = document.querySelector("nav"),
  modeToggle = document.querySelector(".dark-light"),
  searchToggle = document.querySelector(".searchToggle"),
  sideMenu = document.getElementById("sideMenu");
let getMode = localStorage.getItem("mode");
if (getMode && getMode === "dark-mode") {
  body.classList.add("dark");
}
// js code to toggle dark and light mode
modeToggle.addEventListener("click", () => {
  modeToggle.classList.toggle("active");
  body.classList.toggle("dark");
  // js code to keep user selected mode even page refresh or file reopen
  if (!body.classList.contains("dark")) {
    localStorage.setItem("mode", "light-mode");
  } else {
    localStorage.setItem("mode", "dark-mode");
  }
});
// js code to toggle search box
searchToggle.addEventListener("click", () => {
  searchToggle.classList.toggle("active");
});
// sidebar: Bootstrap opens and closes it, we hide the logo while it is open
sideMenu.addEventListener("show.bs.offcanvas", () => {
  nav.classList.add("active");
});
sideMenu.addEventListener("hide.bs.offcanvas", () => {
  nav.classList.remove("active");
});
// click outside the sidebar to close it, like before
document.addEventListener("click", e => {
  if (sideMenu.classList.contains("show") && !sideMenu.contains(e.target) && !e.target.classList.contains("sidebarOpen")) {
    bootstrap.Offcanvas.getInstance(sideMenu).hide();
  }
});

const btns = document.querySelectorAll('.btn');
const storeProducts = document.querySelectorAll('.store-product');
for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener('click', (e) => {
    e.preventDefault()
    const filter = e.target.dataset.filter;
    storeProducts.forEach((product) => {
      if (filter === 'all') {
        product.parentElement.style.display = ''
      } else {
        if (product.classList.contains(filter)) {
          product.parentElement.style.display = ''
        } else {
          product.parentElement.style.display = 'none'
        }
      }
    });
  });
};
// SEARCH FILTER
const search = document.getElementById("search");
const productName = document.querySelectorAll(".product-details h2");
search.addEventListener("keyup", filterProducts);

function filterProducts(e) {
  const text = e.target.value.toLowerCase();
  productName.forEach(function(product) {
    const item = product.firstChild.textContent;
    if (item.toLowerCase().indexOf(text) != -1) {
      product.parentElement.parentElement.parentElement.style.display = ""
    } else {
      product.parentElement.parentElement.parentElement.style.display = "none"
    }
  })
}