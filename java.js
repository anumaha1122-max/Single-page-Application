const API_URL = 'https://jsonplaceholder.typicode.com/users';

const viewList = document.getElementById('view-list');
const viewDetail = document.getElementById('view-detail');

// Fetch student data
async function fetchStudents() {
  try {
    const res = await fetch(API_URL);
    const students = await res.json();
    renderStudentList(students);
  } catch (error) {
    viewList.innerHTML = '<p>Failed to load student data.</p>';
  }
}

// Render the list view
function renderStudentList(students) {
  viewList.innerHTML = '';

  students.forEach(student => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${student.name}</h3>
      <p>Email: ${student.email}</p>
      <p>City: ${student.address.city}</p>
    `;

    card.addEventListener('click', () => showStudentDetail(student));
    viewList.appendChild(card);
  });
}

// Show student details
function showStudentDetail(student) {
  viewList.style.display = 'none';
  viewDetail.style.display = 'block';

  viewDetail.innerHTML = `
    <div class="card">
      <h2>${student.name}</h2>
      <p><strong>Username:</strong> ${student.username}</p>
      <p><strong>Email:</strong> ${student.email}</p>
      <p><strong>Phone:</strong> ${student.phone}</p>
      <p><strong>City:</strong> ${student.address.city}</p>
      <p><strong>Website:</strong> ${student.website}</p>
      <p><strong>Company:</strong> ${student.company.name}</p>
      <button id="backBtn">← Back to list</button>
    </div>
  `;

  document.getElementById('backBtn').addEventListener('click', () => {
    viewDetail.style.display = 'none';
    viewList.style.display = 'block';
  });
}

// Initial load
fetchStudents();
