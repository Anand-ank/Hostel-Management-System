const API = '/api/v1/hostelstudents';
let students = [];

const $ = id => document.getElementById(id);
const money = value => '₹' + Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const dateText = value => value ? String(value).slice(0, 10) : '—';

function toast(message, error = false) {
  const element = $('toast');
  element.textContent = message;
  element.className = 'toast show' + (error ? ' error' : '');
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => { element.className = 'toast'; }, 2800);
}

async function request(path = '', options = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      message = data.message || data.error || message;
      if (data.details && typeof data.details === 'object') {
        message += ': ' + Object.entries(data.details)
          .map(([field, reason]) => `${field}: ${reason}`).join('; ');
      }
    } catch (_) {
      // Keep the HTTP status message when the server response is not JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : null;
}

function normalizeList(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.content)) return data.content;
  return [];
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderRows(list, target, compact = false) {
  const columns = compact ? 5 : 8;
  if (!list.length) {
    $(target).innerHTML = `<tr><td colspan="${columns}" class="empty-cell">No student records found.</td></tr>`;
    return;
  }

  $(target).innerHTML = list.map(student => {
    const pending = Number(student.totalFees || 0) - Number(student.feesPaid || 0);
    if (compact) {
      return `<tr>
        <td><span class="student-name">${esc(student.studentName)}</span><span class="sub-id">ID #${esc(student.studentId)}</span></td>
        <td>${esc(student.roomNumber)}</td>
        <td>${dateText(student.admissionDate)}</td>
        <td>${money(student.totalFees)}</td>
        <td>${money(pending)}</td>
      </tr>`;
    }
    return `<tr>
      <td>#${esc(student.studentId)}</td>
      <td><span class="student-name">${esc(student.studentName)}</span></td>
      <td>${esc(student.roomNumber)}</td>
      <td>${dateText(student.admissionDate)}</td>
      <td>${money(student.totalFees)}</td>
      <td>${money(student.feesPaid)}</td>
      <td>${money(pending)}</td>
      <td><button type="button" class="action-btn" data-edit="${esc(student.studentId)}">Edit</button>
          <button type="button" class="action-btn delete" data-delete="${esc(student.studentId)}">Delete</button></td>
    </tr>`;
  }).join('');
}

function updateStats() {
  const total = students.reduce((sum, student) => sum + Number(student.totalFees || 0), 0);
  const paid = students.reduce((sum, student) => sum + Number(student.feesPaid || 0), 0);
  $('totalStudents').textContent = students.length;
  $('totalFeesSummary').textContent = money(total);
  $('feesPaidSummary').textContent = money(paid);
  $('pendingFees').textContent = money(total - paid);
  renderRows(students.slice(-5).reverse(), 'recentTable', true);
}

async function loadStudents() {
  try {
    students = normalizeList(await request());
    updateStats();
    const query = $('searchInput').value.trim().toLowerCase();
    const visibleStudents = query
      ? students.filter(student =>
          [student.studentName, student.roomNumber, student.studentId]
            .some(value => String(value ?? '').toLowerCase().includes(query)))
      : students;
    renderRows(visibleStudents, 'studentsTable');
    $('connectionText').textContent = 'Connected to localhost:8080';
    document.querySelector('.status-dot').classList.add('online');
  } catch (error) {
    $('connectionText').textContent = 'Connection unavailable';
    document.querySelector('.status-dot').classList.remove('online');
    $('studentsTable').innerHTML =
      '<tr><td colspan="8" class="empty-cell">Could not load students. Make sure Spring Boot is running.</td></tr>';
    toast(error.message, true);
  }
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(page =>
    page.classList.toggle('active-page', page.id === id));
  document.querySelectorAll('.nav-item').forEach(button =>
    button.classList.toggle('active', button.dataset.target === id));
  $('pageTitle').textContent = id[0].toUpperCase() + id.slice(1);
  if (id === 'students' || id === 'dashboard') loadStudents();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-item').forEach(button =>
  button.addEventListener('click', () => showPage(button.dataset.target)));

document.querySelectorAll('[data-go]').forEach(button =>
  button.addEventListener('click', () => showPage(button.dataset.go)));

function clearForm() {
  $('studentForm').reset();
  $('studentId').value = '';
  $('formHeading').textContent = 'Add new student';
  $('saveStudentBtn').textContent = 'Save student';
  $('formMessage').textContent = '';
}

