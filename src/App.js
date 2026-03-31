import React, { useState, useEffect, useRef } from "react";

const GOOGLE_FONT = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');`;

const CSS = `
${GOOGLE_FONT}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #050c18;
  --surface: #0a1628;
  --surface2: #0f1f38;
  --border: rgba(0,190,255,0.12);
  --accent: #00bfff;
  --accent2: #ff4f7b;
  --accent3: #00ffb3;
  --text: #e8f4ff;
  --muted: #5a7a9a;
  --card-bg: rgba(10,22,40,0.85);
  --urgent: #ff4f7b;
  --match: #00ffb3;
  --warn: #ffb347;
  --radius: 16px;
  --glow: 0 0 40px rgba(0,191,255,0.15);
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
}

h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }

.app { min-height: 100vh; display: flex; flex-direction: column; }

/* ── ANIMATED BG ── */
.bg-canvas {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
}
.orb {
  position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.18;
  animation: drift 12s ease-in-out infinite alternate;
}
.orb1 { width:520px; height:520px; background:#00bfff; top:-120px; left:-160px; animation-delay:0s; }
.orb2 { width:400px; height:400px; background:#ff4f7b; bottom:-80px; right:-100px; animation-delay:-6s; }
.orb3 { width:300px; height:300px; background:#00ffb3; top:40%; left:55%; animation-delay:-3s; }

@keyframes drift {
  from { transform: translate(0,0) scale(1); }
  to   { transform: translate(40px, 30px) scale(1.08); }
}

.grid-overlay {
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(0,191,255,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,191,255,0.03) 1px, transparent 1px);
  background-size: 48px 48px;
}

/* ── NAV ── */
.nav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 40px; height: 64px;
  background: rgba(5,12,24,0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}
.nav-logo {
  display: flex; align-items: center; gap: 10px;
  font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
  color: var(--text);
}
.logo-icon {
  width: 36px; height: 36px; border-radius: 10px;
  background: linear-gradient(135deg, var(--accent), var(--accent3));
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
}
.nav-tabs { display: flex; gap: 4px; }
.nav-tab {
  padding: 6px 16px; border-radius: 8px; font-size: 13px; font-weight: 500;
  cursor: pointer; transition: all .2s; border: none; background: transparent; color: var(--muted);
  font-family: 'DM Sans', sans-serif;
}
.nav-tab:hover { color: var(--text); background: var(--surface2); }
.nav-tab.active { color: var(--accent); background: rgba(0,191,255,0.1); }
.nav-right { display: flex; align-items: center; gap: 12px; }
.pulse-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--match); box-shadow: 0 0 8px var(--match);
  animation: pulse 2s ease infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }
.live-label { font-size: 12px; color: var(--match); font-weight: 500; }

/* ── MAIN ── */
.main { flex: 1; position: relative; z-index: 1; }

/* ── HERO ── */
.hero {
  padding: 80px 40px 60px;
  text-align: center;
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px; border-radius: 20px;
  border: 1px solid rgba(0,255,179,0.3);
  background: rgba(0,255,179,0.07);
  font-size: 12px; font-weight: 500; color: var(--accent3);
  margin-bottom: 24px; letter-spacing: .08em; text-transform: uppercase;
}
.hero h1 {
  font-size: clamp(36px, 6vw, 68px); font-weight: 800;
  line-height: 1.05; margin-bottom: 20px;
  background: linear-gradient(135deg, #e8f4ff 0%, #00bfff 50%, #00ffb3 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero p {
  font-size: 17px; color: var(--muted); max-width: 560px; margin: 0 auto 36px;
  line-height: 1.7;
}
.hero-ctas { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.btn {
  padding: 12px 28px; border-radius: 12px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all .2s; border: none; font-family: 'DM Sans', sans-serif;
  display: inline-flex; align-items: center; gap: 8px;
}
.btn-primary {
  background: linear-gradient(135deg, var(--accent), #0088cc);
  color: #fff; box-shadow: 0 4px 20px rgba(0,191,255,0.35);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,191,255,0.45); }
.btn-secondary {
  background: var(--surface2); color: var(--text);
  border: 1px solid var(--border);
}
.btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
.btn-danger {
  background: linear-gradient(135deg, var(--accent2), #cc2244);
  color: #fff; box-shadow: 0 4px 20px rgba(255,79,123,0.35);
}
.btn-danger:hover { transform: translateY(-2px); }
.btn-success {
  background: linear-gradient(135deg, var(--match), #00cc88);
  color: #050c18; box-shadow: 0 4px 20px rgba(0,255,179,0.35);
}
.btn-sm { padding: 7px 16px; font-size: 12px; border-radius: 8px; }

/* ── STATS ROW ── */
.stats-row {
  display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;
  padding: 0 40px 60px;
}
.stat-card {
  flex: 1; min-width: 160px; max-width: 200px;
  background: var(--card-bg); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 20px 24px;
  backdrop-filter: blur(12px);
  text-align: center;
}
.stat-num {
  font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800;
  background: linear-gradient(135deg, var(--accent), var(--accent3));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; text-transform: uppercase; letter-spacing: .06em; }

/* ── DASHBOARD GRID ── */
.dashboard {
  display: grid;
  grid-template-columns: 340px 1fr 320px;
  gap: 20px;
  padding: 0 24px 40px;
  align-items: start;
}
@media(max-width: 1100px) {
  .dashboard { grid-template-columns: 1fr 1fr; }
  .col-right { grid-column: 1/-1; }
}
@media(max-width: 700px) {
  .dashboard { grid-template-columns: 1fr; }
  .nav { padding: 0 16px; }
  .hero { padding: 48px 16px 32px; }
  .stats-row { padding: 0 16px 32px; }
}

/* ── PANEL ── */
.panel {
  background: var(--card-bg); border: 1px solid var(--border);
  border-radius: var(--radius); backdrop-filter: blur(16px);
  overflow: hidden;
}
.panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--border);
}
.panel-title {
  font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
  letter-spacing: .05em; text-transform: uppercase; color: var(--muted);
  display: flex; align-items: center; gap: 8px;
}
.panel-title span { font-size: 16px; }
.panel-body { padding: 16px 20px; }

/* ── REGISTER FORM ── */
.form-group { margin-bottom: 14px; }
.form-label { display: block; font-size: 11px; font-weight: 600; color: var(--muted);
  text-transform: uppercase; letter-spacing: .07em; margin-bottom: 6px; }
.form-input, .form-select {
  width: 100%; padding: 10px 14px; border-radius: 10px;
  background: var(--surface2); border: 1px solid var(--border);
  color: var(--text); font-size: 13px; font-family: 'DM Sans', sans-serif;
  transition: border-color .2s; outline: none;
}
.form-input:focus, .form-select:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(0,191,255,0.1); }
.form-select option { background: var(--surface2); }
.role-toggle { display: flex; gap: 8px; }
.role-btn {
  flex: 1; padding: 10px; border-radius: 10px; font-size: 13px; font-weight: 600;
  cursor: pointer; transition: all .2s; border: 1px solid var(--border);
  background: var(--surface2); color: var(--muted); font-family: 'DM Sans', sans-serif;
}
.role-btn.active-donor { background: rgba(0,191,255,0.15); border-color: var(--accent); color: var(--accent); }
.role-btn.active-patient { background: rgba(255,79,123,0.15); border-color: var(--accent2); color: var(--accent2); }

/* ── VISUALIZATION ── */
.vis-container { position: relative; height: 440px; }
.vis-canvas { width: 100%; height: 100%; }

/* NODE CARDS */
.node-overlay {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
}

/* ── MATCH CARD ── */
.match-card {
  border-radius: 12px; padding: 14px 16px; margin-bottom: 10px;
  border: 1px solid transparent; transition: all .3s; cursor: pointer;
  position: relative; overflow: hidden;
}
.match-card::before {
  content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity .3s;
  background: linear-gradient(135deg, rgba(0,191,255,0.06), transparent);
}
.match-card:hover::before { opacity: 1; }
.match-card:hover { transform: translateX(3px); }
.match-card.urgent { border-color: rgba(255,79,123,0.35); background: rgba(255,79,123,0.07); }
.match-card.high   { border-color: rgba(255,179,71,0.35); background: rgba(255,179,71,0.07); }
.match-card.medium { border-color: rgba(0,191,255,0.25); background: rgba(0,191,255,0.05); }
.match-card.matched { border-color: rgba(0,255,179,0.35); background: rgba(0,255,179,0.07); }
.match-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.match-names { font-size: 13px; font-weight: 600; color: var(--text); }
.match-sub   { font-size: 11px; color: var(--muted); margin-top: 2px; }
.badge {
  padding: 3px 9px; border-radius: 6px; font-size: 10px; font-weight: 700;
  text-transform: uppercase; letter-spacing: .08em;
}
.badge-urgent  { background: rgba(255,79,123,0.2); color: var(--urgent); }
.badge-high    { background: rgba(255,179,71,0.2); color: var(--warn); }
.badge-medium  { background: rgba(0,191,255,0.2); color: var(--accent); }
.badge-matched { background: rgba(0,255,179,0.2); color: var(--match); }
.score-bar { height: 3px; border-radius: 2px; background: var(--surface2); overflow: hidden; margin-top: 8px; }
.score-fill { height: 100%; border-radius: 2px; transition: width 1s ease; }
.score-row { display: flex; justify-content: space-between; align-items: center; margin-top: 5px; }
.score-label { font-size: 10px; color: var(--muted); }
.score-val { font-size: 11px; font-weight: 700; }

/* ── ACTIVITY FEED ── */
.activity-item {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.04);
}
.activity-icon {
  width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-size: 13px;
}
.activity-icon.green { background: rgba(0,255,179,0.15); }
.activity-icon.blue  { background: rgba(0,191,255,0.15); }
.activity-icon.red   { background: rgba(255,79,123,0.15); }
.activity-icon.warn  { background: rgba(255,179,71,0.15); }
.activity-text { font-size: 12px; color: var(--muted); line-height: 1.5; }
.activity-text strong { color: var(--text); font-weight: 600; }
.activity-time { font-size: 10px; color: var(--muted); margin-top: 2px; opacity: .6; }

/* ── MATCH MODAL ── */
.modal-backdrop {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(5,12,24,0.85); backdrop-filter: blur(12px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
  animation: fadeIn .2s ease;
}
@keyframes fadeIn { from{opacity:0} to{opacity:1} }
.modal {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 20px; max-width: 560px; width: 100%;
  overflow: hidden; box-shadow: var(--glow), 0 40px 80px rgba(0,0,0,0.6);
  animation: slideUp .3s ease;
}
@keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
.modal-header {
  padding: 24px 24px 0;
  display: flex; align-items: center; justify-content: space-between;
}
.modal-close {
  width: 32px; height: 32px; border-radius: 8px;
  background: var(--surface2); border: 1px solid var(--border);
  color: var(--muted); cursor: pointer; font-size: 18px;
  display: flex; align-items: center; justify-content: center;
  transition: all .2s;
}
.modal-close:hover { color: var(--text); border-color: var(--accent); }
.modal-body { padding: 20px 24px 24px; }
.match-visual {
  display: flex; align-items: center; justify-content: center; gap: 16px;
  margin-bottom: 20px;
}
.avatar {
  width: 64px; height: 64px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; font-weight: 800; font-family: 'Syne', sans-serif;
}
.avatar-donor   { background: rgba(0,191,255,0.2); border: 2px solid var(--accent); color: var(--accent); }
.avatar-patient { background: rgba(255,79,123,0.2); border: 2px solid var(--accent2); color: var(--accent2); }
.match-line {
  flex: 1; height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--match));
  position: relative;
}
.match-line::after {
  content: '⚡'; position: absolute; top: 50%; left: 50%;
  transform: translate(-50%,-50%);
  font-size: 18px; background: var(--surface);
  padding: 0 4px;
}
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
.info-item {
  background: var(--surface2); border-radius: 10px; padding: 12px 14px;
  border: 1px solid var(--border);
}
.info-key { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 4px; }
.info-val { font-size: 13px; font-weight: 600; color: var(--text); }
.location-box {
  background: rgba(0,255,179,0.06); border: 1px solid rgba(0,255,179,0.2);
  border-radius: 12px; padding: 14px 16px; margin-bottom: 16px;
}
.location-title { font-size: 11px; color: var(--match); font-weight: 700; text-transform: uppercase; letter-spacing: .07em; margin-bottom: 10px; }
.location-items { display: flex; flex-direction: column; gap: 6px; }
.location-row { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text); }
.modal-actions { display: flex; gap: 10px; }

/* ── REGISTER MODAL ── */
.reg-steps { display: flex; gap: 6px; margin-bottom: 20px; }
.reg-step {
  flex: 1; height: 3px; border-radius: 2px; background: var(--surface2);
  transition: background .3s;
}
.reg-step.done { background: var(--accent); }
.reg-step.active { background: linear-gradient(90deg, var(--accent), var(--accent3)); }

/* ── AI TYPING ── */
.ai-bubble {
  background: rgba(0,191,255,0.07); border: 1px solid rgba(0,191,255,0.2);
  border-radius: 12px 12px 12px 4px; padding: 12px 14px;
  font-size: 13px; color: var(--text); line-height: 1.6; margin-bottom: 12px;
  position: relative;
}
.ai-label { font-size: 10px; color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: .07em; margin-bottom: 6px; }
.typing-dots { display: inline-flex; gap: 4px; }
.typing-dots span {
  width: 5px; height: 5px; border-radius: 50%; background: var(--accent);
  animation: dot 1.2s ease infinite;
}
.typing-dots span:nth-child(2) { animation-delay: .2s; }
.typing-dots span:nth-child(3) { animation-delay: .4s; }
@keyframes dot { 0%,100%{opacity:.3;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }

/* ── BLOOD TYPE GRID ── */
.blood-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.blood-btn {
  padding: 8px 4px; border-radius: 8px; font-size: 13px; font-weight: 700;
  cursor: pointer; border: 1px solid var(--border); background: var(--surface2);
  color: var(--muted); transition: all .15s; font-family: 'Syne', sans-serif;
}
.blood-btn:hover { border-color: var(--accent); color: var(--accent); }
.blood-btn.selected { background: rgba(0,191,255,0.15); border-color: var(--accent); color: var(--accent); }

/* ── SCROLLBAR ── */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 4px; }

/* ── NOTIFICATION TOAST ── */
.toast {
  position: fixed; bottom: 24px; right: 24px; z-index: 300;
  background: var(--surface2); border: 1px solid var(--border);
  border-radius: 14px; padding: 14px 18px; max-width: 320px;
  box-shadow: var(--glow); animation: toastIn .3s ease;
  display: flex; align-items: flex-start; gap: 12px;
}
@keyframes toastIn { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
.toast-icon { font-size: 22px; flex-shrink: 0; }
.toast-title { font-weight: 700; font-size: 13px; margin-bottom: 3px; }
.toast-msg { font-size: 12px; color: var(--muted); line-height: 1.5; }

/* ── COMPATIBILITY METER ── */
.compat-ring {
  width: 80px; height: 80px; position: relative; flex-shrink: 0;
}
.compat-ring svg { transform: rotate(-90deg); }
.compat-val {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
}

/* ── SECTION DIVIDER ── */
.section-label {
  padding: 12px 20px 8px; font-size: 10px; color: var(--muted);
  text-transform: uppercase; letter-spacing: .1em; font-weight: 700;
}

/* ── TAG ── */
.tag {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 500;
}
.tag-blue { background: rgba(0,191,255,0.12); color: var(--accent); }
.tag-red  { background: rgba(255,79,123,0.12); color: var(--accent2); }
.tag-green{ background: rgba(0,255,179,0.12); color: var(--match); }
`;

