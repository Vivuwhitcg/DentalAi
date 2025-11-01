// Dental Conditions Database
const dentalConditions = {
  dental_caries: {
    name: "Dental Caries (Cavities)",
    symptoms: ["tooth pain", "sensitivity to sweet", "visible holes", "black spots", "sensitivity to cold", "tooth discoloration"],
    severity: "moderate",
    urgency: "medium",
    description: "Tooth decay caused by bacteria producing acids that erode tooth enamel",
    remedies: ["Dental filling", "Fluoride treatment", "Good oral hygiene"],
    medications: ["Ibuprofen (Advil, Motrin) for pain", "Acetaminophen (Tylenol)", "Fluoride toothpaste"],
    prevention: ["Brush twice daily", "Floss daily", "Limit sugary foods", "Regular dental checkups"]
  },
  gingivitis: {
    name: "Gingivitis",
    symptoms: ["bleeding gums", "swollen gums", "red gums", "bad breath", "tender gums"],
    severity: "mild",
    urgency: "low",
    description: "Early stage of gum disease with inflammation of gums",
    remedies: ["Professional cleaning", "Improved oral hygiene", "Antiseptic mouthwash"],
    medications: ["Chlorhexidine mouthwash (Peridex)", "Listerine antiseptic rinse"],
    prevention: ["Regular brushing", "Daily flossing", "Dental cleanings every 6 months"]
  },
  periodontitis: {
    name: "Periodontitis",
    symptoms: ["receding gums", "loose teeth", "persistent bad breath", "pus between teeth", "painful chewing", "tooth sensitivity"],
    severity: "severe",
    urgency: "high",
    description: "Advanced gum disease affecting bones supporting teeth",
    remedies: ["Deep cleaning (scaling and root planing)", "Antibiotics", "Possible surgery"],
    medications: ["Doxycycline (Periostat)", "Amoxicillin", "Clindamycin (Cleocin)", "Chlorhexidine"],
    prevention: ["Excellent oral hygiene", "Stop smoking", "Regular dental visits", "Control diabetes"]
  },
  tooth_abscess: {
    name: "Tooth Abscess",
    symptoms: ["severe throbbing pain", "swelling", "fever", "bad taste", "difficulty swallowing", "swollen lymph nodes", "facial swelling"],
    severity: "severe",
    urgency: "emergency",
    description: "Bacterial infection at tooth root causing pus accumulation",
    remedies: ["Root canal", "Tooth extraction", "Drainage of abscess"],
    medications: ["Amoxicillin", "Penicillin", "Clindamycin", "Ibuprofen", "Acetaminophen"],
    prevention: ["Treat cavities promptly", "Good oral hygiene", "Avoid tooth trauma"]
  },
  tooth_sensitivity: {
    name: "Tooth Sensitivity",
    symptoms: ["sharp pain with hot foods", "sharp pain with cold foods", "pain with sweet foods", "pain when brushing", "discomfort with cold air"],
    severity: "mild",
    urgency: "low",
    description: "Exposed dentin causing pain with temperature changes",
    remedies: ["Desensitizing toothpaste", "Fluoride treatment", "Dental bonding", "Gum graft"],
    medications: ["Sensodyne toothpaste", "Fluoride gel", "Potassium nitrate desensitizing paste"],
    prevention: ["Use soft-bristled toothbrush", "Avoid acidic foods", "Don't brush too hard"]
  },
  pulpitis: {
    name: "Pulpitis (Irreversible)",
    symptoms: ["severe toothache", "prolonged sensitivity", "pain lasting after stimulus", "throbbing pain", "pain when lying down", "night pain"],
    severity: "severe",
    urgency: "high",
    description: "Inflammation of tooth pulp requiring root canal treatment",
    remedies: ["Root canal therapy", "Pain management", "Antibiotics if infected"],
    medications: ["Ibuprofen 600mg", "Acetaminophen", "Hydrocodone (for severe pain)", "Amoxicillin"],
    prevention: ["Treat cavities early", "Avoid tooth trauma", "Regular dental checkups"]
  },
  wisdom_tooth: {
    name: "Wisdom Tooth Impaction",
    symptoms: ["jaw pain", "swelling at back of mouth", "difficulty opening mouth", "bad breath", "bad taste", "headaches"],
    severity: "moderate",
    urgency: "medium",
    description: "Wisdom teeth unable to emerge properly causing pain and infection",
    remedies: ["Tooth extraction", "Pain management", "Antibiotics for infection"],
    medications: ["Ibuprofen", "Amoxicillin", "Chlorhexidine rinse"],
    prevention: ["Regular dental X-rays", "Early evaluation", "Timely extraction if needed"]
  },
  tooth_fracture: {
    name: "Tooth Fracture/Crack",
    symptoms: ["pain when chewing", "intermittent pain", "sensitivity", "pain when releasing bite", "visible crack line"],
    severity: "moderate",
    urgency: "medium",
    description: "Crack or fracture in tooth causing pain and potential infection",
    remedies: ["Dental crown", "Root canal if severe", "Tooth extraction if unrepairable"],
    medications: ["Ibuprofen", "Acetaminophen", "Temporary dental cement"],
    prevention: ["Avoid chewing hard objects", "Wear mouthguard for sports", "Don't use teeth as tools"]
  },
  oral_thrush: {
    name: "Oral Thrush (Candidiasis)",
    symptoms: ["white patches", "burning sensation", "loss of taste", "redness", "cracked corners of mouth"],
    severity: "mild",
    urgency: "low",
    description: "Fungal infection in mouth caused by Candida",
    remedies: ["Antifungal medication", "Improved oral hygiene", "Address underlying causes"],
    medications: ["Nystatin (Mycostatin) suspension", "Clotrimazole lozenges", "Fluconazole tablets"],
    prevention: ["Good oral hygiene", "Control diabetes", "Limit antibiotics when possible"]
  },
  tmj_disorder: {
    name: "TMJ Disorder",
    symptoms: ["jaw pain", "clicking jaw", "difficulty chewing", "jaw locking", "earache", "headaches"],
    severity: "moderate",
    urgency: "low",
    description: "Temporomandibular joint dysfunction causing jaw pain and limited movement",
    remedies: ["Jaw exercises", "Mouthguard", "Physical therapy", "Muscle relaxants"],
    medications: ["Ibuprofen", "Diazepam (Valium)", "Cyclobenzaprine (muscle relaxant)"],
    prevention: ["Avoid hard foods", "Don't clench jaw", "Stress management", "Correct posture"]
  },
  dental_calculus: {
    name: "Dental Calculus (Tartar)",
    symptoms: ["hardened deposits", "yellow or brown buildup", "rough tooth surface", "gum irritation"],
    severity: "mild",
    urgency: "low",
    description: "Hardened plaque that can only be removed by dental professionals",
    remedies: ["Professional dental cleaning", "Scaling", "Regular maintenance"],
    medications: ["Chlorhexidine mouthwash", "Tartar control toothpaste"],
    prevention: ["Regular brushing and flossing", "Dental cleanings twice yearly", "Limit starchy foods"]
  },
  mouth_ulcers: {
    name: "Mouth Ulcers (Canker Sores)",
    symptoms: ["painful sores", "white or yellow center", "red border", "burning sensation", "difficulty eating"],
    severity: "mild",
    urgency: "low",
    description: "Small painful lesions inside mouth",
    remedies: ["Salt water rinses", "Topical gels", "Time (usually heal in 1-2 weeks)"],
    medications: ["Benzocaine gel (Orajel)", "Corticosteroid paste (Orabase-HCA)", "Hydrogen peroxide rinse"],
    prevention: ["Avoid spicy foods", "Reduce stress", "Gentle brushing", "Balanced diet"]
  }
};

