class LibraryModel {
  constructor() {
    this._library = [];
  }

  addBook(book) {
    this._library.push(book);
  }

  deleteBook(bookId) {
    this._library = this._library.filter((book) => book._id !== bookId);
  }

  toggleReadStatus(bookId) {
    // Update data
    const bookToToggle = this._library.find((book) => book._id === bookId);
    bookToToggle.toggleRead();
    return bookToToggle.hasRead;
  }
}
//////////////////////////////////////////////////////////////////////////////
class Book {
  constructor(title, author, numberOfPages, hasRead) {
    this._title = title;
    this._author = author;
    this._numberOfPages = numberOfPages;
    this._hasRead = hasRead;
    this._id = crypto.randomUUID();
  }
  toggleRead() {
    this._hasRead = !this._hasRead;
  }
}
//////////////////////////////////////////////////////////////////////////////
class LibraryView {
  constructor() {
    this._form = document.querySelector("form");
    this._cardContainer = document.querySelector(".card-container");
    this._dialog = document.querySelector("dialog");
    this._deleteButton = document.querySelector(".delete-button");
  }
  //Display created book on website
  displayBook(data) {
    const cardHTML = `   <div class="card" data-id="${data._id}">
          <div class="card-img-container">
            <img
              src="./images/book-cover.svg"
              alt="placeholder for book cover"
            />
          </div>
          <div class="card-content-container">
            <h2 class="title">${data._title}</h2>
            <p class="author">${data._author}</p>
            <p class="pages">${data._numberOfPages} pages</p>
            <button class="delete-button" data-id="${data._id}">Delete</button>
          </div>
          <button class="toggle ${data._hasRead ? "status-read" : "status-unread"}">
            <p class="read-status">${data._hasRead ? "READ" : "UNREAD"}</p>
            <span class="toggle-text">click to toggle</span>
          </button>
        </div>`;

    this._cardContainer.insertAdjacentHTML("beforeend", cardHTML);
  }

  deleteBookUI(cardElement) {
    if (cardElement) cardElement.remove();
  }

  updateReadStateUI(btnToggle) {
    if (!btnToggle.classList.contains("status-read")) {
      btnToggle.querySelector(".read-status").textContent = "READ";
      btnToggle.classList.add("status-read");
      btnToggle.classList.remove("status-unread");
    } else {
      btnToggle.querySelector(".read-status").textContent = "UNREAD";
      btnToggle.classList.add("status-unread");
      btnToggle.classList.remove("status-read");
    }
  }
}
//////////////////////////////////////////////////////////////////////////////
class LibraryController {
  constructor() {
    this._isInitialized = false;
    this._view = new LibraryView();
    this._view._form.addEventListener("submit", (e) => this.getFormData(e));
    this._model = new LibraryModel();
    this._view._cardContainer.addEventListener("click", (e) =>
      this.clearData(e),
    );
    this._view._cardContainer.addEventListener("click", (e) =>
      this.updateState(e),
    );
  }

  clearData(event) {
    if (event.target.closest(".delete-button")) {
      // Update UI
      const cardElement = event.target.closest(".card");
      this._view.deleteBookUI(cardElement);
      //Update data
      const bookId = event.target.dataset.id;
      this._model.deleteBook(bookId);
    }
  }

  updateState(event) {
    if (event.target.closest(".toggle")) {
      const btnToggle = event.target.closest(".toggle");
      const bookCard = event.target.closest(".card");
      const bookId = bookCard.dataset.id;
      // Update UI
      this._view.updateReadStateUI(btnToggle);
      // Update Data
      this._model.toggleReadStatus(bookId);
    }
  }

  //Get form data and return it
  getFormData(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    //Turn hasRead value into boolean
    const hasReadBoolean = data.hasRead === "true";
    // Creates a new book instance
    const book = new Book(
      data.title,
      data.author,
      data.numberOfPages,
      hasReadBoolean,
    );
    this._model.addBook(book);
    this._view.displayBook(book);
    //Resets the form
    event.target.reset();
  }

  //Initializes the 3 starting books in the list
  init() {
    const book1 = new Book(
      "Harry Potter and the Philosopher's Stone",
      "J.K. Rowling",
      223,
      false,
    );
    const book2 = new Book("The Shining", "Stephen King", 447, true);
    const book3 = new Book("The Last Wish", "Andrzej Sapkowski", 288, true);
    this._model.addBook(book1);
    this._model.addBook(book2);
    this._model.addBook(book3);
    this._view.displayBook(book1);
    this._view.displayBook(book2);
    this._view.displayBook(book3);
  }
}
const app = new LibraryController();
app.init();
