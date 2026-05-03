'use strict';

// =============================================================
//  CONSTANTS — lists used in dropdowns throughout the app
// =============================================================
const COURSES  = ['ACT', 'BSIT', 'BSIS'];
const YEARS    = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const SEMS     = ['1st Semester', '2nd Semester'];
const SECTIONS = ['A', 'B'];

// =============================================================
//  LOCAL STORAGE HELPERS
//  ls.get(key)      → reads and parses JSON from localStorage
//  ls.set(key, val) → saves value as JSON to localStorage
// =============================================================
const ls = {
  get: function(key) {
    return JSON.parse(localStorage.getItem(key) || 'null');
  },
  set: function(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// =============================================================
//  SEED DATA — runs once to fill localStorage with sample data
// =============================================================
function seed() {
  if (ls.get('csams_v1')) return; // already seeded, skip

  ls.set('csams_subjects', [
    { id:'s1',  course:'ACT',  year:'1st Year', sem:'1st Semester', code:'ACT101', title:'Computer Fundamentals',          units:3 },
    { id:'s2',  course:'ACT',  year:'1st Year', sem:'1st Semester', code:'GE101',  title:'Mathematics in the Modern World', units:3 },
    { id:'s3',  course:'ACT',  year:'1st Year', sem:'2nd Semester', code:'ACT102', title:'Office Applications',             units:3 },
    { id:'s4',  course:'ACT',  year:'1st Year', sem:'2nd Semester', code:'GE102',  title:'Purposive Communication',         units:3 },
    { id:'s5',  course:'ACT',  year:'2nd Year', sem:'1st Semester', code:'ACT201', title:'Database Management',             units:3 },
    { id:'s6',  course:'ACT',  year:'2nd Year', sem:'2nd Semester', code:'ACT202', title:'Networking Basics',               units:3 },
    { id:'s7',  course:'ACT',  year:'3rd Year', sem:'1st Semester', code:'ACT301', title:'Systems Analysis and Design',     units:3 },
    { id:'s8',  course:'ACT',  year:'4th Year', sem:'1st Semester', code:'ACT401', title:'Capstone Project',                units:6 },
    { id:'s9',  course:'BSIT', year:'1st Year', sem:'1st Semester', code:'IT101',  title:'Introduction to Computing',       units:3 },
    { id:'s10', course:'BSIT', year:'1st Year', sem:'1st Semester', code:'IT102',  title:'Programming Fundamentals',        units:3 },
    { id:'s11', course:'BSIT', year:'1st Year', sem:'2nd Semester', code:'IT103',  title:'Computer Organization',           units:3 },
    { id:'s12', course:'BSIT', year:'1st Year', sem:'2nd Semester', code:'IT104',  title:'Discrete Mathematics',            units:3 },
    { id:'s13', course:'BSIT', year:'2nd Year', sem:'1st Semester', code:'IT201',  title:'Data Structures and Algorithms',  units:3 },
    { id:'s14', course:'BSIT', year:'2nd Year', sem:'2nd Semester', code:'IT202',  title:'Object-Oriented Programming',     units:3 },
    { id:'s15', course:'BSIT', year:'3rd Year', sem:'1st Semester', code:'IT301',  title:'Web Development',                 units:3 },
    { id:'s16', course:'BSIT', year:'4th Year', sem:'1st Semester', code:'IT401',  title:'Thesis / Capstone',               units:6 },
    { id:'s17', course:'BSIS', year:'1st Year', sem:'1st Semester', code:'IS101',  title:'Information Systems Concepts',    units:3 },
    { id:'s18', course:'BSIS', year:'1st Year', sem:'1st Semester', code:'IS102',  title:'Business Computing',              units:3 },
    { id:'s19', course:'BSIS', year:'1st Year', sem:'2nd Semester', code:'IS103',  title:'Fundamentals of MIS',             units:3 },
    { id:'s20', course:'BSIS', year:'1st Year', sem:'2nd Semester', code:'IS104',  title:'Business Process Analysis',       units:3 },
    { id:'s21', course:'BSIS', year:'2nd Year', sem:'1st Semester', code:'IS201',  title:'Systems Design',                  units:3 },
    { id:'s22', course:'BSIS', year:'2nd Year', sem:'2nd Semester', code:'IS202',  title:'Enterprise Architecture',         units:3 },
    { id:'s23', course:'BSIS', year:'3rd Year', sem:'1st Semester', code:'IS301',  title:'IT Project Management',           units:3 },
    { id:'s24', course:'BSIS', year:'4th Year', sem:'1st Semester', code:'IS401',  title:'Research Project',                units:6 },
  ]);

  ls.set('csams_students', [
    { id:'CSAMS-001', name:'Santos, Maria Clara', course:'BSIT', year:'1st Year', section:'A', status:'Active', username:'student1', pass:'stu2026' },
    { id:'CSAMS-002', name:'Reyes, Ana Lucia',    course:'BSIT', year:'1st Year', section:'B', status:'Active', username:'student2', pass:'stu2026' },
    { id:'CSAMS-003', name:'Garcia, Jose Ramon',  course:'ACT',  year:'2nd Year', section:'A', status:'Active', username:'student3', pass:'stu2026' },
    { id:'CSAMS-004', name:'Cruz, Liza Marie',    course:'BSIS', year:'1st Year', section:'A', status:'Active', username:'student4', pass:'stu2026' },
  ]);

  ls.set('csams_instructors', [
    {
      username: 'instructor',
      name: 'Juan Dela Cruz',
      pass: 'inst2026',
      status: 'Active',
      assignments: [
        { course:'BSIT', year:'1st Year', sem:'1st Semester', section:'A', subjectId:'s9' },
        { course:'BSIT', year:'1st Year', sem:'1st Semester', section:'B', subjectId:'s9' },
      ]
    }
  ]);

  // Grade formula: Midterm 50% + Finals 50%
  // Finals can be null if not yet given — final grade is only computed once finals is entered
  ls.set('csams_grades', [
    { studentId:'CSAMS-001', subjectId:'s9',  sem:'1st Semester', midterm:85, finals:90,   grade:1.50, remarks:'Passed' },
    { studentId:'CSAMS-001', subjectId:'s10', sem:'1st Semester', midterm:78, finals:80,   grade:2.00, remarks:'Passed' },
    { studentId:'CSAMS-002', subjectId:'s9',  sem:'1st Semester', midterm:72, finals:68,   grade:2.75, remarks:'Passed' },
    { studentId:'CSAMS-001', subjectId:'s9',  sem:'2nd Semester', midterm:80, finals:null, grade:null, remarks:null     }, // no finals yet
  ]);

  ls.set('csams_v1', true);
}
seed();

// =============================================================
//  NAVIGATION MENUS — each role sees different menu items
//  Format: [icon, page name, label]
// =============================================================
const MENUS = {
  admin:      [['&#8226;','dashboard','Dashboard'], ['&#8226;','students','Students'], ['&#8226;','instructors','Instructors'], ['&#8226;','subjects','Subjects'], ['&#8226;','grades','Grades']],
  instructor: [['&#8226;','dashboard','Dashboard'], ['&#8226;','myclasses','My Classes']],
  student:    [['&#8226;','dashboard','Dashboard'], ['&#8226;','mygrades','My Grades']],
};

// =============================================================
//  CURRENT USER — stored here after login
// =============================================================
let currentUser = null;

// =============================================================
//  LOGIN / LOGOUT
// =============================================================

// Called when the Sign In button is clicked
function doLogin() {
  const username = getEl('uname').value.trim();
  const password = getEl('upass').value;

  // Check admin
  if (username === 'admin' && password === 'admin2026') {
    currentUser = { username: 'admin', role: 'admin', name: 'Administrator' };
    startApp();
    return;
  }

  // Check instructors
  const instructors = ls.get('csams_instructors');
  const instructor = instructors.find(i => i.username === username && i.pass === password);
  if (instructor) {
    currentUser = { username, role: 'instructor', name: instructor.name };
    startApp();
    return;
  }

  // Check students
  const students = ls.get('csams_students');
  const student = students.find(s => s.username === username && s.pass === password);
  if (student) {
    currentUser = { username, role: 'student', name: student.name, studentId: student.id };
    startApp();
    return;
  }

  // No match — show error
  show('loginErr');
}

// Set up the app screen after a successful login
function startApp() {
  hide('loginErr');
  getEl('nameLabel').textContent = currentUser.name;
  getEl('roleLabel').textContent = capitalize(currentUser.role);
  getEl('ava').textContent = currentUser.name.charAt(0).toUpperCase();
  buildNav();
  switchScreen('appScreen');
  navigate('dashboard');
}

// Clear session and go back to login screen
function doLogout() {
  currentUser = null;
  switchScreen('loginScreen');
  getEl('uname').value = '';
  getEl('upass').value = '';
}

// Allow pressing Enter in the password field to log in
getEl('upass').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') doLogin();
});

