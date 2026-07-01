// Data Structure
const plan = {
    day1: {
        title: "Tag 1: Beine (Montag)",
        exercises: [
            { id: "d1e1", name: "Hackenschmidt-Kniebeugen", sets: 4, reps: "8-12", rest: "2-3 Min", note: "Fokus vordere Oberschenkel", video: "" },
            { id: "d1e2", name: "Beinpresse (45 Grad)", sets: 3, reps: "10-12", rest: "2 Min", note: "", video: "" },
            { id: "d1e3", name: "Rumänisches Kreuzheben", sets: 2, reps: "6-8", rest: "3 Min", note: "Exakt 2 schwere Sätze", video: "" },
            { id: "d1e4", name: "Beinstrecker-Maschine", sets: 3, reps: "12-15", rest: "90 Sek", note: "Isolierter Pump", video: "" },
            { id: "d1e5", name: "Wadenheben (stehend/sitzend)", sets: 4, reps: "12-15", rest: "90 Sek", note: "", video: "" },
            { id: "d1e6", name: "Cool-down", sets: 1, reps: "15 Min", rest: "-", note: "Leichtes Cardio, Laktat-Abtransport", video: "" }
        ]
    },
    day2: {
        title: "Tag 2: Brust & Trizeps (Dienstag)",
        exercises: [
            { id: "d2e1", name: "Bankdrücken (Langhantel)", sets: 4, reps: "5-8", rest: "3 Min", note: "Schwere Sätze", video: "" },
            { id: "d2e2", name: "Schrägbankdrücken (KH)", sets: 3, reps: "8-10", rest: "2 Min", note: "", video: "" },
            { id: "d2e3", name: "Flys am Kabelzug / Butterfly", sets: 3, reps: "12-15", rest: "90 Sek", note: "", video: "" },
            { id: "d2e4", name: "Trizepsdrücken am Kabelzug", sets: 3, reps: "10-12", rest: "90 Sek", note: "", video: "" },
            { id: "d2e5", name: "Überkopf-Trizepsdrücken", sets: 3, reps: "10-12", rest: "90 Sek", note: "", video: "" },
            { id: "d2e6", name: "Cool-down", sets: 1, reps: "15 Min", rest: "-", note: "Leichtes Cardio, Regeneration", video: "" }
        ]
    },
    day3: {
        title: "Mittwoch: Aktive Regeneration",
        exercises: [
            { id: "d3e1", name: "Spaziergang / Fahrrad", sets: 1, reps: "30-45 Min", rest: "-", note: "Leichtes Cardio, kein Schwitzen", video: "" }
        ]
    },
    day4: {
        title: "Tag 3: Schultern, Bizeps & Bauch (Donnerstag)",
        exercises: [
            { id: "d4e1", name: "Schulterdrücken (sitzend)", sets: 4, reps: "8-10", rest: "2-3 Min", note: "KH oder Maschine", video: "" },
            { id: "d4e2", name: "Seitheben (Kabelzug/KH)", sets: 4, reps: "12-15", rest: "90 Sek", note: "", video: "" },
            { id: "d4e3", name: "Bizepscurls (LH/SZ)", sets: 3, reps: "8-12", rest: "90 Sek", note: "", video: "" },
            { id: "d4e4", name: "Hammercurls (KH)", sets: 3, reps: "10-12", rest: "90 Sek", note: "", video: "" },
            { id: "d4e5", name: "Crunches / Beinheben", sets: 3, reps: "10-15", rest: "90 Sek", note: "Schwere Sätze", video: "" },
            { id: "d4e6", name: "Cool-down", sets: 1, reps: "15 Min", rest: "-", note: "Leichtes Cardio", video: "" }
        ]
    },
    day5: {
        title: "Tag 4: Rücken & Heben (Freitag)",
        exercises: [
            { id: "d5e1", name: "Klassisches Kreuzheben", sets: 2, reps: "3-5", rest: "3-5 Min", note: "Nach ausgiebigem Aufwärmen!", video: "" },
            { id: "d5e2", name: "Klimmzüge / Latzug", sets: 3, reps: "8-10", rest: "2 Min", note: "Breiter Griff", video: "" },
            { id: "d5e3", name: "Brustgestütztes Rudern", sets: 3, reps: "8-12", rest: "2 Min", note: "T-Bar oder Maschine", video: "" },
            { id: "d5e4", name: "Face Pulls", sets: 3, reps: "12-15", rest: "90 Sek", note: "Für Haltung / hintere Schulter", video: "" },
            { id: "d5e5", name: "Cool-down", sets: 1, reps: "15 Min", rest: "-", note: "Leichtes Cardio", video: "" }
        ]
    },
    day6: {
        title: "Samstag & Sonntag: ZNS-Reset",
        exercises: [
            { id: "d6e1", name: "Erholung", sets: 1, reps: "-", rest: "-", note: "Komplett frei. ZNS erholt sich vom Heben.", video: "" }
        ]
    }
};

