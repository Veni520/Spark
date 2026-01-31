let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

function issueBook(event) {
  event.preventDefault();

  const student = document.getElementById("studentName").value;
  const book = document.getElementById("bookTitle").value;
  const date = document.getElementById("issueDate").value;

  const entry = { student, book, date };
  issuedBooks.push(entry);

  localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));
  document.getElementById("issueForm").reset();
  populateIssuedList();
}

function populateIssuedList() {
  const tbody = document.getElementById("issuedList");
  tbody.innerHTML = "";

  issuedBooks.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.student}</td>
      <td>${entry.book}</td>
      <td>${entry.date}</td>
      <td><button onclick="deleteIssued(${index})" class="delete-btn">🗑️ Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function deleteIssued(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    issuedBooks.splice(index, 1);
    localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));
    populateIssuedList();
  }
}

window.onload = () => populateIssuedList();
function showSuccess(message = "✅ Action completed successfully!") {
  const msgBox = document.getElementById("successMsg");
  msgBox.innerText = message;
  msgBox.style.display = "block";

  setTimeout(() => {
    msgBox.style.display = "none";
  }, 2500);
}

