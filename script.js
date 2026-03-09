const form = document.querySelector("form");
const cardContainer = document.querySelector(".card-container");
const dialog = document.querySelector("dialog");
//checks if its the initial iteration
let isInitialized = false;

//Get form data and return it
const getFormData = (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());
  addBookToLibrary(data.title, data.author, data.numberOfPages, data.hasRead);
  event.target.reset();
  dialog.close();
};

form.addEventListener("submit", getFormData);

//Manage Book entries with Array and Object
const myLibrary = [];

function Book(title, author, numberOfPages, hasRead) {
  // the constructor...
  if (!new.target) {
    throw error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.numberOfPages = numberOfPages;
  this.id = crypto.randomUUID();
  this.hasRead = hasRead;
}

// Create a new book instance add it to book list
function addBookToLibrary(title, author, numberOfPages, hasRead) {
  // take params, create a book then store it in the array
  let book = new Book(title, author, numberOfPages, hasRead);
  myLibrary.push(book);
  //if not initialize iteration is not through skip this
  if (isInitialized === true) displayBook(book); //test
  console.log(myLibrary);
}

//Display created book on website
function displayBook(data) {
  const cardHTML = `   <div class="card" data-id="${data.id}">
          <div class="card-img-container">
            <img
              src="./images/book-cover.png"
              alt="placeholder for book cover"
            />
          </div>
          <div class="card-content-container">
            <h2 class="title">${data.title}</h2>
            <p class="author">${data.author}</p>
            <p class="pages">${data.numberOfPages} pages</p>
          </div>
          <button class="toggle">
            <p class="read-status">${data.hasRead === "true" ? "READ" : "UNREAD"}</p>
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
    "false",
  );
  addBookToLibrary("The Shining", "Stephen King", 447, "true");
  addBookToLibrary("The Last Wish", "Andrzej Sapkowski", 288, "true");
  myLibrary.forEach((item) => displayBook(item));
  isInitialized = true;
}
initializeBookList();