const commonSymptoms = [
  "tooth pain", "toothache", "sensitivity", "bleeding gums", "swollen gums",
  "bad breath", "jaw pain", "loose teeth", "white patches", "mouth sores",
  "swelling", "difficulty chewing", "sensitivity to hot", "sensitivity to cold",
  "fever", "facial swelling", "clicking jaw", "gum recession", "visible holes",
  "black spots", "yellow buildup"
];

// State management
let currentStep = 1;
let selectedSymptoms = [];
let selectedTeeth = [];
let assessmentData = {};
let assessmentHistory = [];
let currentView = 'front';

// Theme Management
function initTheme() {
  const theme = document.body.getAttribute('data-theme') || 'light';
  document.body.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', newTheme);
  showToast(`Switched to ${newTheme} mode`, 'success');
}

// Navigation
function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        navMenu.classList.remove('active');
      }
    });
  });
  
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('startCheckBtn').addEventListener('click', () => {
    document.getElementById('symptom-checker').scrollIntoView({ behavior: 'smooth' });
  });
}

// Animate stats counter
function animateStats() {
  const stats = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateValue(entry.target, 0, target, 2000);
        observer.unobserve(entry.target);
      }
    });
  });
  
  stats.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      element.textContent = Math.floor(end);
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Symptom Checker - Step 1
function initSymptomChecker() {
  const symptomInput = document.getElementById('symptomInput');
  const suggestions = document.getElementById('autocompleteSuggestions');
  const symptomButtons = document.getElementById('symptomButtons');
  const voiceBtn = document.getElementById('voiceBtn');
  
  // Populate common symptoms
  commonSymptoms.forEach(symptom => {
    const btn = document.createElement('button');
    btn.className = 'symptom-btn';
    btn.textContent = symptom;
    btn.addEventListener('click', () => addSymptom(symptom));
    symptomButtons.appendChild(btn);
  });
  
  // Autocomplete
  symptomInput.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    if (value.length < 2) {
      suggestions.classList.remove('show');
      return;
    }
    
    const matches = commonSymptoms.filter(s => 
      s.toLowerCase().includes(value) && !selectedSymptoms.includes(s)
    );
    
    if (matches.length > 0) {
      suggestions.innerHTML = matches.map(s => 
        `<div class="suggestion-item">${s}</div>`
      ).join('');
      suggestions.classList.add('show');
      
      suggestions.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
          addSymptom(item.textContent);
          symptomInput.value = '';
          suggestions.classList.remove('show');
        });
      });
    } else {
      suggestions.classList.remove('show');
    }
  });
  
  symptomInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      addSymptom(e.target.value.trim().toLowerCase());
      e.target.value = '';
      suggestions.classList.remove('show');
    }
  });
  
  // Voice input with Web Speech API
  initVoiceInput(voiceBtn, symptomInput);
  
  // Step navigation
  document.getElementById('step1Next').addEventListener('click', () => {
    if (selectedSymptoms.length === 0) {
      showToast('Please select at least one symptom', 'error');
      return;
    }
    goToStep(2);
  });
}

