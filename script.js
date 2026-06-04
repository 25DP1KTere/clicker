let score = 0;
let clickPower = 1;
let autoPerSec = 0;
let fertCost = 50;
let autoCost = 100;

const scoreEl = document.getElementById('score');
const plantEl = document.getElementById('plant');
const plantArea = document.getElementById('plantArea');
const btnFert = document.getElementById('btnFertilizer');
const btnAuto = document.getElementById('btnAutowater');
const fertCostEl = document.getElementById('fertCost');
const autoCostEl = document.getElementById('autoCost');
const clickPowerEl = document.getElementById('clickPower');
const autoPerSecEl = document.getElementById('autoPerSec');
const statClickEl = document.getElementById('statClick');
const statAutoEl = document.getElementById('statAuto');

function updateUI() {
    scoreEl.textContent = score;
    fertCostEl.textContent = fertCost + ' 🌱';
    autoCostEl.textContent = autoCost + ' 🌱';
    clickPowerEl.textContent = clickPower;
    autoPerSecEl.textContent = autoPerSec;
    statClickEl.textContent = clickPower;
    statAutoEl.textContent = autoPerSec;
    btnFert.disabled = score < fertCost;
    btnAuto.disabled = score < autoCost;

    if (score >= 1000) plantEl.textContent = '🌳';
    else if (score >= 500) plantEl.textContent = '🌺';
    else if (score >= 100) plantEl.textContent = '🌿';
    else plantEl.textContent = '🌱';
}

function showFloatText(e) {
    const rect = plantArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = '+' + clickPower;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    plantArea.appendChild(el);
    setTimeout(function() { el.remove(); }, 800);
}

plantArea.addEventListener('click', function(e) {
    score += clickPower;
    showFloatText(e);
    updateUI();
});

btnFert.addEventListener('click', function(e) {
    e.stopPropagation();
    if (score >= fertCost) {
        score -= fertCost;
        clickPower++;
        fertCost = Math.floor(fertCost * 1.6);
        updateUI();
    }
});

btnAuto.addEventListener('click', function(e) {
    e.stopPropagation();
    if (score >= autoCost) {
        score -= autoCost;
        autoPerSec++;
        autoCost = Math.floor(autoCost * 1.5);
        updateUI();
    }
});

setInterval(function() {
    if (autoPerSec > 0) {
        score += autoPerSec;
        updateUI();
    }
}, 1000);

updateUI();