// =============================================================
//  NAVIGATION
// =============================================================

// Go to a page by name (e.g. 'dashboard', 'students')
function navigate(page) {
  // Highlight the active nav button
  document.querySelectorAll('.nav-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.p === page);
  });

  // Call the matching page function
  const pages = { dashboard, students, instructors, subjects, grades, myclasses, mygrades };
  const pageFunction = pages[page] || dashboard;
  pageFunction();

  // Auto-close sidebar on mobile
  if (window.innerWidth < 768) {
    getEl('sidebar').classList.remove('open');
  }
}

// Build sidebar nav buttons based on the current user's role
function buildNav() {
  const menuItems = MENUS[currentUser.role];
  let html = '<span class="nav-lbl">Menu</span>';
  menuItems.forEach(function([icon, page, label]) {
    html += `<button class="nav-btn" data-p="${page}" onclick="navigate('${page}')">
               <span class="nav-ico">${icon}</span>${label}
             </button>`;
  });
  getEl('sideNav').innerHTML = html;
}

// =============================================================
//  DASHBOARD — shows a summary based on who is logged in
// =============================================================
function dashboard() {
  const students    = ls.get('csams_students');
  const instructors = ls.get('csams_instructors');
  const grades      = ls.get('csams_grades');

  if (currentUser.role === 'admin') {
    render(`
      ${pageHeader('Dashboard', 'System overview')}
      <div class="stats">
        ${statCard('s1', 'Students',     students.length,    'Enrolled')}
        ${statCard('s2', 'Instructors',  instructors.length, 'Active')}
        ${statCard('s3', 'Grade Entries',grades.length,      'Posted')}
      </div>
      <div style="padding:0 26px">
        <div class="card">
          <div class="card-head">Welcome, Administrator</div>
          <div class="card-body"><p style="color:var(--text2)">Manage students, instructors, subjects and grades from the sidebar.</p></div>
        </div>
      </div>
    `);

  } else if (currentUser.role === 'instructor') {
    const me = instructors.find(i => i.username === currentUser.username);
    const assignments = me ? me.assignments : [];
    const myGradeCount = grades.filter(g => assignments.some(a => a.subjectId === g.subjectId)).length;

    render(`
      ${pageHeader('Dashboard', 'Instructor overview')}
      <div class="stats" style="grid-template-columns:1fr 1fr">
        ${statCard('s1', 'Assignments',  assignments.length, 'Classes handled')}
        ${statCard('s2', 'Grade Entries',myGradeCount,       'Posted')}
      </div>
      <div style="padding:0 26px">
        <div class="card">
          <div class="card-head">Welcome, ${currentUser.name}</div>
          <div class="card-body"><p style="color:var(--text2)">Go to <b>My Classes</b> to view your assignments and post grades.</p></div>
        </div>
      </div>
    `);

  } else {
    // Student dashboard
    const myGrades = grades.filter(g => g.studentId === currentUser.studentId);

    render(`
      ${pageHeader('Dashboard', 'Student overview')}
      <div class="stats" style="grid-template-columns:1fr 1fr">
        ${statCard('s1', 'Subjects w/ Grade', myGrades.length, 'This term')}
        ${statCard('s2', 'GWA',               computeGWA(currentUser.studentId), 'Weighted Average')}
      </div>
      <div style="padding:0 26px">
        <div class="card">
          <div class="card-head">Welcome, ${currentUser.name}</div>
          <div class="card-body"><p style="color:var(--text2)">View your grades from <b>My Grades</b>.</p></div>
        </div>
      </div>
    `);
  }
}

// =============================================================
//  STUDENTS PAGE (admin only)
// =============================================================
function students() {
  const list = ls.get('csams_students');

  const rows = list.map(function(s) {
    return `
      <tr data-course="${s.course}" data-year="${s.year}" data-section="${s.section}">
        <td>${s.name}</td>
        <td><span class="pill">${s.id}</span></td>
        <td>${s.course}</td>
        <td>${s.year}</td>
        <td>${s.section}</td>
        <td><span class="badge ${s.status}">${s.status}</span></td>
        <td>
          <button class="btn sm ghost" onclick='openStuModal(${toAttr(s)})'>Edit</button>
          <button class="btn sm danger" onclick="delStu('${s.id}')">Del</button>
        </td>
      </tr>`;
  }).join('') || `<tr><td colspan="7" class="empty">No records.</td></tr>`;

  render(`
    ${pageHeader('Students', 'Enrolled student records')}
    <div class="tb">
      <input class="search" placeholder="Search name or ID…" oninput="filterTable(this,'stuTbl')">
      ${filterSelect('filterByAttr(this,\'stuTbl\',\'course\')', 'All Courses',    COURSES.map(c => [c,c]))}
      ${filterSelect('filterByAttr(this,\'stuTbl\',\'year\')',   'All Year Levels',YEARS.map(y => [y,y]))}
      ${filterSelect('filterByAttr(this,\'stuTbl\',\'section\')','All Sections',   SECTIONS.map(s => [s, 'Section '+s]))}
      <button class="btn primary" onclick="openStuModal()">+ Add Student</button>
    </div>
    <div class="tbl-wrap">
      <table id="stuTbl">
        <thead><tr>
          <th class="sortable-th" onclick="sortTable('stuTbl',0)">Name ⇅</th>
          <th>Student ID</th>
          <th class="sortable-th" onclick="sortTable('stuTbl',2)">Course ⇅</th>
          <th class="sortable-th" onclick="sortTable('stuTbl',3)">Year Level ⇅</th>
          <th>Section</th><th>Status</th><th>Actions</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="tbl-foot">${list.length} record(s)</div>
  `);
}