let currentTab = 'workout';
let selectedDay = 'day1';

const defaultData = {};

// Init
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    render();

    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentTab = e.currentTarget.dataset.target;
            render();
        });
    });
});

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

function render() {
    const main = document.getElementById('main-content');
    const title = document.getElementById('page-title');

    if (currentTab === 'workout') {
        title.innerText = 'Workout';
        renderWorkout(main);
    } else if (currentTab === 'overview') {
        title.innerText = 'Wochenplan';
        renderOverview(main);
    } else if (currentTab === 'history') {
        title.innerText = 'Trainings-Historie';
        renderHistory(main);
    } else if (currentTab === 'health') {
        title.innerText = 'Smartwatch & Health';
        renderHealth(main);
    } else if (currentTab === 'info') {
        title.innerText = 'Info & Ernährung';
        renderInfo(main);
    }
}

function renderWorkout(container) {
    let html = `
        <div class="card" style="background-color: rgba(52, 152, 219, 0.1); border-left: 4px solid var(--primary);">
            <p style="margin-bottom:0; font-size: 0.9rem;"><strong>Täglich: Gelenk-Schutz!</strong><br>
            10-15g Kollagen-Pulver + 300ml Knochenbrühe</p>
        </div>
        <div class="day-selector" style="overflow-x: auto; white-space: nowrap; display: flex;">
            <div class="day-pill ${selectedDay === 'day1' ? 'active' : ''}" onclick="setDay('day1')">Mo: Beine</div>
            <div class="day-pill ${selectedDay === 'day2' ? 'active' : ''}" onclick="setDay('day2')">Di: Brust</div>
            <div class="day-pill ${selectedDay === 'day3' ? 'active' : ''}" onclick="setDay('day3')">Mi: Regen.</div>
            <div class="day-pill ${selectedDay === 'day4' ? 'active' : ''}" onclick="setDay('day4')">Do: Schulter</div>
            <div class="day-pill ${selectedDay === 'day5' ? 'active' : ''}" onclick="setDay('day5')">Fr: Rücken</div>
            <div class="day-pill ${selectedDay === 'day6' ? 'active' : ''}" onclick="setDay('day6')">Sa/So: Rest</div>
        </div>
    `;

    const workout = plan[selectedDay];

    html += `<h2 style="margin-bottom: 15px; color: var(--text-main); font-size: 1.2rem;">${workout.title}</h2>`;

    workout.exercises.forEach(ex => {
        const isWarning = ex.note && ex.note.includes("WICHTIG");
        html += `
            <div class="card">
                <div class="exercise-header">
                    <div>
                        <div class="exercise-title">${ex.name}</div>
                        <div class="exercise-meta">${ex.sets} Sätze × ${ex.reps} | Pause: ${ex.rest}</div>
                        ${ex.note ? `<div class="exercise-meta" style="color:${isWarning ? 'var(--accent)' : 'var(--primary)'}; font-weight:${isWarning ? 'bold' : 'normal'}; margin-top:4px;">${isWarning ? '🚨' : '💡'} ${ex.note}</div>` : ''}
                    </div>
                </div>
                
                <div style="margin-top: 15px;">
                    <div style="display:grid; grid-template-columns: 30px 1fr 1fr 40px; gap:10px; margin-bottom:5px; font-size:0.8rem; color:var(--text-muted); text-align:center;">
                        <div>Satz</div><div>kg / Min</div><div>Wdh</div><div><i class="fas fa-check"></i></div>
                    </div>
        `;

        for (let i = 1; i <= ex.sets; i++) {
            const setId = `${ex.id}_s${i}`;
            const fallback = defaultData[setId] ? JSON.stringify(defaultData[setId]) : '{"kg":"", "reps":"", "checked":false}';
            const savedData = JSON.parse(localStorage.getItem(setId) || fallback);
            
            html += `
                <div class="set-row">
                    <div class="set-num">${i}</div>
                    <div class="input-group"><input type="text" id="${setId}_kg" value="${savedData.kg}" onchange="saveSet('${setId}')" placeholder="-"></div>
                    <div class="input-group"><input type="text" id="${setId}_reps" value="${savedData.reps}" onchange="saveSet('${setId}')" placeholder="-"></div>
                    <button class="check-btn ${savedData.checked ? 'checked' : ''}" id="${setId}_btn" onclick="toggleSet('${setId}')"><i class="fas fa-check"></i></button>
                </div>
            `;
        }

        const savedNote = localStorage.getItem(`${ex.id}_note`) || '';
        html += `
                <input type="text" class="note-input" id="${ex.id}_note" value="${savedNote}" onchange="saveNote('${ex.id}')" placeholder="Notizen (Sitzhöhe, Form...)">
                </div>
            </div>
        `;
    });

    html += `<button class="btn-primary" onclick="finishWorkout()">Einheit abschließen</button>`;
    
    container.innerHTML = html;
}

