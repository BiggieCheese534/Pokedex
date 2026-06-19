let home = document.getElementById("home");

let submenu = document.getElementById("subMenu");

let menu = document.getElementById("menu");

const id = localStorage.getItem("selectedPokemonId");





home.addEventListener("click", function() {
  if(window.location.href !== "file:///C:/Users/User/Desktop/Projekt/Main.html") {
    window.location.href = "../Main.html";
  }else {
    window.location.href = "Main.html";
  }
    
});

$(document).ready(function() {
  let isOpen = false;

  $("#menu").on("click", function() {
    if (!isOpen) {
      $("#subMenu").removeClass("close").addClass("open");
      isOpen = true;
    } else {
      $("#subMenu").removeClass("open").addClass("close");
      isOpen = false;
    }
  });
});

window.addEventListener("scroll", function() {
  const header = document.querySelector("header");
  if (window.scrollY > 0) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});