function openStuModal(s = null) {
  modal(`
    <div class="m-head">
      <h3>${s ? 'Edit' : 'Add'} Student</h3>
      <button class="m-close" onclick="closeModal()">&#x2715;</button>
    </div>
    <div class="m-body">
      <div class="field-row">
        <div class="field"><label>Student ID *</label><input id="mId" value="${s?.id||''}" ${s?'readonly':''}></div>
        <div class="field"><label>Full Name *</label><input id="mName" value="${s?.name||''}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Course</label><select id="mCourse">${selectOptions(COURSES, s?.course)}</select></div>
        <div class="field"><label>Year Level</label><select id="mYear">${selectOptions(YEARS, s?.year)}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Section</label><select id="mSec">${selectOptions(SECTIONS, s?.section)}</select></div>
        <div class="field"><label>Status</label><select id="mStatus">${selectOptions(['Active','Inactive'], s?.status)}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Username *</label><input id="mUname" value="${s?.username||''}"></div>
        <div class="field"><label>Password</label><input id="mPass" type="password" placeholder="${s?'Leave blank to keep':'Set password'}"></div>
      </div>
      <div id="mMsg"></div>
    </div>
    <div class="m-foot">
      <button class="btn primary" onclick="saveStu('${s?.id||''}')">Save</button>
      <button class="btn ghost" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

function saveStu(editId) {
  const sid      = val('mId');
  const name     = val('mName');
  const course   = val('mCourse');
  const year     = val('mYear');
  const section  = val('mSec');
  const status   = val('mStatus');
  const username = val('mUname');
  const pass     = val('mPass');

  if (!sid || !name || !username) {
    setMsg('mMsg', 'err', 'Fill required fields.');
    return;
  }

  let list = ls.get('csams_students');

  if (editId) {
    // Update existing student
    list = list.map(function(s) {
      if (s.id !== editId) return s;
      return { ...s, name, course, year, section, status, username, ...(pass ? { pass } : {}) };
    });
  } else {
    // Check for duplicate ID or username
    if (list.some(s => s.id === sid || s.username === username)) {
      setMsg('mMsg', 'err', 'ID or username already exists.');
      return;
    }
    list.push({ id:sid, name, course, year, section, status, username, pass: pass || 'stu2026' });
  }

  ls.set('csams_students', list);
  closeModal();
  students();
}

function delStu(studentId) {
  if (!confirm('Delete student?')) return;
  const list = ls.get('csams_students').filter(s => s.id !== studentId);
  ls.set('csams_students', list);
  students();
}

// =============================================================
//  INSTRUCTORS PAGE (admin only)
// =============================================================
function instructors() {
  const list = ls.get('csams_instructors');
  const subs = ls.get('csams_subjects');

  const rows = list.map(function(instructor) {
    // Build assignment pills
    let assignmentHTML = '<span style="color:var(--text3)">None</span>';
    if (instructor.assignments && instructor.assignments.length > 0) {
      assignmentHTML = instructor.assignments.map(function(a, index) {
        const sub = subs.find(s => s.id === a.subjectId);
        return `
          <span class="pill" style="margin:2px;display:inline-flex;align-items:center;gap:4px">
            ${a.course} ${a.year} §${a.section} ${a.sem.replace('Semester','Sem')} – ${sub?.code||'?'}
            <button onclick="removeAssign('${instructor.username}',${index})" title="Remove"
              style="background:none;border:none;color:var(--red);cursor:pointer;font-size:.7rem;padding:0 2px">&#x2715;</button>
          </span>`;
      }).join('');
    }

    return `
      <tr>
        <td>${instructor.name}</td>
        <td><span class="pill">${instructor.username}</span></td>
        <td><span class="badge Active">${instructor.status}</span></td>
        <td style="font-size:.75rem;max-width:320px">${assignmentHTML}</td>
        <td style="white-space:nowrap">
          <button class="btn sm ghost"    onclick='openInstrModal(${toAttr(instructor)})'>Edit</button>
          <button class="btn sm primary"  onclick='openAssignModal("${instructor.username}")'>+ Assign</button>
          <button class="btn sm danger"   onclick="delInstr('${instructor.username}')">Del</button>
        </td>
      </tr>`;
  }).join('') || `<tr><td colspan="5" class="empty">No instructors.</td></tr>`;

  render(`
    ${pageHeader('Instructors', 'Instructor accounts and class assignments')}
    <div class="tb">
      <input class="search" placeholder="Search name or username…" oninput="filterTable(this,'instrTbl')">
      <button class="btn primary" onclick="openInstrModal()">+ Add Instructor</button>
    </div>
    <div class="tbl-wrap">
      <table id="instrTbl">
        <thead><tr>
          <th class="sortable-th" onclick="sortTable('instrTbl',0)">Name ⇅</th>
          <th>Username</th><th>Status</th><th>Assignments</th><th>Actions</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

function removeAssign(username, index) {
  if (!confirm('Remove this assignment?')) return;
  const list = ls.get('csams_instructors');
  const instructor = list.find(i => i.username === username);
  if (!instructor) return;
  instructor.assignments.splice(index, 1);
  ls.set('csams_instructors', list);
  instructors();
}

function openInstrModal(inst = null) {
  modal(`
    <div class="m-head">
      <h3>${inst ? 'Edit' : 'Add'} Instructor</h3>
      <button class="m-close" onclick="closeModal()">&#x2715;</button>
    </div>
    <div class="m-body">
      <div class="field-row">
        <div class="field"><label>Username *</label><input id="mUn" value="${inst?.username||''}" ${inst?'readonly':''}></div>
        <div class="field"><label>Full Name *</label><input id="mNm" value="${inst?.name||''}"></div>
      </div>
      <div class="field"><label>Password</label>
        <input id="mPw" type="password" placeholder="${inst ? 'Leave blank to keep' : 'Set password'}">
      </div>
      <div id="mMsg"></div>
    </div>
    <div class="m-foot">
      <button class="btn primary" onclick="saveInstr('${inst?.username||''}')">Save</button>
      <button class="btn ghost" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

function saveInstr(editUsername) {
  const username = val('mUn');
  const name     = val('mNm');
  const pass     = val('mPw');

  if (!username || !name) {
    setMsg('mMsg', 'err', 'Fill required fields.');
    return;
  }

  let list = ls.get('csams_instructors');

  if (editUsername) {
    list = list.map(function(i) {
      if (i.username !== editUsername) return i;
      return { ...i, name, ...(pass ? { pass } : {}) };
    });
  } else {
    if (list.some(i => i.username === username)) {
      setMsg('mMsg', 'err', 'Username already exists.');
      return;
    }
    list.push({ username, name, pass: pass || 'inst2026', status:'Active', assignments:[] });
  }

  ls.set('csams_instructors', list);
  closeModal();
  instructors();
}

function delInstr(username) {
  if (!confirm('Delete instructor?')) return;
  const list = ls.get('csams_instructors').filter(i => i.username !== username);
  ls.set('csams_instructors', list);
  instructors();
}

// Open modal to assign a class/subject to an instructor
function openAssignModal(username) {
  modal(`
    <div class="m-head">
      <h3>Add Assignment — ${username}</h3>
      <button class="m-close" onclick="closeModal()">&#x2715;</button>
    </div>
    <div class="m-body">
      <div class="field-row">
        <div class="field"><label>Course</label>
          <select id="aCourse" onchange="refreshSubjects()">${selectOptions(COURSES)}</select>
        </div>
        <div class="field"><label>Year Level</label>
          <select id="aYear" onchange="refreshSubjects()">${selectOptions(YEARS)}</select>
        </div>
      </div>
      <div class="field-row">
        <div class="field"><label>Semester</label>
          <select id="aSem" onchange="refreshSubjects()">${selectOptions(SEMS)}</select>
        </div>
        <div class="field"><label>Section</label>
          <select id="aSec">${selectOptions(SECTIONS)}</select>
        </div>
      </div>
      <div class="field"><label>Subject</label><select id="aSub"></select></div>
      <div id="mMsg"></div>
    </div>
    <div class="m-foot">
      <button class="btn primary" onclick="saveAssign('${username}')">Assign</button>
      <button class="btn ghost" onclick="closeModal()">Cancel</button>
    </div>
  `);
  refreshSubjects();
}

// Update the subject dropdown based on selected course/year/semester
function refreshSubjects() {
  const course = val('aCourse');
  const year   = val('aYear');
  const sem    = val('aSem');
  const subs   = ls.get('csams_subjects').filter(s => s.course === course && s.year === year && s.sem === sem);
  getEl('aSub').innerHTML = subs.map(s => `<option value="${s.id}">${s.code} – ${s.title}</option>`).join('')
    || '<option value="">No subjects available</option>';
}

function saveAssign(username) {
  const course    = val('aCourse');
  const year      = val('aYear');
  const sem       = val('aSem');
  const section   = val('aSec');
  const subjectId = val('aSub');

  if (!subjectId) {
    setMsg('mMsg', 'err', 'No subject available for this selection.');
    return;
  }

  const allInstrs = ls.get('csams_instructors');

  // Check if another instructor already has this exact assignment
  for (const instr of allInstrs) {
    if (instr.username === username) continue;
    const conflict = instr.assignments.some(a =>
      a.course === course && a.year === year && a.sem === sem && a.section === section && a.subjectId === subjectId
    );
    if (conflict) {
      setMsg('mMsg', 'err', `Conflict: ${instr.name} is already assigned to this subject/section.`);
      return;
    }
  }

  const target = allInstrs.find(i => i.username === username);
  if (!target) return;

  // Check if already assigned
  const alreadyAssigned = target.assignments.some(a =>
    a.course === course && a.year === year && a.sem === sem && a.section === section && a.subjectId === subjectId
  );
  if (alreadyAssigned) {
    setMsg('mMsg', 'err', 'Already assigned to this class-subject.');
    return;
  }

  target.assignments.push({ course, year, sem, section, subjectId });
  ls.set('csams_instructors', allInstrs);
  closeModal();
  instructors();
}

// =============================================================
//  SUBJECTS PAGE (admin only)
// =============================================================
function subjects() {
  const list = ls.get('csams_subjects');

  const rows = list.map(function(s) {
    return `
      <tr data-course="${s.course}" data-year="${s.year}" data-sem="${s.sem}">
        <td><span class="pill">${s.code}</span></td>
        <td>${s.title}</td>
        <td>${s.course}</td>
        <td>${s.year}</td>
        <td>${s.sem}</td>
        <td>${s.units}</td>
        <td>
          <button class="btn sm ghost"  onclick='openSubModal(${toAttr(s)})'>Edit</button>
          <button class="btn sm danger" onclick="delSub('${s.id}')">Del</button>
        </td>
      </tr>`;
  }).join('') || `<tr><td colspan="7" class="empty">No subjects.</td></tr>`;

  render(`
    ${pageHeader('Subjects', 'Subjects per course, year and semester')}
    <div class="tb">
      <input class="search" placeholder="Search code or title…" oninput="filterTable(this,'subTbl')">
      ${filterSelect('filterByAttr(this,\'subTbl\',\'course\')','All Courses',    COURSES.map(c => [c,c]))}
      ${filterSelect('filterByAttr(this,\'subTbl\',\'year\')',  'All Year Levels',YEARS.map(y => [y,y]))}
      ${filterSelect('filterByAttr(this,\'subTbl\',\'sem\')',   'All Semesters',  SEMS.map(s => [s,s]))}
      <button class="btn primary" onclick="openSubModal()">+ Add Subject</button>
    </div>
    <div class="tbl-wrap">
      <table id="subTbl">
        <thead><tr>
          <th>Code</th>
          <th class="sortable-th" onclick="sortTable('subTbl',1)">Title ⇅</th>
          <th class="sortable-th" onclick="sortTable('subTbl',2)">Course ⇅</th>
          <th class="sortable-th" onclick="sortTable('subTbl',3)">Year ⇅</th>
          <th>Semester</th><th>Units</th><th>Actions</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="tbl-foot">${list.length} subject(s)</div>
  `);
}

function openSubModal(s = null) {
  modal(`
    <div class="m-head">
      <h3>${s ? 'Edit' : 'Add'} Subject</h3>
      <button class="m-close" onclick="closeModal()">&#x2715;</button>
    </div>
    <div class="m-body">
      <div class="field-row">
        <div class="field"><label>Code *</label><input id="mCode" value="${s?.code||''}" ${s?'readonly':''}></div>
        <div class="field"><label>Units</label><input id="mUnits" type="number" min="1" max="6" value="${s?.units||3}"></div>
      </div>
      <div class="field"><label>Title *</label><input id="mTitle" value="${s?.title||''}"></div>
      <div class="field-row">
        <div class="field"><label>Course</label><select id="mCourse">${selectOptions(COURSES, s?.course)}</select></div>
        <div class="field"><label>Year Level</label><select id="mYear">${selectOptions(YEARS, s?.year)}</select></div>
      </div>
      <div class="field"><label>Semester</label><select id="mSem">${selectOptions(SEMS, s?.sem)}</select></div>
      <div id="mMsg"></div>
    </div>
    <div class="m-foot">
      <button class="btn primary" onclick="saveSub('${s?.id||''}')">Save</button>
      <button class="btn ghost" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

function saveSub(editId) {
  const code   = val('mCode');
  const title  = val('mTitle');
  const units  = Number(val('mUnits'));
  const course = val('mCourse');
  const year   = val('mYear');
  const sem    = val('mSem');

  if (!code || !title) {
    setMsg('mMsg', 'err', 'Fill required fields.');
    return;
  }

  let list = ls.get('csams_subjects');

  if (editId) {
    list = list.map(s => s.id === editId ? { ...s, title, units, course, year, sem } : s);
  } else {
    if (list.some(s => s.code === code)) {
      setMsg('mMsg', 'err', 'Code already exists.');
      return;
    }
    list.push({ id: 's' + Date.now(), course, year, sem, code, title, units });
  }

  ls.set('csams_subjects', list);
  closeModal();
  subjects();
}

function delSub(subjectId) {
  if (!confirm('Delete subject?')) return;
  const list = ls.get('csams_subjects').filter(s => s.id !== subjectId);
  ls.set('csams_subjects', list);
  subjects();
}

// =============================================================
//  GRADES PAGE (admin only)
// =============================================================
function grades() {
  const gradeList = ls.get('csams_grades');
  const students  = ls.get('csams_students');
  const subs      = ls.get('csams_subjects');

  const rows = gradeList.map(function(g, index) {
    const student = students.find(s => s.id === g.studentId);
    const subject = subs.find(s => s.id === g.subjectId);
    const finalGrade  = g.finals != null ? (g.grade?.toFixed(2) || '—') : '—';
    const remarksHTML = g.finals != null && g.remarks
      ? `<span class="badge ${g.remarks}">${g.remarks}</span>` : '—';

    return `
      <tr data-sem="${g.sem||''}" data-course="${student?.course||''}" data-year="${student?.year||''}">
        <td>${student?.name || g.studentId}</td>
        <td><span class="pill">${subject?.code||'?'}</span> ${subject?.title||''}</td>
        <td style="white-space:nowrap;font-size:.75rem">${g.sem||'—'}</td>
        <td>${g.midterm ?? '—'}</td>
        <td>${g.finals  ?? '—'}</td>
        <td><b style="font-family:var(--fh);font-size:1.1rem">${finalGrade}</b></td>
        <td>${remarksHTML}</td>
        <td style="white-space:nowrap">
          <button class="btn sm ghost"  onclick="openGradeModal(${index})">Edit</button>
          <button class="btn sm danger" onclick="delGrade(${index})">Del</button>
        </td>
      </tr>`;
  }).join('') || `<tr><td colspan="8" class="empty">No grades posted.</td></tr>`;

  render(`
    ${pageHeader('Grade Management', 'Post and manage student grades')}
    <div class="tb">
      <input class="search" placeholder="Search student or subject…" oninput="filterTable(this,'grTbl')">
      ${filterSelect('filterByAttr(this,\'grTbl\',\'course\')','All Courses',    COURSES.map(c=>[c,c]))}
      ${filterSelect('filterByAttr(this,\'grTbl\',\'year\')',  'All Year Levels',YEARS.map(y=>[y,y]))}
      ${filterSelect('filterByAttr(this,\'grTbl\',\'sem\')',   'All Semesters',  SEMS.map(s=>[s,s]))}
      <button class="btn primary" onclick="openGradeModal()">+ Post Grade</button>
    </div>
    <div class="tbl-wrap">
      <table id="grTbl">
        <thead><tr>
          <th class="sortable-th" onclick="sortTable('grTbl',0)">Student ⇅</th>
          <th>Subject</th><th>Semester</th>
          <th class="sortable-th" onclick="sortTable('grTbl',3)">Midterm ⇅</th>
          <th class="sortable-th" onclick="sortTable('grTbl',4)">Finals ⇅</th>
          <th class="sortable-th" onclick="sortTable('grTbl',5)">Final Grade ⇅</th>
          <th>Remarks</th><th>Actions</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="tbl-foot">${gradeList.length} entry/entries</div>
  `);
}

// Open the grade form (for adding or editing)
function openGradeModal(index = null, prefill = null) {
  const gradeList = ls.get('csams_grades');
  const students  = ls.get('csams_students');
  const subs      = ls.get('csams_subjects');
  const g         = index !== null ? gradeList[index] : (prefill || null);

  const studentOptions = students.map(s =>
    `<option value="${s.id}" ${g?.studentId === s.id ? 'selected' : ''}>${s.name} (${s.id})</option>`
  ).join('');

  const subjectOptions = subs.map(s =>
    `<option value="${s.id}" ${g?.subjectId === s.id ? 'selected' : ''}>${s.code} – ${s.title} (${s.course} ${s.year} ${s.sem})</option>`
  ).join('');

  modal(`
    <div class="m-head">
      <h3>${index !== null ? 'Edit' : 'Post'} Grade</h3>
      <button class="m-close" onclick="closeModal()">&#x2715;</button>
    </div>
    <div class="m-body">
      <div class="field"><label>Student</label><select id="gStu">${studentOptions}</select></div>
      <div class="field"><label>Subject</label><select id="gSub">${subjectOptions}</select></div>
      <div class="field-row">
        <div class="field"><label>Midterm (%)</label>
          <input id="gM" type="number" min="0" max="100" value="${g?.midterm ?? ''}" oninput="autoGrade()">
        </div>
        <div class="field"><label>Finals (%)</label>
          <input id="gF" type="number" min="0" max="100" value="${g?.finals ?? ''}" oninput="autoGrade()">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Final Grade (auto-computed)</label>
          <input id="gGrade" readonly value="${g?.grade?.toFixed(2)||''}" placeholder="Enter finals to compute"
            style="background:#f8f9fc;font-weight:700;font-size:1.05rem;color:var(--navy)">
        </div>
        <div class="field"><label>Remarks</label>
          <select id="gRemarks">${selectOptions(['','Passed','Failed','INC'], g?.remarks||'')}</select>
        </div>
      </div>
      <div class="field"><label>Semester</label>
        <select id="gSem">${selectOptions(SEMS, g?.sem)}</select>
      </div>
      <div id="mMsg">
        <p style="font-size:.73rem;color:var(--text3);margin-top:4px">
          Formula: Midterm 50% + Finals 50% — Final grade is only computed once Finals is entered.
        </p>
      </div>
    </div>
    <div class="m-foot">
      <button class="btn primary" onclick="saveGrade(${index ?? 'null'})">Save</button>
      <button class="btn ghost" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

// Auto-compute the final grade whenever midterm or finals input changes
function autoGrade() {
  const finalsValue = val('gF');

  // Do not compute if finals is not yet entered
  if (!finalsValue) {
    getEl('gGrade').value = '';
    getEl('gRemarks').value = '';
    return;
  }

  const midterm = Number(val('gM'));
  const finals  = Number(finalsValue);
  const average = (midterm * 0.5) + (finals * 0.5);
  const grade   = averageToGrade(average);

  getEl('gGrade').value   = grade.toFixed(2);
  getEl('gRemarks').value = grade <= 3.00 ? 'Passed' : 'Failed';
}

// Convert a percentage average (0–100) to a Philippine grade point (1.00–5.00)
function averageToGrade(average) {
  if (average >= 97) return 1.00;
  if (average >= 94) return 1.25;
  if (average >= 91) return 1.50;
  if (average >= 88) return 1.75;
  if (average >= 85) return 2.00;
  if (average >= 82) return 2.25;
  if (average >= 79) return 2.50;
  if (average >= 76) return 2.75;
  if (average >= 75) return 3.00;
  return 5.00;
}

function saveGrade(index) {
  const studentId = val('gStu');
  const subjectId = val('gSub');
  const sem       = val('gSem');
  const midterm   = val('gM') !== '' ? Number(val('gM')) : null;
  const finals    = val('gF') !== '' ? Number(val('gF')) : null;
  const gradeStr  = val('gGrade');
  const remarks   = val('gRemarks') || null;

  if (midterm === null) {
    setMsg('mMsg', 'err', 'Enter at least a Midterm score.');
    return;
  }

  const grade = gradeStr ? parseFloat(gradeStr) : null;
  const entry = { studentId, subjectId, sem, midterm, finals, grade, remarks };

  const list = ls.get('csams_grades');
  if (index !== null && index !== undefined) {
    list[index] = entry; // update existing
  } else {
    list.push(entry); // add new
  }

  ls.set('csams_grades', list);
  closeModal();
  currentUser.role === 'instructor' ? myclasses() : grades();
}

function delGrade(index) {
  if (!confirm('Delete grade entry?')) return;
  const list = ls.get('csams_grades');
  list.splice(index, 1);
  ls.set('csams_grades', list);
  grades();
}

// =============================================================
//  MY CLASSES (instructor only)
// =============================================================
function myclasses() {
  const me = ls.get('csams_instructors').find(i => i.username === currentUser.username);
  const assignments = me ? me.assignments : [];
  const subs     = ls.get('csams_subjects');
  const students = ls.get('csams_students');
  const gradeList= ls.get('csams_grades');

  if (assignments.length === 0) {
    render(`
      ${pageHeader('My Classes', 'Your assigned class sections')}
      <div style="padding:0 26px">
        <div class="card">
          <div class="card-body">
            <p style="color:var(--text3);text-align:center;padding:20px">No classes assigned yet. Contact the administrator.</p>
          </div>
        </div>
      </div>
    `);
    return;
  }

  // Build filter dropdowns from unique values in assignments
  const uniqueCourses  = [...new Set(assignments.map(a => a.course))];
  const uniqueYears    = [...new Set(assignments.map(a => a.year))];
  const uniqueSections = [...new Set(assignments.map(a => a.section))];
  const uniqueSubjects = [...new Map(assignments.map(a => {
    const sub = subs.find(s => s.id === a.subjectId);
    return [a.subjectId, sub?.code || '?'];
  })).entries()];

  const filterBar = `
    <div class="tb" style="padding:0 26px 18px;flex-wrap:wrap">
      <select id="fcCourse"  onchange="filterClasses()" style="${SEL}">${filterOptions('All Courses',    uniqueCourses.map(c=>[c,c]))}</select>
      <select id="fcYear"    onchange="filterClasses()" style="${SEL}">${filterOptions('All Year Levels',uniqueYears.map(y=>[y,y]))}</select>
      <select id="fcSection" onchange="filterClasses()" style="${SEL}">${filterOptions('All Sections',   uniqueSections.map(s=>[s,s]))}</select>
      <select id="fcSubject" onchange="filterClasses()" style="${SEL}">${filterOptions('All Subjects',   uniqueSubjects)}</select>
      <select id="fcSort"    onchange="filterClasses()" style="${SEL}">
        <option value="">Sort: Default</option>
        <option value="name-az">Name A → Z</option>
        <option value="name-za">Name Z → A</option>
        <option value="grade-asc">Final Grade Low → High</option>
        <option value="grade-desc">Final Grade High → Low</option>
      </select>
    </div>`;

  // Build one card per assignment
  const classBlocks = assignments.map(function(assignment, blockIndex) {
    const subject = subs.find(s => s.id === assignment.subjectId);
    const classStudents = students.filter(s =>
      s.course === assignment.course && s.year === assignment.year && s.section === assignment.section
    );

    const studentRows = classStudents.map(function(student) {
      const g = gradeList.find(x =>
        x.studentId === student.id && x.subjectId === assignment.subjectId && (x.sem === assignment.sem || !x.sem)
      );
      const finalGrade  = g?.finals != null ? (g.grade?.toFixed(2) || '—') : '—';
      const remarksHTML = g?.finals != null && g.remarks
        ? `<span class="badge ${g.remarks}">${g.remarks}</span>` : '—';

      return `
        <tr style="border-bottom:1px solid var(--border-l)" data-name="${student.name}" data-grade="${g?.grade ?? 9999}">
          <td style="${TD}">${student.name}</td>
          <td style="${TD}"><span class="pill">${student.id}</span></td>
          <td style="${TD}">${g?.midterm ?? '—'}</td>
          <td style="${TD}">${g?.finals  ?? '—'}</td>
          <td style="${TD}"><b style="font-family:var(--fh);font-size:1.15rem;color:var(--navy)">${finalGrade}</b></td>
          <td style="${TD}">${remarksHTML}</td>
          <td style="${TD}">
            <button class="btn sm primary"
              onclick='postGrade("${student.id}","${assignment.subjectId}","${assignment.sem}")'>
              ${g ? 'Update' : 'Post'}
            </button>
          </td>
        </tr>`;
    }).join('') || `<tr><td colspan="7" style="text-align:center;padding:18px;color:var(--text3)">No students in this section.</td></tr>`;

    return `
      <div class="class-block card" style="margin:0 26px 20px"
        data-course="${assignment.course}" data-year="${assignment.year}"
        data-section="${assignment.section}" data-subjectid="${assignment.subjectId}">
        <div class="card-head" style="display:flex;justify-content:space-between;align-items:center">
          <span>${assignment.course} · ${assignment.year} · §${assignment.section} · ${assignment.sem} — <b>${subject?.code||'?'}: ${subject?.title||'Unknown'}</b></span>
          <span style="font-size:.7rem;color:var(--text3)">${classStudents.length} student(s)</span>
        </div>
        <div style="overflow:auto">
          <table style="width:100%;border-collapse:collapse;min-width:520px">
            <thead><tr>
              ${['Student','ID','Midterm','Finals','Final Grade','Remarks','Action'].map(h=>`<th style="${TH}">${h}</th>`).join('')}
            </tr></thead>
            <tbody id="cls-body-${blockIndex}">${studentRows}</tbody>
          </table>
        </div>
      </div>`;
  }).join('');

  render(`${pageHeader('My Classes', 'Your assigned class sections')}${filterBar}${classBlocks}`);
}

// Show/hide class blocks based on filter dropdowns, and optionally sort students
function filterClasses() {
  const course    = getEl('fcCourse')?.value  || '';
  const year      = getEl('fcYear')?.value    || '';
  const section   = getEl('fcSection')?.value || '';
  const subjectId = getEl('fcSubject')?.value || '';
  const sort      = getEl('fcSort')?.value    || '';

  document.querySelectorAll('.class-block').forEach(function(block) {
    const visible =
      (!course    || block.dataset.course    === course)    &&
      (!year      || block.dataset.year      === year)      &&
      (!section   || block.dataset.section   === section)   &&
      (!subjectId || block.dataset.subjectid === subjectId);

    block.style.display = visible ? '' : 'none';

    if (visible && sort) {
      const tbody = block.querySelector('tbody');
      if (!tbody) return;
      const rows = [...tbody.querySelectorAll('tr[data-name]')];
      rows.sort(function(a, b) {
        if (sort === 'name-az')    return a.dataset.name.localeCompare(b.dataset.name);
        if (sort === 'name-za')    return b.dataset.name.localeCompare(a.dataset.name);
        if (sort === 'grade-asc')  return parseFloat(a.dataset.grade) - parseFloat(b.dataset.grade);
        if (sort === 'grade-desc') return parseFloat(b.dataset.grade) - parseFloat(a.dataset.grade);
        return 0;
      });
      rows.forEach(r => tbody.appendChild(r));
    }
  });
}

// Called from instructor's class table — opens the grade modal pre-filled for a specific student
function postGrade(studentId, subjectId, sem) {
  const gradeList = ls.get('csams_grades');
  const existingIndex = gradeList.findIndex(g =>
    g.studentId === studentId && g.subjectId === subjectId && (g.sem === sem || !g.sem)
  );
  openGradeModal(existingIndex >= 0 ? existingIndex : null, { studentId, subjectId, sem });

  // Lock the student/subject/semester fields since they're pre-determined
  setTimeout(function() {
    const stuEl = getEl('gStu'), subEl = getEl('gSub'), semEl = getEl('gSem');
    if (stuEl) { stuEl.value = studentId;  stuEl.disabled = true; }
    if (subEl) { subEl.value = subjectId;  subEl.disabled = true; }
    if (semEl) { semEl.value = sem;        semEl.disabled = true; }
  }, 30);
}

// =============================================================
//  MY GRADES (student only)
// =============================================================
function mygrades() {
  const studentId   = currentUser.studentId;
  const me          = ls.get('csams_students').find(s => s.id === studentId);
  const gradeList   = ls.get('csams_grades').filter(g => g.studentId === studentId);
  const subs        = ls.get('csams_subjects');
  const instructors = ls.get('csams_instructors');

  // Helper: find the instructor name assigned to a subject for this student's section
  function getInstructor(subjectId, sem) {
    const section = me?.section || '';
    const course  = me?.course  || '';
    const year    = me?.year    || '';
    const instr = instructors.find(i =>
      i.assignments && i.assignments.some(a =>
        a.subjectId === subjectId &&
        a.section   === section   &&
        a.course    === course    &&
        a.year      === year      &&
        a.sem       === sem
      )
    );
    return instr ? instr.name : '—';
  }

  // All subjects that belong to this student's course and year level
  const enrolledSubs = me
    ? subs.filter(s => s.course === me.course && s.year === me.year)
    : [];

  // Collect all semesters from both grades and enrolled subjects
  const semSet = new Set();
  gradeList.forEach(g => semSet.add(g.sem || 'Unknown'));
  enrolledSubs.forEach(s => semSet.add(s.sem));
  const allSems = [...semSet].sort();

  // Build one table per semester
  // Columns order: Subject | Midterm | Finals | Final Grade | Remarks | Instructor
  const semesterBlocks = allSems.map(function(sem) {
    const semSubs      = enrolledSubs.filter(s => s.sem === sem);
    const semGrades    = gradeList.filter(g => (g.sem || 'Unknown') === sem);
    const gradedSubIds = semGrades.map(g => g.subjectId);

    // Rows for subjects that have a grade entry
    const gradedRows = semGrades.map(function(g) {
      const subject     = subs.find(s => s.id === g.subjectId);
      const finalGrade  = g.finals != null ? (g.grade?.toFixed(2) || '—') : '—';
      const remarksHTML = g.finals != null && g.remarks
        ? `<span class="badge ${g.remarks}">${g.remarks}</span>`
        : '<span style="color:var(--text3)">—</span>';
      const instrName   = getInstructor(g.subjectId, g.sem);
      const title       = subject?.title || g.subjectId;
      const code        = subject?.code  || '';
      const units       = subject?.units || '—';

      return `
        <tr class="mg-row" style="border-bottom:1px solid var(--border-l)">
          <td style="${TD}" data-label="Subject">
            <b>${title}</b><br>
            <small style="color:var(--text3)">${code} · ${units} units</small>
          </td>
          <td style="${TD}" data-label="Midterm">${g.midterm ?? '—'}</td>
          <td style="${TD}" data-label="Finals">${g.finals  ?? '—'}</td>
          <td style="${TD}" data-label="Final Grade">
            <b style="font-family:var(--fh);font-size:1.2rem;color:var(--navy)">${finalGrade}</b>
          </td>
          <td style="${TD}" data-label="Remarks">${remarksHTML}</td>
          <td style="${TD};color:var(--text2);font-size:.8rem" data-label="Instructor">${instrName}</td>
        </tr>`;
    });

    // Rows for enrolled subjects that have NO grade entry yet
    const ungradedRows = semSubs
      .filter(s => !gradedSubIds.includes(s.id))
      .map(function(s) {
        const instrName = getInstructor(s.id, sem);
        return `
          <tr class="mg-row" style="border-bottom:1px solid var(--border-l);opacity:.75">
            <td style="${TD}" data-label="Subject">
              <b>${s.title}</b><br>
              <small style="color:var(--text3)">${s.code} · ${s.units} units</small>
            </td>
            <td style="${TD};color:var(--text3)" data-label="Midterm">—</td>
            <td style="${TD};color:var(--text3)" data-label="Finals">—</td>
            <td style="${TD};color:var(--text3)" data-label="Final Grade">—</td>
            <td style="${TD}" data-label="Remarks">
              <span class="badge" style="background:#f4f5f7;color:var(--text3);border:1px solid var(--border);white-space:nowrap">Not Yet Graded</span>
            </td>
            <td style="${TD};color:var(--text2);font-size:.8rem" data-label="Instructor">${instrName}</td>
          </tr>`;
      });

    const allRows = [...gradedRows, ...ungradedRows].join('');
    if (!allRows) return '';

    return `
      <div style="margin-bottom:24px">
        <div style="font-size:.72rem;text-transform:uppercase;letter-spacing:.8px;color:var(--text3);margin-bottom:8px;font-weight:600;padding:0 2px">${sem}</div>
        <div class="mg-tbl-wrap">
          <table class="mg-table" style="width:100%;border-collapse:collapse">
            <thead><tr>
              <th style="${TH}">Subject</th>
              <th style="${TH}">Midterm</th>
              <th style="${TH}">Finals</th>
              <th style="${TH}">Final Grade</th>
              <th style="${TH}">Remarks</th>
              <th style="${TH}">Instructor</th>
            </tr></thead>
            <tbody>${allRows}</tbody>
          </table>
        </div>
      </div>`;
  }).join('');

  const hasAnyContent = enrolledSubs.length > 0 || gradeList.length > 0;

  const gwaDisplay = gradeList.some(g => g.finals != null && g.grade) ? `
    <div style="margin-top:12px;padding-top:14px;border-top:2px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
      <span style="font-weight:600;color:var(--text2)">General Weighted Average</span>
      <span style="font-family:var(--fh);font-size:1.8rem;font-weight:700;color:var(--navy)">${computeGWA(studentId)}</span>
    </div>` : '';

  render(`
    <style>
      /* ── Mobile card layout for My Grades table ── */
      .mg-tbl-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:var(--r);border:1px solid var(--border)}
      @media(max-width:600px){
        .mg-table thead{display:none}
        .mg-table,.mg-table tbody,.mg-row,.mg-row td{display:block;width:100%}
        .mg-row{padding:10px 14px;border-bottom:1px solid var(--border)!important;position:relative}
        .mg-row:last-child{border-bottom:none!important}
        .mg-row td{
          display:flex;align-items:center;justify-content:space-between;
          padding:4px 0!important;font-size:.82rem;border:none!important;
          min-height:26px
        }
        .mg-row td::before{
          content:attr(data-label);
          font-size:.68rem;font-weight:600;text-transform:uppercase;
          letter-spacing:.5px;color:var(--text3);flex-shrink:0;margin-right:10px;min-width:80px
        }
        .mg-row td b[style*="font-family"]{font-size:1.1rem}
        .mg-row td:first-child{
          display:block;padding-bottom:8px!important;border-bottom:1px solid var(--border-l)!important;margin-bottom:4px
        }
        .mg-row td:first-child::before{display:none}
      }
    </style>
    ${pageHeader('My Grades', 'Your academic record')}
    <div style="padding:0 26px">
      <div class="card">
        <div class="card-head">${currentUser.name} — ${me?.course||''} ${me?.year||''} §${me?.section||''}</div>
        <div class="card-body">
          ${!hasAnyContent
            ? '<p style="color:var(--text3);text-align:center;padding:20px">No subjects or grades available yet.</p>'
            : semesterBlocks}
          ${gwaDisplay}
        </div>
      </div>
    </div>
  `);
}

// =============================================================
//  GWA CALCULATOR
//  Only counts subjects where finals has been entered (grade is complete)
// =============================================================
function computeGWA(studentId) {
  const subs = ls.get('csams_subjects');
  const completedGrades = ls.get('csams_grades').filter(g =>
    g.studentId === studentId && g.finals != null && g.grade
  );

  if (completedGrades.length === 0) return '—';

  let totalUnits = 0;
  let weightedSum = 0;

  completedGrades.forEach(function(g) {
    const subject = subs.find(s => s.id === g.subjectId);
    const units   = subject?.units || 3;
    totalUnits  += units;
    weightedSum += g.grade * units;
  });

  return (weightedSum / totalUnits).toFixed(2);
}

// =============================================================
//  DOM HELPERS — small reusable functions
// =============================================================

// Get element by ID
function getEl(id) {
  return document.getElementById(id);
}

// Get value of an input/select by ID
function val(id) {
  return getEl(id)?.value || '';
}

// Show an element (remove 'hidden' class)
function show(id) {
  getEl(id)?.classList.remove('hidden');
}

// Hide an element (add 'hidden' class)
function hide(id) {
  getEl(id)?.classList.add('hidden');
}

// Capitalize first letter of a string
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Serialize an object to a safe HTML attribute string (for inline onclick)
function toAttr(obj) {
  return JSON.stringify(obj).replace(/'/g, '&apos;');
}

// Switch which full screen is visible (login vs app)
function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  getEl(screenId).classList.add('active');
}

// Render HTML into the main content area
function render(html) {
  getEl('content').innerHTML = html;
}

// Show/hide modal
function modal(html) {
  getEl('modal').classList.remove('hidden');
  getEl('modalBox').innerHTML = html;
}
function closeModal(event) {
  if (!event || event.target === getEl('modal')) {
    getEl('modal').classList.add('hidden');
    getEl('modalBox').innerHTML = '';
  }
}

// Set a message box to show success or error text
function setMsg(elementId, type, message) {
  const el = getEl(elementId);
  if (!el) return;
  el.className = `msg ${type}`;
  el.textContent = message;
}

// Toggle mobile sidebar open/closed
function toggleSidebar() {
  getEl('sidebar').classList.toggle('open');
}

// =============================================================
//  TABLE HELPERS
// =============================================================

// Filter table rows by searching all their text
function filterTable(input, tableId) {
  const query = input.value.toLowerCase();
  document.querySelectorAll(`#${tableId} tbody tr`).forEach(function(row) {
    row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
  });
}

// Filter table rows by a data-attribute value (e.g. data-course)
function filterByAttr(select, tableId, attr) {
  const value = select.value;
  document.querySelectorAll(`#${tableId} tbody tr`).forEach(function(row) {
    row.style.display = (!value || row.dataset[attr] === value) ? '' : 'none';
  });
}

// Sort a table by clicking a column header
const sortState = {}; // remembers the current sort direction per column
function sortTable(tableId, colIndex) {
  const table = getEl(tableId);
  if (!table) return;

  const key = tableId + ':' + colIndex;
  sortState[key] = sortState[key] === 'asc' ? 'desc' : 'asc';
  const dir = sortState[key];

  const rows = [...table.querySelectorAll('tbody tr')];
  rows.sort(function(a, b) {
    const aText = a.cells[colIndex]?.textContent.trim() || '';
    const bText = b.cells[colIndex]?.textContent.trim() || '';
    const aNum  = parseFloat(aText);
    const bNum  = parseFloat(bText);
    if (!isNaN(aNum) && !isNaN(bNum)) return dir === 'asc' ? aNum - bNum : bNum - aNum;
    return dir === 'asc' ? aText.localeCompare(bText) : bText.localeCompare(aText);
  });

  const tbody = table.querySelector('tbody');
  rows.forEach(r => tbody.appendChild(r));

  // Update sort arrows on headers
  table.querySelectorAll('th.sortable-th').forEach(function(th) {
    const label  = th.textContent.replace(/\s*[▲▼⇅]$/, '').trim();
    const thCol  = th.getAttribute('onclick')?.match(/(\d+)\)/)?.[1];
    if (thCol && Number(thCol) === colIndex) {
      th.textContent = label + ' ' + (dir === 'asc' ? '▲' : '▼');
    } else if (!th.textContent.match(/[▲▼]/)) {
      th.textContent = label + ' ⇅';
    }
  });
}

// =============================================================
//  HTML BUILDER HELPERS — generate repeated HTML snippets
// =============================================================

// Page title/subtitle bar
function pageHeader(title, subtitle) {
  return `<div class="ph"><div><h2>${title}</h2><p>${subtitle}</p></div></div>`;
}

// A stat summary card
function statCard(colorClass, label, number, sub) {
  return `
    <div class="sc ${colorClass}">
      <div class="sc-lbl">${label}</div>
      <div class="sc-num">${number}</div>
      <div class="sc-sub">${sub}</div>
    </div>`;
}

// Build <option> tags for a <select>, with optional selected value
// items can be an array of strings or [value, label] pairs
function selectOptions(items, selectedValue = '') {
  return items.map(function(item) {
    const value = Array.isArray(item) ? item[0] : item;
    const label = Array.isArray(item) ? item[1] : item;
    return `<option value="${value}" ${value === selectedValue ? 'selected' : ''}>${label}</option>`;
  }).join('');
}

// Build options for a filter dropdown (starts with "All ..." option)
// pairs = array of [value, label]
function filterOptions(allLabel, pairs) {
  return `<option value="">${allLabel}</option>` +
    pairs.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
}

// Build a full filter <select> tag
function filterSelect(onchange, allLabel, pairs) {
  return `<select onchange="${onchange}" style="${SEL}">${filterOptions(allLabel, pairs)}</select>`;
}

// =============================================================
//  SHARED STYLE CONSTANTS (used in inline table/select styles)
// =============================================================
const SEL = 'border:1px solid var(--border);border-radius:var(--r);padding:7px 10px;font-family:var(--ff);font-size:.82rem;background:var(--surface)';
const TH  = 'padding:9px 13px;text-align:left;font-size:.7rem;text-transform:uppercase;letter-spacing:.6px;color:var(--text2);font-weight:600;border-bottom:2px solid var(--border);background:#f8f9fc';
const TD  = 'padding:9px 13px;font-size:.82rem';
