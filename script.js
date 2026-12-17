function setMenuState(open) {
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('menuToggle');
  if (!nav || !btn) return;
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

function showPage(pageId) {
  const sections = document.querySelectorAll('.page-section');
  const targetSection = document.getElementById(pageId);
  if (!targetSection) return;

  sections.forEach((sec) => {
    sec.classList.remove('active');
  });
  targetSection.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-page') === pageId);
  });

  closeLightbox();
  setMenuState(false);
  window.scrollTo(0, 0);
}

let currentLang = 'en';

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'sw' : 'en';
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.innerText = currentLang === 'en' ? 'Swahili / Kiswahili' : 'English';
  }

  document.querySelectorAll('[data-en]').forEach((el) => {
    const text = el.getAttribute('data-' + currentLang);
    if (text) el.innerText = text;
  });

  showToast(
    currentLang === 'sw'
      ? 'Lugha imebadilishwa kuwa Kiswahili'
      : 'Language switched to English'
  );
}

function filterResults() {
  const filterEl = document.getElementById('yearFilter');
  if (!filterEl) return;
  const val = filterEl.value;

  document.querySelectorAll('#nectaTable tbody tr').forEach((row) => {
    row.style.display =
      val === 'all' || row.getAttribute('data-year') === val ? '' : 'none';
  });
}

function filterGallery(category, activeBtn) {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.remove('active');
  });
  if (activeBtn) activeBtn.classList.add('active');

  renderGalleryEverywhere(category);
}

function openLightbox(card) {
  const modal = document.getElementById('lightboxModal');
  const media = document.getElementById('lightboxMedia');
  const titleEl = document.getElementById('lightboxTitle');
  const captionEl = document.getElementById('lightboxCaption');
  if (!modal || !media || !titleEl || !captionEl) return;

  const title = card.querySelector('.gallery-caption h4')?.innerText || 'Photo Preview';
  const caption = card.querySelector('.gallery-caption p')?.innerText || '';
  const img = card.querySelector('img');

  titleEl.innerText = title;
  captionEl.innerText = caption;
  media.innerHTML = '';

  if (img && img.getAttribute('src')) {
    const enlarged = document.createElement('img');
    enlarged.src = img.getAttribute('src');
    enlarged.alt = img.alt || title;
    media.appendChild(enlarged);
  }

  modal.classList.add('open');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  const media = document.getElementById('lightboxMedia');
  if (modal) modal.classList.remove('open');
  if (media) media.innerHTML = '';
}

function triggerDownload(filePath) {
  if (!filePath) return;

  const cleanName = filePath.split('/').pop() || 'document.pdf';
  const link = document.createElement('a');
  link.href = filePath;
  link.setAttribute('download', cleanName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Downloading ' + cleanName);
}

function submitApplication(e) {
  e.preventDefault();
  const name = document.getElementById('studentName')?.value || '';
  const level = document.getElementById('classLevel')?.value || '';
  const refNo = 'S5131-INQ-' + Math.floor(1000 + Math.random() * 9000);

  const box = document.getElementById('appConfirmation');
  if (box) {
    box.style.display = 'block';
    box.innerHTML = `<strong>Local Preview Submitted</strong><br>
      Student: <strong>${escapeHtml(name)}</strong> (${escapeHtml(level)})<br>
      Sample Reference: <strong>${escapeHtml(refNo)}</strong>`;
  }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerText = msg;
  t.style.display = 'block';
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    t.style.display = 'none';
  }, 3000);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* === LEADERSHIP REGISTRY & ENROLLMENT TRACKER === */
const STORAGE_KEY = 'kameya_s5131_students_v2';
const BASELINE_KEY = 'kameya_s5131_prior_year_total';
const LEADERSHIP_PIN = 'S5131';

function getStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error(err);
  }
  return [
    {
      id: '1',
      admNo: 'KSS/2026/001',
      name: 'Amina Mwita',
      gender: 'Female',
      dob: '2012-04-15',
      form: 'Form I',
      year: '2026',
      guardian: 'Mwita Chacha',
      phone: '0754 112 233',
      residence: 'Nduruma, Ukerewe',
      status: 'Active'
    },
    {
      id: '2',
      admNo: 'KSS/2026/002',
      name: 'Daniel Magige',
      gender: 'Male',
      dob: '2011-09-22',
      form: 'Form I',
      year: '2026',
      guardian: 'Magige Marwa',
      phone: '0694 445 566',
      residence: 'Nansio, Ukerewe',
      status: 'Active'
    },
    {
      id: '3',
      admNo: 'KSS/2025/014',
      name: 'Rehema Chacha',
      gender: 'Female',
      dob: '2010-11-03',
      form: 'Form II',
      year: '2025',
      guardian: 'Esther Chacha',
      phone: '0765 778 899',
      residence: 'Nduruma, Ukerewe',
      status: 'Active'
    },
    {
      id: '4',
      admNo: 'KSS/2024/009',
      name: 'Joseph Marwa',
      gender: 'Male',
      dob: '2009-06-18',
      form: 'Form III',
      year: '2024',
      guardian: 'Petro Marwa',
      phone: '0752 334 455',
      residence: 'Bukindo, Ukerewe',
      status: 'Active'
    }
  ];
}

