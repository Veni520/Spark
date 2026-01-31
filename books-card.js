const classicBooks = [
  {
    title: "No Name",
    author: "Wilkie Collins",
    image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    status: "Read",
  },
  {
    title: "Hamlet",
    author: "William Shakespeare",
    image: "https://covers.openlibrary.org/b/id/8235117-L.jpg",
    status: "Read",
  },
  {
    title: "The Secret Agent",
    author: "Joseph Conrad",
    image: "https://covers.openlibrary.org/b/id/8225631-L.jpg",
    status: "Checked Out",
  },
  {
    title: "Frankenstein",
    author: "Mary Shelley",
    image: "https://covers.openlibrary.org/b/id/8281999-L.jpg",
    status: "Read",
  },
];

const featuredBooks = [
  {
    title: "The Gruffalo",
    author: "Julia Donaldson",
    image: "https://covers.openlibrary.org/b/id/8228326-L.jpg",
    status: "Borrow",
  },
  {
    title: "The War of the Worlds",
    author: "H.G. Wells",
    image: "https://covers.openlibrary.org/b/id/8230000-L.jpg",
    status: "Borrow",
  },
  {
    title: "Wuthering Heights",
    author: "Emily Brontë",
    image: "https://covers.openlibrary.org/b/id/8230640-L.jpg",
    status: "Borrow",
  },
];

function renderBooks(books, containerId) {
  const container = document.getElementById(containerId);
  books.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}" />
      <div class="book-info">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <button class="${book.status === 'Checked Out' ? 'disabled' : 'active'}">
          ${book.status}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

renderBooks(classicBooks, "classic-books");
renderBooks(featuredBooks, "featured-books");
