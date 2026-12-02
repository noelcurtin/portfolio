const body = document.body;

const btnTheme = document.querySelector("#btn-theme");
const btnHamburger = document.querySelector(".fa-bars");

const addThemeClass = (bodyClass, btnClass) => {
  body.classList.remove("light", "dark");
  body.classList.add(bodyClass);

  btnTheme.classList.remove("fa-moon", "fa-sun");
  btnTheme.classList.add(btnClass);

  btnTheme.setAttribute(
    "aria-label",
    bodyClass === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
};

const getBodyTheme = localStorage.getItem("portfolio-theme") || "light";
const getBtnTheme = localStorage.getItem("portfolio-btn-theme") || "fa-moon";

addThemeClass(getBodyTheme, getBtnTheme);

const isDark = () => body.classList.contains("dark");

const setTheme = (bodyClass, btnClass) => {
  addThemeClass(bodyClass, btnClass);

  localStorage.setItem("portfolio-theme", bodyClass);
  localStorage.setItem("portfolio-btn-theme", btnClass);
};

const toggleTheme = () => (isDark() ? setTheme("light", "fa-moon") : setTheme("dark", "fa-sun"));

btnTheme.addEventListener("click", toggleTheme);

const displayList = () => {
  const navUl = document.querySelector(".nav__list");

  if (btnHamburger.classList.contains("fa-bars")) {
    btnHamburger.classList.remove("fa-bars");
    btnHamburger.classList.add("fa-times");
    navUl.classList.add("display-nav-list");
    btnHamburger.setAttribute("aria-expanded", "true");
  } else {
    btnHamburger.classList.remove("fa-times");
    btnHamburger.classList.add("fa-bars");
    navUl.classList.remove("display-nav-list");
    btnHamburger.setAttribute("aria-expanded", "false");
  }
};

btnHamburger.addEventListener("click", displayList);

const navLinks = document.querySelectorAll(".nav__list a");

const closeNav = () => {
  const navUl = document.querySelector(".nav__list");

  navUl.classList.remove("display-nav-list");
  btnHamburger.classList.remove("fa-times");
  btnHamburger.classList.add("fa-bars");
  btnHamburger.setAttribute("aria-expanded", "false");
};

navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

const scrollUp = () => {
  const btnScrollTop = document.querySelector(".scroll-top");

  if (body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
    btnScrollTop.style.display = "block";
  } else {
    btnScrollTop.style.display = "none";
  }
};

document.addEventListener("scroll", scrollUp);