function saveStudents(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderLeadershipDashboard() {
  const students = getStudents();
  const active = students.filter((s) => s.status === 'Active');

  const girls = active.filter((s) => s.gender === 'Female').length;
  const boys = active.filter((s) => s.gender === 'Male').length;

  const f1 = active.filter((s) => s.form === 'Form I').length;
  const f2 = active.filter((s) => s.form === 'Form II').length;
  const f3 = active.filter((s) => s.form === 'Form III').length;
  const f4 = active.filter((s) => s.form === 'Form IV').length;

  const totalEl = document.getElementById('statTotalActive');
  const genderEl = document.getElementById('statGenderSplit');
  const classEl = document.getElementById('statClassBreakdown');
  const trendEl = document.getElementById('statTrendValue');
  const priorInput = document.getElementById('priorYearCount');

  if (totalEl) totalEl.innerText = String(active.length);
  if (genderEl) genderEl.innerText = `Girls: ${girls} · Boys: ${boys}`;
  if (classEl) classEl.innerHTML = `Form I: ${f1} · Form II: ${f2}<br>Form III: ${f3} · Form IV: ${f4}`;

  const priorTotal = Number(priorInput?.value || 0);
  const diff = active.length - priorTotal;
  const pct = priorTotal > 0 ? ((diff / priorTotal) * 100).toFixed(1) : '0.0';

  if (trendEl) {
    trendEl.classList.remove('increase', 'decrease');
    if (diff > 0) {
      trendEl.classList.add('increase');
      trendEl.innerText = `+${diff} (+${pct}%) Increase`;
    } else if (diff < 0) {
      trendEl.classList.add('decrease');
      trendEl.innerText = `${diff} (${pct}%) Decrease`;
    } else {
      trendEl.innerText = `0 (0.0%) No Change`;
    }
  }

  const query = (document.getElementById('searchStudentInput')?.value || '').toLowerCase();
  const classFilter = document.getElementById('filterClassSelect')?.value || 'all';
  const statusFilter = document.getElementById('filterStatusSelect')?.value || 'all';

  const tbody = document.getElementById('registryTableBody');
  if (!tbody) return;

  const filtered = students.filter((s) => {
    const matchText =
      s.name.toLowerCase().includes(query) ||
      s.admNo.toLowerCase().includes(query) ||
      (s.guardian || '').toLowerCase().includes(query) ||
      (s.phone || '').toLowerCase().includes(query);
    const matchClass = classFilter === 'all' || s.form === classFilter;
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchText && matchClass && matchStatus;
  });

  tbody.innerHTML = filtered.length
    ? filtered.map((s) => {
        const badgeClass =
          s.status === 'Active' ? 'status-active' :
          s.status === 'Transferred' ? 'status-transferred' : 'status-graduated';
        return `
          <tr>
            <td><strong>${escapeHtml(s.admNo)}</strong></td>
            <td>
              <strong>${escapeHtml(s.name)}</strong><br>
              <small style="color: var(--text-muted);">DOB: ${escapeHtml(s.dob || 'N/A')}</small>
            </td>
            <td>${escapeHtml(s.gender)}</td>
            <td>${escapeHtml(s.form)}<br><small style="color: var(--text-muted);">${escapeHtml(s.year)}</small></td>
            <td>${escapeHtml(s.guardian || '—')}<br><small style="color: var(--text-muted);">${escapeHtml(s.phone || '')}</small></td>
            <td>${escapeHtml(s.residence || '—')}</td>
            <td><span class="status-pill ${badgeClass}">${escapeHtml(s.status)}</span></td>
            <td>
              <button type="button" class="action-mini-btn" data-cycle-id="${escapeHtml(s.id)}">Status</button>
              <button type="button" class="action-mini-btn danger" data-delete-id="${escapeHtml(s.id)}">Delete</button>
            </td>
          </tr>
        `;
      }).join('')
    : '<tr><td colspan="8">No matching student records found.</td></tr>';
}

function exportRegistryCsv() {
  const students = getStudents();
  const headers = ['AdmNo', 'FullName', 'Gender', 'DOB', 'Form', 'Year', 'Guardian', 'Phone', 'Residence', 'Status'];
  const rows = students.map((s) =>
    [s.admNo, s.name, s.gender, s.dob || '', s.form, s.year, s.guardian || '', s.phone || '', s.residence || '', s.status]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kameya-s5131-student-registry.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Exported student registry CSV');
}

function initLeadershipRegistry() {
  const savedBaseline = localStorage.getItem(BASELINE_KEY);
  const priorInput = document.getElementById('priorYearCount');
  if (priorInput && savedBaseline !== null) {
    priorInput.value = savedBaseline;
  }

  document.getElementById('pinForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = document.getElementById('adminPin')?.value.trim();
    if (entered === LEADERSHIP_PIN) {
      document.getElementById('leadershipLock').style.display = 'none';
      document.getElementById('leadershipPanel').style.display = 'block';
      renderLeadershipDashboard();
      renderPublishedResultsAdmin();
      renderNewsEverywhere();
      renderGalleryEverywhere();
      showToast('Leadership Registry Unlocked');
    } else {
      showToast('Incorrect PIN (Default is S5131)');
    }
  });

  document.getElementById('lockRegistryBtn')?.addEventListener('click', () => {
    document.getElementById('leadershipPanel').style.display = 'none';
    document.getElementById('leadershipLock').style.display = 'block';
    document.getElementById('adminPin').value = '';
  });

  priorInput?.addEventListener('input', () => {
    localStorage.setItem(BASELINE_KEY, priorInput.value);
    renderLeadershipDashboard();
  });

  document.getElementById('registerStudentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const students = getStudents();
    students.unshift({
      id: String(Date.now()),
      admNo: document.getElementById('regAdmNo').value.trim(),
      name: document.getElementById('regFullName').value.trim(),
      gender: document.getElementById('regGender').value,
      dob: document.getElementById('regDob').value,
      form: document.getElementById('regForm').value,
      year: document.getElementById('regYear').value.trim(),
      guardian: document.getElementById('regGuardian').value.trim(),
      phone: document.getElementById('regPhone').value.trim(),
      residence: document.getElementById('regResidence').value.trim(),
      status: document.getElementById('regStatus').value
    });
    saveStudents(students);
    e.target.reset();
    document.getElementById('regYear').value = '2026';
    renderLeadershipDashboard();
    showToast('New student saved to registry');
  });

  document.getElementById('searchStudentInput')?.addEventListener('input', renderLeadershipDashboard);
  document.getElementById('filterClassSelect')?.addEventListener('change', renderLeadershipDashboard);
  document.getElementById('filterStatusSelect')?.addEventListener('change', renderLeadershipDashboard);
  document.getElementById('exportCsvBtn')?.addEventListener('click', exportRegistryCsv);

  document.getElementById('importCsvInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result || '').split(/\r?\n/).slice(1).filter(Boolean);
      const imported = lines.map((line, idx) => {
        const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').replace(/""/g, '"'));
        return {
          id: String(Date.now() + idx),
          admNo: cols[0] || `KSS/IMP/${idx + 1}`,
          name: cols[1] || 'Unnamed Student',
          gender: cols[2] || 'Female',
          dob: cols[3] || '',
          form: cols[4] || 'Form I',
          year: cols[5] || '2026',
          guardian: cols[6] || '',
          phone: cols[7] || '',
          residence: cols[8] || '',
          status: cols[9] || 'Active'
        };
      });
      if (imported.length) {
        saveStudents(imported);
        renderLeadershipDashboard();
        showToast(`Imported ${imported.length} student records`);
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('registryTableBody')?.addEventListener('click', (e) => {
    const cycleBtn = e.target.closest('[data-cycle-id]');
    if (cycleBtn) {
      const id = cycleBtn.getAttribute('data-cycle-id');
      const order = ['Active', 'Transferred', 'Graduated'];
      const students = getStudents().map((s) => {
        if (s.id !== id) return s;
        const nextStatus = order[(order.indexOf(s.status) + 1) % order.length];
        return { ...s, status: nextStatus };
      });
      saveStudents(students);
      renderLeadershipDashboard();
      return;
    }

    const delBtn = e.target.closest('[data-delete-id]');
    if (delBtn) {
      const id = delBtn.getAttribute('data-delete-id');
      const target = getStudents().find((s) => s.id === id);
      const label = target ? `${target.name} (${target.admNo})` : 'this student';
      if (!window.confirm(`Delete ${label} from the registry?`)) return;

      const students = getStudents().filter((s) => s.id !== id);
      saveStudents(students);
      renderLeadershipDashboard();
      showToast('Student deleted from registry');
    }
  });
}

/* === PUBLISHED STUDENT RESULTS PORTAL & PUBLISHER === */
const RESULTS_STORAGE_KEY = 'kameya_s5131_published_results_v1';

function getPublishedResults() {
  try {
    const raw = localStorage.getItem(RESULTS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error(err);
  }
  return [
    {
      id: 'res-1',
      admNo: 'KSS/2026/001',
      name: 'Amina Mwita',
      form: 'Form I',
      examType: 'Mid-Term Test',
      year: '2026',
      division: 'Division I (14 Pts)',
      subjects: 'Civics: 78 (B), History: 82 (A), Geography: 74 (B), Kiswahili: 85 (A), English: 76 (B), Biology: 71 (B), Basic Math: 68 (C)',
      remarks: 'Consistent performance across all subjects.'
    },
    {
      id: 'res-2',
      admNo: 'KSS/2025/014',
      name: 'Rehema Chacha',
      form: 'Form II',
      examType: 'Annual Exam',
      year: '2025',
      division: 'Division II (19 Pts)',
      subjects: 'Civics: 70 (B), History: 72 (B), Geography: 68 (C), Kiswahili: 80 (A), English: 73 (B), Chemistry: 65 (C), Biology: 69 (C), Basic Math: 61 (C)',
      remarks: 'Promoted to Form II. Keep strengthening Mathematics.'
    }
  ];
}

function savePublishedResults(list) {
  localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(list));
}

function renderPublishedResultsAdmin() {
  const tbody = document.getElementById('publishedResultsTableBody');
  if (!tbody) return;
  const results = getPublishedResults();

  tbody.innerHTML = results.length
    ? results.map((r) => `
        <tr>
          <td><strong>${escapeHtml(r.admNo)}</strong></td>
          <td><strong>${escapeHtml(r.name)}</strong><br><small style="color: var(--text-muted);">${escapeHtml(r.form)}</small></td>
          <td>${escapeHtml(r.examType)}<br><small style="color: var(--text-muted);">${escapeHtml(r.year)}</small></td>
          <td><strong>${escapeHtml(r.division)}</strong></td>
          <td><small>${escapeHtml(r.subjects)}</small></td>
          <td><small>${escapeHtml(r.remarks || '—')}</small></td>
          <td>
            <button type="button" class="action-mini-btn danger" data-delete-result-id="${escapeHtml(r.id)}">Delete</button>
          </td>
        </tr>
      `).join('')
    : '<tr><td colspan="7">No exam results published yet.</td></tr>';
}

function searchStudentResults(e) {
  if (e) e.preventDefault();
  const output = document.getElementById('studentResultOutput');
  if (!output) return;

  const query = (document.getElementById('resultQueryInput')?.value || '').trim().toLowerCase();
  const examFilter = document.getElementById('resultExamFilter')?.value || 'all';
  const yearFilter = document.getElementById('resultYearFilter')?.value || 'all';

  if (!query) {
    output.innerHTML =
      '<div class="empty-result-box">Enter an Admission Number or Student Name above to view published results.</div>';
    return;
  }

  const matches = getPublishedResults().filter((r) => {
    const matchText =
      r.admNo.toLowerCase().includes(query) ||
      r.name.toLowerCase().includes(query);
    const matchExam = examFilter === 'all' || r.examType === examFilter;
    const matchYear = yearFilter === 'all' || String(r.year) === yearFilter;
    return matchText && matchExam && matchYear;
  });

  if (!matches.length) {
    output.innerHTML = `<div class="empty-result-box">No published results found for "<strong>${escapeHtml(query)}</strong>". Confirm your Admission Number or contact the Academic Office.</div>`;
    return;
  }

  output.innerHTML = matches.map((r) => {
    const subjectRows = r.subjects
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
      .map((entry) => {
        const [subj, ...rest] = entry.split(':');
        return `<tr><td><strong>${escapeHtml(subj || '')}</strong></td><td>${escapeHtml(rest.join(':').trim() || '—')}</td></tr>`;
      })
      .join('');

    return `
      <div class="result-slip">
        <div class="result-slip-header">
          <div>
            <h3>Kameya Secondary School (S5131) — Official Result Slip</h3>
            <small style="color: var(--text-muted);">${escapeHtml(r.examType)} · Academic Year ${escapeHtml(r.year)}</small>
          </div>
          <span class="status-pill status-active">${escapeHtml(r.division)}</span>
        </div>

        <div class="result-meta-grid">
          <div><strong>Student Name:</strong> ${escapeHtml(r.name)}</div>
          <div><strong>Admission No.:</strong> ${escapeHtml(r.admNo)}</div>
          <div><strong>Class / Form:</strong> ${escapeHtml(r.form)}</div>
          <div><strong>Summary:</strong> ${escapeHtml(r.division)}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Score / Grade</th>
            </tr>
          </thead>
          <tbody>${subjectRows}</tbody>
        </table>

        ${r.remarks ? `<div class="result-remarks-box"><strong>Class Teacher / Academic Remarks:</strong> ${escapeHtml(r.remarks)}</div>` : ''}
      </div>
    `;
  }).join('');
}

function exportResultsCsv() {
  const results = getPublishedResults();
  const headers = ['AdmNo', 'StudentName', 'Form', 'ExamType', 'Year', 'Division', 'Subjects', 'Remarks'];
  const rows = results.map((r) =>
    [r.admNo, r.name, r.form, r.examType, r.year, r.division, r.subjects, r.remarks || '']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kameya-s5131-published-results.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Exported published results CSV');
}

function initPublishedResults() {
  renderPublishedResultsAdmin();

  document.getElementById('studentResultSearchForm')?.addEventListener('submit', searchStudentResults);

  document.getElementById('resetResultSearchBtn')?.addEventListener('click', () => {
    const form = document.getElementById('studentResultSearchForm');
    if (form) form.reset();
    const output = document.getElementById('studentResultOutput');
    if (output) output.innerHTML = '';
  });

  document.getElementById('publishResultForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const list = getPublishedResults();
    list.unshift({
      id: 'res-' + Date.now(),
      admNo: document.getElementById('resAdmNo').value.trim(),
      name: document.getElementById('resStudentName').value.trim(),
      form: document.getElementById('resForm').value,
      examType: document.getElementById('resExamType').value,
      year: document.getElementById('resYear').value.trim(),
      division: document.getElementById('resDivision').value.trim(),
      subjects: document.getElementById('resSubjects').value.trim(),
      remarks: document.getElementById('resRemarks').value.trim()
    });
    savePublishedResults(list);
    e.target.reset();
    document.getElementById('resYear').value = '2026';
    renderPublishedResultsAdmin();
    showToast('Student result published');
  });

  document.getElementById('publishedResultsTableBody')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete-result-id]');
    if (!delBtn) return;
    const id = delBtn.getAttribute('data-delete-result-id');
    if (!window.confirm('Remove this published exam result?')) return;
    const updated = getPublishedResults().filter((r) => r.id !== id);
    savePublishedResults(updated);
    renderPublishedResultsAdmin();
    showToast('Published result removed');
  });

  document.getElementById('exportResultsCsvBtn')?.addEventListener('click', exportResultsCsv);
}

