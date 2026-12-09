import { useEffect, useMemo, useState } from 'react';
import './GuitarLearning.css';

const ROADMAP = [
  {
    title: 'Introduction to Guitar',
    level: 'Beginner',
    topics: [
      'What a guitar is and how it makes sound',
      'Acoustic, classical and electric guitars',
      'Parts of the guitar',
      'Strings and string names (E A D G B E)',
      'How to care for your guitar',
    ],
  },
  {
    title: 'Guitar Setup & Tuning',
    level: 'Beginner',
    topics: [
      'How to hold the guitar',
      'Correct sitting and standing posture',
      'How to use a guitar tuner',
      'Standard tuning: E A D G B E',
      'How to hold a pick',
    ],
  },
  {
    title: 'First Playing Techniques',
    level: 'Beginner',
    topics: [
      'Fretting-hand finger numbers',
      'Pressing strings cleanly',
      'Picking one string at a time',
      'Avoiding string buzz',
      'Daily finger warm-ups',
    ],
  },
  {
    title: 'Basic Open Chords',
    level: 'Beginner',
    topics: [
      'E minor (Em)',
      'A minor (Am)',
      'E major (E)',
      'A major (A)',
      'D major (D)',
      'C major (C)',
      'G major (G)',
    ],
  },
  {
    title: 'Changing Between Chords',
    level: 'Beginner',
    topics: [
      'Changing between Em and G',
      'Changing between C and G',
      'Changing between G and D',
      'Changing between Am and E',
      'Practising slow chord changes',
    ],
  },
  {
    title: 'Strumming & Rhythm',
    level: 'Beginner',
    topics: [
      'Downstroke technique',
      'Upstroke technique',
      'Counting 4 beats',
      'Down-down-up-up-down-up pattern',
      'Playing with a metronome',
    ],
  },
  {
    title: 'Play Your First Songs',
    level: 'Beginner',
    topics: [
      'Choose a simple 2-chord song',
      'Practise chord transitions',
      'Keep a steady tempo',
      'Play along with a slow backing track',
      'Record and review your performance',
    ],
  },
  {
    title: 'Fingerstyle Basics',
    level: 'Intermediate',
    topics: [
      'Thumb and finger assignments',
      'Simple 3-string patterns',
      'Alternating bass notes',
      'Arpeggio exercises',
      'Play a simple fingerstyle piece',
    ],
  },
  {
    title: 'Scales & Melodies',
    level: 'Intermediate',
    topics: [
      'What a scale is',
      'A minor pentatonic scale',
      'C major scale',
      'Practise one octave patterns',
      'Play simple melodies',
    ],
  },
  {
    title: 'Barre Chords',
    level: 'Intermediate',
    topics: [
      'Index-finger barre technique',
      'F major shape',
      'B minor shape',
      'Moving chord shapes up the neck',
      'Building hand strength safely',
    ],
  },
  {
    title: 'Music Theory Essentials',
    level: 'Intermediate',
    topics: [
      'Musical notes and the alphabet',
      'Whole steps and half steps',
      'Intervals',
      'Major and minor chord construction',
      'Time signatures and rhythm',
    ],
  },
  {
    title: 'Expressive Techniques',
    level: 'Intermediate',
    topics: [
      'Hammer-ons',
      'Pull-offs',
      'Slides',
      'Vibrato',
      'Bends with controlled pitch',
    ],
  },
  {
    title: 'Lead Guitar',
    level: 'Advanced',
    topics: [
      'Finding notes on the fretboard',
      'Connecting scale positions',
      'Phrasing and pauses',
      'Building short solos',
      'Playing along with backing tracks',
    ],
  },
  {
    title: 'Complete Song Practice',
    level: 'Intermediate',
    topics: [
      'Choose a song at your level',
      'Learn the intro',
      'Practise verse and chorus',
      'Join all sections together',
      'Perform the full song from memory',
    ],
  },
  {
    title: 'Final Guitar Projects',
    level: 'All levels',
    topics: [
      'Record one clean chord progression',
      'Record one fingerstyle piece',
      'Perform one complete song',
      'Review timing and accuracy',
      'Create your personal practice routine',
    ],
  },
];

