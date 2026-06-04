const data = getSiteData();
const stateFilter = document.querySelector('#stateFilter');
const recruitmentList = document.querySelector('#recruitmentList');

function formatDate(dateValue) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateValue));
}

function renderStats() {
  const states = new Set(data.recruitments.map((job) => job.state));
  document.querySelector('#totalJobs').textContent = data.recruitments.length;
  document.querySelector('#totalAdmissions').textContent = data.admissions.length;
  document.querySelector('#totalResults').textContent = data.results.length;
  document.querySelector('#totalStates').textContent = states.size;
  document.querySelector('#siteNotice').textContent = data.notice;
}

function renderStateFilter() {
  const states = [...new Set(data.recruitments.map((job) => job.state))].sort();
  states.forEach((state) => {
    const option = document.createElement('option');
    option.value = state;
    option.textContent = state;
    stateFilter.appendChild(option);
  });
}

function renderRecruitments(selectedState = 'All') {
  const filteredJobs = selectedState === 'All'
    ? data.recruitments
    : data.recruitments.filter((job) => job.state === selectedState || job.state === 'All India');

  recruitmentList.innerHTML = filteredJobs.map((job) => `
    <article class="job-card">
      <div class="job-card-head">
        <span>${job.state}</span>
        <strong>${Number(job.vacancy).toLocaleString('en-IN')} Vacancy</strong>
      </div>
      <h3>${job.title}</h3>
      <p class="department">${job.department}</p>
      <dl class="job-meta">
        <div><dt>Start</dt><dd>${formatDate(job.startDate)}</dd></div>
        <div><dt>Last Date</dt><dd>${formatDate(job.lastDate)}</dd></div>
        <div><dt>Fee</dt><dd>${job.fee}</dd></div>
      </dl>
      <details>
        <summary>Full Details Dekhein</summary>
        <p><strong>Eligibility:</strong> ${job.eligibility}</p>
        <p><strong>Selection Process:</strong> ${job.selection}</p>
        <p><strong>How to Apply:</strong> ${job.apply}</p>
      </details>
      <a class="btn primary full" href="${job.link}" target="_blank" rel="noreferrer">Apply / Notification</a>
    </article>
  `).join('');

  if (!filteredJobs.length) {
    recruitmentList.innerHTML = '<p class="empty-state">Is state ke liye abhi koi vacancy publish nahi hai.</p>';
  }
}

function renderUpdateList(selector, updates) {
  const target = document.querySelector(selector);
  target.innerHTML = updates.map((item) => `
    <a class="update-row" href="${item.link}" target="_blank" rel="noreferrer">
      <span>${item.title}</span>
      <time>${formatDate(item.date)}</time>
    </a>
  `).join('');
}

renderStats();
renderStateFilter();
renderRecruitments();
renderUpdateList('#admissionList', data.admissions);
renderUpdateList('#resultList', data.results);
renderUpdateList('#admitCardList', data.admitCards);
renderUpdateList('#answerKeyList', data.answerKeys);

stateFilter.addEventListener('change', (event) => renderRecruitments(event.target.value));