/* === DYNAMIC NEWS, GALLERY & FULL APP STATE === */
const NEWS_STORAGE_KEY = 'kameya_s5131_news_v1';
const GALLERY_STORAGE_KEY = 'kameya_s5131_gallery_v1';

const DEFAULT_NEWS = [
  {
    id: 'news-1',
    category: 'Academic Milestone · NECTA CSEE',
    title: '100% Pass Rate Recorded in NECTA CSEE 2025',
    body: 'All 25 candidates passed (Div I: 2, Div II: 13, Div III: 9, Div IV: 1) with an overall GPA of 2.7975 (Grade C).',
    targetPage: 'academics',
    linkLabel: 'View Results & CSEE Breakdown'
  },
  {
    id: 'news-2',
    category: 'Progression · TAMISEMI 2026',
    title: 'Form Five & College Selection Placements',
    body: 'Graduates placed into Form Five schools (Ukerewe, Kibaigwa Girls, Bunazi, Loleza) and technical/intermediate colleges.',
    targetPage: 'academics',
    linkLabel: 'See Progression Details'
  },
  {
    id: 'news-3',
    category: 'Admissions · Form I–IV',
    title: 'Joining Instructions & Transfer Inquiries Open',
    body: 'Parents and guardians can download joining forms or visit the school office Monday–Friday, 7:00 AM–4:00 PM.',
    targetPage: 'apply',
    linkLabel: 'Send Admission Inquiry'
  }
];