const CHORDS = {
  Em: {
    fingers: [
      [1, 2, 2],
      [2, 2, 3],
    ],
    open: [0, 3, 4, 5],
    muted: [],
  },
  Am: {
    fingers: [
      [2, 2, 2],
      [3, 2, 3],
      [4, 1, 1],
    ],
    open: [1, 5],
    muted: [0],
  },
  E: {
    fingers: [
      [1, 2, 2],
      [2, 2, 3],
      [3, 1, 1],
    ],
    open: [0, 4, 5],
    muted: [],
  },
  A: {
    fingers: [
      [1, 2, 1],
      [2, 2, 2],
      [3, 2, 3],
    ],
    open: [1, 5],
    muted: [0],
  },
  D: {
    fingers: [
      [3, 2, 1],
      [4, 3, 3],
      [5, 2, 2],
    ],
    open: [2],
    muted: [0, 1],
  },
  C: {
    fingers: [
      [1, 3, 3],
      [2, 2, 2],
      [4, 1, 1],
    ],
    open: [3, 5],
    muted: [0],
  },
  G: {
    fingers: [
      [0, 3, 2],
      [1, 2, 1],
      [5, 3, 3],
    ],
    open: [2, 3, 4],
    muted: [],
  },
};

const STRINGS = ['E', 'A', 'D', 'G', 'B', 'e'];

const STORE = 'lifetrack-guitar-checks';
const STRUM_STORE = 'lifetrack-guitar-strumming-checks';
const DATE_STORE = 'lifetrack-guitar-completion-dates';
const PRACTICE_STORE = 'lifetrack-guitar-practice-sessions';

// Safely read saved data from localStorage.
const readStore = (key, fallback = {}) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return saved && typeof saved === 'object' && !Array.isArray(saved)
      ? saved
      : fallback;
  } catch {
    return fallback;
  }
};

