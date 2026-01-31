const studentsData = [
  { id: "S001", name: "Mahendran Veni", grade: "12", contact: "0771234567" },
  { id: "S002", name: "Harisha", grade: "11", contact: "0712345678" },
  // Add more students here if needed
];

function populateStudentTable(filteredStudents = studentsData) {
  const tbody = document.getElementById("student-list");
  tbody.innerHTML = ""; // Clear table

  filteredStudents.forEach((student) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>${student.contact}</td>
    `;
    tbody.appendChild(tr);
  });
}

function showStudentSuggestions() {
  const input = document.getElementById("studentSearchInput");
  const suggestions = document.getElementById("studentSuggestions");
  const filter = input.value.toLowerCase();

  if (!filter) {
    suggestions.style.display = "none";
    populateStudentTable(studentsData);
    return;
  }

  const matches = studentsData.filter((student) =>
    student.name.toLowerCase().startsWith(filter)
  );

  if (matches.length === 0) {
    suggestions.style.display = "none";
    populateStudentTable([]);
    return;
  }

  suggestions.innerHTML = "";
  matches.forEach((student) => {
    const li = document.createElement("li");
    li.textContent = student.name;
    li.onclick = () => selectStudentSuggestion(student.name);
    suggestions.appendChild(li);
  });
  suggestions.style.display = "block";

  // Also filter table rows as user types
  populateStudentTable(matches);
}

function selectStudentSuggestion(name) {
  const input = document.getElementById("studentSearchInput");
  input.value = name;
  document.getElementById("studentSuggestions").style.display = "none";

  const filtered = studentsData.filter((student) => student.name === name);
  populateStudentTable(filtered);
}

function addStudent() {
  const newId = `S00${studentsData.length + 1}`;
  const newName = prompt("Enter Student Name:");
  if (!newName) return alert("Name is required.");

  const newGrade = prompt("Enter Student Grade:");
  if (!newGrade) return alert("Grade is required.");

  const newContact = prompt("Enter Contact Number:");
  if (!newContact) return alert("Contact is required.");

  const newStudent = {
    id: newId,
    name: newName,
    grade: newGrade,
    contact: newContact,
  };

  studentsData.push(newStudent);
  populateStudentTable();
}

window.onload = () => populateStudentTable();
