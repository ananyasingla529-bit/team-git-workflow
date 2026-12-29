// Find the parts of the page we will work with
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// Stop the page from reloading when the form is submitted
form.addEventListener("submit", function (event) {
  event.preventDefault();
  // Adding tasks will be built in a feature branch
});