// Practice sessions must always be an array.
const readPracticeSessions = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(PRACTICE_STORE));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const getToday = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(date.getDate()).padStart(2, '0')}`;
};

function ChordDiagram({ name }) {
  const chord = CHORDS[name];
  if (!chord) return null;

  const xs = [38, 68, 98, 128, 158, 188];
  const ys = [48, 78, 108, 138, 168];

  return (
    <div className="guitar-chord-card">
      <h3>{name} chord</h3>
      <svg
        viewBox="0 0 226 218"
        role="img"
        aria-label={`${name} guitar chord diagram`}
        style={{
          width: '100%',
          maxWidth: 250,
          display: 'block',
          margin: '0 auto',
        }}
      >
        {xs.map((x, i) => (
          <g key={x}>
            <text
              x={x}
              y="20"
              textAnchor="middle"
              fontSize="12"
              fill="currentColor"
            >
              {STRINGS[i]}
            </text>
            <text
              x={x}
              y="38"
              textAnchor="middle"
              fontSize="15"
              fill="currentColor"
            >
              {chord.muted.includes(i)
                ? '×'
                : chord.open.includes(i)
                ? '○'
                : ''}
            </text>
            <line
              x1={x}
              y1="45"
              x2={x}
              y2="169"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </g>
        ))}
        {ys.map((y, i) => (
          <line
            key={y}
            x1="38"
            y1={y}
            x2="188"
            y2={y}
            stroke="currentColor"
            strokeWidth={i === 0 ? 4 : 1.5}
          />
        ))}
        {chord.fingers.map(([string, fret, finger], i) => (
          <g key={i}>
            <circle
              cx={xs[string]}
              cy={ys[fret - 1] + 15}
              r="10"
              fill="#2563eb"
            />
            <text
              x={xs[string]}
              y={ys[fret - 1] + 19}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill="white"
            >
              {finger}
            </text>
          </g>
        ))}
        <text
          x="113"
          y="201"
          textAnchor="middle"
          fontSize="11"
          fill="currentColor"
        >
          Nut / fretboard view
        </text>
      </svg>
      <p className="guitar-chord-legend">
        Numbers inside dots = fingers: 1 index · 2 middle · 3 ring · 4 little
        finger
      </p>
    </div>
  );
}

function StrummingPractice({ chordName, done, onToggle }) {
  return (
    <section className="guitar-strumming-card">
      <h3>Playing-hand movement for {chordName}</h3>
      <p>
        Keep your chord fingers pressed with your fretting hand. Use your other
        hand (the strumming hand) with a relaxed wrist.
      </p>
      <div className="guitar-stroke-row">
        <strong>Downstroke</strong>
        <span className="guitar-stroke">↓</span>
        <span>
          Move from the thick low-E side towards the thin high-e side.
        </span>
      </div>
      <div className="guitar-stroke-row">
        <strong>Upstroke</strong>
        <span className="guitar-stroke">↑</span>
        <span>
          Move back from the thin high-e side towards the thicker strings.
          Usually brush the thinner strings lightly.
        </span>
      </div>
      {[
        [
          'Exercise 1 · Down only',
          '↓ ↓ ↓ ↓',
          'Count 1, 2, 3, 4. Repeat 20 times.',
        ],
        [
          'Exercise 2 · Down and up',
          '↓ ↑ ↓ ↑',
          'Keep the movement even. Repeat 20 times.',
        ],
        [
          'Exercise 3 · Slow mixed pattern',
          '↓ ↓ ↑ ↑ ↓ ↑',
          'Start slowly. Repeat 10 times.',
        ],
      ].map(([title, pattern, note]) => (
        <div className="guitar-pattern-box" key={title}>
          <b>{title}</b>
          <div className="guitar-pattern">{pattern}</div>
          <span>{note}</span>
        </div>
      ))}
      <label className="guitar-complete-toggle">
        <input type="checkbox" checked={!!done} onChange={onToggle} />
        Mark {chordName} strumming practice completed
      </label>
      <small>
        These are practice exercises, not a rule for every song. A song's
        strumming pattern and how long each chord lasts can be different.
      </small>
    </section>
  );
}

function GeneralStrummingGuide() {
  const patterns = [
    ['Pattern 1 · Four downstrokes', '↓ ↓ ↓ ↓', 'Practise 20 rounds.'],
    ['Pattern 2 · Alternate down and up', '↓ ↑ ↓ ↑', 'Practise 20 rounds.'],
    [
      'Pattern 3 · Common beginner pattern',
      '↓ ↓ ↑ ↑ ↓ ↑',
      'Practise 10 rounds.',
    ],
    [
      'Pattern 4 · Steady eighth-note movement',
      '↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑',
      'Practise 10 rounds.',
    ],
  ];

  return (
    <section className="guitar-strumming-card">
      <h3>Strumming patterns to learn</h3>
      <p>
        ↓ means downstroke. ↑ means upstroke. Count evenly and begin slowly.
      </p>
      {patterns.map(([title, pattern, note]) => (
        <div className="guitar-pattern-box" key={title}>
          <b>{title}</b>
          <div className="guitar-pattern">{pattern}</div>
          <span>{note}</span>
        </div>
      ))}
      <p>
        <b>Important:</b> These are exercises. Songs can use different patterns,
        tempos, time signatures and chord durations. Follow the rhythm of the
        song you are learning.
      </p>
    </section>
  );
}

export default function GuitarLearning() {
  const [checks, setChecks] = useState(() => readStore(STORE));
  const [strumChecks, setStrumChecks] = useState(() => readStore(STRUM_STORE));
  const [completionDates, setCompletionDates] = useState(() =>
    readStore(DATE_STORE)
  );
  const [practiceSessions, setPracticeSessions] =
    useState(readPracticeSessions);

  const [moduleIndex, setModuleIndex] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(null);
  const [reportMonth, setReportMonth] = useState(getToday().slice(0, 7));
  const [practiceDate, setPracticeDate] = useState(getToday());
  const [practiceMinutes, setPracticeMinutes] = useState('30');
  const [practiceNote, setPracticeNote] = useState('');

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify(checks));
  }, [checks]);

  useEffect(() => {
    localStorage.setItem(STRUM_STORE, JSON.stringify(strumChecks));
  }, [strumChecks]);

  useEffect(() => {
    localStorage.setItem(DATE_STORE, JSON.stringify(completionDates));
  }, [completionDates]);

  useEffect(() => {
    localStorage.setItem(PRACTICE_STORE, JSON.stringify(practiceSessions));
  }, [practiceSessions]);

  const total = useMemo(
    () => ROADMAP.reduce((n, m) => n + m.topics.length, 0),
    []
  );
  const done = Object.values(checks).filter(Boolean).length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const module = moduleIndex === null ? null : ROADMAP[moduleIndex];
  const lessonKey = (m, t) => `${m}-${t}`;

  const moduleDone = (m) =>
    ROADMAP[m].topics.filter((_, t) => !!checks[lessonKey(m, t)]).length;

  const toggle = (m, t) => {
    const key = lessonKey(m, t);
    const willComplete = !checks[key];

    setChecks((old) => ({ ...old, [key]: willComplete }));
    setCompletionDates((old) => {
      const updated = { ...old };
      if (willComplete) updated[key] = getToday();
      else delete updated[key];
      return updated;
    });
  };

  const toggleStrum = (key) => {
    const willComplete = !strumChecks[key];
    setStrumChecks((old) => ({ ...old, [key]: willComplete }));

    setCompletionDates((old) => {
      const updated = { ...old };
      if (willComplete) updated[`strum-${key}`] = getToday();
      else delete updated[`strum-${key}`];
      return updated;
    });
  };

  const addPracticeSession = () => {
    const minutes = Number(practiceMinutes);

    if (
      !practiceDate ||
      !Number.isFinite(minutes) ||
      minutes <= 0 ||
      minutes > 1440
    ) {
      alert(
        'Please enter a valid date and practice time between 1 and 1440 minutes.'
      );
      return;
    }

    const session = {
      id: `${Date.now()}-${Math.random()}`,
      date: practiceDate,
      minutes,
      note: practiceNote.trim(),
    };

    setPracticeSessions((old) => [...old, session]);
    setPracticeMinutes('30');
    setPracticeNote('');
  };

  const deletePracticeSession = (id) => {
    setPracticeSessions((old) => old.filter((session) => session.id !== id));
  };

  const monthSessions = practiceSessions.filter(
    (session) =>
      session &&
      typeof session.date === 'string' &&
      session.date.slice(0, 7) === reportMonth
  );

  const monthlyMinutes = monthSessions.reduce(
    (sum, session) => sum + (Number(session.minutes) || 0),
    0
  );

  const monthlyLessons = Object.entries(completionDates).filter(
    ([key, date]) =>
      !key.startsWith('strum-') &&
      date?.slice(0, 7) === reportMonth &&
      checks[key]
  );

  const monthlyStrumming = Object.entries(completionDates).filter(
    ([key, date]) =>
      key.startsWith('strum-') &&
      date?.slice(0, 7) === reportMonth &&
      strumChecks[key.replace('strum-', '')]
  );

  const formatMinutes = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    if (hours === 0) return `${remaining} minutes`;
    if (remaining === 0) return `${hours} hours`;
    return `${hours} hr ${remaining} min`;
  };

  const monthLabel = reportMonth
    ? new Date(`${reportMonth}-01T12:00:00`).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      })
    : '';

  const back = () => {
    if (lessonIndex !== null) setLessonIndex(null);
    else setModuleIndex(null);
  };

  const chordName =
    moduleIndex === 3 && lessonIndex !== null
      ? module.topics[lessonIndex].match(/\((Em|Am|E|A|D|C|G)\)/)?.[1]
      : null;

  return (
    <div className="guitar-page">
      <style>{`
        .guitar-chord-card,.guitar-strumming-card,.guitar-monthly-report{border:1px solid var(--border-color,#dbe1ea);border-radius:14px;padding:18px;margin:18px 0;background:var(--card-bg,rgba(127,127,127,.04))}
        .guitar-chord-card h3,.guitar-strumming-card h3{margin:0 0 12px}
        .guitar-chord-legend,.guitar-strumming-card small{font-size:12px;opacity:.78;line-height:1.5}
        .guitar-stroke-row{display:grid;grid-template-columns:110px 42px 1fr;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-color,#dbe1ea)}
        .guitar-stroke{font-size:30px;font-weight:800;color:#2563eb;text-align:center}
        .guitar-pattern-box{border:1px solid var(--border-color,#dbe1ea);border-radius:10px;padding:12px;margin:10px 0}
        .guitar-pattern{font-size:27px;font-weight:800;letter-spacing:5px;color:#2563eb;margin:7px 0}
        .guitar-pattern-box span{font-size:13px;opacity:.8}
        .guitar-monthly-report{border-radius:16px;padding:20px;margin:22px 0}
        .guitar-report-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:18px 0}
        .guitar-report-stat{padding:16px;border:1px solid var(--border-color,#dbe1ea);border-radius:12px}
        .guitar-report-stat span{display:block;font-size:13px;opacity:.75;margin-bottom:8px}
        .guitar-report-stat strong{font-size:25px;display:block}
        .guitar-report-stat small{font-size:12px;opacity:.7}
        .guitar-report-select,.guitar-practice-form input{padding:10px 12px;border:1px solid var(--border-color,#dbe1ea);border-radius:9px;background:var(--card-bg,white);color:inherit;max-width:100%;min-width:0}
        .guitar-practice-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0;align-items:end}
        .guitar-practice-form label{display:flex;flex-direction:column;gap:7px;font-size:13px}
        .guitar-practice-form button,.guitar-session-delete{padding:11px 15px;border:0;border-radius:9px;background:#2563eb;color:white;cursor:pointer;font-weight:600}
        .guitar-session-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color,#dbe1ea)}
        .guitar-session-row small{display:block;opacity:.7;margin-top:4px}
        .guitar-session-delete{background:#dc2626;padding:7px 10px}
        @media(max-width:520px){.guitar-stroke-row{grid-template-columns:85px 35px 1fr;font-size:13px;gap:6px}.guitar-pattern{font-size:22px;letter-spacing:2px}.guitar-session-row{align-items:flex-start}}
      `}</style>

      {moduleIndex === null ? (
        <>
          <section className="guitar-hero">
            <div>
              <span className="guitar-eyebrow">YOUR MUSIC JOURNEY</span>
              <h1>Guitar Learning 🎸</h1>
              <p>
                Start with the basics, practise consistently and learn to play
                complete songs.
              </p>
            </div>
            <div className="guitar-hero-art">🎶</div>
          </section>

          <section className="guitar-summary">
            <div>
              <span>Lessons completed</span>
              <strong>
                {done} / {total}
              </strong>
            </div>
            <div>
              <span>Overall progress</span>
              <strong>{percent}%</strong>
            </div>
            <div className="guitar-progress">
              <i style={{ width: `${percent}%` }} />
            </div>
          </section>

          <section className="guitar-monthly-report">
            <div className="guitar-section-heading">
              <span>YOUR GUITAR PROGRESS</span>
              <h2>📊 Monthly Guitar Report</h2>
              <p>Check your practice time, lessons and strumming progress.</p>
            </div>

            <label style={{ display: 'block', marginTop: 16 }}>
              <strong>Select report month</strong>
              <br />
              <input
                className="guitar-report-select"
                type="month"
                value={reportMonth}
                onChange={(event) => setReportMonth(event.target.value)}
                style={{ marginTop: 8 }}
              />
            </label>

            <div className="guitar-report-grid">
              <div className="guitar-report-stat">
                <span>Practice sessions</span>
                <strong>{monthSessions.length}</strong>
                <small>Logged sessions</small>
              </div>
              <div className="guitar-report-stat">
                <span>Total practice time</span>
                <strong>{formatMinutes(monthlyMinutes)}</strong>
                <small>Time you entered</small>
              </div>
              <div className="guitar-report-stat">
                <span>Lessons completed</span>
                <strong>{monthlyLessons.length}</strong>
                <small>Completed this month</small>
              </div>
              <div className="guitar-report-stat">
                <span>Strumming practices</span>
                <strong>{monthlyStrumming.length}</strong>
                <small>Chord practices completed</small>
              </div>
            </div>

            <h3>Log a guitar practice session</h3>
            <p>
              After practising, enter the date and how many minutes you
              practised.
            </p>

            <div className="guitar-practice-form">
              <label>
                Practice date
                <input
                  type="date"
                  value={practiceDate}
                  onChange={(event) => setPracticeDate(event.target.value)}
                />
              </label>
              <label>
                Practice time (minutes)
                <input
                  type="number"
                  min="1"
                  max="1440"
                  value={practiceMinutes}
                  onChange={(event) => setPracticeMinutes(event.target.value)}
                  placeholder="Example: 30"
                />
              </label>
              <label>
                What did you practise?
                <input
                  type="text"
                  value={practiceNote}
                  onChange={(event) => setPracticeNote(event.target.value)}
                  placeholder="Example: C and G chords"
                />
              </label>
              <button type="button" onClick={addPracticeSession}>
                + Save Practice
              </button>
            </div>

            <h3>{monthLabel} practice history</h3>
            {monthSessions.length === 0 ? (
              <p>No practice sessions recorded for this month yet.</p>
            ) : (
              monthSessions
                .slice()
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((session) => (
                  <div className="guitar-session-row" key={session.id}>
                    <div>
                      <strong>
                        {new Date(
                          `${session.date}T12:00:00`
                        ).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </strong>
                      <small>
                        {session.minutes} minutes
                        {session.note ? ` · ${session.note}` : ''}
                      </small>
                    </div>
                    <button
                      type="button"
                      className="guitar-session-delete"
                      onClick={() => deletePracticeSession(session.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
            )}

            <p className="guitar-chord-legend">
              Practice time is based on the sessions you manually save. Lesson
              completion dates are recorded when you tick a lesson. Previously
              completed lessons are kept, but their earlier completion dates
              cannot be reconstructed.
            </p>
          </section>

          <div className="guitar-module-grid">
            {ROADMAP.map((m, i) => (
              <button
                className="guitar-module-card"
                key={m.title}
                onClick={() => setModuleIndex(i)}
              >
                <div className="guitar-module-top">
                  <span>STEP {String(i + 1).padStart(2, '0')}</span>
                  <span>{m.level}</span>
                </div>
                <h3>{m.title}</h3>
                <p>
                  {moduleDone(i)} / {m.topics.length} lessons completed
                </p>
                <div className="guitar-progress">
                  <i
                    style={{
                      width: `${(moduleDone(i) / m.topics.length) * 100}%`,
                    }}
                  />
                </div>
                <b>Open step →</b>
              </button>
            ))}
          </div>
        </>
      ) : lessonIndex === null ? (
        <>
          <button className="guitar-back" onClick={back}>
            ← Back to Guitar Roadmap
          </button>
          <section className="guitar-section-heading">
            <span>
              STEP {String(moduleIndex + 1).padStart(2, '0')} · {module.level}
            </span>
            <h1>{module.title}</h1>
            <p>
              Choose a lesson to open its learning page. Tick it when you have
              completed it.
            </p>
            <strong>
              {moduleDone(moduleIndex)} / {module.topics.length} completed
            </strong>
          </section>

          <div className="guitar-lesson-list">
            {module.topics.map((topic, t) => (
              <div
                className={`guitar-lesson-row ${
                  checks[lessonKey(moduleIndex, t)] ? 'is-complete' : ''
                }`}
                key={topic}
              >
                <button
                  className="guitar-lesson-open"
                  onClick={() => setLessonIndex(t)}
                >
                  <span className="guitar-lesson-number">
                    {String(t + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <small>LESSON {t + 1}</small>
                    <strong>{topic}</strong>
                  </span>
                  <b>Open →</b>
                </button>
                <label>
                  <input
                    type="checkbox"
                    checked={!!checks[lessonKey(moduleIndex, t)]}
                    onChange={() => toggle(moduleIndex, t)}
                  />
                  Done
                </label>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <button className="guitar-back" onClick={back}>
            ← Back to {module.title}
          </button>
          <article className="guitar-lesson-page">
            <span>
              STEP {moduleIndex + 1} · LESSON {lessonIndex + 1}
            </span>
            <h1>{module.topics[lessonIndex]}</h1>
            <p className="guitar-lesson-intro">
              Work through this lesson slowly. Focus on clean sound, relaxed
              hands and steady practice rather than speed.
            </p>

            {chordName ? (
              <>
                <h3>Chord finger positions</h3>
                <ChordDiagram name={chordName} />
                <StrummingPractice
                  chordName={chordName}
                  done={strumChecks[`chord-${chordName}`]}
                  onToggle={() => toggleStrum(`chord-${chordName}`)}
                />
              </>
            ) : moduleIndex === 5 ? (
              <GeneralStrummingGuide />
            ) : (
              <>
                <h3>What to practise</h3>
                <ul>
                  <li>
                    Read or watch a beginner-friendly explanation of this topic.
                  </li>
                  <li>Practise slowly for 10–15 minutes.</li>
                  <li>
                    Repeat each exercise until it feels comfortable and sounds
                    clear.
                  </li>
                  <li>
                    Write down anything that feels difficult and revisit it next
                    time.
                  </li>
                </ul>
              </>
            )}

            <div className="guitar-practice-tip">
              <strong>Practice tip</strong>
              <p>
                Short, regular practice is more useful than one long session.
                Stop if your hand or wrist hurts.
              </p>
            </div>

            <label className="guitar-complete-toggle">
              <input
                type="checkbox"
                checked={!!checks[lessonKey(moduleIndex, lessonIndex)]}
                onChange={() => toggle(moduleIndex, lessonIndex)}
              />
              Mark this lesson as completed
            </label>
          </article>

          <div className="guitar-lesson-nav">
            {lessonIndex > 0 && (
              <button onClick={() => setLessonIndex(lessonIndex - 1)}>
                ← Previous lesson
              </button>
            )}
            {lessonIndex < module.topics.length - 1 && (
              <button onClick={() => setLessonIndex(lessonIndex + 1)}>
                Next lesson →
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
