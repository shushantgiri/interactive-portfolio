// 1. Mobile menu: show or hide the menu when the Menu button is clicked
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("show");
});

// close the menu after a link is clicked (for mobile)
var menuLinks = document.querySelectorAll("#menu a");

for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    menu.classList.remove("show");
  });
}


// 2. Project filter: show only the cards of the selected type
// this function runs when a filter button is clicked (see onclick in index.html)
function filterProjects(type, button) {
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card");

  // remove "active" from all buttons, then add it to the clicked button
  for (var i = 0; i < filters.length; i++) {
    filters[i].classList.remove("active");
  }
  button.classList.add("active");

  // show the card if its type matches, otherwise hide it
  for (var j = 0; j < cards.length; j++) {
    if (type == "all" || cards[j].getAttribute("data-type") == type) {
      cards[j].style.display = "block";
    } else {
      cards[j].style.display = "none";
    }
  }
}

var form = document.getElementById("form");
var formMsg = document.getElementById("form-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name == "" || email == "" || message == "") {
    formMsg.style.color = "red";
    formMsg.textContent = "Please fill all the fields.";
  } else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    formMsg.style.color = "red";
    formMsg.textContent = "Please enter a valid email.";
  } else {
    formMsg.style.color = "green";
    formMsg.textContent = "Thank you " + name + "! Your message has been received.";
    form.reset();
  }
});