// ── DATA ──────────────────────────────────────────────────────────────────

const DISEASES = ["Thalassemia", "Leukemia (ALL)", "Leukemia (AML)", "Leukemia (CML)", "Immune Deficiency", "Solid Tumor Cancer", "Aplastic Anemia"];
const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Pune", "Chandigarh", "Mohali", "Jaipur"];
const LABS = ["Apollo Diagnostics", "SRL Diagnostics", "Thyrocare", "Dr Lal PathLabs", "Metropolis Healthcare"];
const DOCTORS = ["Dr. Meera Sharma", "Dr. Rakesh Gupta", "Dr. Priya Nair", "Dr. Sunita Verma", "Dr. Anil Kumar"];
const HOSPITAL = ["Fortis Hospital", "Apollo Hospital", "Max Healthcare", "AIIMS", "Manipal Hospital"];

const INIT_DONORS = [
  { id:"d1", name:"Rahul Mehta",   blood:"O+", city:"Mumbai",    age:28, available:true,  hla:"A*02:01, B*07:02", matched:false },
  { id:"d2", name:"Priya Singh",   blood:"AB+",city:"Delhi",     age:31, available:true,  hla:"A*01:01, B*08:01", matched:false },
  { id:"d3", name:"Arjun Patel",   blood:"B+", city:"Bengaluru", age:25, available:false, hla:"A*03:01, B*35:01", matched:true  },
  { id:"d4", name:"Sneha Rao",     blood:"A+", city:"Mohali",    age:29, available:true,  hla:"A*24:02, B*40:01", matched:false },
  { id:"d5", name:"Vikram Kumar",  blood:"O-", city:"Chennai",   age:34, available:true,  hla:"A*11:01, B*51:01", matched:false },
];