function addSymptom(symptom) {
  if (!selectedSymptoms.includes(symptom)) {
    selectedSymptoms.push(symptom);
    renderSelectedSymptoms();
  }
}

function removeSymptom(symptom) {
  selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
  renderSelectedSymptoms();
}

function renderSelectedSymptoms() {
  const container = document.getElementById('selectedSymptoms');
  container.innerHTML = selectedSymptoms.map(symptom => `
    <div class="symptom-chip">
      ${symptom}
      <button onclick="removeSymptom('${symptom}')">&times;</button>
    </div>
  `).join('');
}

// Symptom Checker - Step 2 (Clean 2D Tooth Selector)
function initToothSelector() {
  create2DJaw();
  setupClearSelection();
  
  document.getElementById('step2Back').addEventListener('click', () => goToStep(1));
  document.getElementById('step2Next').addEventListener('click', () => goToStep(3));
}

function create2DJaw() {
  const upperJaw = document.getElementById('upperJaw');
  const lowerJaw = document.getElementById('lowerJaw');
  
  // Clear any existing teeth
  upperJaw.innerHTML = '';
  lowerJaw.innerHTML = '';
  
  // Create upper teeth (1-16, right to left in patient's perspective)
  for (let i = 1; i <= 16; i++) {
    const tooth = create2DTooth(i);
    upperJaw.appendChild(tooth);
  }
  
  // Create lower teeth (32-17, right to left in patient's perspective)
  for (let i = 32; i >= 17; i--) {
    const tooth = create2DTooth(i);
    lowerJaw.appendChild(tooth);
  }
}

