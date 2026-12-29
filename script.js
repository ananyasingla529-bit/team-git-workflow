// Find the parts of the page we will work with
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// Run this when the Add button is clicked or Enter is pressed
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  const item = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const label = document.createElement("span");
  label.textContent = " " + text;

  // Cross out the text when the box is ticked
  checkbox.addEventListener("change", function () {
    label.classList.toggle("done", checkbox.checked);
  });

  item.appendChild(checkbox);
  item.appendChild(label);
  
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";

  // Remove this task when the button is clicked
  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.appendChild(deleteButton);
  list.appendChild(item);

  input.value = "";
  input.focus();
});