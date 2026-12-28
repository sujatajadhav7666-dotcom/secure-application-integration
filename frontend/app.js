const statusEl = document.getElementById('status');
const listEl = document.getElementById('list');
const retryBtn = document.getElementById('retryBtn');

async function loadInternships() {
  statusEl.textContent = 'Loading internships...';
  retryBtn.style.display = 'none';
  try {
    const res = await fetch('/api/internships');
    if (!res.ok) throw new Error('Failed');
    const data = await res.json();
    statusEl.textContent = '';
    listEl.innerHTML = data.map(i => `<div><b>${i.title}</b> - ${i.company}</div>`).join('');
    document.getElementById('internshipId').innerHTML =
      '<option value="">Select Internship</option>' +
      data.map(i => `<option value="${i.id}">${i.title}</option>`).join('');
  } catch (e) {
    statusEl.textContent = 'Failed to load. Please check connection.';
    retryBtn.style.display = 'block';
  }
}

retryBtn.onclick = loadInternships;
loadInternships();

document.getElementById('applyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const internshipId = document.getElementById('internshipId').value;

  document.getElementById('nameError').textContent =
    name.length < 3 ? 'Name must be at least 3 characters' : '';
  document.getElementById('emailError').textContent =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Valid email is required' : '';
  document.getElementById('internshipError').textContent =
    !internshipId ? 'Please select an internship' : '';

  if (name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !internshipId) return;

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Submitting...';

  try {
    const res = await fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, internshipId })
    });
    const data = await res.json();
    document.getElementById('formStatus').textContent =
      res.ok ? data.message : (data.error || 'Validation failed on server');
  } catch {
    document.getElementById('formStatus').textContent = 'Network error. Please retry.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Submit Application';
  }
});