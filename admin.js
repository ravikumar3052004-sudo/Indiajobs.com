const ADMIN_USER = 'admin';
const ADMIN_PASSWORD = 'admin123';
const loginPanel = document.querySelector('#loginPanel');
const dashboardPanel = document.querySelector('#dashboardPanel');
const loginForm = document.querySelector('#loginForm');
const loginError = document.querySelector('#loginError');
const noticeForm = document.querySelector('#noticeForm');
const jobForm = document.querySelector('#jobForm');
const updateForm = document.querySelector('#updateForm');
let data = getSiteData();

function formatDate(dateValue) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateValue));
}

function showDashboard() {
  loginPanel.classList.add('hidden');
  dashboardPanel.classList.remove('hidden');
  document.querySelector('#noticeInput').value = data.notice;
  renderAdminJobs();
  renderAdminUpdates();
}

function persistAndRender() {
  saveSiteData(data);
  renderAdminJobs();
  renderAdminUpdates();
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.querySelector('#username').value.trim();
  const password = document.querySelector('#password').value.trim();

  if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
    sessionStorage.setItem('indiaJobsAdminLoggedIn', 'true');
    showDashboard();
    return;
  }

  loginError.textContent = 'Galat username ya password.';
});

document.querySelector('#logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('indiaJobsAdminLoggedIn');
  dashboardPanel.classList.add('hidden');
  loginPanel.classList.remove('hidden');
});

noticeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  data.notice = document.querySelector('#noticeInput').value.trim();
  persistAndRender();
  alert('Notice save ho gaya.');
});

jobForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const currentId = document.querySelector('#jobId').value || `job-${Date.now()}`;
  const job = {
    id: currentId,
    title: document.querySelector('#jobTitle').value.trim(),
    department: document.querySelector('#jobDepartment').value.trim(),
    state: document.querySelector('#jobState').value.trim(),
    vacancy: Number(document.querySelector('#jobVacancy').value),
    startDate: document.querySelector('#jobStartDate').value,
    lastDate: document.querySelector('#jobLastDate').value,
    fee: document.querySelector('#jobFee').value.trim(),
    eligibility: document.querySelector('#jobEligibility').value.trim(),
    selection: document.querySelector('#jobSelection').value.trim(),
    apply: document.querySelector('#jobApply').value.trim(),
    link: document.querySelector('#jobLink').value.trim()
  };

  const existingIndex = data.recruitments.findIndex((item) => item.id === currentId);
  if (existingIndex >= 0) {
    data.recruitments[existingIndex] = job;
  } else {
    data.recruitments.unshift(job);
  }

  jobForm.reset();
  document.querySelector('#jobId').value = '';
  persistAndRender();
});

document.querySelector('#resetJobForm').addEventListener('click', () => {
  jobForm.reset();
  document.querySelector('#jobId').value = '';
});

updateForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const category = document.querySelector('#updateCategory').value;
  data[category].unshift({
    id: `${category}-${Date.now()}`,
    title: document.querySelector('#updateTitle').value.trim(),
    date: document.querySelector('#updateDate').value,
    link: document.querySelector('#updateLink').value.trim()
  });

  updateForm.reset();
  persistAndRender();
});

function renderAdminJobs() {
  const target = document.querySelector('#adminJobList');
  target.innerHTML = data.recruitments.map((job) => `
    <article class="admin-row">
      <div>
        <h4>${job.title}</h4>
        <p>${job.state} • ${Number(job.vacancy).toLocaleString('en-IN')} vacancy • Last date ${formatDate(job.lastDate)}</p>
      </div>
      <div class="row-actions">
        <button type="button" data-edit-job="${job.id}" class="btn secondary small">Edit</button>
        <button type="button" data-delete-job="${job.id}" class="btn danger small">Delete</button>
      </div>
    </article>
  `).join('');
}

function renderAdminUpdates() {
  const categoryNames = {
    admissions: 'Admission',
    results: 'Result',
    admitCards: 'Admit Card',
    answerKeys: 'Answer Key'
  };
  const target = document.querySelector('#adminUpdateList');
  target.innerHTML = Object.entries(categoryNames).map(([category, label]) => `
    <div class="update-admin-group">
      <h4>${label}</h4>
      ${data[category].map((item) => `
        <article class="admin-row">
          <div>
            <strong>${item.title}</strong>
            <p>${formatDate(item.date)}</p>
          </div>
          <button type="button" data-delete-update="${category}:${item.id}" class="btn danger small">Delete</button>
        </article>
      `).join('') || '<p class="empty-state">No update found.</p>'}
    </div>
  `).join('');
}

document.addEventListener('click', (event) => {
  const editId = event.target.dataset.editJob;
  const deleteId = event.target.dataset.deleteJob;
  const deleteUpdate = event.target.dataset.deleteUpdate;

  if (editId) {
    const job = data.recruitments.find((item) => item.id === editId);
    document.querySelector('#jobId').value = job.id;
    document.querySelector('#jobTitle').value = job.title;
    document.querySelector('#jobDepartment').value = job.department;
    document.querySelector('#jobState').value = job.state;
    document.querySelector('#jobVacancy').value = job.vacancy;
    document.querySelector('#jobStartDate').value = job.startDate;
    document.querySelector('#jobLastDate').value = job.lastDate;
    document.querySelector('#jobFee').value = job.fee;
    document.querySelector('#jobEligibility').value = job.eligibility;
    document.querySelector('#jobSelection').value = job.selection;
    document.querySelector('#jobApply').value = job.apply;
    document.querySelector('#jobLink').value = job.link;
    jobForm.scrollIntoView({ behavior: 'smooth' });
  }

  if (deleteId && confirm('Kya aap is recruitment ko delete karna chahte hain?')) {
    data.recruitments = data.recruitments.filter((job) => job.id !== deleteId);
    persistAndRender();
  }

  if (deleteUpdate && confirm('Kya aap is update ko delete karna chahte hain?')) {
    const [category, itemId] = deleteUpdate.split(':');
    data[category] = data[category].filter((item) => item.id !== itemId);
    persistAndRender();
  }
});

if (sessionStorage.getItem('indiaJobsAdminLoggedIn') === 'true') {
  showDashboard();
}
