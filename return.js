let returnedBooks = JSON.parse(localStorage.getItem("returnedBooks")) || [];

function returnBook(event) {
  event.preventDefault();

  const student = document.getElementById("studentNameReturn").value;
  const book = document.getElementById("bookTitleReturn").value;
  const date = document.getElementById("returnDate").value;

  const entry = { student, book, date };
  returnedBooks.push(entry);

  localStorage.setItem("returnedBooks", JSON.stringify(returnedBooks));
  document.getElementById("returnForm").reset();
  populateReturnedList();
}

function populateReturnedList() {
  const tbody = document.getElementById("returnedList");
  tbody.innerHTML = "";

  returnedBooks.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.student}</td>
      <td>${entry.book}</td>
      <td>${entry.date}</td>
      <td><button onclick="deleteReturned(${index})" class="delete-btn">🗑️ Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function deleteReturned(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    returnedBooks.splice(index, 1);
    localStorage.setItem("returnedBooks", JSON.stringify(returnedBooks));
    populateReturnedList();
  }
}

window.onload = () => populateReturnedList();
function showSuccess(message = "✅ Action completed successfully!") {
  const msgBox = document.getElementById("successMsg");
  msgBox.innerText = message;
  msgBox.style.display = "block";

  setTimeout(() => {
    msgBox.style.display = "none";
  }, 2500);
}
