// ================= CONFIGURATION & CONSTANTS =================
// ================= CONFIGURATION & CONSTANTS =================
let ASSIGNEES = {};

const DEFAULT_ASSIGNEES = {
  'member-1': { name: 'สมศักดิ์ (ช่างไฟฟ้า)', role: 'ช่างไฟฟ้ากำลัง', avatar: '⚡' },
  'member-2': { name: 'สมชาย (ช่างเครื่องกล)', role: 'ช่างกลโรงงาน', avatar: '⚙️' },
  'member-3': { name: 'วิชัย (ช่างระบบปรับอากาศ)', role: 'ช่างเทคนิคระบบทำความเย็น', avatar: '❄️' },
  'member-4': { name: 'นภา (ช่างไอที)', role: 'เจ้าหน้าที่สนับสนุนระบบไอที', avatar: '💻' }
};

// Load members from localStorage or initialize with defaults
const storedMembers = localStorage.getItem('smartfix_members');
if (storedMembers) {
  ASSIGNEES = JSON.parse(storedMembers);
} else {
  ASSIGNEES = {...DEFAULT_ASSIGNEES};
  localStorage.setItem('smartfix_members', JSON.stringify(ASSIGNEES));
}

function saveMembersToStorage() {
  localStorage.setItem('smartfix_members', JSON.stringify(ASSIGNEES));
}

const STATS_INFO = {
  todo: { text: 'รอดำเนินการ', class: 'badge-todo' },
  inprogress: { text: 'กำลังทำ', class: 'badge-progress' },
  hold: { text: 'รออะไหล่/ระงับ', class: 'badge-hold' },
  completed: { text: 'เสร็จสิ้น', class: 'badge-completed' }
};

const PRIORITIES = {
  low: { text: 'ต่ำ', dotClass: 'low', label: '🟢 ต่ำ' },
  medium: { text: 'ปานกลาง', dotClass: 'medium', label: '🟡 ปานกลาง' },
  high: { text: 'สูง', dotClass: 'high', label: '🔴 สูง' },
  urgent: { text: 'ด่วนที่สุด', dotClass: 'urgent', label: '🚨 ด่วนที่สุด' }
};

const TYPES = {
  pm: { text: 'Preventive Maintenance (PM)', class: 'type-pm' },
  breakdown: { text: 'Corrective/Breakdown', class: 'type-breakdown' },
  improvement: { text: 'Improvement', class: 'type-improvement' },
  general: { text: 'General', class: 'type-general' }
};

// ================= INITIAL MOCK DATA =================
const INITIAL_TASKS = [
  {
    id: 'task-101',
    name: 'ตรวจเช็กตู้คอนโทรลไฟฟ้าเครื่องจักร Line A (PM)',
    desc: 'งานบำรุงรักษาเชิงป้องกันประจำเดือน:\n1. ตรวจสอบสภาพสายไฟ ขั้วต่อ และสะพานไฟ\n2. ตรวจสอบความร้อนด้วยกล้องอินฟราเรด\n3. ทำความสะอาดฝุ่นภายในตู้',
    assignee: 'member-1',
    type: 'pm',
    priority: 'medium',
    status: 'inprogress',
    createdDate: '2026-06-05',
    deadline: '2026-06-12',
    helpRequested: false,
    helpReason: '',
    logs: [
      { id: 'log-1', type: 'create', message: 'มอบหมายงานให้ สมศักดิ์ โดย หัวหน้างาน', timestamp: '2026-06-05T09:00:00+07:00' },
      { id: 'log-2', type: 'status', message: 'เปลี่ยนสถานะเป็น "กำลังทำ"', timestamp: '2026-06-06T10:15:00+07:00' }
    ]
  },
  {
    id: 'task-102',
    name: 'สายพานลำเลียงหลัก Line B ขาดชำรุดด่วน',
    desc: 'สายพาน Conveyor เบอร์ 2 ขาดชำรุดกะทันหัน ทำให้ไลน์ผลิตหยุดชะงัก จำเป็นต้องเปลี่ยนสายพานและตั้งศูนย์ใหม่ทันทีเพื่อเริ่มผลิตต่อ',
    assignee: 'member-2',
    type: 'breakdown',
    priority: 'urgent',
    status: 'todo',
    createdDate: '2026-06-07',
    deadline: '2026-06-07',
    helpRequested: false,
    helpReason: '',
    logs: [
      { id: 'log-3', type: 'create', message: 'สร้างงานซ่อมด่วนฉุกเฉิน มอบหมายให้ สมชาย', timestamp: '2026-06-07T13:40:00+07:00' }
    ]
  },
  {
    id: 'task-103',
    name: 'ล้างทำความสะอาดเครื่องปรับอากาศห้องเซิร์ฟเวอร์หลัก',
    desc: 'แอร์ห้องเซิร์ฟเวอร์มีน้ำหยดและอุณหภูมิห้องเริ่มสูงขึ้นถึง 26 องศาเซลเซียส จำเป็นต้องฉีดล้างฟิลเตอร์และตรวจสอบน้ำยาแอร์ด่วน',
    assignee: 'member-3',
    type: 'pm',
    priority: 'high',
    status: 'hold',
    createdDate: '2026-06-04',
    deadline: '2026-06-06',
    helpRequested: true,
    helpReason: 'ติดปัญหาเรื่องน้ำยาแอร์ R410A ในคลังสินค้าหมด กำลังประสานงานจัดซื้อให้ส่งด่วนพิเศษ คาดว่าของจะเข้าช่วงบ่ายพรุ่งนี้ครับ',
    logs: [
      { id: 'log-4', type: 'create', message: 'มอบหมายงานให้ วิชัย', timestamp: '2026-06-04T08:30:00+07:00' },
      { id: 'log-5', type: 'status', message: 'เปลี่ยนสถานะเป็น "รออะไหล่/ระงับ"', timestamp: '2026-06-04T15:00:00+07:00' },
      { id: 'log-6', type: 'help', message: 'ส่งคำขอความช่วยเหลือ: ติดปัญหาน้ำยาแอร์หมด กำลังจัดซื้อด่วน', timestamp: '2026-06-05T11:20:00+07:00' }
    ]
  },
  {
    id: 'task-104',
    name: 'ปรับปรุงระบบสาย LAN ห้องประชุมใหญ่',
    desc: 'ดำเนินการเดินสาย LAN และติดตั้งสวิตช์อินเทอร์เน็ตใหม่ในห้องประชุมใหญ่ เพื่อรองรับการประชุมทางไกลความเร็วสูง',
    assignee: 'member-4',
    type: 'improvement',
    priority: 'low',
    status: 'completed',
    createdDate: '2026-06-02',
    deadline: '2026-06-05',
    helpRequested: false,
    helpReason: '',
    logs: [
      { id: 'log-7', type: 'create', message: 'สร้างงานระบบ มอบหมายให้ นภา', timestamp: '2026-06-02T10:00:00+07:00' },
      { id: 'log-8', type: 'status', message: 'เปลี่ยนสถานะเป็น "กำลังทำ"', timestamp: '2026-06-03T09:00:00+07:00' },
      { id: 'log-9', type: 'comment', message: 'ติดตั้งเดินสายรางกระดูกงูและทดสอบสัญญาณอินเทอร์เน็ตผ่านเรียบร้อย ดีเลย์ต่ำกว่า 5ms', timestamp: '2026-06-05T14:30:00+07:00' },
      { id: 'log-10', type: 'status', message: 'เปลี่ยนสถานะเป็น "เสร็จสิ้น"', timestamp: '2026-06-05T16:00:00+07:00' }
    ]
  }
];