const DEFAULT_GALLERY = [
  { id: 'img-1', title: 'Campus & School Blocks', category: 'campus', caption: 'Nduruma, Ukerewe · Code S5131 · Est. 2008', src: 'assets/images/campus-main.jpg' },
  { id: 'img-2', title: 'Student Hostels & Dormitories', category: 'campus', caption: 'Residential facilities at Nduruma, Ukerewe', src: 'assets/images/dormitories.jpg' },
  { id: 'img-3', title: 'Dining Hall & Campus Grounds', category: 'campus', caption: 'Wheelchair-accessible campus layout and facilities', src: 'assets/images/dining-hall.jpg' },
  { id: 'img-4', title: 'O-Level Classrooms (Form I–IV)', category: 'academics', caption: 'Civics, Languages, Mathematics, Sciences & Bible Knowledge', src: 'assets/images/o-level-class.jpg' },
  { id: 'img-5', title: 'Library & Science Laboratories', category: 'academics', caption: 'Physics, Chemistry, Biology & study resources', src: 'assets/images/library-lab.jpg' },
  { id: 'img-6', title: 'ICT & Study Room', category: 'academics', caption: 'Digital literacy and revision sessions', src: 'assets/images/ict-room.jpg' },
  { id: 'img-7', title: 'Sports & Athletics', category: 'activities', caption: 'Physical education, games, and inter-school events', src: 'assets/images/sports-day.jpg' },
  { id: 'img-8', title: 'Chapel & School Choir', category: 'activities', caption: 'Spiritual nurture · Education for Eternity', src: 'assets/images/chapel-choir.jpg' }
];