function create2DTooth(number) {
  const tooth = document.createElement('div');
  tooth.className = 'tooth';
  
  // Classify tooth type
  const toothType = getToothType(number);
  tooth.classList.add(toothType);
  
  tooth.setAttribute('data-tooth', number);
  tooth.setAttribute('data-tooltip', `Tooth #${number}`);
  tooth.textContent = number;
  
  tooth.addEventListener('click', () => toggleToothSelection(number, tooth));
  
  return tooth;
}

function getToothType(number) {
  // Universal Numbering System classification
  
  // Molars: 1-3, 14-16 (upper), 17-19, 30-32 (lower)
  if ([1, 2, 3, 14, 15, 16, 17, 18, 19, 30, 31, 32].includes(number)) {
    return 'molar';
  }
  
  // Canines: 6, 11 (upper), 22, 27 (lower)
  if ([6, 11, 22, 27].includes(number)) {
    return 'canine';
  }
  
  // Incisors: 7-10 (upper central and lateral), 23-26 (lower central and lateral)
  if ([7, 8, 9, 10, 23, 24, 25, 26].includes(number)) {
    return 'incisor';
  }
  
  // Premolars: 4-5, 12-13 (upper), 20-21, 28-29 (lower)
  return 'premolar';
}

function toggleToothSelection(number, toothElement) {
  if (selectedTeeth.includes(number)) {
    selectedTeeth = selectedTeeth.filter(t => t !== number);
    toothElement.classList.remove('selected');
  } else {
    selectedTeeth.push(number);
    toothElement.classList.add('selected');
  }
  updateSelectedTeethDisplay();
}

function updateSelectedTeethDisplay() {
  const display = document.getElementById('selectedTeethList');
  if (selectedTeeth.length === 0) {
    display.textContent = 'None';
  } else {
    display.textContent = selectedTeeth.sort((a, b) => a - b).map(t => `#${t}`).join(', ');
  }
}

function setupClearSelection() {
  const resetBtn = document.getElementById('resetSelection');
  
  resetBtn.addEventListener('click', () => {
    selectedTeeth = [];
    document.querySelectorAll('.tooth').forEach(t => t.classList.remove('selected'));
    updateSelectedTeethDisplay();
    showToast('Selection cleared', 'success');
  });
}

// Symptom Checker - Step 3 (Details)
function initDetailsForm() {
  const severitySlider = document.getElementById('painSeverity');
  const severityValue = document.getElementById('severityValue');
  
  severitySlider.addEventListener('input', (e) => {
    severityValue.textContent = e.target.value;
  });
  
  document.getElementById('step3Back').addEventListener('click', () => goToStep(2));
  document.getElementById('step3Analyze').addEventListener('click', analyzeSymptoms);
}

// Step Navigation
function goToStep(step) {
  // Update step indicator
  document.querySelectorAll('.step').forEach((el, index) => {
    el.classList.remove('active', 'completed');
    if (index + 1 < step) el.classList.add('completed');
    if (index + 1 === step) el.classList.add('active');
  });
  
  // Update step content
  document.querySelectorAll('.step-content').forEach(el => {
    el.classList.remove('active');
  });
  document.getElementById(`step${step}`).classList.add('active');
  
  currentStep = step;
}