// ================= STATE =================
let tasks = [];
let currentRole = 'supervisor';
let editingMemberId = null;

// ================= APP INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  // Load tasks from localStorage or initialize with mock data
  const storedTasks = localStorage.getItem('smartfix_tasks');
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  } else {
    tasks = [...INITIAL_TASKS];
    saveTasksToStorage();
  }

  // Set default dates for form inputs (today and next week)
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  document.getElementById('task-date').value = today;
  document.getElementById('task-deadline').value = nextWeek;

  // Setup Theme
  const savedTheme = localStorage.getItem('smartfix_theme') || 'dark-theme';
  document.body.className = savedTheme;

  // Populate dynamic assignee dropdowns
  populateAssigneeDropdowns();

  // Event Listeners
  setupEventListeners();

  // Initialize view
  lucide.createIcons();
  switchView(currentRole);
});

// ================= STORAGE HELPERS =================
function saveTasksToStorage() {
  localStorage.setItem('smartfix_tasks', JSON.stringify(tasks));
}

// ================= EVENT LISTENERS SETUP =================
function setupEventListeners() {
  // Role Selector
  document.getElementById('role-select').addEventListener('change', (e) => {
    switchView(e.target.value);
  });

  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('smartfix_theme', 'dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('smartfix_theme', 'light-theme');
    }
  });

  // Filter Event Listeners for Supervisor
  document.getElementById('sup-search').addEventListener('input', renderSupervisorView);
  document.getElementById('filter-priority').addEventListener('change', renderSupervisorView);
  document.getElementById('filter-type').addEventListener('change', renderSupervisorView);
  document.getElementById('filter-assignee').addEventListener('change', renderSupervisorView);

  // Add Task Modal Toggle
  document.getElementById('add-task-btn').addEventListener('click', () => {
    openTaskModal();
  });

  // Export to CSV
  document.getElementById('export-csv-btn').addEventListener('click', exportToCSV);

  // Close modals
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.modal').classList.remove('active');
    });
  });

  // Task Form Submit
  document.getElementById('task-form').addEventListener('submit', handleTaskFormSubmit);

  // Help Form Submit
  document.getElementById('help-form').addEventListener('submit', handleHelpFormSubmit);

  // Add Note/Comment Submit
  document.getElementById('add-comment-btn').addEventListener('click', handleAddCommentSubmit);

  // Manage Team Button
  document.getElementById('manage-team-btn').addEventListener('click', () => {
    openTeamModal();
  });

  // Add Member Form Submit
  document.getElementById('add-member-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-member-name').value.trim();
    const role = document.getElementById('new-member-role').value.trim();
    const avatar = document.getElementById('new-member-avatar').value;
    
    if (name && role && avatar) {
      const newId = 'member-' + Date.now();
      ASSIGNEES[newId] = { name, role, avatar };
      saveMembersToStorage();
      populateAssigneeDropdowns();
      renderTeamMembersList();
      renderSupervisorView();
      
      // Clear form
      document.getElementById('new-member-name').value = '';
      document.getElementById('new-member-role').value = '';
      document.getElementById('new-member-avatar').selectedIndex = 0;
    }
  });
}

// ================= VIEW SWITCHER =================
function switchView(role) {
  currentRole = role;
  
  const supervisorSection = document.getElementById('supervisor-view');
  const memberSection = document.getElementById('member-view');

  if (role === 'supervisor') {
    supervisorSection.classList.add('active');
    memberSection.classList.remove('active');
    renderSupervisorView();
  } else {
    supervisorSection.classList.remove('active');
    memberSection.classList.add('active');
    renderMemberView(role);
  }
}

// ================= DATE UTILS =================
function getDaysUntil(deadlineStr) {
  const diffTime = new Date(deadlineStr) - new Date().setHours(0, 0, 0, 0);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function formatDateThai(dateStr) {
  if (!dateStr) return '-';
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear() + 543}`;
}

function formatDateTimeThai(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr);
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} น.`;
  return `${formatDateThai(isoStr.split('T')[0])} (${time})`;
}