const INIT_PATIENTS = [
  { id:"p1", name:"Ananya Roy",     blood:"O+", city:"Mumbai",    age:12, disease:"Thalassemia",   urgency:"urgent", hla:"A*02:01, B*07:02", waitDays:42  },
  { id:"p2", name:"Rohan Desai",    blood:"AB+",city:"Delhi",     age:19, disease:"Leukemia (ALL)",urgency:"high",   hla:"A*01:01, B*08:01", waitDays:28  },
  { id:"p3", name:"Kavita Joshi",   blood:"B+", city:"Bengaluru", age:35, disease:"Leukemia (AML)",urgency:"medium", hla:"A*03:01, B*35:01", waitDays:15  },
  { id:"p4", name:"Suresh Nair",    blood:"A+", city:"Mohali",    age:48, disease:"Immune Deficiency",urgency:"high",hla:"A*24:02, B*40:01", waitDays:60  },
  { id:"p5", name:"Meena Pillai",   blood:"O-", city:"Chennai",   age:9,  disease:"Solid Tumor Cancer",urgency:"urgent",hla:"A*11:01, B*51:01", waitDays:7 },
];

const INIT_MATCHES = [
  { id:"m1", donor:INIT_DONORS[0], patient:INIT_PATIENTS[0], score:97, status:"matched", lab:LABS[0], doctor:DOCTORS[0], hospital:HOSPITAL[0], location:"Bandra, Mumbai" },
  { id:"m2", donor:INIT_DONORS[1], patient:INIT_PATIENTS[1], score:91, status:"pending", lab:LABS[1], doctor:DOCTORS[1], hospital:HOSPITAL[1], location:"Connaught Place, Delhi" },
  { id:"m3", donor:INIT_DONORS[4], patient:INIT_PATIENTS[4], score:88, status:"urgent",  lab:LABS[2], doctor:DOCTORS[2], hospital:HOSPITAL[2], location:"Anna Nagar, Chennai" },
];