function renderOverview(container) {
    container.innerHTML = `
        <div class="card">
            <h2>Wochenstruktur (Powerbuilding)</h2>
            <ul style="list-style:none; padding:0; margin-top:15px; font-size:0.95rem;">
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border);"><strong>Montag:</strong> Beine (Fokus Quadrizeps)</li>
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border);"><strong>Dienstag:</strong> Brust & Trizeps (Push)</li>
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border); background-color: rgba(46, 204, 113, 0.05); border-left: 4px solid var(--success); padding-left: 10px;"><strong>Mittwoch:</strong> Aktive Regeneration<br><small style="color:var(--text-muted);">Spazierengehen / Fahrrad (kein Schwitzen)</small></li>
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border);"><strong>Donnerstag:</strong> Schultern, Bizeps & Bauch</li>
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border);"><strong>Freitag:</strong> Rücken (Pull) & schweres Heben</li>
                <li style="padding: 10px 0; border-bottom: 1px solid var(--border); background-color: rgba(46, 204, 113, 0.05); border-left: 4px solid var(--success); padding-left: 10px;"><strong>Samstag & Sonntag:</strong> ZNS-Reset<br><small style="color:var(--text-muted);">Komplett frei zur Erholung</small></li>
            </ul>
        </div>
    `;
}

function renderInfo(container) {
    const savedWeight = localStorage.getItem('bodyweight') || '';
    
    container.innerHTML = `
        <div class="card">
            <h2>Gewichtstracker</h2>
            <div class="tracker-box">
                <div>Aktuelles Körpergewicht:</div>
                <div style="display:flex; align-items:center; gap:5px;">
                    <input type="number" step="0.1" class="tracker-input" id="bodyweight" value="${savedWeight}" placeholder="z.B. 85.5">
                    <span style="color:var(--text-muted);">kg</span>
                </div>
            </div>
            <button class="btn-primary" style="padding: 8px;" onclick="saveWeight()">Speichern</button>
        </div>

        <div class="card">
            <h2>Ernährungsstrategie & Gelenkschutz</h2>
            <p><strong>Ziel:</strong> Körperrekomposition, ca. 3000 kcal.</p>
            
            <p style="margin-top:10px;"><strong>1. Performance-Tage (Mo, Di, Do, Fr)</strong><br>
            Pre-Workout: Shake (100g Haferflocken, 300ml Vollmilch, 40g Whey, 10g Erdnussbutter).<br>
            Post-Workout: Viele Kohlenhydrate (Reis/Kartoffeln) und massiv Protein.</p>
            
            <p style="margin-top:10px;"><strong>2. Recovery-Tage (Mi, Sa, So)</strong><br>
            Fokus Gelenkheilung, Entzündungshemmung.<br>
            Hoher Proteinanteil, viel Omega-3 (Leinsamen, Seelachs, Olivenöl), Kohlenhydrate moderat.</p>

            <p style="margin-top:10px;"><strong>3. Täglicher Gelenk-Schutz</strong><br>
            Kollagen-Pulver: 10–15g (z.B. im Kaffee/Shake).<br>
            Knochenbrühe: 300ml täglich (liefert Fett, Elektrolyte, natürliches Kollagen).</p>
        </div>
    `;
}

function renderHistory(container) {
    let history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    if (history.length === 0) {
        container.innerHTML = '<div class="card"><p>Noch keine abgeschlossenen Trainings vorhanden. Klicke im Workout auf "Einheit abschließen", um dein erstes Training zu speichern!</p></div>';
        return;
    }
    
    let html = '';
    [...history].reverse().forEach(entry => {
        html += `
        <div class="card" style="margin-bottom: 15px;">
            <div style="font-size: 0.85rem; color: var(--text-muted);">${entry.date}</div>
            <h3 style="margin-top: 5px; margin-bottom: 10px; color: var(--primary); font-size: 1.1rem;">${entry.title}</h3>
            <ul style="list-style:none; padding:0; font-size: 0.9rem;">
        `;
        entry.logs.forEach(log => {
            html += `<li style="padding: 6px 0; border-bottom: 1px solid var(--border);">${log}</li>`;
        });
        html += `</ul></div>`;
    });
    container.innerHTML = html;
}