// ================= RENDER SUPERVISOR VIEW =================
function renderSupervisorView() {
  // 1. Calculate General Metrics
  const total = tasks.length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const inprogress = tasks.filter(t => t.status === 'inprogress').length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const urgent = tasks.filter(t => t.helpRequested).length;

  document.getElementById('stat-total').innerText = total;
  document.getElementById('stat-todo').innerText = todo;
  document.getElementById('stat-inprogress').innerText = inprogress;
  document.getElementById('stat-completed').innerText = completed;
  document.getElementById('stat-urgent').innerText = urgent;

  const urgentCard = document.getElementById('stat-urgent-card');
  if (urgent > 0) {
    urgentCard.classList.add('active-alert');
  } else {
    urgentCard.classList.remove('active-alert');
  }

  // 2. Render Team Workload (Visual Progress Bars)
  const workloadList = document.getElementById('team-workload-list');
  workloadList.innerHTML = '';
  
  Object.keys(ASSIGNEES).forEach(id => {
    const memberName = ASSIGNEES[id].name;
    const memberTasks = tasks.filter(t => t.assignee === id && t.status !== 'completed');
    const totalMemberTasks = tasks.filter(t => t.assignee === id).length;
    const completedTasks = tasks.filter(t => t.assignee === id && t.status === 'completed').length;
    
    // Workload bar percentage based on active/total tasks
    const activeCount = memberTasks.length;
    const percent = total > 0 ? (activeCount / 10) * 100 : 0; // scaled out of max 10 tasks for nice display
    const finalPercent = Math.min(percent, 100);

    const itemHtml = `
      <div class="team-member-workload-item">
        <div class="workload-meta">
          <span class="workload-name">${ASSIGNEES[id].avatar} ${memberName}</span>
          <span class="workload-count">ค้างอยู่ <strong>${activeCount} งาน</strong> (เสร็จแล้ว ${completedTasks}/${totalMemberTasks})</span>
        </div>
        <div class="workload-bar-container">
          <div class="workload-bar" style="width: ${finalPercent}%;"></div>
        </div>
      </div>
    `;
    workloadList.insertAdjacentHTML('beforeend', itemHtml);
  });

  // 3. Render Urgent Alerts Sidebar
  const alertsList = document.getElementById('urgent-alerts-list');
  alertsList.innerHTML = '';
  
  const urgentTasks = tasks.filter(t => t.helpRequested);
  if (urgentTasks.length === 0) {
    alertsList.innerHTML = `
      <div class="empty-state">
        <i data-lucide="check-square" style="color: var(--color-completed)"></i>
        <p>ไม่มีช่างต้องการความช่วยเหลือในขณะนี้</p>
      </div>
    `;
  } else {
    urgentTasks.forEach(t => {
      const assigneeName = ASSIGNEES[t.assignee] ? ASSIGNEES[t.assignee].name : 'ไม่ระบุ';
      const alertHtml = `
        <div class="urgent-alert-item">
          <div class="alert-info-brief">
            <span class="alert-title-link" onclick="openDetailsModal('${t.id}')">⚠️ ${t.name}</span>
            <span class="alert-assignee-text"><i data-lucide="user" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"></i> ผู้รับผิดชอบ: ${assigneeName}</span>
            <span class="alert-reason-text">"${t.helpReason}"</span>
          </div>
        </div>
      `;
      alertsList.insertAdjacentHTML('beforeend', alertHtml);
    });
  }

  // 4. Filter and Render Master Task Table
  const searchVal = document.getElementById('sup-search').value.toLowerCase();
  const priorityVal = document.getElementById('filter-priority').value;
  const typeVal = document.getElementById('filter-type').value;
  const assigneeVal = document.getElementById('filter-assignee').value;

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchVal) || t.desc.toLowerCase().includes(searchVal);
    const matchesPriority = priorityVal === 'all' ? true : t.priority === priorityVal;
    const matchesType = typeVal === 'all' ? true : t.type === typeVal;
    const matchesAssignee = assigneeVal === 'all' ? true : t.assignee === assigneeVal;
    return matchesSearch && matchesPriority && matchesType && matchesAssignee;
  });

  // Update filtered counter
  document.getElementById('filtered-count').innerText = `${filteredTasks.length} งาน`;

  const tbody = document.getElementById('sup-task-tbody');
  tbody.innerHTML = '';

  if (filteredTasks.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <i data-lucide="search-code" style="width: 40px; height: 40px; margin-bottom: 0.5rem; display: block; margin-left: auto; margin-right: auto;"></i>
          ไม่พบข้อมูลงานบำรุงรักษาตามตัวกรองที่กำหนด
        </td>
      </tr>
    `;
  } else {
    filteredTasks.forEach(t => {
      const assigneeName = ASSIGNEES[t.assignee] ? ASSIGNEES[t.assignee].name : '-';
      const priorityInfo = PRIORITIES[t.priority] || PRIORITIES.medium;
      const typeInfo = TYPES[t.type] || TYPES.general;
      const statusInfo = STATS_INFO[t.status];
      
      const deadlineDays = getDaysUntil(t.deadline);
      let deadlineClass = '';
      let deadlineText = formatDateThai(t.deadline);
      if (t.status !== 'completed') {
        if (deadlineDays < 0) {
          deadlineClass = 'style="color: var(--color-urgent); font-weight: bold;"';
          deadlineText += ' (เลยกำหนด!)';
        } else if (deadlineDays === 0) {
          deadlineClass = 'style="color: var(--color-hold); font-weight: bold;"';
          deadlineText += ' (วันนี้!)';
        } else if (deadlineDays <= 2) {
          deadlineClass = 'style="color: var(--color-inprogress); font-weight: bold;"';
          deadlineText += ' (ใกล้กำหนด)';
        }
      }

      const tr = document.createElement('tr');
      if (t.helpRequested) {
        tr.style.backgroundColor = 'rgba(239, 68, 68, 0.05)';
      }

      tr.innerHTML = `
        <td class="task-title-cell">
          ${t.helpRequested ? '<span class="badge badge-urgent" style="font-size:0.6rem; margin-right:5px; vertical-align:middle;">ขอความช่วยเหลือ</span>' : ''}
          <span style="vertical-align:middle; cursor:pointer; text-decoration: underline;" onclick="openDetailsModal('${t.id}')">${t.name}</span>
          <span>ID: ${t.id}</span>
        </td>
        <td>${assigneeName}</td>
        <td><span class="type-badge ${typeInfo.class}">${typeInfo.text}</span></td>
        <td>
          <span class="priority-dot-indicator">
            <span class="p-dot ${priorityInfo.dotClass}"></span>
            ${priorityInfo.text}
          </span>
        </td>
        <td>${formatDateThai(t.createdDate)}</td>
        <td ${deadlineClass}>${deadlineText}</td>
        <td><span class="badge ${statusInfo.class}">${statusInfo.text}</span></td>
        <td>
          <div class="cell-actions">
            <button class="action-btn-inline" title="ดูประวัติและอัปเดต" onclick="openDetailsModal('${t.id}')">
              <i data-lucide="eye"></i>
            </button>
            <button class="action-btn-inline" title="แก้ไขงาน" onclick="openTaskModal('${t.id}')">
              <i data-lucide="edit-3"></i>
            </button>
            <button class="action-btn-inline delete" title="ลบงาน" onclick="confirmDeleteTask('${t.id}')">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  lucide.createIcons();
}