// Analyze Symptoms
function analyzeSymptoms() {
  // Collect all data
  const painTypeElement = document.querySelector('input[name="painType"]:checked');
  
  assessmentData = {
    symptoms: selectedSymptoms,
    teeth: selectedTeeth,
    severity: document.getElementById('painSeverity').value,
    duration: document.getElementById('duration').value,
    painType: painTypeElement ? painTypeElement.value : 'sharp',
    sensitiveHot: document.getElementById('sensitiveHot').checked,
    sensitiveCold: document.getElementById('sensitiveCold').checked,
    hasSwelling: document.getElementById('hasSwelling').checked,
    timestamp: new Date().toISOString()
  };
  
  // Show loading
  document.getElementById('loadingState').classList.add('show');
  document.getElementById('step3').classList.remove('active');
  
  // Simulate AI processing
  setTimeout(() => {
    const matches = findMatchingConditions();
    displayResults(matches);
    document.getElementById('loadingState').classList.remove('show');
    goToStep(4);
  }, 2000);
}

function findMatchingConditions() {
  const matches = [];
  
  Object.entries(dentalConditions).forEach(([key, condition]) => {
    let matchScore = 0;
    
    selectedSymptoms.forEach(symptom => {
      condition.symptoms.forEach(condSymptom => {
        if (symptom.toLowerCase().includes(condSymptom.toLowerCase()) ||
            condSymptom.toLowerCase().includes(symptom.toLowerCase())) {
          matchScore++;
        }
      });
    });
    
    if (matchScore > 0) {
      matches.push({ ...condition, matchScore, key });
    }
  });
  
  // Check for emergency conditions
  const hasEmergencySymptoms = selectedSymptoms.some(s => 
    ['fever', 'severe swelling', 'facial swelling', 'difficulty swallowing'].includes(s)
  ) || assessmentData.severity >= 8 || assessmentData.hasSwelling;
  
  matches.sort((a, b) => {
    if (hasEmergencySymptoms && a.urgency === 'emergency') return -1;
    if (hasEmergencySymptoms && b.urgency === 'emergency') return 1;
    return b.matchScore - a.matchScore;
  });
  
  return matches.slice(0, 3); // Return top 3 matches
}

