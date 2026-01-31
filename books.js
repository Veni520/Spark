let booksData = JSON.parse(localStorage.getItem("booksData")) || [];

function populateTable(filteredBooks = booksData) {
  const tbody = document.getElementById('book-list');
  tbody.innerHTML = '';

  filteredBooks.forEach(book => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.category}</td>
      <td>${book.status}</td>
    `;
    tbody.appendChild(tr);
  });
}

function filterBooks() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const rows = document.querySelectorAll("#book-list tr");

  rows.forEach(row => {
    const rowText = row.innerText.toLowerCase();
    row.style.display = rowText.includes(input) ? "" : "none";
  });
}

function showSuggestions() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const suggestions = document.getElementById("suggestions");

  if (!input) {
    suggestions.style.display = "none";
    populateTable(booksData);
    return;
  }

  const matches = booksData.filter(book =>
    book.title.toLowerCase().startsWith(input)
  );

  suggestions.innerHTML = "";
  if (matches.length === 0) {
    suggestions.style.display = "none";
    return;
  }

  matches.forEach(book => {
    const li = document.createElement("li");
    li.textContent = book.title;
    li.onclick = () => selectSuggestion(book.title);
    suggestions.appendChild(li);
  });

  suggestions.style.display = "block";
  populateTable(matches);
}

function selectSuggestion(title) {
  const input = document.getElementById("searchInput");
  input.value = title;
  document.getElementById("suggestions").style.display = "none";

  const filtered = booksData.filter(book => book.title === title);
  populateTable(filtered);
}

window.onload = () => populateTable();