function getNewsList() {
  try {
    const raw = localStorage.getItem(NEWS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error(err);
  }
  return [...DEFAULT_NEWS];
}

function saveNewsList(list) {
  localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(list));
}

function getGalleryList() {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error(err);
  }
  return [...DEFAULT_GALLERY];
}

function saveGalleryList(list) {
  try {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    showToast('Storage full: use a smaller image or export a JSON backup');
    throw err;
  }
}

function renderNewsEverywhere() {
  const list = getNewsList();
  const homeContainer = document.getElementById('homeNewsList');
  if (homeContainer) {
    homeContainer.innerHTML = list.length
      ? list.map((n) => `
          <article class="notice-item">
            <div class="notice-meta">${escapeHtml(n.category)}</div>
            <h4>${escapeHtml(n.title)}</h4>
            <p>${escapeHtml(n.body)}</p>
            <button type="button" class="text-link-btn" data-jump-page="${escapeHtml(n.targetPage || 'home')}">${escapeHtml(n.linkLabel || 'View Details')} &rarr;</button>
          </article>
        `).join('')
      : '<div class="empty-result-box">No announcements posted yet.</div>';
  }

  const adminBody = document.getElementById('manageNewsTableBody');
  if (adminBody) {
    adminBody.innerHTML = list.length
      ? list.map((n) => `
          <tr>
            <td><strong>${escapeHtml(n.category)}</strong></td>
            <td><strong>${escapeHtml(n.title)}</strong><br><small style="color: var(--text-muted);">${escapeHtml(n.body)}</small></td>
            <td>${escapeHtml(n.targetPage)}</td>
            <td>
              <button type="button" class="action-mini-btn danger" data-delete-news-id="${escapeHtml(n.id)}">Remove</button>
            </td>
          </tr>
        `).join('')
      : '<tr><td colspan="4">No news items in list.</td></tr>';
  }
}