function displayResults(matches) {
  const container = document.getElementById('resultsContainer');
  
  if (matches.length === 0) {
    container.innerHTML = `
      <div class="result-card">
        <h3>No Exact Match Found</h3>
        <p>Based on your symptoms, we couldn't find an exact match. Please consult with a dentist for proper diagnosis.</p>
        <div class="result-actions">
          <button class="btn btn-primary" onclick="resetChecker()">Start New Assessment</button>
        </div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = matches.map(condition => `
    <div class="result-card">
      <div class="result-header">
        <h3 class="result-title">${condition.name}</h3>
        <span class="urgency-badge urgency-${condition.urgency}">${condition.urgency}</span>
      </div>
      
      <p class="result-description">${condition.description}</p>
      
      ${condition.urgency === 'emergency' ? `
        <div class="emergency-warning">
          <span style="font-size: 24px;">⚠️</span>
          <div>
            <strong>SEEK IMMEDIATE MEDICAL ATTENTION</strong>
            <p>This condition requires urgent dental care. Contact your dentist or visit an emergency room immediately.</p>
          </div>
        </div>
      ` : ''}
      
      <div class="result-section">
        <h4>💊 Recommended Medications</h4>
        <ul class="result-list">
          ${condition.medications.map(med => `<li>${med}</li>`).join('')}
        </ul>
      </div>
      
      <div class="result-section">
        <h4>🩺 Remedies & Treatment</h4>
        <ul class="result-list">
          ${condition.remedies.map(remedy => `<li>${remedy}</li>`).join('')}
        </ul>
      </div>
      
      <div class="result-section">
        <h4>🛡️ Prevention Tips</h4>
        <ul class="result-list">
          ${condition.prevention.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
  
  // Add action buttons
  container.innerHTML += `
    <div class="result-actions">
      <button class="btn btn-primary" onclick="saveAssessment('${matches[0].name}', '${matches[0].urgency}')">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
          <polyline points="17 21 17 13 7 13 7 21"/>
          <polyline points="7 3 7 8 15 8"/>
        </svg>
        Save to History
      </button>
      <button class="btn btn-secondary" onclick="resetChecker()">Start New Assessment</button>
    </div>
  `;
}

function saveAssessment(conditionName, urgency) {
  const assessment = {
    ...assessmentData,
    condition: conditionName,
    urgency: urgency,
    id: Date.now()
  };
  
  assessmentHistory.unshift(assessment);
  
  // Keep only last 50 assessments
  if (assessmentHistory.length > 50) {
    assessmentHistory = assessmentHistory.slice(0, 50);
  }
  
  showToast('Assessment saved to history!', 'success');
  renderHistory();
}

function resetChecker() {
  selectedSymptoms = [];
  selectedTeeth = [];
  assessmentData = {};
  document.getElementById('symptomInput').value = '';
  document.getElementById('painSeverity').value = 5;
  document.getElementById('severityValue').textContent = 5;
  document.getElementById('duration').value = 'hours';
  
  // Reset pain type radio buttons
  const painTypeRadios = document.querySelectorAll('input[name="painType"]');
  if (painTypeRadios.length > 0) {
    painTypeRadios[0].checked = true;
  }
  
  // Reset temperature sensitivity checkboxes
  document.getElementById('sensitiveHot').checked = false;
  document.getElementById('sensitiveCold').checked = false;
  document.getElementById('hasSwelling').checked = false;
  
  // Clear tooth selections
  document.querySelectorAll('.tooth').forEach(t => t.classList.remove('selected'));
  updateSelectedTeethDisplay();
  renderSelectedSymptoms();
  goToStep(1);
  document.getElementById('symptom-checker').scrollIntoView({ behavior: 'smooth' });
}

// History Management
function initHistory() {
  renderHistory();
  
  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all history? This cannot be undone.')) {
      assessmentHistory = [];
      renderHistory();
      showToast('History cleared', 'success');
    }
  });
}