// ================= RENDER TEAM MEMBER VIEW =================
function renderMemberView(memberId) {
  const member = ASSIGNEES[memberId];
  if (!member) return;

  // Set Profile Information
  document.getElementById('active-member-avatar').innerText = member.avatar;
  document.getElementById('active-member-name').innerText = member.name;
  document.getElementById('active-member-title').innerText = member.role;

  // Filter tasks for this member
  const memberTasks = tasks.filter(t => t.assignee === memberId);

  // Set Column Counts in profile bar
  const todoTasks = memberTasks.filter(t => t.status === 'todo');
  const ipTasks = memberTasks.filter(t => t.status === 'inprogress');
  const holdTasks = memberTasks.filter(t => t.status === 'hold');
  const doneTasks = memberTasks.filter(t => t.status === 'completed');

  document.getElementById('m-todo-count').innerText = todoTasks.length;
  document.getElementById('m-progress-count').innerText = ipTasks.length;
  document.getElementById('m-hold-count').innerText = holdTasks.length;
  document.getElementById('m-done-count').innerText = doneTasks.length;

  document.getElementById('count-todo').innerText = todoTasks.length;
  document.getElementById('count-inprogress').innerText = ipTasks.length;
  document.getElementById('count-hold').innerText = holdTasks.length;
  document.getElementById('count-completed').innerText = doneTasks.length;

  // Render cards per column
  const cols = {
    todo: document.getElementById('cards-todo'),
    inprogress: document.getElementById('cards-inprogress'),
    hold: document.getElementById('cards-hold'),
    completed: document.getElementById('cards-completed')
  };

  // Clear all containers
  Object.keys(cols).forEach(key => cols[key].innerHTML = '');

  if (memberTasks.length === 0) {
    // Show empty states
    Object.keys(cols).forEach(key => {
      cols[key].innerHTML = `
        <div class="empty-state" style="padding: 1.5rem 0.5rem; border: 1px dashed var(--border-color); border-radius: var(--radius-md);">
          <p style="font-size:0.8rem;">ไม่มีงานในขั้นตอนนี้</p>
        </div>
      `;
    });
  } else {
    // Populate cards
    memberTasks.forEach(t => {
      const colContainer = cols[t.status];
      if (!colContainer) return;

      const priorityInfo = PRIORITIES[t.priority] || PRIORITIES.medium;
      const typeInfo = TYPES[t.type] || TYPES.general;
      
      const deadlineDays = getDaysUntil(t.deadline);
      let dateStatusClass = '';
      let dateStatusIcon = 'calendar';
      let deadlineText = formatDateThai(t.deadline);
      
      if (t.status !== 'completed') {
        if (deadlineDays < 0) {
          dateStatusClass = 'overdue';
          dateStatusIcon = 'alert-triangle';
          deadlineText += ' (เลยกำหนด!)';
        } else if (deadlineDays === 0) {
          dateStatusClass = 'due-soon';
          dateStatusIcon = 'bell';
          deadlineText += ' (วันนี้!)';
        } else if (deadlineDays <= 2) {
          dateStatusClass = 'due-soon';
          dateStatusIcon = 'clock';
          deadlineText += ' (ใกล้กำหนด)';
        }
      }

      const card = document.createElement('div');
      card.className = `kanban-card p-${t.priority} ${t.helpRequested ? 'help-active' : ''}`;
      card.id = `card-${t.id}`;
      card.draggable = true;
      card.addEventListener('dragstart', dragStart);
      card.addEventListener('dragend', dragEnd);

      // Create column mover option select (for mobile support / backup controls)
      let optionsHtml = '';
      Object.keys(STATS_INFO).forEach(stKey => {
        const isSelected = t.status === stKey ? 'selected' : '';
        optionsHtml += `<option value="${stKey}" ${isSelected}>ย้ายไป: ${STATS_INFO[stKey].text}</option>`;
      });

      card.innerHTML = `
        <div class="card-header-row">
          <span class="type-badge ${typeInfo.class}">${typeInfo.text}</span>
          <span style="font-size:0.7rem; color:var(--text-muted); font-weight:600;">ID: ${t.id}</span>
        </div>
        
        <h4 class="card-title" style="cursor:pointer;" onclick="openDetailsModal('${t.id}')">${t.name}</h4>
        
        ${t.helpRequested ? `
          <div class="help-needed-badge">
            <i data-lucide="alert-circle"></i> ต้องการความช่วยเหลือ
          </div>
        ` : ''}

        <div class="card-dates ${dateStatusClass}">
          <i data-lucide="${dateStatusIcon}"></i>
          <span>เดดไลน์: ${deadlineText}</span>
        </div>

        <div class="card-footer-actions">
          <button class="btn btn-secondary btn-sm" style="padding: 0.25rem 0.5rem; font-size:0.75rem;" onclick="openDetailsModal('${t.id}')">
            <i data-lucide="eye" style="width:12px;height:12px;"></i> รายละเอียด
          </button>
          
          <select class="quick-move-select" onchange="moveTaskQuick('${t.id}', this.value)">
            ${optionsHtml}
          </select>
        </div>
      `;
      colContainer.appendChild(card);
    });
    
    // Handle empty columns individually
    Object.keys(cols).forEach(key => {
      if (cols[key].children.length === 0) {
        cols[key].innerHTML = `
          <div class="empty-state" style="padding: 1.5rem 0.5rem; border: 1px dashed var(--border-color); border-radius: var(--radius-md);">
            <p style="font-size:0.8rem;">ไม่มีงานในขั้นตอนนี้</p>
          </div>
        `;
      }
    });
  }

  lucide.createIcons();
}

// ================= DRAG AND DROP KANBAN ACTIONS =================
let draggedCardId = null;

function dragStart(e) {
  draggedCardId = e.currentTarget.id.replace('card-', '');
  e.currentTarget.classList.add('dragging');
  // Set transfer data for HTML5 compliance
  e.dataTransfer.setData('text/plain', draggedCardId);
  
  // Highlight other dropzones
  document.querySelectorAll('.kanban-cards-container').forEach(c => {
    c.classList.add('drag-over');
  });
}

function dragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  document.querySelectorAll('.kanban-cards-container').forEach(c => {
    c.classList.remove('drag-over');
  });
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  const targetCol = e.currentTarget.closest('.kanban-column');
  if (!targetCol) return;
  
  const status = targetCol.dataset.status;
  const taskId = draggedCardId;

  if (taskId && status) {
    updateTaskStatus(taskId, status);
  }
}

// Support for select box quick moving
window.moveTaskQuick = function(taskId, newStatus) {
  updateTaskStatus(taskId, newStatus);
};

function updateTaskStatus(taskId, newStatus) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;
  
  const oldStatusText = STATS_INFO[task.status] ? STATS_INFO[task.status].text : task.status;
  const newStatusText = STATS_INFO[newStatus] ? STATS_INFO[newStatus].text : newStatus;

  if (task.status !== newStatus) {
    task.status = newStatus;
    
    // Automatically resolve help if moved to completed
    let resolvedMsg = '';
    if (newStatus === 'completed' && task.helpRequested) {
      task.helpRequested = false;
      task.helpReason = '';
      resolvedMsg = ' และยกเลิกคำขอความช่วยเหลืออัตโนมัติ';
    }

    // Add log
    task.logs.push({
      id: 'log-' + Date.now(),
      type: 'status',
      message: `เปลี่ยนสถานะจาก "${oldStatusText}" เป็น "${newStatusText}"${resolvedMsg} โดยช่างผู้ปฏิบัติงาน`,
      timestamp: new Date().toISOString()
    });

    saveTasksToStorage();
    
    // Refresh current view
    if (currentRole === 'supervisor') {
      renderSupervisorView();
    } else {
      renderMemberView(currentRole);
    }
  }
}