const INIT_ACTIVITY = [
  { icon:"🎯", type:"green", text:<>AI matched <strong>Rahul Mehta</strong> with <strong>Ananya Roy</strong> — 97% compatibility</>, time:"2 min ago" },
  { icon:"🩸", type:"blue",  text:<><strong>Priya Singh</strong> registered as donor — Blood: AB+</>, time:"8 min ago" },
  { icon:"🚨", type:"red",   text:<><strong>Meena Pillai</strong> marked as critical — 7 days remaining</>, time:"14 min ago" },
  { icon:"📍", type:"green", text:<>Meeting location confirmed — Apollo Diagnostics, Chennai</>, time:"22 min ago" },
  { icon:"✅", type:"green", text:<><strong>Arjun Patel</strong> & <strong>Kavita Joshi</strong> transplant scheduled</>, time:"1h ago" },
];

// ── HELPERS ──────────────────────────────────────────────────────────────

function compatScore(donor, patient) {
  let s = 0;
  if (donor.blood === patient.blood) s += 40;
  else if ((patient.blood.replace("+","").replace("-","") === "AB")) s += 25;
  else if (donor.blood.replace("+","").replace("-","") === "O") s += 20;
  if (donor.hla && patient.hla && donor.hla === patient.hla) s += 40;
  else s += Math.floor(Math.random() * 25);
  if (donor.city === patient.city) s += 15;
  else s += 5;
  if (patient.urgency === "urgent") s = Math.min(100, s + 5);
  return Math.min(100, Math.max(30, s));
}

function urgencyColor(u) {
  return { urgent: "#ff4f7b", high: "#ffb347", medium: "#00bfff", matched: "#00ffb3" }[u] || "#5a7a9a";
}

// ── VIS CANVAS ────────────────────────────────────────────────────────────