function renderGalleryEverywhere(activeCategory) {
  const items = getGalleryList();
  const currentCat =
    activeCategory ||
    document.querySelector('#galleryFilters .filter-btn.active')?.getAttribute('data-category') ||
    'all';

  const allBtn = document.getElementById('allPhotosBtn');
  if (allBtn) allBtn.innerText = `All Photos (${items.length})`;

  const grid = document.getElementById('galleryGrid');
  if (grid) {
    const visible = currentCat === 'all' ? items : items.filter((i) => i.category === currentCat);
    grid.innerHTML = visible.length
      ? visible.map((item) => `
          <article class="gallery-item" data-category="${escapeHtml(item.category)}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" class="gallery-img" />
            <div class="gallery-caption">
              <h4>${escapeHtml(item.title)}</h4>
              <p>${escapeHtml(item.caption)}</p>
            </div>
          </article>
        `).join('')
      : '<div class="empty-result-box" style="grid-column: 1 / -1;">No photos in this category yet.</div>';
  }

  const adminBody = document.getElementById('manageGalleryTableBody');
  if (adminBody) {
    adminBody.innerHTML = items.length
      ? items.map((item) => `
          <tr>
            <td><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" style="width: 64px; height: 44px; object-fit: cover; border-radius: 4px;" /></td>
            <td><strong>${escapeHtml(item.title)}</strong><br><small style="color: var(--text-muted);">${escapeHtml(item.caption)}</small></td>
            <td>${escapeHtml(item.category)}</td>
            <td>
              <button type="button" class="action-mini-btn danger" data-delete-photo-id="${escapeHtml(item.id)}">Remove</button>
            </td>
          </tr>
        `).join('')
      : '<tr><td colspan="4">No gallery photos available.</td></tr>';
  }
}

