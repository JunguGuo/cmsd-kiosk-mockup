import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  featuredBooks, gradebookData, hotspots, meetingRooms,
  branches, assistantConversation, promoCards, quickTasks,
} from './data/mockData';

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.25 },
};

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="header-time">
      {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
    </span>
  );
}

function StepIndicator({ steps, current, onSelect }) {
  return (
    <div className="step-indicator">
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div
            className={`step-item ${i === current ? 'active' : ''} ${i < current ? 'completed' : ''}`}
            onClick={() => onSelect(i)}
          >
            <span className="step-number">{i < current ? '✓' : i + 1}</span>
            {s}
          </div>
          {i < steps.length - 1 && (
            <div className={`step-connector ${i < current ? 'completed' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ========================
// HOME SCREEN
// ========================
function HomeScreen({ onNavigate }) {
  const tiles = [
    { label: 'Library Services', desc: 'Books, media, programs', icon: '📚', bg: '#dbeafe' },
    { label: 'School & Family', desc: 'Grades, CMSD resources', icon: '🎓', bg: '#d1fae5' },
    { label: 'Tech Help', desc: 'Phone, email, computer', icon: '💻', bg: '#ede9fe' },
    { label: 'Printing & Forms', desc: 'Print, copy, scan', icon: '🖨️', bg: '#fef3c7' },
    { label: 'Reserve Resources', desc: 'Rooms, hotspots, devices', icon: '📅', bg: '#fee2e2' },
    { label: 'Find a Branch', desc: 'Locations, hours, directions', icon: '📍', bg: '#e0e7ff' },
  ];

  return (
    <motion.div {...fade}>
      <div className="home-hero">
        <h1>Welcome to Cleveland Community Services</h1>
        <p>Discover library, school, and city services — all in one place.</p>
      </div>
      <div className="home-grid">
        <div className="home-left">
          <div className="service-tiles">
            {tiles.map((t, i) => (
              <div
                key={i}
                className="service-tile"
                onClick={() => {
                  if (i === 0 || i === 1) onNavigate('parent-flow');
                  else if (i === 2) onNavigate('tech-attract');
                }}
              >
                <div className="tile-icon" style={{ background: t.bg }}>{t.icon}</div>
                <div className="tile-label">{t.label}</div>
                <div className="tile-desc">{t.desc}</div>
              </div>
            ))}
          </div>
          <div className="quick-tasks">
            {quickTasks.map(q => (
              <button key={q.id} className="quick-task-btn">
                <span className="quick-task-icon">{q.icon}</span>
                {q.label}
              </button>
            ))}
          </div>
          <div className="promo-section">
            <h3>Featured Services</h3>
            <div className="promo-cards">
              {promoCards.map(p => (
                <div
                  key={p.id}
                  className="promo-card"
                  style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)` }}
                  onClick={() => p.id === 1 && onNavigate('tech-attract')}
                >
                  <div className="promo-card-icon">{p.icon}</div>
                  <h4>{p.title}</h4>
                  <p>{p.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="assistant-panel">
          <div className="assistant-badge">
            <span className="assistant-badge-dot" />
            AI Assistant Ready
          </div>
          <h3>Need Help?</h3>
          <p>Ask me about city services, library resources, tech problems, or anything else.</p>
          <button
            className="assistant-mic-btn"
            onClick={() => onNavigate('tech-attract')}
            aria-label="Start voice assistant"
          >
            🎤
          </button>
          <div className="assistant-input-row">
            <input
              className="assistant-text-input"
              placeholder="Type your question..."
              readOnly
              onClick={() => onNavigate('tech-chat')}
            />
            <button className="assistant-send-btn" onClick={() => onNavigate('tech-chat')}>Ask</button>
          </div>
          <div className="assistant-suggestions">
            <button className="assistant-suggestion" onClick={() => onNavigate('tech-chat')}>My Wi-Fi isn't working</button>
            <button className="assistant-suggestion" onClick={() => onNavigate('parent-flow')}>Check my child's grades</button>
            <button className="assistant-suggestion">Find a nearby branch</button>
            <button className="assistant-suggestion">How do I print?</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ========================
// PARENT FLOW
// ========================
const parentSteps = ['Browse Books', 'Gradebook', 'Reserve Hotspot', 'Book Room', 'Summary'];

function ParentFlow({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [selectedBooks, setSelectedBooks] = useState([1, 3]);
  const [selectedHotspot, setSelectedHotspot] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(1);
  const [selectedTime, setSelectedTime] = useState('2:00 PM');

  const nextStep = () => setStep(s => Math.min(s + 1, parentSteps.length - 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  return (
    <motion.div className="flow-container" {...fade}>
      <div className="flow-header">
        <button className="flow-back-btn" onClick={() => step === 0 ? onNavigate('home') : prevStep()}>
          ← {step === 0 ? 'Home' : 'Back'}
        </button>
        <div>
          <div className="flow-title">Family Services</div>
          <div className="flow-subtitle">Complete multiple tasks in one session</div>
        </div>
      </div>

      <StepIndicator steps={parentSteps} current={step} onSelect={setStep} />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="books" className="content-card" {...fade}>
            <h3>Browse & Check Out Books</h3>
            <p className="card-desc">Select books to check out with your library card</p>
            <div className="book-grid">
              {featuredBooks.map(b => (
                <div
                  key={b.id}
                  className={`book-item ${selectedBooks.includes(b.id) ? 'selected' : ''}`}
                  onClick={() => {
                    if (!b.available) return;
                    setSelectedBooks(prev =>
                      prev.includes(b.id) ? prev.filter(x => x !== b.id) : [...prev, b.id]
                    );
                  }}
                >
                  <div className="book-cover">{b.cover}</div>
                  <div className="book-info">
                    <h4>{b.title}</h4>
                    <div className="author">{b.author}</div>
                    <span className={`availability ${b.available ? 'available' : 'unavailable'}`}>
                      {b.available ? '● Available' : '● Checked Out'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#6b7280', fontSize: 14, fontWeight: 600 }}>
                {selectedBooks.length} book{selectedBooks.length !== 1 ? 's' : ''} selected
              </span>
              <button className="btn-primary" onClick={nextStep}>
                Continue to Gradebook →
              </button>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="gradebook" className="content-card" {...fade}>
            <h3>Student Gradebook</h3>
            <p className="card-desc">View your child's recent grades and attendance</p>
            <div className="student-info-bar">
              <div className="student-avatar">👦</div>
              <div className="student-info">
                <h4>{gradebookData.studentName}</h4>
                <p>{gradebookData.school} • {gradebookData.grade}</p>
              </div>
              <div className="attendance-pills">
                <span className="attendance-pill" style={{ background: '#d1fae5', color: '#059669' }}>
                  {gradebookData.attendance.present} Present
                </span>
                <span className="attendance-pill" style={{ background: '#fee2e2', color: '#ef4444' }}>
                  {gradebookData.attendance.absent} Absent
                </span>
              </div>
            </div>
            <table className="grade-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Grade</th>
                  <th>Score</th>
                  <th>Trend</th>
                  <th>Teacher</th>
                </tr>
              </thead>
              <tbody>
                {gradebookData.subjects.map(s => (
                  <tr key={s.name}>
                    <td>{s.name}</td>
                    <td>
                      <span className={`grade-badge ${s.grade.startsWith('A') ? 'grade-a' : 'grade-b'}`}>
                        {s.grade}
                      </span>
                    </td>
                    <td>{s.score}%</td>
                    <td className={s.trend === 'up' ? 'trend-up' : 'trend-same'}>
                      {s.trend === 'up' ? '↑ Improving' : '→ Steady'}
                    </td>
                    <td style={{ color: '#6b7280' }}>{s.teacher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 12, padding: '12px 16px', background: '#eff6ff', borderRadius: 12, fontSize: 14, color: '#1e40af', fontWeight: 600 }}>
              📅 Next Parent-Teacher Conference: {gradebookData.nextConference}
            </div>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn-primary" onClick={nextStep}>Continue to Hotspot →</button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="hotspot" className="content-card" {...fade}>
            <h3>Reserve a Library Hotspot</h3>
            <p className="card-desc">Borrow a portable Wi-Fi hotspot for free internet at home</p>
            <div className="resource-grid">
              {hotspots.map(h => (
                <div
                  key={h.id}
                  className={`resource-card ${selectedHotspot === h.id ? 'selected' : ''}`}
                  onClick={() => h.available && setSelectedHotspot(h.id)}
                  style={{ opacity: h.available ? 1 : 0.5 }}
                >
                  <h4>{h.name}</h4>
                  <div className="detail">📶 Speed: {h.speed}</div>
                  <div className="detail">📅 Loan period: {h.duration}</div>
                  <div style={{ marginTop: 8 }}>
                    <span className={`availability ${h.available ? 'available' : 'unavailable'}`}>
                      {h.available ? '● Available' : '● Waitlist'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn-primary" onClick={nextStep}>Continue to Room Booking →</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="room" className="content-card" {...fade}>
            <h3>Book a Meeting Room</h3>
            <p className="card-desc">Reserve a free meeting room at a library branch</p>
            <div className="flow-card-grid">
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: '#374151' }}>Select a Room</h4>
                <div className="resource-grid" style={{ gridTemplateColumns: '1fr' }}>
                  {meetingRooms.map(r => (
                    <div
                      key={r.id}
                      className={`resource-card ${selectedRoom === r.id ? 'selected' : ''}`}
                      onClick={() => setSelectedRoom(r.id)}
                    >
                      <h4>{r.name}</h4>
                      <div className="detail">📍 {r.branch}</div>
                      <div className="detail">👥 Up to {r.capacity} people</div>
                      <div className="amenities">
                        {r.amenities.map(a => (
                          <span key={a} className="amenity-tag">{a}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: '#374151' }}>Select a Date & Time</h4>
                <div style={{ background: '#f9fafb', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, color: '#374151' }}>April 2026</div>
                  <div className="date-picker-placeholder">
                    {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                      <div key={d} className="date-cell header">{d}</div>
                    ))}
                    {Array.from({ length: 3 }, (_, i) => (
                      <div key={`empty-${i}`} className="date-cell" />
                    ))}
                    {Array.from({ length: 30 }, (_, i) => (
                      <div
                        key={i + 1}
                        className={`date-cell ${i + 1 === 15 ? 'selected' : ''} ${i + 1 === 10 ? 'today' : ''}`}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, marginTop: 12, color: '#374151' }}>Available Times</div>
                  <div className="time-slots">
                    {['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map(t => (
                      <div
                        key={t}
                        className={`time-slot ${selectedTime === t ? 'selected' : ''}`}
                        onClick={() => setSelectedTime(t)}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn-primary green" onClick={nextStep}>Confirm All Services ✓</button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="summary" {...fade}>
            <div className="confirmation-card">
              <div className="confirmation-icon">✓</div>
              <h2>All Done!</h2>
              <p className="conf-sub">Here's a summary of everything you've set up today.</p>
              <ul className="summary-list">
                <li className="summary-item">
                  <span className="summary-check">✓</span>
                  <div>
                    <div className="summary-text">📚 {selectedBooks.length} Books Checked Out</div>
                    <div className="summary-detail">
                      {featuredBooks.filter(b => selectedBooks.includes(b.id)).map(b => b.title).join(', ')}
                    </div>
                  </div>
                </li>
                <li className="summary-item">
                  <span className="summary-check">✓</span>
                  <div>
                    <div className="summary-text">📊 Gradebook Reviewed</div>
                    <div className="summary-detail">{gradebookData.studentName} — {gradebookData.grade}, {gradebookData.school}</div>
                  </div>
                </li>
                <li className="summary-item">
                  <span className="summary-check">✓</span>
                  <div>
                    <div className="summary-text">📶 Hotspot Reserved</div>
                    <div className="summary-detail">
                      {hotspots.find(h => h.id === selectedHotspot)?.name} — pickup at Main Library
                    </div>
                  </div>
                </li>
                <li className="summary-item">
                  <span className="summary-check">✓</span>
                  <div>
                    <div className="summary-text">📅 Meeting Room Booked</div>
                    <div className="summary-detail">
                      {meetingRooms.find(r => r.id === selectedRoom)?.name} — April 15 at {selectedTime}
                    </div>
                  </div>
                </li>
              </ul>
              <div className="btn-row">
                <button className="btn-primary">🖨️ Print Summary</button>
                <button className="btn-secondary" onClick={() => onNavigate('home')}>Start Over</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ========================
// TECH HELP - ATTRACT SCREEN
// ========================
function TechAttract({ onNavigate }) {
  return (
    <motion.div className="attract-screen" {...fade}>
      <div className="attract-icon">💻</div>
      <h1>Free Tech Help</h1>
      <p>
        Having trouble with your phone, email, or computer?
        Our AI Assistant can help — and connect you with a real person if needed.
      </p>
      <button className="btn-primary" onClick={() => onNavigate('tech-chat')}>
        🎤 Talk to the Assistant
      </button>
      <button
        className="btn-secondary"
        style={{ marginTop: -8 }}
        onClick={() => onNavigate('tech-chat')}
      >
        Or type your question
      </button>
    </motion.div>
  );
}

// ========================
// TECH HELP - CHAT FLOW
// ========================
function TechChat({ onNavigate }) {
  const [visibleMessages, setVisibleMessages] = useState(1);
  const nearestBranch = branches[0];

  const showMore = () => {
    setVisibleMessages(v => Math.min(v + 1, assistantConversation.length));
  };

  const allShown = visibleMessages >= assistantConversation.length;
  const showEscalation = visibleMessages >= 4;
  const showBranch = visibleMessages >= 5;
  const showNotification = visibleMessages >= 6;

  return (
    <motion.div className="flow-container" {...fade}>
      <div className="flow-header">
        <button className="flow-back-btn" onClick={() => onNavigate('tech-attract')}>
          ← Back
        </button>
        <div>
          <div className="flow-title">AI Assistant</div>
          <div className="flow-subtitle">Get help with tech questions</div>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-main">
          <div className="chat-header-bar">
            <div className="chat-avatar">🤖</div>
            <div className="chat-header-text">
              <h3>Cleveland Community Assistant</h3>
              <p>AI-powered help — always free</p>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
              <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 600 }}>Online</span>
            </div>
          </div>

          <div className="chat-messages">
            {assistantConversation.slice(0, visibleMessages).map((msg, i) => (
              <motion.div
                key={i}
                className={`chat-bubble ${msg.role}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {msg.text}
              </motion.div>
            ))}
            {!allShown && (
              <button
                className="btn-primary"
                style={{ alignSelf: 'center', marginTop: 8, fontSize: 14, padding: '10px 24px' }}
                onClick={showMore}
              >
                Continue Conversation →
              </button>
            )}
          </div>

          <div className="chat-input-bar">
            <button className="chat-mic-btn" aria-label="Voice input">🎤</button>
            <input className="chat-text-input" placeholder="Type a message..." readOnly />
            <button className="chat-send-btn">Send</button>
          </div>
        </div>

        <div className="chat-sidebar">
          {showEscalation && !showBranch && (
            <motion.div
              className="sidebar-card"
              style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)', color: 'white', border: 'none' }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h4 style={{ color: 'white' }}>Need More Help?</h4>
              <p style={{ color: 'rgba(255,255,255,0.85)' }}>
                For account recovery and printing, visit a library branch where staff can assist you in person.
              </p>
              <button
                className="btn-primary"
                style={{ background: 'white', color: '#1d4ed8', width: '100%', justifyContent: 'center', marginTop: 8 }}
                onClick={showMore}
              >
                Find Nearest Branch →
              </button>
            </motion.div>
          )}

          {showBranch && (
            <motion.div
              className="sidebar-card branch-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h4>📍 Nearest Branch</h4>
              <div className="branch-name">{nearestBranch.name}</div>
              <div className="branch-detail">{nearestBranch.address}</div>
              <div className="branch-detail">📞 {nearestBranch.phone}</div>
              <div className="branch-detail">🕐 {nearestBranch.hours}</div>
              <div className="branch-detail" style={{ fontWeight: 700, color: '#059669' }}>
                🚶 {nearestBranch.distance} — about 5 min walk
              </div>
              <div className="branch-services">
                {nearestBranch.services.map(s => (
                  <span key={s} className="amenity-tag">{s}</span>
                ))}
              </div>
            </motion.div>
          )}

          {showNotification && (
            <>
              <motion.div
                className="sidebar-card staff-notification"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="notif-badge">✓ Staff Notified</div>
                <h4>Library Staff Are Ready</h4>
                <p>Main Library staff have been notified that you're coming for help with:</p>
                <ul style={{ paddingLeft: 18, fontSize: 13, color: '#374151', lineHeight: 1.8 }}>
                  <li>Gmail account recovery</li>
                  <li>Document printing</li>
                </ul>
              </motion.div>

              <motion.div
                className="sidebar-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="print-preview">
                  <h5>🖨️ Printed Directions</h5>
                  <p><strong>From:</strong> Tower City Center</p>
                  <p><strong>To:</strong> Main Library — 325 Superior Ave E</p>
                  <p><strong>Walk:</strong> 5 min via Superior Ave (east)</p>
                  <p style={{ marginTop: 8, fontStyle: 'italic', color: '#9ca3af' }}>
                    Printout dispensed below ↓
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="btn-row" style={{ justifyContent: 'stretch' }}>
                  <button
                    className="btn-primary green"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => onNavigate('tech-confirm')}
                  >
                    ✓ All Set — View Summary
                  </button>
                </div>
              </motion.div>
            </>
          )}

          {!showEscalation && (
            <div className="sidebar-card">
              <h4>How This Works</h4>
              <p>1. Describe your problem</p>
              <p>2. Follow step-by-step guidance</p>
              <p>3. Get connected to in-person help if needed</p>
              <p style={{ marginTop: 8, fontWeight: 600, color: '#2563eb' }}>
                Always free. No account needed.
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ========================
// TECH CONFIRM
// ========================
function TechConfirm({ onNavigate }) {
  const nearestBranch = branches[0];
  return (
    <motion.div {...fade}>
      <div className="confirmation-card">
        <div className="confirmation-icon">✓</div>
        <h2>You're All Set!</h2>
        <p className="conf-sub">Here's what's been arranged for you.</p>
        <ul className="summary-list">
          <li className="summary-item">
            <span className="summary-check">✓</span>
            <div>
              <div className="summary-text">📱 Wi-Fi Issue Resolved</div>
              <div className="summary-detail">Toggled Wi-Fi settings — connection restored</div>
            </div>
          </li>
          <li className="summary-item">
            <span className="summary-check">✓</span>
            <div>
              <div className="summary-text">📍 Directions to {nearestBranch.name}</div>
              <div className="summary-detail">{nearestBranch.address} — {nearestBranch.distance} walk</div>
            </div>
          </li>
          <li className="summary-item">
            <span className="summary-check">✓</span>
            <div>
              <div className="summary-text">👤 Staff Notified</div>
              <div className="summary-detail">Ready to help with Gmail recovery & printing</div>
            </div>
          </li>
          <li className="summary-item">
            <span className="summary-check">✓</span>
            <div>
              <div className="summary-text">🖨️ Directions Printed</div>
              <div className="summary-detail">Printout available in the tray below</div>
            </div>
          </li>
        </ul>
        <div style={{ padding: '16px 20px', background: '#eff6ff', borderRadius: 12, marginBottom: 24, fontSize: 14, color: '#1e40af', fontWeight: 600 }}>
          💡 What happens next: Walk to Main Library. A staff member will be ready to help you recover your Gmail account and print your documents.
        </div>
        <div className="btn-row">
          <button className="btn-primary">🖨️ Print This Summary</button>
          <button className="btn-secondary" onClick={() => onNavigate('home')}>Start Over</button>
        </div>
      </div>
    </motion.div>
  );
}

// ========================
// MAIN APP
// ========================
export default function App() {
  const [screen, setScreen] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'parent-flow', label: 'Family Services' },
    { id: 'tech-attract', label: 'Tech Help' },
  ];

  const demoScreens = [
    { id: 'home', label: 'Home' },
    { id: 'parent-flow', label: 'Parent Flow' },
    { id: 'tech-attract', label: 'Attract Screen' },
    { id: 'tech-chat', label: 'Assistant Chat' },
    { id: 'tech-confirm', label: 'Tech Confirm' },
  ];

  return (
    <div className="kiosk-shell">
      <header className="kiosk-header">
        <div className="header-brand">
          <div className="header-logo">CLE</div>
          <div>
            <div className="header-title">Cleveland Community Kiosk</div>
            <div className="header-subtitle">City of Cleveland • Public Services</div>
          </div>
        </div>
        <nav className="header-nav">
          {navItems.map(n => (
            <button
              key={n.id}
              className={`header-nav-btn ${screen === n.id || (n.id === 'tech-attract' && screen.startsWith('tech')) ? 'active' : ''}`}
              onClick={() => setScreen(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <Clock />
      </header>

      <main className="kiosk-main">
        <AnimatePresence mode="wait">
          {screen === 'home' && <HomeScreen key="home" onNavigate={setScreen} />}
          {screen === 'parent-flow' && <ParentFlow key="parent" onNavigate={setScreen} />}
          {screen === 'tech-attract' && <TechAttract key="attract" onNavigate={setScreen} />}
          {screen === 'tech-chat' && <TechChat key="chat" onNavigate={setScreen} />}
          {screen === 'tech-confirm' && <TechConfirm key="confirm" onNavigate={setScreen} />}
        </AnimatePresence>
      </main>

      <footer className="kiosk-footer">
        <div className="footer-left">
          <button className="footer-btn">🌐 English</button>
          <button className="footer-btn">♿ Accessibility</button>
          <button className="footer-btn">🔤 Text Size</button>
        </div>
        <span className="footer-session">Session will reset in 5:00</span>
        <div className="footer-right">
          <button className="footer-btn" onClick={() => setScreen('home')}>🔄 Start Over</button>
          <button className="footer-btn">❓ Help</button>
        </div>
      </footer>

      <div className="demo-nav">
        <span style={{ color: '#9ca3af', fontSize: 11, fontWeight: 600, padding: '7px 4px' }}>DEMO:</span>
        {demoScreens.map(d => (
          <button
            key={d.id}
            className={screen === d.id ? 'active' : ''}
            onClick={() => setScreen(d.id)}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
