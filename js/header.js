document.addEventListener("DOMContentLoaded", function () {
  // ===== Dropdown 功能 =====
  document.querySelectorAll(".toggle-dropdown").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault(); 
      var dropdown = this.nextElementSibling;
      dropdown.classList.toggle("open");

      
      document.querySelectorAll(".dropdown").forEach(item => {
        if (item !== dropdown) {
          item.classList.remove("open");
        }
      });

      e.stopPropagation();
    });
  });

  
  document.addEventListener("click", function () {
    document.querySelectorAll(".dropdown").forEach(item => {
      item.classList.remove("open");
    });
  });

  // ===== Hamburger 功能 =====
  const navToggle = document.querySelector(".nav-toggle");
  const navbar = document.querySelector(".navbar");
  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("nav-active");
    });
  }

  // ===== Menu 功能 =====
  const menu = document.querySelector(".menu");
  const hamburger = document.querySelector(".hamburger");
  if (hamburger && menu) {
    hamburger.addEventListener("click", () => {
      menu.classList.toggle("menu-open");
    });
  }

  // ===== Nav-link Active 狀態 =====
  const navLinks = document.querySelectorAll(".nav-link");

  
  navLinks.forEach(link => {
    link.addEventListener("click", function () {
      navLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // ===== 自動根據網址判斷 active =====
  const currentPath = window.location.pathname.split("/").pop(); 
  

  navLinks.forEach(link => {
    const linkPath = link.getAttribute("href");
    if (linkPath === currentPath || (linkPath === "index.html" && currentPath === "")) {
      navLinks.forEach(l => l.classList.remove("active")); 
      link.classList.add("active");
    }
  });
});