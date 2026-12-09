import { useState, useEffect } from 'react';
import './App.css';
import aiRoadmap from './aiRoadmap';
import GitHubLearning from './GitHubLearning';
import GymFitness from './GymFitness';
import GuitarLearning from './GuitarLearning';
import DailyTimetable from './DailyTimetable';
import DailyMotivation from './DailyMotivation';

const categories = [
  { name: 'IELTS Study', icon: '📚' },
  { name: 'AI Learning', icon: '🤖' },
  { name: 'Gym & Fitness', icon: '💪' },
  { name: 'Guitar Learning', icon: '🎸' },
  { name: 'Office Work', icon: '💼' },
  { name: 'Personal Work', icon: '👤' },
];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(d.getDate()).padStart(2, '0')}`;
};

const readStorage = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem('lifetrack-theme') === 'dark'
  );
  const [active, setActive] = useState('Dashboard');
  const [selectedDate, setSelectedDate] = useState(today());
  const [selectedMonth, setSelectedMonth] = useState(today().slice(0, 7));

  const [tasks, setTasks] = useState(() => readStorage('lifetrack-tasks', []));
  const [sessions, setSessions] = useState(() =>
    readStorage('lifetrack-ielts', [])
  );
  const [aiSessions, setAiSessions] = useState(() =>
    readStorage('lifetrack-ai', [])
  );
  const [roadmapChecks, setRoadmapChecks] = useState(() =>
    readStorage('lifetrack-roadmap-checks', {})
  );

  // Daily goal tracker
  const [dailyGoals, setDailyGoals] = useState(() =>
    readStorage('lifetrack-daily-goals', {})
  );

  // Task filter
  const [taskFilter, setTaskFilter] = useState(null);

  // AI roadmap navigation
  const [selectedModuleId, setSelectedModuleId] = useState(null);

  // Task form
  const [newTask, setNewTask] = useState('');
  const [category, setCategory] = useState('Personal Work');
  const [taskDate, setTaskDate] = useState(today());

  // IELTS form
  const [skill, setSkill] = useState('Listening');
  const [studyDate, setStudyDate] = useState(today());
  const [duration, setDuration] = useState('60');
  const [score, setScore] = useState('');
  const [band, setBand] = useState('');
  const [notes, setNotes] = useState('');
  const [studyTarget, setStudyTarget] = useState(
    () => Number(localStorage.getItem('lifetrack-ielts-target')) || 120
  );

  // AI session form
  const [aiTopic, setAiTopic] = useState('Introduction to AI');
  const [aiDate, setAiDate] = useState(today());
  const [aiDuration, setAiDuration] = useState('60');
  const [aiType, setAiType] = useState('Course / Lesson');
  const [aiTitle, setAiTitle] = useState('');
  const [aiNotes, setAiNotes] = useState('');
  const [aiStatus, setAiStatus] = useState('Completed');
  const [aiTarget, setAiTarget] = useState(
    () => Number(localStorage.getItem('lifetrack-ai-target')) || 60
  );

  useEffect(() => {
    localStorage.setItem('lifetrack-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(
    () => localStorage.setItem('lifetrack-tasks', JSON.stringify(tasks)),
    [tasks]
  );

  useEffect(
    () => localStorage.setItem('lifetrack-ielts', JSON.stringify(sessions)),
    [sessions]
  );

  useEffect(
    () => localStorage.setItem('lifetrack-ai', JSON.stringify(aiSessions)),
    [aiSessions]
  );

  useEffect(
    () =>
      localStorage.setItem(
        'lifetrack-roadmap-checks',
        JSON.stringify(roadmapChecks)
      ),
    [roadmapChecks]
  );

  useEffect(
    () =>
      localStorage.setItem('lifetrack-daily-goals', JSON.stringify(dailyGoals)),
    [dailyGoals]
  );

  useEffect(
    () => localStorage.setItem('lifetrack-ielts-target', String(studyTarget)),
    [studyTarget]
  );

  useEffect(
    () => localStorage.setItem('lifetrack-ai-target', String(aiTarget)),
    [aiTarget]
  );

  const selectedModule = aiRoadmap.find(
    (m) => String(m.id) === String(selectedModuleId)
  );

  const totalLessons = aiRoadmap.reduce(
    (sum, module) => sum + module.topics.length,
    0
  );

  const completedLessons = Object.values(roadmapChecks).filter(Boolean).length;

  const roadmapProgress = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

  function getModuleProgress(module) {
    const completed = module.topics.filter(
      (topic) => !!roadmapChecks[`${module.id}-${topic}`]
    ).length;

    return {
      completed,
      total: module.topics.length,
      percent: module.topics.length
        ? Math.round((completed / module.topics.length) * 100)
        : 0,
    };
  }

  function toggleRoadmapTopic(moduleId, topic) {
    const key = `${moduleId}-${topic}`;

    setRoadmapChecks((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function openModule(moduleId) {
    setSelectedModuleId(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToRoadmap() {
    setSelectedModuleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigate(name) {
    setActive(name);
    setSelectedModuleId(null);
    setTaskFilter(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newTask.trim(),
        category,
        date: taskDate,
        done: false,
      },
    ]);

    setNewTask('');
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleDailyGoal(goalId) {
    setDailyGoals((prev) => ({
      ...prev,
      [selectedDate]: {
        ...(prev[selectedDate] || {}),
        [goalId]: !(prev[selectedDate] || {})[goalId],
      },
    }));
  }

  function addSession(e) {
    e.preventDefault();
    if (!duration || Number(duration) <= 0) return;

    setSessions((prev) => [
      {
        id: Date.now(),
        skill,
        date: studyDate,
        duration: Number(duration),
        score,
        band,
        notes: notes.trim(),
      },
      ...prev,
    ]);

    setDuration('60');
    setScore('');
    setBand('');
    setNotes('');
  }

  function addAiSession(e) {
    e.preventDefault();
    if (!aiTitle.trim() || !aiDuration || Number(aiDuration) <= 0) return;

    setAiSessions((prev) => [
      {
        id: Date.now(),
        topic: aiTopic,
        type: aiType,
        title: aiTitle.trim(),
        date: aiDate,
        duration: Number(aiDuration),
        notes: aiNotes.trim(),
        status: aiStatus,
      },
      ...prev,
    ]);

    setAiTitle('');
    setAiNotes('');
    setAiDuration('60');
  }

  const navItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'My Tasks', icon: '☑' },
    { name: 'Monthly Planner', icon: '🗓️' },
    ...categories,
    { name: 'Git & GitHub Learning', icon: '⌨️' },
    { name: 'Monthly Reports', icon: '📊' },
  ];

  const isAI = active === 'AI Learning';
  const isIELTS = active === 'IELTS Study';
  const isPlanner = active === 'Monthly Planner';
  const isReports = active === 'Monthly Reports';
  const isGitHub = active === 'Git & GitHub Learning';
  const isGym = active === 'Gym & Fitness';
  const isGuitar = active === 'Guitar Learning';

  const monthlyTasks = tasks.filter((t) => t.date?.startsWith(selectedMonth));
  const dailyTasks = tasks.filter((t) => t.date === selectedDate);

  const visibleTasks =
    isPlanner || isReports
      ? monthlyTasks
      : active === 'My Tasks'
      ? tasks
      : active === 'Dashboard'
      ? dailyTasks
      : dailyTasks.filter((t) => t.category === active);

  const completedTasks = visibleTasks.filter((t) => t.done).length;
  const pendingTasks = visibleTasks.length - completedTasks;

  const taskProgress = visibleTasks.length
    ? Math.round((completedTasks / visibleTasks.length) * 100)
    : 0;

  const filteredTasks =
    taskFilter === 'completed'
      ? visibleTasks.filter((t) => t.done)
      : taskFilter === 'pending'
      ? visibleTasks.filter((t) => !t.done)
      : visibleTasks;

  // Learning goal changes according to your study plan.
  const isIELTSPeriod = selectedDate <= '2027-02-28';

  const dailyGoalItems = [
    {
      id: 'study',
      title: isIELTSPeriod ? 'IELTS Study' : 'AI Learning',
      subtitle: isIELTSPeriod
        ? 'Focus on IELTS preparation'
        : 'Follow your AI learning roadmap',
      icon: isIELTSPeriod ? '📚' : '🤖',
    },
    {
      id: 'gym',
      title: 'Gym & Fitness',
      subtitle: 'Complete your planned workout',
      icon: '💪',
    },
    {
      id: 'guitar',
      title: 'Guitar Practice',
      subtitle: 'Practice for 30 minutes',
      icon: '🎸',
    },
    {
      id: 'github',
      title: 'Git & GitHub',
      subtitle: 'Practice for 30 minutes',
      icon: '💻',
    },
    {
      id: 'office',
      title: 'Office Work',
      subtitle: 'Complete your office responsibilities',
      icon: '💼',
    },
    {
      id: 'personal',
      title: 'Personal Work',
      subtitle: 'Finish your important personal tasks',
      icon: '👤',
    },
  ];

  const todaysGoalState = dailyGoals[selectedDate] || {};

  const completedDailyGoals = dailyGoalItems.filter(
    (goal) => todaysGoalState[goal.id]
  ).length;

  const dailyGoalProgress = Math.round(
    (completedDailyGoals / dailyGoalItems.length) * 100
  );

  // DAILY MOTIVATION: Always check today's real goals,
  // even when another date is selected in the date picker.
  const todayGoalState = dailyGoals[today()] || {};

  const todayCompletedGoals = dailyGoalItems.filter(
    (goal) => !!todayGoalState[goal.id]
  ).length;

  const todayIsComplete =
    dailyGoalItems.length > 0 && todayCompletedGoals === dailyGoalItems.length;

  const todaySessions = sessions.filter((s) => s.date === today());

  const monthSessions = sessions.filter((s) =>
    s.date?.startsWith(selectedMonth)
  );

  const todayMinutes = todaySessions.reduce(
    (a, s) => a + Number(s.duration),
    0
  );

  const monthMinutes = monthSessions.reduce(
    (a, s) => a + Number(s.duration),
    0
  );

  const todayAi = aiSessions.filter((s) => s.date === today());

  const monthAi = aiSessions.filter((s) => s.date?.startsWith(selectedMonth));

  const todayAiMinutes = todayAi.reduce((a, s) => a + Number(s.duration), 0);

  const monthAiMinutes = monthAi.reduce((a, s) => a + Number(s.duration), 0);

  const scoredSessions = sessions.filter((s) => s.band !== '');

  const averageBand = scoredSessions.length
    ? (
        scoredSessions.reduce((a, s) => a + Number(s.band), 0) /
        scoredSessions.length
      ).toFixed(1)
    : '—';

  const formatMinutes = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;

  const dateLabel = new Date(selectedDate + 'T12:00:00').toLocaleDateString(
    'en-IN',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  );

  return (
    <div className={`app ${dark ? 'dark' : ''}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">L</div>
          <div>
            <h2>LifeTrack</h2>
            <span>PERSONAL WORKSPACE</span>
          </div>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav className="navigation">
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? 'selected' : ''}`}
              onClick={() => navigate(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>My Workspace</strong>
              <span>Personal account</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">
              Workspace / {active}
              {isAI && selectedModule ? ` / Step ${selectedModule.id}` : ''}
            </span>

            <h2>
              {isAI && selectedModule
                ? selectedModule.title
                : isAI
                ? 'AI Learning Centre'
                : isIELTS
                ? 'IELTS Study Centre'
                : active}
            </h2>
          </div>

          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? '☀️ Light mode' : '🌙 Dark mode'}
          </button>
        </header>

        {/* AI LEARNING SECTION */}

        {isAI && (
          <div className="ai-page">
            {!selectedModule && (
              <>
                <section className="ai-hero">
                  <div>
                    <span className="eyebrow">
                      YOUR FUTURE STARTS WITH LEARNING
                    </span>
                    <h1>AI Learning Roadmap 🤖</h1>
                    <p>
                      Follow your roadmap step by step and build your AI skills.
                    </p>
                  </div>
                  <div className="ai-hero-art">🚀</div>
                </section>

                <section className="stats">
                  <div className="stat-card">
                    <span className="stat-icon">📚</span>
                    <p>Total Modules</p>
                    <h2>{aiRoadmap.length}</h2>
                    <small>Your complete roadmap</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">✅</span>
                    <p>Lessons Completed</p>
                    <h2>
                      {completedLessons}/{totalLessons}
                    </h2>
                    <small>Completed checkpoints</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">📈</span>
                    <p>Roadmap Progress</p>
                    <h2>{roadmapProgress}%</h2>
                    <small>Overall progress</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">⏱️</span>
                    <p>Today's Learning</p>
                    <h2>{formatMinutes(todayAiMinutes)}</h2>
                    <small>Time spent learning</small>
                  </div>
                </section>

                <section className="panel roadmap-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>My 14-Step AI Roadmap</h3>
                      <p>
                        Click any step to open its own page and view the
                        subtopics.
                      </p>
                    </div>
                    <span className="task-count">14 STEPS</span>
                  </div>

                  <div className="roadmap-overall">
                    <div className="roadmap-overall-heading">
                      <strong>Overall Learning Progress</strong>
                      <span>
                        {completedLessons} / {totalLessons} lessons completed
                      </span>
                    </div>

                    <div className="target-progress">
                      <div style={{ width: `${roadmapProgress}%` }} />
                    </div>

                    <small>
                      {roadmapProgress}% of your complete AI roadmap finished
                    </small>
                  </div>

                  <div className="module-grid">
                    {aiRoadmap.map((module) => {
                      const progress = getModuleProgress(module);

                      return (
                        <button
                          className="module-card"
                          key={module.id}
                          onClick={() => openModule(module.id)}
                        >
                          <div className="module-card-top">
                            <span className="module-icon">{module.icon}</span>
                            <span className="module-number">
                              STEP {String(module.id).padStart(2, '0')}
                            </span>
                          </div>

                          <h3>{module.title}</h3>
                          <span className="level-label">{module.level}</span>

                          <div className="module-progress-info">
                            <span>
                              {progress.completed}/{progress.total} lessons
                            </span>
                            <strong>{progress.percent}%</strong>
                          </div>

                          <div className="step-progress-bar">
                            <div style={{ width: `${progress.percent}%` }} />
                          </div>

                          <div className="module-open">
                            Open this step <span>→</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {selectedModule && (
              <>
                <button className="back-button" onClick={backToRoadmap}>
                  ← Back to AI Learning Roadmap
                </button>

                <section className="module-hero">
                  <div className="module-hero-icon">{selectedModule.icon}</div>
                  <div className="module-hero-info">
                    <span className="eyebrow">
                      STEP {String(selectedModule.id).padStart(2, '0')} ·{' '}
                      {selectedModule.level}
                    </span>
                    <h1>{selectedModule.title}</h1>
                    <p>
                      Complete each subtopic and track your learning progress.
                    </p>
                  </div>
                </section>

                {(() => {
                  const progress = getModuleProgress(selectedModule);

                  return (
                    <section className="panel module-detail-progress">
                      <div className="module-detail-progress-heading">
                        <div>
                          <h3>Your Step Progress</h3>
                          <p>
                            Keep completing your lessons to finish this module.
                          </p>
                        </div>
                        <strong>{progress.percent}%</strong>
                      </div>

                      <div className="target-progress">
                        <div style={{ width: `${progress.percent}%` }} />
                      </div>

                      <div className="progress-bottom-text">
                        <span>{progress.completed} completed</span>
                        <span>
                          {progress.total - progress.completed} remaining
                        </span>
                      </div>
                    </section>
                  );
                })()}

                <section className="panel module-lessons-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>📖 Subtopics & Lessons</h3>
                      <p>Tick the checkbox when you finish each lesson.</p>
                    </div>
                    <span className="task-count">
                      {selectedModule.topics.length} LESSONS
                    </span>
                  </div>

                  <div className="module-lesson-list">
                    {selectedModule.topics.map((topic, index) => {
                      const checked =
                        !!roadmapChecks[`${selectedModule.id}-${topic}`];

                      return (
                        <label
                          className={`module-lesson ${
                            checked ? 'module-lesson-done' : ''
                          }`}
                          key={`${selectedModule.id}-${index}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleRoadmapTopic(selectedModule.id, topic)
                            }
                          />

                          <span className="lesson-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="module-lesson-name">
                            <small>LESSON {index + 1}</small>
                            <strong>{topic}</strong>
                          </span>

                          <span
                            className={`lesson-check-status ${
                              checked ? 'done' : ''
                            }`}
                          >
                            {checked ? '✓ Completed' : '○ Pending'}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {getModuleProgress(selectedModule).percent === 100 && (
                    <div className="module-complete">
                      🎉 Congratulations! You have completed this entire step!
                    </div>
                  )}
                </section>

                <button
                  className="back-button bottom-back"
                  onClick={backToRoadmap}
                >
                  ← Back to all 14 steps
                </button>
              </>
            )}

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Record Your AI Learning</h3>
                  <p>Record study time, projects and important notes.</p>
                </div>
                <span className="task-count">NEW SESSION</span>
              </div>

              <form className="ielts-form" onSubmit={addAiSession}>
                <label>
                  Learning module
                  <select
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                  >
                    {aiRoadmap.map((m) => (
                      <option key={m.id}>{m.title}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Learning type
                  <select
                    value={aiType}
                    onChange={(e) => setAiType(e.target.value)}
                  >
                    {[
                      'Course / Lesson',
                      'Video Tutorial',
                      'Practical Project',
                      'Reading',
                      'Practice',
                      'Research',
                      'Other',
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Learning date
                  <input
                    type="date"
                    value={aiDate}
                    onChange={(e) => setAiDate(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Duration (minutes)
                  <input
                    type="number"
                    min="1"
                    value={aiDuration}
                    onChange={(e) => setAiDuration(e.target.value)}
                    required
                  />
                </label>

                <label className="notes-field">
                  Lesson / Project name
                  <input
                    value={aiTitle}
                    onChange={(e) => setAiTitle(e.target.value)}
                    placeholder="e.g. Python variables"
                    required
                  />
                </label>

                <label className="notes-field">
                  What did you learn?
                  <textarea
                    rows="4"
                    value={aiNotes}
                    onChange={(e) => setAiNotes(e.target.value)}
                    placeholder="Write what you learned today..."
                  />
                </label>

                <label>
                  Session status
                  <select
                    value={aiStatus}
                    onChange={(e) => setAiStatus(e.target.value)}
                  >
                    <option>Completed</option>
                    <option>In Progress</option>
                    <option>Needs Revision</option>
                  </select>
                </label>

                <button className="primary-btn" type="submit">
                  + Save Learning Session
                </button>
              </form>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>My AI Learning History</h3>
                  <p>Review your learning sessions and notes.</p>
                </div>
                <span className="task-count">{aiSessions.length} sessions</span>
              </div>

              <div className="session-list">
                {aiSessions.length === 0 ? (
                  <div className="empty">
                    <span>🤖</span>
                    <h3>Your AI journey starts here</h3>
                    <p>Record your first lesson above.</p>
                  </div>
                ) : (
                  aiSessions.map((s) => (
                    <div className="session-row" key={s.id}>
                      <div className="session-icon">🤖</div>
                      <div className="session-info">
                        <strong>{s.title}</strong>
                        <span>
                          {s.topic} · {s.type} · {s.date}
                        </span>
                        <small>
                          {s.duration} minutes · {s.status}
                        </small>
                        {s.notes && <p>{s.notes}</p>}
                      </div>
                      <span
                        className={`status-badge ${
                          s.status === 'Completed'
                            ? 'completed'
                            : s.status === 'In Progress'
                            ? 'progress'
                            : 'revision'
                        }`}
                      >
                        {s.status}
                      </span>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          setAiSessions((prev) =>
                            prev.filter((x) => x.id !== s.id)
                          )
                        }
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {/* IELTS PAGE */}

        {isIELTS && (
          <div className="ielts-page">
            <section className="ielts-hero">
              <div>
                <span className="eyebrow">
                  YOUR ENGLISH IMPROVEMENT JOURNEY
                </span>
                <h1>IELTS Study Centre 📚</h1>
                <p>
                  Practice every day. Improve every skill. Reach your target
                  band.
                </p>
              </div>
              <div className="ielts-hero-icon">🎓</div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <span className="stat-icon">⏱️</span>
                <p>Today's Study</p>
                <h2>{formatMinutes(todayMinutes)}</h2>
                <small>Study time today</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📅</span>
                <p>This Month</p>
                <h2>{formatMinutes(monthMinutes)}</h2>
                <small>IELTS study time</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🎯</span>
                <p>Average Band</p>
                <h2>{averageBand}</h2>
                <small>Recorded band scores</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📝</span>
                <p>Practice Sessions</p>
                <h2>{sessions.length}</h2>
                <small>Total sessions</small>
              </div>
            </section>

            <section className="panel target-panel">
              <div>
                <h3>Daily Study Target</h3>
                <p>Set your daily study time in minutes.</p>
              </div>
              <label>
                <input
                  type="number"
                  min="1"
                  value={studyTarget}
                  onChange={(e) =>
                    setStudyTarget(Math.max(1, Number(e.target.value)))
                  }
                />
                <span>minutes/day</span>
              </label>
              <div className="target-progress">
                <div
                  style={{
                    width: `${Math.min(
                      100,
                      (todayMinutes / studyTarget) * 100
                    )}%`,
                  }}
                />
              </div>
              <small>
                {Math.min(100, Math.round((todayMinutes / studyTarget) * 100))}%
                of today's target completed
              </small>
            </section>

            <section className="panel">
              <h3>Record IELTS Practice</h3>
              <form className="ielts-form" onSubmit={addSession}>
                <label>
                  Skill
                  <select
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                  >
                    {['Listening', 'Reading', 'Writing', 'Speaking'].map(
                      (s) => (
                        <option key={s}>{s}</option>
                      )
                    )}
                  </select>
                </label>
                <label>
                  Study date
                  <input
                    type="date"
                    value={studyDate}
                    onChange={(e) => setStudyDate(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Duration (minutes)
                  <input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Practice score
                  <input
                    type="number"
                    min="0"
                    max="40"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    placeholder="e.g. 32"
                  />
                </label>
                <label>
                  Band score
                  <select
                    value={band}
                    onChange={(e) => setBand(e.target.value)}
                  >
                    <option value="">Not assessed</option>
                    {[
                      '1',
                      '1.5',
                      '2',
                      '2.5',
                      '3',
                      '3.5',
                      '4',
                      '4.5',
                      '5',
                      '5.5',
                      '6',
                      '6.5',
                      '7',
                      '7.5',
                      '8',
                      '8.5',
                      '9',
                    ].map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>
                <label className="notes-field">
                  Notes / Mistakes / Improvements
                  <textarea
                    rows="4"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write your mistakes and improvements..."
                  />
                </label>
                <button className="primary-btn" type="submit">
                  + Save Practice Session
                </button>
              </form>
            </section>

            <section className="panel">
              <h3>My IELTS Skills</h3>
              <div className="skill-grid">
                {['Listening', 'Reading', 'Writing', 'Speaking'].map((s, i) => {
                  const group = sessions.filter((x) => x.skill === s);
                  const mins = group.reduce(
                    (a, x) => a + Number(x.duration),
                    0
                  );
                  const bands = group.filter((x) => x.band !== '');
                  const avg = bands.length
                    ? (
                        bands.reduce((a, x) => a + Number(x.band), 0) /
                        bands.length
                      ).toFixed(1)
                    : '—';

                  return (
                    <div className="skill-card" key={s}>
                      <span className="skill-icon">
                        {['🎧', '📖', '✍️', '🎙️'][i]}
                      </span>
                      <h3>{s}</h3>
                      <p>{group.length} practice sessions</p>
                      <strong>{formatMinutes(mins)}</strong>
                      <small>Average band: {avg}</small>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="panel">
              <h3>Practice History</h3>
              <div className="session-list">
                {sessions.length === 0 ? (
                  <div className="empty">
                    <span>📚</span>
                    <h3>No sessions yet</h3>
                    <p>Record your first practice above.</p>
                  </div>
                ) : (
                  sessions.map((s) => (
                    <div className="session-row" key={s.id}>
                      <div className="session-icon">📚</div>
                      <div className="session-info">
                        <strong>{s.skill}</strong>
                        <span>
                          {s.date} · {s.duration} minutes
                        </span>
                        {s.notes && <p>{s.notes}</p>}
                        {s.score !== '' && (
                          <small>Practice score: {s.score}/40</small>
                        )}
                      </div>
                      {s.band !== '' && (
                        <span className="band-badge">Band {s.band}</span>
                      )}
                      <button
                        className="delete-btn"
                        onClick={() =>
                          setSessions((prev) =>
                            prev.filter((x) => x.id !== s.id)
                          )
                        }
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {/* GIT, GYM AND GUITAR PAGES */}

        {isGitHub && <GitHubLearning />}
        {isGym && <GymFitness />}
        {isGuitar && <GuitarLearning />}

        {/* DASHBOARD, TASKS, PLANNER AND REPORTS */}

        {!isAI && !isIELTS && !isGitHub && !isGym && !isGuitar && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">
                  YOUR PERSONAL PRODUCTIVITY SPACE
                </span>
                <h1>Make today count. ✨</h1>
                <p>Small steps every day lead to big achievements.</p>
                <span className="today-date">📅 {dateLabel}</span>
              </div>
              <div className="welcome-art">🎯</div>
            </section>

            {/* DAILY TIMETABLE */}

            {active === 'Dashboard' && (
              <DailyTimetable selectedDate={selectedDate} />
            )}

            {/* DAILY GOAL TRACKER */}

            {active === 'Dashboard' && (
              <section className="panel" style={{ marginBottom: 20 }}>
                <div className="panel-heading">
                  <div>
                    <h3>🎯 Daily Goal Tracker</h3>
                    <p>Complete your daily goals and build consistency.</p>
                  </div>
                  <span className="task-count">
                    {completedDailyGoals}/{dailyGoalItems.length} COMPLETED
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 10,
                  }}
                >
                  <strong>Today's completion</strong>
                  <strong style={{ color: '#6655df' }}>
                    {dailyGoalProgress}%
                  </strong>
                </div>

                <div className="target-progress" style={{ marginBottom: 20 }}>
                  <div style={{ width: `${dailyGoalProgress}%` }} />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: 12,
                  }}
                >
                  {dailyGoalItems.map((goal) => {
                    const checked = !!todaysGoalState[goal.id];

                    return (
                      <label
                        key={goal.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: 15,
                          border: '1px solid var(--border)',
                          borderRadius: 12,
                          background: checked
                            ? 'rgba(102, 85, 223, 0.08)'
                            : 'var(--surface)',
                          cursor: 'pointer',
                          opacity: checked ? 0.85 : 1,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDailyGoal(goal.id)}
                          style={{ width: 18, height: 18, flexShrink: 0 }}
                        />

                        <span style={{ fontSize: 25 }}>{goal.icon}</span>

                        <span style={{ flex: 1, minWidth: 0 }}>
                          <strong
                            style={{
                              display: 'block',
                              fontSize: 13,
                              textDecoration: checked ? 'line-through' : 'none',
                            }}
                          >
                            {goal.title}
                          </strong>
                          <small
                            style={{
                              display: 'block',
                              color: 'var(--muted)',
                              marginTop: 4,
                              fontSize: 11,
                            }}
                          >
                            {goal.subtitle}
                          </small>
                        </span>

                        <span
                          style={{
                            color: checked ? '#16a34a' : 'var(--muted)',
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          {checked ? '✓ Done' : 'Pending'}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {dailyGoalProgress === 100 && (
                  <div
                    style={{
                      marginTop: 18,
                      padding: 14,
                      borderRadius: 10,
                      background: 'rgba(22, 163, 74, 0.10)',
                      color: '#16a34a',
                      fontWeight: 700,
                      textAlign: 'center',
                    }}
                  >
                    🎉 Excellent! You completed all your daily goals!
                  </div>
                )}
              </section>
            )}

            {/* DAILY MOTIVATION */}

            {active === 'Dashboard' && (
              <DailyMotivation
                isDayComplete={todayIsComplete}
                completedGoals={todayCompletedGoals}
                totalGoals={dailyGoalItems.length}
              />
            )}

            <section className="date-toolbar">
              {isPlanner || isReports ? (
                <label>
                  <span>Select month</span>
                  <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                  />
                </label>
              ) : (
                <label>
                  <span>Select day</span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setTaskDate(e.target.value);
                      setTaskFilter(null);
                    }}
                  />
                </label>
              )}
              <span>
                {isPlanner || isReports
                  ? `${monthlyTasks.length} tasks this month`
                  : `${dailyTasks.length} tasks scheduled`}
              </span>
            </section>

            {/* TASK STATISTICS */}

            <section className="stats">
              <div className="stat-card">
                <span className="stat-icon">📋</span>
                <p>Total Tasks</p>
                <h2>{visibleTasks.length}</h2>
                <small>Tasks in this view</small>
              </div>

              <button
                type="button"
                className={`stat-card clickable ${
                  taskFilter === 'completed' ? 'active-stat' : ''
                }`}
                onClick={() =>
                  setTaskFilter(taskFilter === 'completed' ? null : 'completed')
                }
              >
                <span className="stat-icon">✅</span>
                <p>Completed</p>
                <h2>{completedTasks}</h2>
                <small>Click to view completed tasks</small>
              </button>

              <button
                type="button"
                className={`stat-card clickable ${
                  taskFilter === 'pending' ? 'active-stat' : ''
                }`}
                onClick={() =>
                  setTaskFilter(taskFilter === 'pending' ? null : 'pending')
                }
              >
                <span className="stat-icon">⏳</span>
                <p>Pending</p>
                <h2>{pendingTasks}</h2>
                <small>Click to view pending tasks</small>
              </button>

              <div className="stat-card">
                <span className="stat-icon">📈</span>
                <p>Progress</p>
                <h2>{taskProgress}%</h2>
                <div
                  style={{
                    height: 6,
                    background: 'var(--border)',
                    borderRadius: 20,
                    overflow: 'hidden',
                    margin: '10px 0',
                  }}
                >
                  <div
                    style={{
                      width: `${taskProgress}%`,
                      height: '100%',
                      background: '#6655df',
                      borderRadius: 20,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
                <small>Completion rate</small>
              </div>
            </section>

            {/* FILTERED TASK LIST */}

            {taskFilter && (
              <section className="panel" style={{ marginBottom: 20 }}>
                <div className="panel-heading">
                  <div>
                    <h3>
                      {taskFilter === 'completed'
                        ? '✅ Completed Tasks'
                        : '⏳ Pending Tasks'}
                    </h3>
                    <p>
                      {taskFilter === 'completed'
                        ? 'Tasks you have successfully finished.'
                        : 'Tasks that are still waiting to be completed.'}
                    </p>
                  </div>
                  <button
                    className="theme-btn"
                    onClick={() => setTaskFilter(null)}
                  >
                    ✕ Close
                  </button>
                </div>

                {filteredTasks.length === 0 ? (
                  <div className="empty">
                    <span>{taskFilter === 'completed' ? '🎯' : '🎉'}</span>
                    <h3>
                      {taskFilter === 'completed'
                        ? 'No completed tasks yet'
                        : 'No pending tasks'}
                    </h3>
                    <p>
                      {taskFilter === 'completed'
                        ? 'Complete a task and it will appear here.'
                        : 'Great work! Everything is completed.'}
                    </p>
                  </div>
                ) : (
                  <div className="task-list">
                    {filteredTasks.map((t) => (
                      <div
                        className={`task-row ${t.done ? 'is-done' : ''}`}
                        key={t.id}
                      >
                        <input
                          type="checkbox"
                          checked={t.done}
                          onChange={() => toggleTask(t.id)}
                        />
                        <div className="task-info">
                          <strong>{t.title}</strong>
                          <span>
                            {t.category} · {t.date}
                          </span>
                        </div>
                        <button
                          className="delete-btn"
                          onClick={() => deleteTask(t.id)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>
                      {isReports
                        ? 'Monthly Task Summary'
                        : isPlanner
                        ? 'Monthly Schedule'
                        : active === 'Dashboard'
                        ? "Today's Tasks"
                        : active}
                    </h3>
                    <p>Organize your work and complete your goals.</p>
                  </div>
                  <span className="task-count">
                    {visibleTasks.length} tasks
                  </span>
                </div>

                <form className="add-form" onSubmit={addTask}>
                  <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="What do you need to do?"
                    required
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories
                      .filter(
                        (c) =>
                          c.name !== 'AI Learning' && c.name !== 'IELTS Study'
                      )
                      .map((c) => (
                        <option key={c.name}>{c.name}</option>
                      ))}
                  </select>
                  <input
                    type="date"
                    value={taskDate}
                    onChange={(e) => setTaskDate(e.target.value)}
                    required
                  />
                  <button type="submit">+ Add Task</button>
                </form>

                <div className="task-list">
                  {visibleTasks.length === 0 ? (
                    <div className="empty">
                      <span>📝</span>
                      <h3>No tasks planned yet</h3>
                      <p>Add your first task above.</p>
                    </div>
                  ) : (
                    visibleTasks
                      .slice()
                      .sort((a, b) => a.date.localeCompare(b.date))
                      .map((t) => (
                        <div
                          className={`task-row ${t.done ? 'is-done' : ''}`}
                          key={t.id}
                        >
                          <input
                            type="checkbox"
                            checked={t.done}
                            onChange={() => toggleTask(t.id)}
                          />
                          <div className="task-info">
                            <strong>{t.title}</strong>
                            <span>
                              {t.category} · {t.date}
                            </span>
                          </div>
                          <button
                            className="delete-btn"
                            onClick={() => deleteTask(t.id)}
                          >
                            ×
                          </button>
                        </div>
                      ))
                  )}
                </div>
              </div>

              <div className="right-column">
                <div className="panel progress-panel">
                  <h3>Progress Overview</h3>
                  <p>Completion in the current view</p>
                  <div
                    className="progress-circle"
                    style={{ '--progress': `${taskProgress * 3.6}deg` }}
                  >
                    <div>
                      <strong>{taskProgress}%</strong>
                      <span>Completed</span>
                    </div>
                  </div>
                  <p className="progress-caption">
                    {completedTasks} of {visibleTasks.length} tasks completed
                  </p>
                </div>

                <div className="panel category-panel">
                  <h3>My Focus Areas</h3>
                  <p>Build consistency in every area.</p>
                  {categories.map((c) => {
                    const group = visibleTasks.filter(
                      (t) => t.category === c.name
                    );
                    const done = group.filter((t) => t.done).length;

                    return (
                      <div className="category-row" key={c.name}>
                        <div className="category-label">
                          <span>
                            {c.icon} {c.name}
                          </span>
                          <strong>
                            {done}/{group.length}
                          </strong>
                        </div>
                        <div className="bar">
                          <div
                            style={{
                              width: `${
                                group.length ? (done / group.length) * 100 : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* MONTHLY REPORTS */}

            {isReports && (
              <section className="panel report-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Monthly Reports – {selectedMonth}</h3>
                    <p>Separate progress reports for each area of your life.</p>
                  </div>
                </div>

                <div className="stats">
                  <div className="stat-card">
                    <span className="stat-icon">☑️</span>
                    <p>Personal & Daily Tasks</p>
                    <h2>
                      {monthlyTasks.filter((t) => t.done).length}/
                      {monthlyTasks.length}
                    </h2>
                    <small>
                      {monthlyTasks.length
                        ? Math.round(
                            (monthlyTasks.filter((t) => t.done).length /
                              monthlyTasks.length) *
                              100
                          )
                        : 0}
                      % completed
                    </small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">📚</span>
                    <p>IELTS Study</p>
                    <h2>
                      {formatMinutes(
                        monthSessions.reduce(
                          (a, s) => a + Number(s.duration),
                          0
                        )
                      )}
                    </h2>
                    <small>{monthSessions.length} practice sessions</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">🤖</span>
                    <p>AI Learning</p>
                    <h2>
                      {formatMinutes(
                        monthAi.reduce((a, s) => a + Number(s.duration), 0)
                      )}
                    </h2>
                    <small>
                      {monthAi.length} learning sessions · {roadmapProgress}%
                      roadmap overall
                    </small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">🎸</span>
                    <p>Guitar Learning</p>
                    <h2>
                      {(() => {
                        try {
                          const c =
                            JSON.parse(
                              localStorage.getItem('lifetrack-guitar-checks')
                            ) || {};
                          return Object.values(c).filter(Boolean).length;
                        } catch {
                          return 0;
                        }
                      })()}
                    </h2>
                    <small>Lessons completed overall</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">💪</span>
                    <p>Gym & Fitness</p>
                    <h2>
                      {(() => {
                        try {
                          const g =
                            JSON.parse(
                              localStorage.getItem('lifetrack-gym-2027')
                            ) || {};
                          return Object.entries(g).filter(
                            ([d, v]) =>
                              d.startsWith(selectedMonth) && v.status === 'done'
                          ).length;
                        } catch {
                          return 0;
                        }
                      })()}
                    </h2>
                    <small>Completed workout days this month</small>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">💻</span>
                    <p>Git & GitHub</p>
                    <h2>Learning</h2>
                    <small>
                      Use the Git & GitHub section to track your roadmap
                    </small>
                  </div>
                </div>

                <p>
                  <strong>Note:</strong> Guitar lesson count is the overall
                  total. IELTS, AI and gym figures are filtered to the selected
                  month where dated records are available.
                </p>
              </section>
            )}
          </>
        )}

        <footer>LifeTrack © 2026 · Your goals, your journey.</footer>
      </main>
    </div>
  );
}

export default App;