// ================= TASK ADD/EDIT MODAL ACTIONS =================
window.openTaskModal = function(taskId = null) {
  const modal = document.getElementById('task-modal');
  const title = document.getElementById('modal-title');
  const form = document.getElementById('task-form');
  
  // Clear form
  form.reset();
  document.getElementById('task-id').value = '';
  document.getElementById('save-task-btn').innerText = 'บันทึกและสั่งงาน';

  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  document.getElementById('task-date').value = today;
  document.getElementById('task-deadline').value = nextWeek;

  if (taskId) {
    // Edit mode
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    title.innerText = `แก้ไขงานซ่อมบำรุง (ID: ${task.id})`;
    document.getElementById('task-id').value = task.id;
    document.getElementById('task-name').value = task.name;
    document.getElementById('task-assignee').value = task.assignee;
    document.getElementById('task-type').value = task.type;
    document.getElementById('task-priority').value = task.priority;
    document.getElementById('task-status').value = task.status;
    document.getElementById('task-date').value = task.createdDate;
    document.getElementById('task-deadline').value = task.deadline;
    document.getElementById('task-desc').value = task.desc || '';
    document.getElementById('save-task-btn').innerText = 'บันทึกการเปลี่ยนแปลง';
  } else {
    // Add mode
    title.innerText = 'มอบหมายงานบำรุงรักษาใหม่';
  }

  modal.classList.add('active');
  lucide.createIcons();
};

function handleTaskFormSubmit(e) {
  e.preventDefault();
  const idInput = document.getElementById('task-id').value;
  const name = document.getElementById('task-name').value.trim();
  const assignee = document.getElementById('task-assignee').value;
  const type = document.getElementById('task-type').value;
  const priority = document.getElementById('task-priority').value;
  const status = document.getElementById('task-status').value;
  const dateVal = document.getElementById('task-date').value;
  const deadlineVal = document.getElementById('task-deadline').value;
  const desc = document.getElementById('task-desc').value.trim();

  if (idInput) {
    // Update existing task
    const task = tasks.find(t => t.id === idInput);
    if (task) {
      const changes = [];
      if (task.name !== name) changes.push(`ชื่อเปลี่ยนเป็น "${name}"`);
      if (task.assignee !== assignee) {
        const nameOld = ASSIGNEES[task.assignee] ? ASSIGNEES[task.assignee].name : 'ไม่มี';
        const nameNew = ASSIGNEES[assignee] ? ASSIGNEES[assignee].name : 'ไม่มี';
        changes.push(`ย้ายผู้รับผิดชอบจาก "${nameOld}" เป็น "${nameNew}"`);
      }
      if (task.priority !== priority) changes.push(`ปรับความสำคัญเป็น "${PRIORITIES[priority].text}"`);
      if (task.status !== status) changes.push(`ปรับสถานะเป็น "${STATS_INFO[status].text}"`);
      if (task.deadline !== deadlineVal) changes.push(`เลื่อนกำหนดส่งเป็น ${formatDateThai(deadlineVal)}`);

      task.name = name;
      task.assignee = assignee;
      task.type = type;
      task.priority = priority;
      task.status = status;
      task.createdDate = dateVal;
      task.deadline = deadlineVal;
      task.desc = desc;

      // Add audit log
      task.logs.push({
        id: 'log-' + Date.now(),
        type: 'edit',
        message: changes.length > 0 ? `แก้ไขงาน: ${changes.join(', ')}` : 'อัปเดตข้อมูลรายละเอียดงานซ่อมบำรุง',
        timestamp: new Date().toISOString()
      });
    }
  } else {
    // Create new task
    const newId = 'task-' + (100 + tasks.length + 1);
    const newTask = {
      id: newId,
      name,
      desc,
      assignee,
      type,
      priority,
      status,
      createdDate: dateVal,
      deadline: deadlineVal,
      helpRequested: false,
      helpReason: '',
      logs: [
        {
          id: 'log-' + Date.now(),
          type: 'create',
          message: `สร้างและมอบหมายงานใหม่ให้ ${ASSIGNEES[assignee] ? ASSIGNEES[assignee].name : 'ผู้ปฏิบัติงาน'} โดยหัวหน้างาน`,
          timestamp: new Date().toISOString()
        }
      ]
    };
    tasks.push(newTask);
  }

  saveTasksToStorage();
  document.getElementById('task-modal').classList.remove('active');
  
  if (currentRole === 'supervisor') {
    renderSupervisorView();
  } else {
    renderMemberView(currentRole);
  }
}

window.confirmDeleteTask = function(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  if (confirm(`คุณต้องการลบงาน "${task.name}" หรือไม่?\nการดำเนินการนี้ไม่สามารถย้อนกลับได้`)) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasksToStorage();
    renderSupervisorView();
  }
};

// ================= VIEW DETAILS & LOG MODAL ACTIONS =================
let activeDetailsTaskId = null;

window.openDetailsModal = function(taskId) {
  const modal = document.getElementById('details-modal');
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  activeDetailsTaskId = taskId;

  // Set header details
  const typeInfo = TYPES[task.type] || TYPES.general;
  const priorityInfo = PRIORITIES[task.priority] || PRIORITIES.medium;
  const statusInfo = STATS_INFO[task.status];
  
  const typeBadge = document.getElementById('det-type');
  typeBadge.innerText = typeInfo.text;
  typeBadge.className = `badge ${typeInfo.class}`;
  
  document.getElementById('det-title').innerText = task.name;
  
  // Set info details
  document.getElementById('det-assignee').innerText = ASSIGNEES[task.assignee] ? ASSIGNEES[task.assignee].name : 'ยังไม่ระบุ';
  document.getElementById('det-priority').innerHTML = `
    <span class="priority-dot-indicator">
      <span class="p-dot ${priorityInfo.dotClass}"></span>
      ${priorityInfo.text}
    </span>
  `;
  document.getElementById('det-status').innerHTML = `<span class="badge ${statusInfo.class}">${statusInfo.text}</span>`;
  document.getElementById('det-date').innerText = formatDateThai(task.createdDate);
  document.getElementById('det-deadline').innerText = formatDateThai(task.deadline);
  document.getElementById('det-desc').innerText = task.desc || 'ไม่มีรายละเอียดงานเพิ่มเติม';

  // Toggle Help box alert
  const helpBox = document.getElementById('det-help-box');
  if (task.helpRequested) {
    helpBox.style.display = 'block';
    document.getElementById('det-help-reason').innerText = task.helpReason;
  } else {
    helpBox.style.display = 'none';
  }

  // Clear timeline comment input
  document.getElementById('log-comment-input').value = '';

  // Render Timeline
  renderActivityTimeline(task);

  // Setup conditional footer action buttons
  renderDetailsFooter(task);

  modal.classList.add('active');
  lucide.createIcons();
};

