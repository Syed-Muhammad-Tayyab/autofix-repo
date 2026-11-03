'use strict';



/**
 * MOBILE NAVBAR TOGGLE
 */

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");

navToggler.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});


/**
 * CLOSE MOBILE NAVBAR WHEN A LINK IS CLICKED
 */

const navLinks = document.querySelectorAll("[data-navbar] .navbar-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("active");
    navToggler.classList.remove("active");
  });
});
