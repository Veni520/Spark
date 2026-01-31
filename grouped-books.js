const categories = ["Tamil", "Sinhala", "English", "IT", "Science", "Novels", "Poem"];
const books = JSON.parse(localStorage.getItem("booksData")) || [];

function groupBooksByCategory() {
  const container = document.getElementById("book-sections");

  categories.forEach(category => {
    const sectionBooks = books.filter(book => book.category.toLowerCase() === category.toLowerCase());

    if (sectionBooks.length > 0) {
      const section = document.createElement("section");
      section.className = "book-section";

      const title = document.createElement("h2");
      title.textContent = category + " Books";
      section.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "book-grid";

      sectionBooks.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const img = document.createElement("img");
        img.src = book.image || "https://via.placeholder.com/150x220?text=Book";
        img.alt = book.title;

        const info = document.createElement("div");
        info.className = "book-info";
        info.innerHTML = `
          <h3>${book.title}</h3>
          <p>${book.author}</p>
          <button class="${book.status === 'Issued' ? 'disabled' : 'active'}">
            ${book.status}
          </button>
        `;

        card.appendChild(img);
        card.appendChild(info);
        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    }
  });
}

window.onload = groupBooksByCategory;