function renderActivityTimeline(task) {
  const timeline = document.getElementById('activity-timeline');
  timeline.innerHTML = '';

  // Sort logs: newest first
  const sortedLogs = [...task.logs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  if (sortedLogs.length === 0) {
    timeline.innerHTML = '<p style="color:var(--text-muted);font-size:0.8rem;">ไม่มีบันทึกประวัติกิจกรรม</p>';
  } else {
    sortedLogs.forEach(l => {
      let icon = 'info';
      if (l.type === 'create') icon = 'plus-circle';
      if (l.type === 'status') icon = 'arrow-right-left';
      if (l.type === 'edit') icon = 'edit-2';
      if (l.type === 'help') icon = 'alert-triangle';
      if (l.type === 'resolve') icon = 'check-check';
      if (l.type === 'comment') icon = 'message-square';

      const logHtml = `
        <div class="timeline-item">
          <div class="timeline-icon-dot" title="${l.type}">
            <i data-lucide="${icon}"></i>
          </div>
          <div class="timeline-content">
            <span class="timeline-message">${l.message}</span>
            <span class="timeline-time">${formatDateTimeThai(l.timestamp)}</span>
            ${l.comment ? `<div class="timeline-comment">${l.comment}</div>` : ''}
          </div>
        </div>
      `;
      timeline.insertAdjacentHTML('beforeend', logHtml);
    });
  }
  lucide.createIcons();
}

function renderDetailsFooter(task) {
  const footerButtons = document.getElementById('det-modal-footer');
  footerButtons.innerHTML = '';

  // Cancel Button (Always visible)
  const closeBtn = document.createElement('button');
  closeBtn.className = 'btn btn-secondary';
  closeBtn.innerText = 'ปิดหน้าต่าง';
  closeBtn.addEventListener('click', () => {
    document.getElementById('details-modal').classList.remove('active');
  });

  footerButtons.appendChild(closeBtn);

  if (currentRole === 'supervisor') {
    // Supervisor options: Edit, Delete, Resolve Help if active
    if (task.helpRequested) {
      const resolveBtn = document.createElement('button');
      resolveBtn.className = 'btn btn-primary';
      resolveBtn.innerHTML = '<i data-lucide="check"></i> เข้าช่วยเหลือและแก้ปัญหานี้';
      resolveBtn.addEventListener('click', () => {
        resolveHelpRequest(task.id);
      });
      footerButtons.appendChild(resolveBtn);
    }

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-secondary';
    editBtn.innerHTML = '<i data-lucide="edit"></i> แก้ไขงาน';
    editBtn.addEventListener('click', () => {
      document.getElementById('details-modal').classList.remove('active');
      openTaskModal(task.id);
    });
    footerButtons.appendChild(editBtn);

  } else {
    // Member options: Change Status controls, Request Help if NOT already requested, Resolve Help if active
    if (task.status !== 'completed') {
      if (task.helpRequested) {
        // Option to resolve help
        const resolveBtn = document.createElement('button');
        resolveBtn.className = 'btn btn-secondary';
        resolveBtn.innerHTML = '<i data-lucide="shield-check"></i> ยกเลิกการขอความช่วยเหลือ';
        resolveBtn.addEventListener('click', () => {
          resolveHelpRequest(task.id);
        });
        footerButtons.appendChild(resolveBtn);
      } else {
        // Option to request help
        const helpBtn = document.createElement('button');
        helpBtn.className = 'btn btn-danger';
        helpBtn.innerHTML = '<i data-lucide="alert-triangle"></i> ขอความช่วยเหลือด่วน';
        helpBtn.addEventListener('click', () => {
          openHelpModal(task.id);
        });
        footerButtons.appendChild(helpBtn);
      }
    }
  }
  lucide.createIcons();
}

function handleAddCommentSubmit() {
  const commentText = document.getElementById('log-comment-input').value.trim();
  if (!commentText || !activeDetailsTaskId) return;

  const task = tasks.find(t => t.id === activeDetailsTaskId);
  if (!task) return;

  const roleName = currentRole === 'supervisor' ? 'หัวหน้างาน (Supervisor)' : (ASSIGNEES[currentRole] ? ASSIGNEES[currentRole].name : 'ช่างปฏิบัติงาน');

  // Append comment log
  task.logs.push({
    id: 'log-' + Date.now(),
    type: 'comment',
    message: `เพิ่มหมายเหตุโดย ${roleName}:`,
    comment: commentText,
    timestamp: new Date().toISOString()
  });

  saveTasksToStorage();
  document.getElementById('log-comment-input').value = '';
  
  // Re-render timeline & refresh views
  renderActivityTimeline(task);
  if (currentRole === 'supervisor') {
    renderSupervisorView();
  } else {
    renderMemberView(currentRole);
  }
}

// ================= HELP REQUEST MODAL & LOGIC =================
window.openHelpModal = function(taskId) {
  // Close details modal first
  document.getElementById('details-modal').classList.remove('active');

  const modal = document.getElementById('help-modal');
  document.getElementById('help-task-id').value = taskId;
  document.getElementById('help-reason').value = '';
  modal.classList.add('active');
};

function handleHelpFormSubmit(e) {
  e.preventDefault();
  const taskId = document.getElementById('help-task-id').value;
  const reason = document.getElementById('help-reason').value.trim();

  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  const oldPriority = task.priority;
  task.helpRequested = true;
  task.helpReason = reason;
  task.priority = 'urgent'; // Force urgency

  // Log action
  task.logs.push({
    id: 'log-' + Date.now(),
    type: 'help',
    message: `ช่างผู้ปฏิบัติงานแจ้งขอความช่วยเหลือเร่งด่วน! (ปรับระดับงานเป็น ด่วนที่สุด, ความสำคัญเดิม: ${PRIORITIES[oldPriority].text})`,
    comment: `เหตุผล: ${reason}`,
    timestamp: new Date().toISOString()
  });

  saveTasksToStorage();
  document.getElementById('help-modal').classList.remove('active');
  
  // Reopen details or refresh
  openDetailsModal(taskId);
}

function resolveHelpRequest(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  if (confirm('ยืนยันที่จะปิดคำขอความช่วยเหลือ และสลับความเร่งด่วนของงานกลับสู่สภาวะปกติหรือไม่?')) {
    task.helpRequested = false;
    task.helpReason = '';
    task.priority = 'medium'; // reset back to normal priority

    const roleName = currentRole === 'supervisor' ? 'หัวหน้างาน (Supervisor)' : (ASSIGNEES[currentRole] ? ASSIGNEES[currentRole].name : 'ช่างปฏิบัติงาน');

    task.logs.push({
      id: 'log-' + Date.now(),
      type: 'resolve',
      message: `ยกเลิกคำขอความช่วยเหลือและปรับความสำคัญกลับเป็น ปานกลาง โดย ${roleName}`,
      timestamp: new Date().toISOString()
    });

    saveTasksToStorage();
    
    // Close modal & refresh views
    document.getElementById('details-modal').classList.remove('active');
    
    if (currentRole === 'supervisor') {
      renderSupervisorView();
    } else {
      renderMemberView(currentRole);
    }
  }
}

// ================= EXPORT CSV FUNCTIONALITY =================
function exportToCSV() {
  // Grab filtered tasks based on filters in supervisor view
  const searchVal = document.getElementById('sup-search').value.toLowerCase();
  const priorityVal = document.getElementById('filter-priority').value;
  const typeVal = document.getElementById('filter-type').value;
  const assigneeVal = document.getElementById('filter-assignee').value;

  const filtered = tasks.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchVal) || t.desc.toLowerCase().includes(searchVal);
    const matchesPriority = priorityVal === 'all' ? true : t.priority === priorityVal;
    const matchesType = typeVal === 'all' ? true : t.type === typeVal;
    const matchesAssignee = assigneeVal === 'all' ? true : t.assignee === assigneeVal;
    return matchesSearch && matchesPriority && matchesType && matchesAssignee;
  });

  if (filtered.length === 0) {
    alert('ไม่มีข้อมูลงานที่จะส่งออกตามตัวกรองปัจจุบัน');
    return;
  }

  // Build CSV content
  const headers = ['รหัสงาน', 'ชื่องาน', 'รายละเอียด', 'ผู้รับผิดชอบ', 'ประเภทงาน', 'ระดับความสำคัญ', 'วันที่สั่งงาน', 'กำหนดส่ง (Deadline)', 'สถานะ', 'ต้องการความช่วยเหลือเร่งด่วน', 'เหตุผลขอความช่วยเหลือ'];
  
  const csvRows = [];
  csvRows.push(headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','));

  filtered.forEach(t => {
    const row = [
      t.id,
      t.name,
      t.desc ? t.desc.replace(/\n/g, ' ') : '',
      ASSIGNEES[t.assignee] ? ASSIGNEES[t.assignee].name : 'ไม่ระบุ',
      TYPES[t.type] ? TYPES[t.type].text : t.type,
      PRIORITIES[t.priority] ? PRIORITIES[t.priority].text : t.priority,
      t.createdDate,
      t.deadline,
      STATS_INFO[t.status] ? STATS_INFO[t.status].text : t.status,
      t.helpRequested ? 'ใช่' : 'ไม่ใช่',
      t.helpReason ? t.helpReason.replace(/\n/g, ' ') : ''
    ];
    csvRows.push(row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','));
  });

  // Convert to Blob with UTF-8 BOM to prevent Excel garbage character issue for Thai text
  const csvString = csvRows.join('\r\n');
  const bom = new Uint8Array([0xEF, 0xBB, 0xBF]); // UTF-8 BOM
  const blob = new Blob([bom, csvString], { type: 'text/csv;charset=utf-8;' });
  
  // Download Link creation
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  
  const todayStr = new Date().toISOString().split('T')[0];
  link.setAttribute('download', `SmartFix_Maintenance_Tasks_${todayStr}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ================= DYNAMIC DROP-DOWNS POPULATION =================
function populateAssigneeDropdowns() {
  // 1. Role select in header
  const roleSelect = document.getElementById('role-select');
  const savedVal = roleSelect.value;
  
  let html = `<option value="supervisor">หัวหน้างาน (Supervisor)</option>`;
  html += `<optgroup label="ทีมงาน (Team Members)">`;
  Object.keys(ASSIGNEES).forEach(id => {
    html += `<option value="${id}">${ASSIGNEES[id].name}</option>`;
  });
  html += `</optgroup>`;
  roleSelect.innerHTML = html;
  
  if (ASSIGNEES[savedVal] || savedVal === 'supervisor') {
    roleSelect.value = savedVal;
  } else {
    roleSelect.value = 'supervisor';
    currentRole = 'supervisor';
  }

  // 2. Filter Assignee in Supervisor View
  const filterAssignee = document.getElementById('filter-assignee');
  let filterHtml = `<option value="all">ทุกคน</option>`;
  Object.keys(ASSIGNEES).forEach(id => {
    filterHtml += `<option value="${id}">${ASSIGNEES[id].name}</option>`;
  });
  filterAssignee.innerHTML = filterHtml;

  // 3. Task Assignee in Task Modal
  const taskAssignee = document.getElementById('task-assignee');
  let taskHtml = `<option value="">เลือกช่างผู้ปฏิบัติงาน...</option>`;
  Object.keys(ASSIGNEES).forEach(id => {
    taskHtml += `<option value="${id}">${ASSIGNEES[id].name}</option>`;
  });
  taskAssignee.innerHTML = taskHtml;
}

// ================= TEAM MANAGEMENT SYSTEM =================
function openTeamModal() {
  editingMemberId = null; // reset edit state
  renderTeamMembersList();
  document.getElementById('team-modal').classList.add('active');
}

function renderTeamMembersList() {
  const container = document.getElementById('team-members-list-container');
  container.innerHTML = '';
  
  const ids = Object.keys(ASSIGNEES);
  if (ids.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 1rem;">ไม่มีรายชื่อช่างปฏิบัติงานในระบบ</div>`;
    return;
  }

  ids.forEach(id => {
    const m = ASSIGNEES[id];
    const activeCount = tasks.filter(t => t.assignee === id && t.status !== 'completed').length;
    
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.justifyContent = 'space-between';
    div.style.alignItems = 'center';
    div.style.padding = '0.75rem 1rem';
    div.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
    div.style.border = '1px solid var(--border-color)';
    div.style.borderRadius = 'var(--radius-md)';
    
    if (editingMemberId === id) {
      div.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem; flex: 1; margin-right: 0.75rem;">
          <select id="edit-member-avatar-${id}" class="custom-select" style="padding: 0.35rem 0.5rem; min-width: 50px;">
            <option value="🔧" ${m.avatar === '🔧' ? 'selected' : ''}>🔧</option>
            <option value="⚡" ${m.avatar === '⚡' ? 'selected' : ''}>⚡</option>
            <option value="⚙️" ${m.avatar === '⚙️' ? 'selected' : ''}>⚙️</option>
            <option value="❄️" ${m.avatar === '❄️' ? 'selected' : ''}>❄️</option>
            <option value="💻" ${m.avatar === '💻' ? 'selected' : ''}>💻</option>
            <option value="🦺" ${m.avatar === '🦺' ? 'selected' : ''}>🦺</option>
            <option value="🔥" ${m.avatar === '🔥' ? 'selected' : ''}>🔥</option>
            <option value="🚿" ${m.avatar === '🚿' ? 'selected' : ''}>🚿</option>
            <option value="🏗️" ${m.avatar === '🏗️' ? 'selected' : ''}>🏗️</option>
          </select>
          <input type="text" id="edit-member-name-${id}" value="${m.name}" style="padding: 0.35rem 0.5rem; font-size: 0.85rem;" required>
          <input type="text" id="edit-member-role-${id}" value="${m.role}" style="padding: 0.35rem 0.5rem; font-size: 0.85rem;" required>
        </div>
        <div style="display: flex; gap: 0.375rem;">
          <button class="btn btn-primary btn-sm" style="padding: 0.35rem 0.65rem;" onclick="saveEditedMember('${id}')">
            บันทึก
          </button>
          <button class="btn btn-secondary btn-sm" style="padding: 0.35rem 0.65rem;" onclick="cancelEditMember()">
            ยกเลิก
          </button>
        </div>
      `;
    } else {
      div.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span style="font-size: 1.25rem;">${m.avatar}</span>
          <div>
            <h4 style="font-size: 0.9rem; font-weight: 600; color: var(--text-primary); margin: 0;">${m.name}</h4>
            <p style="font-size: 0.75rem; color: var(--text-secondary); margin: 2px 0 0 0;">${m.role} • งานค้าง: ${activeCount}</p>
          </div>
        </div>
        <div style="display: flex; gap: 0.375rem;">
          <button class="btn btn-secondary btn-sm" style="padding: 0.35rem 0.65rem;" onclick="startEditMember('${id}')">
            <i data-lucide="edit-2" style="width:12px;height:12px;display:inline-block;vertical-align:middle;margin-right:2px;"></i> แก้ไข
          </button>
          <button class="btn btn-secondary btn-sm" style="color: var(--color-urgent); border-color: rgba(239, 68, 68, 0.2); padding: 0.35rem 0.65rem;" onclick="deleteTeamMember('${id}')">
            <i data-lucide="user-x" style="width:14px;height:14px;display:inline-block;vertical-align:middle;margin-right:2px;"></i> ลบ
          </button>
        </div>
      `;
    }
    container.appendChild(div);
  });
  lucide.createIcons();
}