function VisCanvas({ donors, patients, matches }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const nodesRef = useRef([]);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      buildNodes();
    };

    function buildNodes() {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      const nodes = [];
      donors.forEach((d, i) => {
        const angle = (i / donors.length) * Math.PI * 2 - Math.PI / 2;
        nodes.push({ ...d, role: "donor", x: W * 0.25 + Math.cos(angle) * 90, y: H / 2 + Math.sin(angle) * 90, r: 22, vx: 0, vy: 0, glow: 0 });
      });
      patients.forEach((p, i) => {
        const angle = (i / patients.length) * Math.PI * 2 - Math.PI / 2;
        nodes.push({ ...p, role: "patient", x: W * 0.75 + Math.cos(angle) * 90, y: H / 2 + Math.sin(angle) * 90, r: 22, vx: 0, vy: 0, glow: 0 });
      });
      nodesRef.current = nodes;
    }

    function spawnParticle(x1, y1, x2, y2, color) {
      particlesRef.current.push({ x: x1, y: y1, tx: x2, ty: y2, color, t: 0, speed: 0.012 + Math.random() * 0.008 });
    }

    let t = 0;
    function draw() {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);
      t += 0.008;

      const nodes = nodesRef.current;

      // Draw columns
      ctx.save();
      ctx.font = "600 11px 'Syne', sans-serif";
      ctx.fillStyle = "rgba(0,191,255,0.5)";
      ctx.letterSpacing = "3px";
      ctx.fillText("DONORS", W * 0.25 - 28, 22);
      ctx.fillStyle = "rgba(255,79,123,0.5)";
      ctx.fillText("PATIENTS", W * 0.75 - 32, 22);
      ctx.restore();

      // Connections for matches
      matches.forEach((m) => {
        const dn = nodes.find(n => n.id === m.donor.id);
        const pn = nodes.find(n => n.id === m.patient.id);
        if (!dn || !pn) return;
        const pulse = (Math.sin(t * 3) + 1) / 2;
        const alpha = m.status === "matched" ? 0.6 + pulse * 0.3 : 0.2 + pulse * 0.2;
        const color = m.status === "urgent" ? `rgba(255,79,123,${alpha})` : m.status === "matched" ? `rgba(0,255,179,${alpha})` : `rgba(0,191,255,${alpha})`;

        // Animated dashed line
        ctx.save();
        ctx.setLineDash([6, 8]);
        ctx.lineDashOffset = -t * 40;
        ctx.strokeStyle = color;
        ctx.lineWidth = m.status === "matched" ? 2 : 1.5;
        ctx.beginPath(); ctx.moveTo(dn.x, dn.y); ctx.lineTo(pn.x, pn.y); ctx.stroke();
        ctx.restore();

        // Score label
        const mx = (dn.x + pn.x) / 2, my = (dn.y + pn.y) / 2;
        ctx.save();
        ctx.fillStyle = "rgba(10,22,40,0.85)";
        roundRect(ctx, mx - 18, my - 11, 36, 22, 6); ctx.fill();
        ctx.fillStyle = m.status === "urgent" ? "#ff4f7b" : m.status === "matched" ? "#00ffb3" : "#00bfff";
        ctx.font = "700 11px 'Syne', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(m.score + "%", mx, my);
        ctx.restore();

        // Spawn match particles
        if (Math.random() < 0.04) spawnParticle(dn.x, dn.y, pn.x, pn.y, color);
      });

      // Particles
      particlesRef.current = particlesRef.current.filter(p => {
        p.t = Math.min(1, p.t + p.speed);
        p.x = lerp(p.x, p.tx, p.speed * 4);
        p.y = lerp(p.y, p.ty, p.speed * 4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 * (1 - p.t * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        return p.t < 1;
      });

      // Nodes
      nodes.forEach((n, i) => {
        const isdonor = n.role === "donor";
        const mainColor = isdonor ? "#00bfff" : "#ff4f7b";
        const float = Math.sin(t * 1.5 + i * 1.2) * 3;
        const ny = n.y + float;

        // Glow
        const grad = ctx.createRadialGradient(n.x, ny, 0, n.x, ny, n.r * 2.5);
        grad.addColorStop(0, isdonor ? "rgba(0,191,255,0.25)" : "rgba(255,79,123,0.25)");
        grad.addColorStop(1, "transparent");
        ctx.beginPath(); ctx.arc(n.x, ny, n.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = grad; ctx.fill();

        // Circle
        ctx.beginPath(); ctx.arc(n.x, ny, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isdonor ? "rgba(0,191,255,0.15)" : "rgba(255,79,123,0.15)";
        ctx.fill();
        ctx.strokeStyle = n.matched ? "#00ffb3" : mainColor;
        ctx.lineWidth = n.available !== false ? 2 : 1;
        ctx.setLineDash(n.available !== false ? [] : [4, 4]);
        ctx.stroke(); ctx.setLineDash([]);

        // Initials
        ctx.save();
        ctx.fillStyle = mainColor; ctx.font = "700 12px 'Syne', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const initials = n.name.split(" ").map(w => w[0]).join("").slice(0, 2);
        ctx.fillText(initials, n.x, ny); ctx.restore();

        // Name label
        ctx.save();
        ctx.fillStyle = "rgba(232,244,255,0.85)"; ctx.font = "500 10px 'DM Sans', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(n.name.split(" ")[0], n.x, ny + n.r + 12); ctx.restore();

        // Urgency ring for patients
        if (!isdonor && n.urgency === "urgent") {
          ctx.beginPath(); ctx.arc(n.x, ny, n.r + 6 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,79,123,0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
        }
      });

      animRef.current = requestAnimationFrame(draw);
    }

    function lerp(a, b, t) { return a + (b - a) * t; }
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath(); ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [donors, patients, matches]);

  return <canvas ref={canvasRef} className="vis-canvas" style={{ width: "100%", height: "100%", display: "block" }} />;
}

// ── COMPAT RING ───────────────────────────────────────────────────────────
function CompatRing({ score }) {
  const c = 2 * Math.PI * 30;
  const color = score >= 90 ? "#00ffb3" : score >= 70 ? "#00bfff" : "#ffb347";
  return (
    <div className="compat-ring">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        <circle cx="40" cy="40" r="30" fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={c} strokeDashoffset={c - (c * score / 100)} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s ease" }} />
      </svg>
      <div className="compat-val" style={{ color }}>{score}%</div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────
function App() {
  const [tab, setTab] = useState("dashboard");
  const [donors, setDonors] = useState(INIT_DONORS);
  const [patients, setPatients] = useState(INIT_PATIENTS);
  const [matches, setMatches] = useState(INIT_MATCHES);
  const [activity, setActivity] = useState(INIT_ACTIVITY);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [showRegModal, setShowRegModal] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [aiTyping, setAiTyping] = useState(false);
  const [regStep, setRegStep] = useState(0);
  const [regData, setRegData] = useState({ role: "", name: "", age: "", blood: "", city: "", disease: "", hla: "", phone: "" });

  const showToast = (icon, title, msg, duration = 4000) => {
    setToast({ icon, title, msg });
    setTimeout(() => setToast(null), duration);
  };

  // Auto-generate activity
  useEffect(() => {
    const interval = setInterval(() => {
      const events = [
        { icon:"🔍", type:"blue",  text:<>AI scanning <strong>{donors.length}</strong> donors for new matches…</> },
        { icon:"💉", type:"warn",  text:<>HLA typing result received for <strong>Suresh Nair</strong></> },
        { icon:"📞", type:"green", text:<>Contact shared between <strong>Vikram Kumar</strong> & <strong>Meena Pillai</strong></> },
      ];
      const evt = events[Math.floor(Math.random() * events.length)];
      setActivity(prev => [{ ...evt, time: "just now" }, ...prev.slice(0, 6)]);
    }, 8000);
    return () => clearInterval(interval);
  }, [donors]);

  function runAIMatch() {
    setAiTyping(true);
    setTimeout(() => {
      const unmatched_d = donors.filter(d => d.available && !d.matched);
      const unmatched_p = patients.filter(p => !matches.find(m => m.patient.id === p.id && m.status === "matched"));
      if (unmatched_d.length && unmatched_p.length) {
        const d = unmatched_d[0], p = unmatched_p[0];
        const score = compatScore(d, p);
        const newMatch = {
          id: "m" + Date.now(),
          donor: d, patient: p, score,
          status: p.urgency === "urgent" ? "urgent" : "pending",
          lab: LABS[Math.floor(Math.random() * LABS.length)],
          doctor: DOCTORS[Math.floor(Math.random() * DOCTORS.length)],
          hospital: HOSPITAL[Math.floor(Math.random() * HOSPITAL.length)],
          location: d.city,
        };
        setMatches(prev => [newMatch, ...prev]);
        setActivity(prev => [{
          icon: "🎯", type: "green",
          text: <>AI matched <strong>{d.name}</strong> with <strong>{p.name}</strong> — {score}% compatibility</>,
          time: "just now"
        }, ...prev.slice(0, 6)]);
        showToast("🎯", "Match Found!", `${d.name} ↔ ${p.name} — ${score}% compatibility`);
      } else {
        showToast("ℹ️", "No New Matches", "All available donors are matched or no eligible patients found.");
      }
      setAiTyping(false);
    }, 2800);
  }

  function submitRegistration() {
    const d = regData;
    if (d.role === "donor") {
      const newDonor = { id: "d" + Date.now(), name: d.name, blood: d.blood, city: d.city, age: parseInt(d.age), available: true, hla: d.hla || "A*02:01, B*07:02", matched: false };
      setDonors(prev => [...prev, newDonor]);
      showToast("🩸", "Donor Registered!", `Welcome ${d.name}! You're now in our donor pool.`);
    } else {
      const newPatient = { id: "p" + Date.now(), name: d.name, blood: d.blood, city: d.city, age: parseInt(d.age), disease: d.disease, urgency: "medium", hla: d.hla || "A*02:01, B*07:02", waitDays: 0 };
      setPatients(prev => [...prev, newPatient]);
      showToast("❤️", "Patient Registered!", `Welcome ${d.name}! We're finding your match.`);
    }
    setActivity(prev => [{
      icon: d.role === "donor" ? "🩸" : "❤️", type: d.role === "donor" ? "blue" : "red",
      text: <><strong>{d.name}</strong> registered as {d.role} — Blood: {d.blood}</>,
      time: "just now"
    }, ...prev.slice(0, 6)]);
    setShowRegModal(false);
    setRegStep(0);
    setRegData({ role: "", name: "", age: "", blood: "", city: "", disease: "", hla: "", phone: "" });
  }

  const urgentCount = patients.filter(p => p.urgency === "urgent").length;
  const matchedCount = matches.filter(m => m.status === "matched").length;

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <div className="bg-canvas">
          <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />
          <div className="grid-overlay" />
        </div>

        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">
            <div className="logo-icon">🩸</div>
            Donor<span style={{ color: "var(--accent)" }}>Connect</span>
          </div>
          <div className="nav-tabs">
            {["dashboard","donors","patients","matches"].map(t2 => (
              <button key={t2} className={`nav-tab ${tab===t2?"active":""}`} onClick={() => setTab(t2)}>
                {t2.charAt(0).toUpperCase()+t2.slice(1)}
              </button>
            ))}
          </div>
          <div className="nav-right">
            <div className="pulse-dot" />
            <span className="live-label">Live System</span>
            <button className="btn btn-primary btn-sm" onClick={() => setShowRegModal(true)}>+ Register</button>
          </div>
        </nav>

        <main className="main">
          {tab === "dashboard" && (
            <>
              {/* HERO */}
              <div className="hero">
                <div className="hero-badge">⚡ AI-Powered Matching Engine Active</div>
                <h1>Connecting Lives,<br />One Match at a Time</h1>
                <p>Advanced bone marrow donor-patient matching using real-time HLA compatibility analysis, urgency scoring, and AI-driven coordination.</p>
                <div className="hero-ctas">
                  <button className="btn btn-primary" onClick={() => setShowRegModal(true)}>🩸 Register Now</button>
                  <button className="btn btn-secondary" onClick={runAIMatch} disabled={aiTyping}>
                    {aiTyping ? "🔍 AI Scanning…" : "🤖 Run AI Match"}
                  </button>
                </div>
              </div>

              {/* STATS */}
              <div className="stats-row">
                {[
                  { num: donors.length, label: "Active Donors" },
                  { num: patients.length, label: "Awaiting Patients" },
                  { num: matchedCount, label: "Successful Matches" },
                  { num: urgentCount, label: "Critical Cases" },
                  { num: "94%", label: "Match Accuracy" },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* DASHBOARD */}
              <div className="dashboard">
                {/* LEFT: Matches */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div className="panel">
                    <div className="panel-header">
                      <div className="panel-title"><span>🤖</span> AI Match Queue</div>
                      <button className="btn btn-primary btn-sm" onClick={runAIMatch} disabled={aiTyping}>
                        {aiTyping ? "…" : "Run"}
                      </button>
                    </div>
                    {aiTyping && (
                      <div className="panel-body">
                        <div className="ai-bubble">
                          <div className="ai-label">AI Engine</div>
                          Analyzing HLA compatibility across {donors.length} donors and {patients.length} patients…
                          <div style={{ marginTop: 8 }}><div className="typing-dots"><span/><span/><span/></div></div>
                        </div>
                      </div>
                    )}
                    <div style={{ maxHeight: 380, overflowY: "auto" }}>
                      {matches.map(m => (
                        <div key={m.id} style={{ padding: "10px 16px" }}>
                          <div className={`match-card ${m.status}`} onClick={() => { setSelectedMatch(m); setShowMatchModal(true); }}>
                            <div className="match-header">
                              <div>
                                <div className="match-names">🩸 {m.donor.name} → ❤️ {m.patient.name}</div>
                                <div className="match-sub">{m.patient.disease} · {m.donor.blood} · {m.location}</div>
                              </div>
                              <span className={`badge badge-${m.status}`}>{m.status}</span>
                            </div>
                            <div className="score-row">
                              <span className="score-label">Compatibility</span>
                              <span className="score-val" style={{ color: m.score >= 90 ? "var(--match)" : m.score >= 70 ? "var(--accent)" : "var(--warn)" }}>{m.score}%</span>
                            </div>
                            <div className="score-bar">
                              <div className="score-fill" style={{
                                width: `${m.score}%`,
                                background: m.score >= 90 ? "var(--match)" : m.score >= 70 ? "var(--accent)" : "var(--warn)"
                              }} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CENTER: Visualization */}
                <div className="panel">
                  <div className="panel-header">
                    <div className="panel-title"><span>🌐</span> Real-Time Network</div>
                    <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--muted)" }}>
                      <span style={{ color: "var(--accent)" }}>● Donors</span>
                      <span style={{ color: "var(--accent2)" }}>● Patients</span>
                      <span style={{ color: "var(--match)" }}>● Matched</span>
                    </div>
                  </div>
                  <div className="vis-container">
                    <VisCanvas donors={donors} patients={patients} matches={matches} />
                  </div>
                </div>

                {/* RIGHT: Activity */}
                <div className="panel col-right">
                  <div className="panel-header">
                    <div className="panel-title"><span>⚡</span> Live Activity</div>
                    <div className="pulse-dot" />
                  </div>
                  <div className="panel-body" style={{ maxHeight: 440, overflowY: "auto" }}>
                    {activity.map((a, i) => (
                      <div key={i} className="activity-item">
                        <div className={`activity-icon ${a.type}`}>{a.icon}</div>
                        <div>
                          <div className="activity-text">{a.text}</div>
                          <div className="activity-time">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "donors" && (
            <div style={{ padding: "32px 24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Donor Registry</h2>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>{donors.length} registered donors · {donors.filter(d=>d.available).length} available</p>
                </div>
                <button className="btn btn-primary" onClick={() => { setRegData(d=>({...d,role:"donor"})); setShowRegModal(true); }}>+ Add Donor</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {donors.map(d => (
                  <div key={d.id} className="panel" style={{ borderColor: d.matched ? "rgba(0,255,179,0.3)" : d.available ? "rgba(0,191,255,0.2)" : "rgba(255,255,255,0.06)" }}>
                    <div style={{ padding: "18px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                        <div className="avatar avatar-donor" style={{ fontSize: 18 }}>
                          {d.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15 }}>{d.name}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>Age {d.age} · {d.city}</div>
                        </div>
                        <div style={{ marginLeft: "auto" }}>
                          <span className={`badge ${d.matched ? "badge-matched" : d.available ? "badge-medium" : "badge-high"}`}>
                            {d.matched ? "Matched" : d.available ? "Available" : "Busy"}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span className="tag tag-blue">🩸 {d.blood}</span>
                        <span className="tag tag-blue" style={{ fontSize: 10 }}>HLA: {d.hla?.split(",")[0]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "patients" && (
            <div style={{ padding: "32px 24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Patient Registry</h2>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>{patients.length} registered · {urgentCount} critical cases</p>
                </div>
                <button className="btn btn-danger" onClick={() => { setRegData(d=>({...d,role:"patient"})); setShowRegModal(true); }}>+ Add Patient</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {patients.map(p => (
                  <div key={p.id} className="panel" style={{ borderColor: p.urgency === "urgent" ? "rgba(255,79,123,0.4)" : p.urgency === "high" ? "rgba(255,179,71,0.3)" : "rgba(0,191,255,0.2)" }}>
                    <div style={{ padding: "18px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                        <div className="avatar avatar-patient">
                          {p.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>Age {p.age} · {p.city}</div>
                        </div>
                        <span className={`badge badge-${p.urgency}`}>{p.urgency}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>
                        🏥 {p.disease}
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                        <span className="tag tag-red">🩸 {p.blood}</span>
                        <span className="tag tag-red" style={{ fontSize: 10 }}>Wait: {p.waitDays}d</span>
                      </div>
                      <div className="score-bar" style={{ height: 4 }}>
                        <div className="score-fill" style={{ width: `${Math.min(100, p.waitDays * 1.5)}%`, background: urgencyColor(p.urgency) }} />
                      </div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>Urgency level</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "matches" && (
            <div style={{ padding: "32px 24px" }}>
              <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Match Results</h2>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>AI-generated compatibility analysis across all donor-patient pairs</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {matches.map(m => (
                  <div key={m.id} className="panel" style={{ cursor: "pointer" }} onClick={() => { setSelectedMatch(m); setShowMatchModal(true); }}>
                    <div style={{ padding: "18px 20px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                      <div className="avatar avatar-donor" style={{ width: 48, height: 48, fontSize: 15 }}>
                        {m.donor.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                      </div>
                      <div style={{ flex: 1, minWidth: 160 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{m.donor.name}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>Donor · {m.donor.blood} · {m.donor.city}</div>
                      </div>
                      <CompatRing score={m.score} />
                      <div style={{ flex: 1, minWidth: 160, textAlign: "right" }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{m.patient.name}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>Patient · {m.patient.disease}</div>
                      </div>
                      <div className="avatar avatar-patient" style={{ width: 48, height: 48, fontSize: 15 }}>
                        {m.patient.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                      </div>
                      <span className={`badge badge-${m.status}`} style={{ marginLeft: 8 }}>{m.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* ── MATCH DETAIL MODAL ── */}
        {showMatchModal && selectedMatch && (
          <div className="modal-backdrop" onClick={() => setShowMatchModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3 style={{ fontFamily: "Syne", fontSize: 18, fontWeight: 800 }}>🎯 Match Details</h3>
                <button className="modal-close" onClick={() => setShowMatchModal(false)}>×</button>
              </div>
              <div className="modal-body">
                <div className="match-visual">
                  <div>
                    <div className="avatar avatar-donor" style={{ width: 64, height: 64, fontSize: 20, margin: "0 auto 6px" }}>
                      {selectedMatch.donor.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                    </div>
                    <div style={{ textAlign: "center", fontSize: 12, fontWeight: 600 }}>{selectedMatch.donor.name}</div>
                    <div style={{ textAlign: "center", fontSize: 11, color: "var(--muted)" }}>Donor</div>
                  </div>
                  <div className="match-line" />
                  <CompatRing score={selectedMatch.score} />
                  <div className="match-line" />
                  <div>
                    <div className="avatar avatar-patient" style={{ width: 64, height: 64, fontSize: 20, margin: "0 auto 6px" }}>
                      {selectedMatch.patient.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                    </div>
                    <div style={{ textAlign: "center", fontSize: 12, fontWeight: 600 }}>{selectedMatch.patient.name}</div>
                    <div style={{ textAlign: "center", fontSize: 11, color: "var(--muted)" }}>Patient</div>
                  </div>
                </div>

                <div className="info-grid">
                  <div className="info-item"><div className="info-key">Blood Type</div><div className="info-val">🩸 {selectedMatch.donor.blood}</div></div>
                  <div className="info-item"><div className="info-key">Condition</div><div className="info-val">{selectedMatch.patient.disease}</div></div>
                  <div className="info-item"><div className="info-key">Urgency</div><div className="info-val" style={{ color: urgencyColor(selectedMatch.patient.urgency), textTransform: "capitalize" }}>{selectedMatch.patient.urgency}</div></div>
                  <div className="info-item"><div className="info-key">HLA Match</div><div className="info-val" style={{ fontSize: 11 }}>{selectedMatch.donor.hla?.split(",")[0]}</div></div>
                </div>

                <div className="location-box">
                  <div className="location-title">📍 AI Recommended Resources</div>
                  <div className="location-items">
                    <div className="location-row">🏥 <span><strong>{selectedMatch.hospital}</strong> · {selectedMatch.location}</span></div>
                    <div className="location-row">🔬 <span>{selectedMatch.lab}</span></div>
                    <div className="location-row">👨‍⚕️ <span>{selectedMatch.doctor} — +91-98765-{Math.floor(10000+Math.random()*90000)}</span></div>
                    <div className="location-row">📅 <span>Next available slot: Tomorrow, 10:00 AM</span></div>
                  </div>
                </div>

                <div className="ai-bubble">
                  <div className="ai-label">🤖 AI Analysis</div>
                  Strong HLA compatibility detected with {selectedMatch.score}% overall match score. Blood type compatibility confirmed. Geographic proximity optimized. Both parties have been notified via secure message.
                </div>

                <div className="modal-actions">
                  <button className="btn btn-success" style={{ flex: 1 }} onClick={() => {
                    setMatches(prev => prev.map(m => m.id === selectedMatch.id ? { ...m, status: "matched" } : m));
                    showToast("✅", "Match Confirmed!", "Both parties notified. Location and doctor details shared.");
                    setShowMatchModal(false);
                  }}>✅ Confirm Match</button>
                  <button className="btn btn-secondary" onClick={() => setShowMatchModal(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── REGISTER MODAL ── */}
        {showRegModal && (
          <div className="modal-backdrop" onClick={() => setShowRegModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3 style={{ fontFamily: "Syne", fontSize: 18, fontWeight: 800 }}>
                  {regStep === 0 ? "Join DonorConnect" : regStep === 1 ? "Personal Details" : "Medical Information"}
                </h3>
                <button className="modal-close" onClick={() => { setShowRegModal(false); setRegStep(0); }}>×</button>
              </div>
              <div className="modal-body">
                <div className="reg-steps" style={{ marginBottom: 20 }}>
                  {[0,1,2].map(i => (
                    <div key={i} className={`reg-step ${i < regStep ? "done" : i === regStep ? "active" : ""}`} />
                  ))}
                </div>

                {regStep === 0 && (
                  <>
                    <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>I am registering as a:</p>
                    <div className="role-toggle" style={{ marginBottom: 20 }}>
                      <button className={`role-btn ${regData.role==="donor" ? "active-donor" : ""}`} onClick={() => setRegData(d=>({...d,role:"donor"}))}>
                        🩸 Bone Marrow Donor
                      </button>
                      <button className={`role-btn ${regData.role==="patient" ? "active-patient" : ""}`} onClick={() => setRegData(d=>({...d,role:"patient"}))}>
                        ❤️ Patient Seeking Donor
                      </button>
                    </div>
                    <button className="btn btn-primary" style={{ width: "100%" }} disabled={!regData.role} onClick={() => setRegStep(1)}>
                      Continue →
                    </button>
                  </>
                )}

                {regStep === 1 && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input className="form-input" placeholder="e.g. Rahul Sharma" value={regData.name} onChange={e=>setRegData(d=>({...d,name:e.target.value}))} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div className="form-group">
                        <label className="form-label">Age</label>
                        <input className="form-input" type="number" placeholder="25" value={regData.age} onChange={e=>setRegData(d=>({...d,age:e.target.value}))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input className="form-input" placeholder="+91 98765..." value={regData.phone} onChange={e=>setRegData(d=>({...d,phone:e.target.value}))} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <select className="form-select" value={regData.city} onChange={e=>setRegData(d=>({...d,city:e.target.value}))}>
                        <option value="">Select City</option>
                        {CITIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setRegStep(0)}>← Back</button>
                      <button className="btn btn-primary" style={{ flex: 2 }} disabled={!regData.name || !regData.age || !regData.city} onClick={() => setRegStep(2)}>Continue →</button>
                    </div>
                  </>
                )}

                {regStep === 2 && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Blood Type</label>
                      <div className="blood-grid">
                        {BLOOD_TYPES.map(b => (
                          <button key={b} className={`blood-btn ${regData.blood===b?"selected":""}`} onClick={() => setRegData(d=>({...d,blood:b}))}>{b}</button>
                        ))}
                      </div>
                    </div>
                    {regData.role === "patient" && (
                      <div className="form-group">
                        <label className="form-label">Condition / Disease</label>
                        <select className="form-select" value={regData.disease} onChange={e=>setRegData(d=>({...d,disease:e.target.value}))}>
                          <option value="">Select Condition</option>
                          {DISEASES.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>
                    )}
                    <div className="form-group">
                      <label className="form-label">HLA Type (optional — from lab report)</label>
                      <input className="form-input" placeholder="e.g. A*02:01, B*07:02" value={regData.hla} onChange={e=>setRegData(d=>({...d,hla:e.target.value}))} />
                    </div>
                    <div className="ai-bubble" style={{ marginBottom: 14 }}>
                      <div className="ai-label">🔒 Privacy Notice</div>
                      Your medical data is encrypted and only shared with matched counterparts after mutual consent.
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setRegStep(1)}>← Back</button>
                      <button className="btn btn-success" style={{ flex: 2 }} disabled={!regData.blood || (regData.role==="patient" && !regData.disease)} onClick={submitRegistration}>
                        ✅ Submit Registration
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TOAST ── */}
        {toast && (
          <div className="toast">
            <div className="toast-icon">{toast.icon}</div>
            <div>
              <div className="toast-title">{toast.title}</div>
              <div className="toast-msg">{toast.msg}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}export default App;