function openForm() {
  showPage('students');
  clearForm();
  $('studentFormCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('studentName').focus();
}

$('topAddBtn').addEventListener('click', openForm);
$('addStudentBtn').addEventListener('click', openForm);
$('clearFormBtn').addEventListener('click', clearForm);
$('cancelEditBtn').addEventListener('click', clearForm);

$('studentForm').addEventListener('submit', async event => {
  event.preventDefault();

  const id = $('studentId').value;
  const totalFeesText = $('totalFees').value.trim();
  const feesPaidText = $('feesPaid').value.trim();
  const body = {
    studentName: $('studentName').value.trim(),
    roomNumber: $('roomNumber').value.trim(),
    admissionDate: $('admissionDate').value,
    totalFees: Number(totalFeesText),
    feesPaid: Number(feesPaidText)
  };

  if (!body.studentName || !body.roomNumber || !body.admissionDate ||
      totalFeesText === '' || feesPaidText === '') {
    toast('Please fill in all student details.', true);
    return;
  }
  if (!Number.isFinite(body.totalFees) || !Number.isFinite(body.feesPaid) ||
      body.totalFees < 0 || body.feesPaid < 0) {
    toast('Enter valid non-negative fee amounts.', true);
    return;
  }
  if (body.feesPaid > body.totalFees) {
    toast('Fees paid cannot exceed total fees.', true);
    return;
  }

  const saveButton = $('saveStudentBtn');
  saveButton.disabled = true;
  saveButton.textContent = id ? 'Updating…' : 'Saving…';
  $('formMessage').textContent = '';

  try {
    await request(id ? `/${encodeURIComponent(id)}` : '', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(body)
    });
    toast(id ? 'Student updated successfully.' : 'Student added successfully.');
    clearForm();
    await loadStudents();
  } catch (error) {
    $('formMessage').textContent = error.message;
    toast(error.message, true);
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = $('studentId').value ? 'Update student' : 'Save student';
  }
});

$('studentsTable').addEventListener('click', async event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const student = students.find(item => String(item.studentId) === editId);
    if (!student) {
      toast('Student record was not found. Refresh the list.', true);
      return;
    }
    $('studentId').value = student.studentId;
    $('studentName').value = student.studentName || '';
    $('roomNumber').value = student.roomNumber || '';
    $('admissionDate').value = dateText(student.admissionDate);
    $('totalFees').value = student.totalFees ?? '';
    $('feesPaid').value = student.feesPaid ?? '';
    $('formHeading').textContent = 'Update student';
    $('saveStudentBtn').textContent = 'Update student';
    $('formMessage').textContent = '';
    $('studentFormCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('studentName').focus();
  }

  if (deleteId && window.confirm(`Delete student ID ${deleteId}? This cannot be undone.`)) {
    try {
      await request(`/${encodeURIComponent(deleteId)}`, { method: 'DELETE' });
      toast('Student deleted successfully.');
      await loadStudents();
    } catch (error) {
      toast(error.message, true);
    }
  }
});

$('searchInput').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = students.filter(student =>
    [student.studentName, student.roomNumber, student.studentId]
      .some(value => String(value ?? '').toLowerCase().includes(query)));
  renderRows(filtered, 'studentsTable');
});

$('refreshBtn').addEventListener('click', loadStudents);
$('studentsRefresh').addEventListener('click', loadStudents);

function reportTable(data) {
  const list = normalizeList(data);
  if (!list.length) return '<p>No matching records found.</p>';
  return `<table><thead><tr><th>ID</th><th>STUDENT</th><th>ROOM</th><th>PENDING</th></tr></thead><tbody>
    ${list.map(student => `<tr>
      <td>${esc(student.studentId ?? '—')}</td>
      <td>${esc(student.studentName)}</td>
      <td>${esc(student.roomNumber)}</td>
      <td>${money(Number(student.totalFees || 0) - Number(student.feesPaid || 0))}</td>
    </tr>`).join('')}
  </tbody></table>`;
}

async function runReport(type) {
  const targetId = type === 'pending' ? 'pendingResult'
    : type === 'room' ? 'roomResult' : 'admissionsResult';
  const target = $(targetId);
  target.textContent = 'Loading report…';

  try {
    let path;
    if (type === 'pending') {
      path = '/reports/pendingfees';
    } else if (type === 'room') {
      const room = $('reportRoom').value.trim();
      if (!room) throw new Error('Please enter a room number.');
      path = '/reports/room?roomNo=' + encodeURIComponent(room);
    } else {
      const start = $('reportStart').value;
      const end = $('reportEnd').value;
      if (!start || !end || start > end) {
        throw new Error('Please select a valid date range.');
      }
      path = `/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`;
    }
    target.innerHTML = reportTable(await request(path));
  } catch (error) {
    target.textContent = error.message;
    toast(error.message, true);
  }
}

document.querySelectorAll('[data-report]').forEach(button =>
  button.addEventListener('click', () => runReport(button.dataset.report)));

$('reportsRefresh').addEventListener('click', async () => {
  await Promise.all(['pending', 'room', 'admissions'].map(runReport));
});

$('todayLabel').textContent = new Date().toLocaleDateString('en-IN', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
});

loadStudents();