window.startEditMember = function(memberId) {
  editingMemberId = memberId;
  renderTeamMembersList();
};

window.cancelEditMember = function() {
  editingMemberId = null;
  renderTeamMembersList();
};

window.saveEditedMember = function(memberId) {
  const newName = document.getElementById(`edit-member-name-${memberId}`).value.trim();
  const newRole = document.getElementById(`edit-member-role-${memberId}`).value.trim();
  const newAvatar = document.getElementById(`edit-member-avatar-${memberId}`).value;

  if (!newName || !newRole) {
    alert('กรุณากรอกชื่อและตำแหน่งงานให้ครบถ้วน');
    return;
  }

  const oldName = ASSIGNEES[memberId].name;
  ASSIGNEES[memberId] = {
    name: newName,
    role: newRole,
    avatar: newAvatar
  };

  // Log in tasks
  tasks.forEach(t => {
    if (t.assignee === memberId) {
      t.logs.push({
        id: 'log-' + Date.now(),
        type: 'edit',
        message: `ข้อมูลของช่างผู้ปฏิบัติงานถูกแก้ไข (ชื่อเดิม: ${oldName} -> ชื่อใหม่: ${newName})`,
        timestamp: new Date().toISOString()
      });
    }
  });

  saveMembersToStorage();
  saveTasksToStorage();

  editingMemberId = null;
  populateAssigneeDropdowns();
  renderTeamMembersList();

  // Refresh view
  if (currentRole === 'supervisor') {
    renderSupervisorView();
  } else {
    renderMemberView(currentRole);
  }
};