function renderHealth(container) {
    container.innerHTML = `
        <div class="card">
            <h2 style="color: var(--primary);"><i class="fas fa-watch"></i> Smartwatch Sync (Beta)</h2>
            <p style="margin-top: 10px; font-size: 0.9rem;">
                Daten-Synchronisierung für Xiaomi & Co.<br>
                Status: <span style="color: var(--accent); font-weight:bold;">Warte auf Gerät...</span>
            </p>
            
            <div style="margin-top:20px; display:flex; justify-content:space-around; text-align:center; padding: 15px; background: rgba(52, 152, 219, 0.05); border-radius: 8px;">
                <div>
                    <i class="fas fa-shoe-prints" style="font-size:1.8rem; color:var(--text-muted);"></i>
                    <div style="margin-top:8px; font-weight:bold; font-size:1.2rem;">--</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">Schritte</div>
                </div>
                <div>
                    <i class="fas fa-fire" style="font-size:1.8rem; color:var(--text-muted);"></i>
                    <div style="margin-top:8px; font-weight:bold; font-size:1.2rem;">--</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">kcal</div>
                </div>
                <div>
                    <i class="fas fa-heartbeat" style="font-size:1.8rem; color:var(--text-muted);"></i>
                    <div style="margin-top:8px; font-weight:bold; font-size:1.2rem;">--</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">bpm</div>
                </div>
            </div>
            
            <button class="btn-primary" style="margin-top:20px; width:100%; padding: 12px;" onclick="alert('API-Kopplung (Google Fit / Apple Health) wird scharf geschaltet, sobald du die Uhr morgen eingerichtet hast!')">
                <i class="fas fa-link"></i> Google Fit / Health Connect koppeln
            </button>
            <p style="margin-top: 15px; font-size: 0.8rem; color: var(--text-muted); text-align:center;">
                (Die Daten fließen automatisch ein, sobald du deine Mi Fitness App mit Google Fit verknüpft hast.)
            </p>
        </div>
    `;
}

// Actions
function setDay(day) { selectedDay = day; render(); }

function saveSet(setId) {
    const kg = document.getElementById(`${setId}_kg`).value;
    const reps = document.getElementById(`${setId}_reps`).value;
    const btn = document.getElementById(`${setId}_btn`);
    const checked = btn.classList.contains('checked');
    
    localStorage.setItem(setId, JSON.stringify({ kg, reps, checked }));
}

function toggleSet(setId) {
    const btn = document.getElementById(`${setId}_btn`);
    btn.classList.toggle('checked');
    saveSet(setId);
}

function saveNote(exId) {
    const note = document.getElementById(`${exId}_note`).value;
    localStorage.setItem(`${exId}_note`, note);
}

function saveWeight() {
    const w = document.getElementById('bodyweight').value;
    localStorage.setItem('bodyweight', w);
    alert('Körpergewicht gespeichert!');
}

function finishWorkout() {
    const workout = plan[selectedDay];
    
    let logs = [];
    workout.exercises.forEach(ex => {
        let exLog = [];
        for (let i = 1; i <= ex.sets; i++) {
            const setId = `${ex.id}_s${i}`;
            const fallback = defaultData[setId] ? JSON.stringify(defaultData[setId]) : '{"kg":"", "reps":"", "checked":false}';
            const savedData = JSON.parse(localStorage.getItem(setId) || fallback);
            
            if (savedData.kg || savedData.reps) {
                exLog.push(`${savedData.kg || '?'} x ${savedData.reps || '?'}`);
            }
            
            savedData.checked = false;
            localStorage.setItem(setId, JSON.stringify(savedData));
        }
        if (exLog.length > 0) {
            logs.push(`<strong>${ex.name}:</strong> ${exLog.join(' | ')}`);
        }
    });

    if (logs.length > 0) {
        let history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
        const now = new Date();
        const dateString = now.toLocaleDateString('de-DE') + ' ' + now.toLocaleTimeString('de-DE', {hour: '2-digit', minute:'2-digit'});
        history.push({
            date: dateString,
            title: workout.title,
            logs: logs
        });
        localStorage.setItem('workoutHistory', JSON.stringify(history));
        
        // Sende Daten an unseren Python-Server
        fetch('/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date: dateString, title: workout.title, logs: logs })
        }).catch(err => console.error("Sync error:", err));
    }

    alert('Stark! Einheit wurde in deiner Historie gespeichert.\\n\\nDie Häkchen wurden entfernt, aber deine Einträge bleiben als Ziel für das nächste Training stehen!');
    render();
    window.scrollTo(0, 0);
}