function renderHistory() {
  const container = document.getElementById('historyTimeline');
  
  if (assessmentHistory.length === 0) {
    container.innerHTML = `
      <div class="history-empty">
        <div class="history-empty-icon">📋</div>
        <h3>No Assessment History</h3>
        <p>Your symptom assessments will appear here</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = assessmentHistory.map(item => {
    const date = new Date(item.timestamp);
    const teethInfo = item.teeth && item.teeth.length > 0 
      ? `<div style="margin-top: 8px; font-size: 13px; color: var(--text-muted);">Teeth: ${item.teeth.map(t => `#${t}`).join(', ')}</div>`
      : '';
    return `
      <div class="history-item">
        <div class="history-content">
          <div class="history-date">${date.toLocaleDateString()} at ${date.toLocaleTimeString()}</div>
          <div class="history-condition">${item.condition}</div>
          <div class="history-symptoms">
            ${item.symptoms.map(s => `<span class="history-symptom">${s}</span>`).join('')}
          </div>
          ${teethInfo}
          <span class="urgency-badge urgency-${item.urgency}" style="display: inline-block; margin-top: 10px;">${item.urgency}</span>
        </div>
        <div class="history-actions">
          <button class="btn-icon" onclick="deleteHistoryItem(${item.id})" title="Delete">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteHistoryItem(id) {
  assessmentHistory = assessmentHistory.filter(item => item.id !== id);
  renderHistory();
  showToast('Assessment deleted', 'success');
}

// Education Section
function initEducation() {
  const searchInput = document.getElementById('educationSearch');
  const grid = document.getElementById('conditionsGrid');
  
  function renderConditions(filter = '') {
    const filtered = Object.entries(dentalConditions).filter(([key, condition]) => {
      if (!filter) return true;
      return condition.name.toLowerCase().includes(filter.toLowerCase()) ||
             condition.description.toLowerCase().includes(filter.toLowerCase());
    });
    
    grid.innerHTML = filtered.map(([key, condition]) => `
      <div class="condition-card" data-condition="${key}">
        <div class="condition-header">
          <div class="condition-icon">🦷</div>
          <div class="condition-info">
            <div class="condition-name">${condition.name}</div>
            <span class="condition-severity severity-${condition.severity}">${condition.severity}</span>
          </div>
        </div>
        <p class="condition-description">${condition.description}</p>
        <div class="condition-expand">
          <div class="result-section">
            <h4>Symptoms:</h4>
            <ul class="result-list">
              ${condition.symptoms.slice(0, 5).map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
        </div>
        <button class="expand-btn" onclick="toggleConditionCard(this)">Learn More</button>
      </div>
    `).join('');
  }
  
  renderConditions();
  
  searchInput.addEventListener('input', (e) => {
    renderConditions(e.target.value);
  });
}

function toggleConditionCard(btn) {
  const card = btn.closest('.condition-card');
  card.classList.toggle('expanded');
  btn.textContent = card.classList.contains('expanded') ? 'Show Less' : 'Learn More';
}

// Toast Notifications
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Voice Input Implementation
function initVoiceInput(voiceBtn, symptomInput) {
  // Check for browser support
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    voiceBtn.disabled = true;
    voiceBtn.title = 'Voice input not supported in this browser';
    voiceBtn.style.opacity = '0.5';
    return;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';
  
  let isListening = false;
  
  recognition.onstart = function() {
    isListening = true;
    voiceBtn.classList.add('listening');
    voiceBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
    `;
    showToast('Listening... Speak now', 'success');
  };
  
  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    symptomInput.value = transcript.toLowerCase();
    
    // Trigger autocomplete
    const inputEvent = new Event('input', { bubbles: true });
    symptomInput.dispatchEvent(inputEvent);
    
    // Auto-add if it matches a common symptom
    const normalizedTranscript = transcript.toLowerCase().trim();
    const matchingSymptom = commonSymptoms.find(s => 
      s.toLowerCase() === normalizedTranscript || 
      normalizedTranscript.includes(s.toLowerCase())
    );
    
    if (matchingSymptom) {
      addSymptom(matchingSymptom);
      symptomInput.value = '';
      showToast(`Added: ${matchingSymptom}`, 'success');
    } else {
      showToast('Heard: ' + transcript, 'success');
    }
  };
  
  recognition.onerror = function(event) {
    console.error('Speech recognition error:', event.error);
    let errorMessage = 'Voice input error';
    
    switch(event.error) {
      case 'no-speech':
        errorMessage = 'No speech detected. Please try again.';
        break;
      case 'audio-capture':
        errorMessage = 'No microphone found. Please check your device.';
        break;
      case 'not-allowed':
        errorMessage = 'Microphone access denied. Please allow microphone access.';
        break;
      default:
        errorMessage = 'Voice input error: ' + event.error;
    }
    
    showToast(errorMessage, 'error');
  };
  
  recognition.onend = function() {
    isListening = false;
    voiceBtn.classList.remove('listening');
    voiceBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
    `;
  };
  
  voiceBtn.addEventListener('click', function() {
    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (error) {
        console.error('Error starting recognition:', error);
        showToast('Could not start voice input', 'error');
      }
    }
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  animateStats();
  initSymptomChecker();
  initToothSelector();
  initDetailsForm();
  initHistory();
  initEducation();
  
  // Ensure first radio button is checked by default
  const firstPainTypeRadio = document.querySelector('input[name="painType"]');
  if (firstPainTypeRadio && !document.querySelector('input[name="painType"]:checked')) {
    firstPainTypeRadio.checked = true;
  }
});