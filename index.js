// app.js

const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const listContainer = document.getElementById("listContainer");

// Load items from Local Storage
let items = JSON.parse(localStorage.getItem("items")) || [];

// Display items when page loads
displayItems();


// Add Item
addBtn.addEventListener("click", function () {

  const inputValue = itemInput.value.trim();

  if (inputValue === "") {
    alert("Please enter an item");
    return;
  }

  items.push(inputValue);

  saveToLocalStorage();

  displayItems();

  itemInput.value = "";
});


// Display Items
function displayItems() {

  listContainer.innerHTML = "";

  items.forEach(function (item, index) {

    // Create LI
    const li = document.createElement("li");

    li.className =
      "bg-slate-700 text-white p-4 rounded-xl flex justify-between items-center";

    // Text
    const span = document.createElement("span");
    span.textContent = item;

    // Button Container
    const buttonDiv = document.createElement("div");
    buttonDiv.className = "flex gap-2";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-warning btn-sm";

    editBtn.addEventListener("click", function () {

      const updatedItem = prompt("Edit item:", item);

      if (updatedItem !== null && updatedItem.trim() !== "") {

        items[index] = updatedItem.trim();

        saveToLocalStorage();

        displayItems();
      }
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-error btn-sm";

    deleteBtn.addEventListener("click", function () {

      items.splice(index, 1);

      saveToLocalStorage();

      displayItems();
    });

    // Append Buttons
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    // Append to LI
    li.appendChild(span);
    li.appendChild(buttonDiv);

    // Append to UL
    listContainer.appendChild(li);
  });
}


// Save Data
function saveToLocalStorage() {

  localStorage.setItem("items", JSON.stringify(items));
}