function compressImageFile(file, maxWidth = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function exportFullBackupJson() {
  const payload = {
    schoolCode: 'S5131',
    exportedAt: new Date().toISOString(),
    news: getNewsList(),
    gallery: getGalleryList(),
    students: getStudents(),
    results: getPublishedResults(),
    priorYearCount: localStorage.getItem(BASELINE_KEY) || '120'
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kameya-s5131-full-backup.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Exported full app JSON backup');
}

function initContentManager() {
  renderNewsEverywhere();
  renderGalleryEverywhere('all');

  document.getElementById('publishNewsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const list = getNewsList();
    list.unshift({
      id: 'news-' + Date.now(),
      category: document.getElementById('newsCategory').value.trim(),
      title: document.getElementById('newsTitle').value.trim(),
      body: document.getElementById('newsBody').value.trim(),
      targetPage: document.getElementById('newsTargetPage').value,
      linkLabel: document.getElementById('newsLinkLabel').value.trim() || 'View Details'
    });
    saveNewsList(list);
    e.target.reset();
    document.getElementById('newsLinkLabel').value = 'View Details';
    renderNewsEverywhere();
    showToast('News item published to site');
  });

  document.getElementById('manageNewsTableBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-delete-news-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-delete-news-id');
    if (!window.confirm('Remove this news announcement?')) return;
    saveNewsList(getNewsList().filter((n) => n.id !== id));
    renderNewsEverywhere();
    showToast('News item removed');
  });

  document.getElementById('publishPhotoForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('photoFile');
    const urlInput = document.getElementById('photoUrl');
    const file = fileInput?.files?.[0];
    let src = urlInput?.value.trim() || '';

    if (file) {
      try {
        src = await compressImageFile(file);
      } catch {
        showToast('Could not read selected image file');
        return;
      }
    }

    if (!src) {
      showToast('Please upload a photo or enter an image URL');
      return;
    }

    const items = getGalleryList();
    items.unshift({
      id: 'img-' + Date.now(),
      title: document.getElementById('photoTitle').value.trim(),
      category: document.getElementById('photoCategory').value,
      caption: document.getElementById('photoCaption').value.trim(),
      src
    });

    try {
      saveGalleryList(items);
      e.target.reset();
      renderGalleryEverywhere('all');
      showToast('Photo added to gallery');
    } catch {
      // handled in saveGalleryList
    }
  });

  document.getElementById('manageGalleryTableBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-delete-photo-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-delete-photo-id');
    if (!window.confirm('Remove this photo from the gallery?')) return;
    saveGalleryList(getGalleryList().filter((p) => p.id !== id));
    renderGalleryEverywhere();
    showToast('Photo removed from gallery');
  });

  document.getElementById('exportAllJsonBtn')?.addEventListener('click', exportFullBackupJson);

  document.getElementById('importAllJsonInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.news)) saveNewsList(data.news);
        if (Array.isArray(data.gallery)) saveGalleryList(data.gallery);
        if (Array.isArray(data.students)) saveStudents(data.students);
        if (Array.isArray(data.results)) savePublishedResults(data.results);
        if (data.priorYearCount !== undefined) {
          localStorage.setItem(BASELINE_KEY, String(data.priorYearCount));
          const priorEl = document.getElementById('priorYearCount');
          if (priorEl) priorEl.value = String(data.priorYearCount);
        }
        renderNewsEverywhere();
        renderGalleryEverywhere('all');
        renderLeadershipDashboard();
        renderPublishedResultsAdmin();
        showToast('Full app backup restored');
      } catch {
        showToast('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDefaultsBtn')?.addEventListener('click', () => {
    if (!window.confirm('Reset News and Gallery back to default starter items?')) return;
    localStorage.removeItem(NEWS_STORAGE_KEY);
    localStorage.removeItem(GALLERY_STORAGE_KEY);
    renderNewsEverywhere();
    renderGalleryEverywhere('all');
    showToast('Restored default news and gallery items');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLeadershipRegistry();
  initPublishedResults();
  initContentManager();

  document.getElementById('menuToggle')?.addEventListener('click', () => {
    const nav = document.getElementById('mainNav');
    setMenuState(!nav?.classList.contains('open'));
  });

  document.getElementById('langBtn')?.addEventListener('click', toggleLanguage);
  document.getElementById('yearFilter')?.addEventListener('change', filterResults);
  document.getElementById('inquiryForm')?.addEventListener('submit', submitApplication);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);

  document.getElementById('lightboxModal')?.addEventListener('click', (event) => {
    if (event.target.id === 'lightboxModal') {
      closeLightbox();
    }
  });

  document.addEventListener('click', (event) => {
    const navBtn = event.target.closest('.nav-btn[data-page]');
    if (navBtn) {
      showPage(navBtn.getAttribute('data-page'));
      return;
    }

    const jumpBtn = event.target.closest('[data-jump-page]');
    if (jumpBtn) {
      showPage(jumpBtn.getAttribute('data-jump-page'));
      return;
    }

    const filterBtn = event.target.closest('.filter-btn[data-category]');
    if (filterBtn) {
      filterGallery(filterBtn.getAttribute('data-category'), filterBtn);
      return;
    }

    const galleryCard = event.target.closest('.gallery-item');
    if (galleryCard) {
      openLightbox(galleryCard);
      return;
    }

    const downloadBtn = event.target.closest('[data-download]');
    if (downloadBtn) {
      triggerDownload(downloadBtn.getAttribute('data-download'));
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      setMenuState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) {
      setMenuState(false);
    }
  });
});