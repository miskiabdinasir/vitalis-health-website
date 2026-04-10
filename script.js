// Health Tips CRUD Operations
let healthTips = JSON.parse(localStorage.getItem('healthTips')) || [];

// Sample initial tips if empty
if (healthTips.length === 0) {
  healthTips = [
    { id: Date.now() + 1, title: "Drink Water First Thing", description: "Start your day with a glass of water to hydrate and boost metabolism." },
    { id: Date.now() + 2, title: "Take Screen Breaks", description: "Follow 20-20-20 rule: every 20 mins, look 20 feet away for 20 seconds." }
  ];
  localStorage.setItem('healthTips', JSON.stringify(healthTips));
}

// DOM Elements
const tipsList = document.getElementById('tipsList');
const tipTitle = document.getElementById('tipTitle');
const tipDesc = document.getElementById('tipDesc');
const saveBtn = document.getElementById('saveTipBtn');
const cancelBtn = document.getElementById('cancelEditBtn');
const editId = document.getElementById('editId');
const tipCount = document.getElementById('tipCount');

let currentEditId = null;

// Render tips
function renderTips() {
  if (!tipsList) return;
  
  if (healthTips.length === 0) {
    tipsList.innerHTML = '<li class="empty-state"><i class="fas fa-heartbeat"></i><p>No tips yet. Add your first health tip above!</p></li>';
    if (tipCount) tipCount.textContent = '0 tips';
    return;
  }
  
  tipsList.innerHTML = healthTips.map(tip => `
    <li class="tip-item" data-id="${tip.id}">
      <div class="tip-content">
        <div class="tip-title">${escapeHtml(tip.title)}</div>
        <div class="tip-desc">${escapeHtml(tip.description)}</div>
      </div>
      <div class="tip-actions">
        <button class="edit-btn" onclick="editTip(${tip.id})"><i class="fas fa-edit"></i></button>
        <button class="delete-btn" onclick="deleteTip(${tip.id})"><i class="fas fa-trash-alt"></i></button>
      </div>
    </li>
  `).join('');
  
  if (tipCount) tipCount.textContent = `${healthTips.length} ${healthTips.length === 1 ? 'tip' : 'tips'}`;
}

// Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

// Save tip (Create or Update)
function saveTip() {
  const title = tipTitle.value.trim();
  const description = tipDesc.value.trim();
  
  if (!title) {
    alert('Please enter a tip title');
    return;
  }
  
  if (currentEditId) {
    // Update existing tip
    const index = healthTips.findIndex(t => t.id === currentEditId);
    if (index !== -1) {
      healthTips[index] = { ...healthTips[index], title, description };
    }
    currentEditId = null;
    cancelBtn.style.display = 'none';
  } else {
    // Create new tip
    const newTip = {
      id: Date.now(),
      title: title,
      description: description
    };
    healthTips.push(newTip);
  }
  
  localStorage.setItem('healthTips', JSON.stringify(healthTips));
  renderTips();
  resetForm();
}

// Edit tip
window.editTip = function(id) {
  const tip = healthTips.find(t => t.id === id);
  if (tip) {
    tipTitle.value = tip.title;
    tipDesc.value = tip.description;
    currentEditId = id;
    editId.value = id;
    cancelBtn.style.display = 'inline-flex';
    tipTitle.focus();
  }
}

// Delete tip
window.deleteTip = function(id) {
  if (confirm('Delete this health tip?')) {
    healthTips = healthTips.filter(t => t.id !== id);
    localStorage.setItem('healthTips', JSON.stringify(healthTips));
    renderTips();
    if (currentEditId === id) resetForm();
  }
}

// Reset form
function resetForm() {
  tipTitle.value = '';
  tipDesc.value = '';
  currentEditId = null;
  editId.value = '';
  cancelBtn.style.display = 'none';
}

// Cancel edit
if (cancelBtn) {
  cancelBtn.addEventListener('click', resetForm);
}

// Save button event
if (saveBtn) {
  saveBtn.addEventListener('click', saveTip);
}

// Initialize render
renderTips();