window.deleteTeamMember = function(memberId) {
  const m = ASSIGNEES[memberId];
  if (!m) return;
  
  const activeTasks = tasks.filter(t => t.assignee === memberId && t.status !== 'completed');
  
  let confirmMsg = `คุณแน่ใจว่าต้องการลบ ${m.name} ออกจากทีมหรือไม่?`;
  if (activeTasks.length > 0) {
    confirmMsg = `${m.name} มีงานค้างอยู่ ${activeTasks.length} งาน!\n\nหากคุณยืนยันการลบ งานค้างทั้งหมดจะถูกสลับสถานะเป็น "ยังไม่ระบุช่าง" เพื่อให้หัวหน้างานมอบหมายงานใหม่\n\nต้องการดำเนินการต่อหรือไม่?`;
  }
  
  if (confirm(confirmMsg)) {
    // Reassign tasks
    tasks.forEach(t => {
      if (t.assignee === memberId) {
        t.assignee = ''; // unassign
        t.logs.push({
          id: 'log-' + Date.now(),
          type: 'edit',
          message: `ช่างผู้รับผิดชอบเดิม (${m.name}) ถูกลบออกจากระบบ งานสลับเป็น "ยังไม่ระบุช่าง"`,
          timestamp: new Date().toISOString()
        });
      }
    });
    
    delete ASSIGNEES[memberId];
    saveMembersToStorage();
    saveTasksToStorage();
    
    populateAssigneeDropdowns();
    renderTeamMembersList();
    
    if (currentRole === memberId) {
      document.getElementById('role-select').value = 'supervisor';
      switchView('supervisor');
    } else {
      if (currentRole === 'supervisor') {
        renderSupervisorView();
      } else {
        renderMemberView(currentRole);
      }
    }
  }
};
