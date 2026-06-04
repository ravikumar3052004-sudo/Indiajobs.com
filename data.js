const defaultSiteData = {
  notice: 'Official notification check karke hi form apply karein. Yeh website sirf educational information ke liye hai.',
  recruitments: [
    {
      id: 'job-1',
      title: 'Bihar Police Constable Recruitment 2026',
      department: 'Bihar Police Department',
      state: 'Bihar',
      vacancy: 12500,
      startDate: '2026-06-10',
      lastDate: '2026-07-15',
      fee: 'General/OBC: ₹500, SC/ST: ₹250',
      eligibility: '12th pass candidates age limit aur physical standard ke according apply kar sakte hain.',
      selection: 'Written exam, physical test, document verification aur medical test.',
      apply: 'Official website par registration karein, form details bharein, documents upload karein, fee payment karein aur final print nikaal lein.',
      link: 'https://example.com/bihar-police'
    },
    {
      id: 'job-2',
      title: 'UP Teacher Vacancy 2026',
      department: 'Basic Education Department',
      state: 'Uttar Pradesh',
      vacancy: 8200,
      startDate: '2026-06-20',
      lastDate: '2026-08-01',
      fee: 'General/OBC: ₹600, SC/ST: ₹300',
      eligibility: 'Graduation, B.Ed/D.El.Ed aur valid teacher eligibility test required.',
      selection: 'Merit list, written test aur document verification ke basis par selection.',
      apply: 'Online application portal par account banakar form bharein aur final submit se pehle preview verify karein.',
      link: 'https://example.com/up-teacher'
    },
    {
      id: 'job-3',
      title: 'Railway Group D Recruitment 2026',
      department: 'Indian Railway',
      state: 'All India',
      vacancy: 32000,
      startDate: '2026-07-01',
      lastDate: '2026-08-10',
      fee: 'General/OBC: ₹500, SC/ST/PwD: ₹250',
      eligibility: '10th pass / ITI candidates notification ke trade wise rules ke according eligible honge.',
      selection: 'Computer based test, PET, document verification aur medical examination.',
      apply: 'Railway recruitment board ki official website par zone select karke online form submit karein.',
      link: 'https://example.com/railway-group-d'
    }
  ],
  admissions: [
    { id: 'adm-1', title: 'B.Ed Admission Online Form 2026', date: '2026-06-12', link: 'https://example.com/bed-admission' },
    { id: 'adm-2', title: 'ITI Admission Form 2026', date: '2026-06-18', link: 'https://example.com/iti-admission' }
  ],
  results: [
    { id: 'res-1', title: 'Board Class 10 Result 2026', date: '2026-06-05', link: 'https://example.com/class-10-result' },
    { id: 'res-2', title: 'University Semester Result 2026', date: '2026-06-08', link: 'https://example.com/semester-result' }
  ],
  admitCards: [
    { id: 'card-1', title: 'SSC Exam Admit Card 2026', date: '2026-06-14', link: 'https://example.com/ssc-admit-card' }
  ],
  answerKeys: [
    { id: 'key-1', title: 'Teacher Exam Answer Key 2026', date: '2026-06-16', link: 'https://example.com/teacher-answer-key' }
  ]
};

function getSiteData() {
  const savedData = localStorage.getItem('indiaJobsData');
  if (!savedData) {
    localStorage.setItem('indiaJobsData', JSON.stringify(defaultSiteData));
    return structuredClone(defaultSiteData);
  }

  return JSON.parse(savedData);
}

function saveSiteData(data) {
  localStorage.setItem('indiaJobsData', JSON.stringify(data));
}
