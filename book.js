let books = JSON.parse(localStorage.getItem('books')) || [];

function displayBooks(filtered = books) {
  const bookList = document.getElementById('bookList');
  bookList.innerHTML = '';
  filtered.forEach((book, index) => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <h4>${book.title}</h4>
      <p>${book.category}</p>
      <button onclick="deleteBook(${index})">Delete</button>
    `;
    bookList.appendChild(card);
  });
}

function addBook() {
  const title = document.getElementById('bookTitle').value;
  const category = document.getElementById('bookCategory').value;

  if (title && category) {
    books.push({ title, category });
    localStorage.setItem('books', JSON.stringify(books));
    displayBooks();
    document.getElementById('bookTitle').value = '';
    document.getElementById('bookCategory').value = '';
  }
}

function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem('books', JSON.stringify(books));
  displayBooks();
}

function filterBooks(category) {
  if (category === 'all') {
    displayBooks();
  } else {
    const filtered = books.filter(book => book.category.toLowerCase() === category.toLowerCase());
    displayBooks(filtered);
  }
}

document.getElementById('searchInput').addEventListener('input', function () {
  const keyword = this.value.toLowerCase();
  const filtered = books.filter(book => book.title.toLowerCase().includes(keyword));
  displayBooks(filtered);
});

window.onload = displayBooks;
