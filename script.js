const form = document.querySelector("form");
const cardContainer = document.querySelector(".card-container");
const dialog = document.querySelector("dialog");
const deleteButton = document.querySelector(".delete-button");

//checks if its the initial iteration
let isInitialized = false;

//Get form data and return it
const getFormData = (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());
  //Turn hasRead value into boolean
  const hasReadBoolean = data.hasRead === "true";
  addBookToLibrary(data.title, data.author, data.numberOfPages, hasReadBoolean);
  //Resets the form
  event.target.reset();
  //  Closes dialog after form submission
  dialog.close();
};

form.addEventListener("submit", getFormData);

//Manage Book entries with Array and Object
let myLibrary = [];

function Book(title, author, numberOfPages, hasRead) {
  // Safeguard if instances is created without new operator
  if (!new.target) {
    throw new error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.numberOfPages = numberOfPages;
  this.id = crypto.randomUUID();
  this.hasRead = hasRead;
}

//This creates only one function that can be used by every created instance - through prototypical inheritance (better then giving every instance a cloned version performance)
Book.prototype.updateReadStatus = function () {
  this.hasRead = !this.hasRead;
};

function toggleReadStatus(event) {
  // Update data
  const bookCard = event.target.closest(".card");
  const bookCardId = bookCard.dataset.id;
  const bookToToggle = myLibrary.find((book) => book.id === bookCardId);
  bookToToggle.updateReadStatus();

  // Update UI
  if (event.target.closest(".toggle")) {
    const toggleButton = event.target.closest(".toggle");
    const statusLabel = bookToToggle.hasRead ? "READ" : "UNREAD";
    bookCard.querySelector(".read-status").textContent = statusLabel;
    if (bookToToggle.hasRead) {
      bookCard.querySelector(".read-status").textContent = "READ";
      toggleButton.classList.add("status-read");
      toggleButton.classList.remove("status-unread");
    } else {
      bookCard.querySelector(".read-status").textContent = "UNREAD";
      toggleButton.classList.add("status-unread");
      toggleButton.classList.remove("status-read");
    }
  }
}

cardContainer.addEventListener("click", toggleReadStatus);

// Create a new book instance add it to book list
function addBookToLibrary(title, author, numberOfPages, hasRead) {
  // take params, create a book then store it in the array
  let book = new Book(title, author, numberOfPages, hasRead);
  myLibrary.push(book);
  //if not initialize iteration is not through skip this
  if (isInitialized === true) displayBook(book);
}

// Delete a book from the book list
function deleteBookFromLibrary(event) {
  if (event.target.closest(".delete-button")) {
    //UI update
    const bookCard = event.target.closest(".card");
    if (bookCard) bookCard.remove();
    //Data entry update
    const bookId = event.target.dataset.id;
    myLibrary = myLibrary.filter((book) => book.id !== bookId);
  } else return;
}
cardContainer.addEventListener("click", deleteBookFromLibrary);

//Display created book on website
function displayBook(data) {
  const cardHTML = `   <div class="card" data-id="${data.id}">
          <div class="card-img-container">
            <img
              src="./images/book-cover.svg"
              alt="placeholder for book cover"
            />
          </div>
          <div class="card-content-container">
            <h2 class="title">${data.title}</h2>
            <p class="author">${data.author}</p>
            <p class="pages">${data.numberOfPages} pages</p>
            <button class="delete-button" data-id="${data.id}">Delete</button>
          </div>
          <button class="toggle ${data.hasRead ? "status-read" : "status-unread"}">
            <p class="read-status">${data.hasRead ? "READ" : "UNREAD"}</p>
            <span class="toggle-text">click to toggle</span>
          </button>
        </div>`;

  cardContainer.insertAdjacentHTML("beforeend", cardHTML);
}

//Initializes the 3 starting books in the list
function initializeBookList() {
  addBookToLibrary(
    "Harry Potter and the Philosopher's Stone",
    "J.K. Rowling",
    223,
    false,
  );
  addBookToLibrary("The Shining", "Stephen King", 447, true);
  addBookToLibrary("The Last Wish", "Andrzej Sapkowski", 288, true);
  myLibrary.forEach((item) => displayBook(item));
  isInitialized = true;
}
initializeBookList();
