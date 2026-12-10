import { useEffect, useMemo, useState } from 'react';
import './AILearning.css';
import aiRoadmap from './aiRoadmap.jsx';

const STORAGE_KEY = 'lifetrack-ai-checkpoints';

function readProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function AILearning() {
  const [checks, setChecks] = useState(readProgress);
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checks));
    } catch (error) {
      console.error('Unable to save AI learning progress:', error);
    }
  }, [checks]);

  const selectedModule = aiRoadmap.find(
    module => String(module.id) === String(selectedModuleId)
  );

  const totalLessons = useMemo(
    () => aiRoadmap.reduce(
      (total, module) => total + module.topics.length,
      0
    ),
    []
  );

  // Count only valid lessons in the current roadmap.
  const completedLessons = useMemo(
    () => aiRoadmap.reduce(
      (total, module) =>
        total +
        module.topics.filter(
          topic => checks[`${module.id}-${topic}`] === true
        ).length,
      0
    ),
    [checks]
  );

  const pendingLessons = totalLessons - completedLessons;

  const overallProgress = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

  const completedModules = aiRoadmap.filter(
    module =>
      module.topics.length > 0 &&
      module.topics.every(topic => checks[`${module.id}-${topic}`] === true)
  ).length;

  function getModuleProgress(module) {
    const completed = module.topics.filter(
      topic => checks[`${module.id}-${topic}`] === true
    ).length;

    const total = module.topics.length;

    return {
      completed,
      total,
      pending: total - completed,
      percent: total ? Math.round((completed / total) * 100) : 0,
      isComplete: total > 0 && completed === total
    };
  }

  function toggleTopic(moduleId, topic) {
    const key = `${moduleId}-${topic}`;

    setChecks(previous => ({
      ...previous,
      [key]: !previous[key]
    }));
  }

  function openModule(id) {
    setSelectedModuleId(id);
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goBack() {
    setSelectedModuleId(null);
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetProgress() {
    const confirmed = window.confirm(
      'Are you sure you want to reset all AI learning progress? This cannot be undone.'
    );

    if (confirmed) {
      setChecks({});
      setFilter('all');
    }
  }

  const filteredTopics = selectedModule
    ? selectedModule.topics.filter(topic => {
        const isCompleted = checks[`${selectedModule.id}-${topic}`] === true;

        if (filter === 'completed') return isCompleted;
        if (filter === 'pending') return !isCompleted;

        return true;
      })
    : [];

  return (
    <div className="ai-learning-page">

      {!selectedModule ? (
        <>
          <section className="ai-welcome">
            <div className="ai-welcome-content">
              <span className="ai-eyebrow">
                YOUR FUTURE STARTS WITH LEARNING
              </span>

              <h1>AI Learning Roadmap 🤖</h1>

              <p>
                Learn Artificial Intelligence step by step.
                Complete every lesson and track your progress.
              </p>
            </div>

            <div className="ai-welcome-icon">🚀</div>
          </section>

          <section className="ai-stats">
            <div className="ai-stat-card">
              <span className="ai-stat-icon">📚</span>
              <p>Total Modules</p>
              <h2>{aiRoadmap.length}</h2>
            </div>

            <div className="ai-stat-card">
              <span className="ai-stat-icon">✅</span>
              <p>Lessons Completed</p>
              <h2>{completedLessons}/{totalLessons}</h2>
            </div>

            <div className="ai-stat-card">
              <span className="ai-stat-icon">⏳</span>
              <p>Lessons Pending</p>
              <h2>{pendingLessons}</h2>
            </div>

            <div className="ai-stat-card">
              <span className="ai-stat-icon">📈</span>
              <p>Overall Progress</p>
              <h2>{overallProgress}%</h2>
            </div>
          </section>

          <section className="ai-panel">
            <div className="ai-panel-heading">
              <div>
                <h2>My AI Learning Roadmap</h2>
                <p>Choose a module to view and complete its lessons.</p>
              </div>

              <span className="ai-module-count">
                {aiRoadmap.length} MODULES
              </span>
            </div>

            <div className="ai-overall-progress">
              <div className="ai-progress-heading">
                <strong>Overall Learning Progress</strong>
                <strong>{overallProgress}%</strong>
              </div>

              <div
                className="ai-progress-track"
                role="progressbar"
                aria-label="Overall AI learning progress"
                aria-valuenow={overallProgress}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className="ai-progress-fill"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>

              <div className="ai-progress-summary">
                <span>{completedLessons} lessons completed</span>
                <span>{pendingLessons} remaining</span>
              </div>
            </div>

            <div className="ai-completion-summary">
              <div>
                <strong>{completedModules}</strong>
                <span>Modules completed</span>
              </div>

              <div>
                <strong>{aiRoadmap.length - completedModules}</strong>
                <span>Modules remaining</span>
              </div>

              <div>
                <strong>{totalLessons}</strong>
                <span>Total lessons</span>
              </div>
            </div>

            <div className="ai-module-grid">
              {aiRoadmap.map(module => {
                const progress = getModuleProgress(module);

                return (
                  <button
                    type="button"
                    className={`ai-module-card ${
                      progress.isComplete ? 'module-completed' : ''
                    }`}
                    key={module.id}
                    onClick={() => openModule(module.id)}
                  >
                    <div className="ai-module-top">
                      <span className="ai-module-icon">
                        {module.icon || '🤖'}
                      </span>

                      <span className="ai-step-number">
                        STEP {String(module.id).padStart(2, '0')}
                      </span>
                    </div>

                    <h3>{module.title}</h3>

                    <span className="ai-level">
                      {module.level || 'Learning Module'}
                    </span>

                    {progress.isComplete && (
                      <span className="ai-completed-badge">
                        ✓ Completed
                      </span>
                    )}

                    <div className="ai-module-progress-info">
                      <span>
                        {progress.completed}/{progress.total} lessons
                      </span>

                      <strong>{progress.percent}%</strong>
                    </div>

                    <div className="ai-progress-track">
                      <div
                        className="ai-progress-fill"
                        style={{ width: `${progress.percent}%` }}
                      />
                    </div>

                    <div className="ai-open-module">
                      Open Module <span>→</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="ai-reset-area">
              <button
                type="button"
                className="ai-reset-button"
                onClick={resetProgress}
              >
                ↻ Reset All AI Progress
              </button>
            </div>
          </section>
        </>
      ) : (
        <>
          <button
            type="button"
            className="ai-back-button"
            onClick={goBack}
          >
            ← Back to AI Roadmap
          </button>

          <section className="ai-module-hero">
            <span className="ai-module-hero-icon">
              {selectedModule.icon || '🤖'}
            </span>

            <div>
              <span className="ai-eyebrow">
                STEP {String(selectedModule.id).padStart(2, '0')}
                {' · '}
                {selectedModule.level || 'Learning Module'}
              </span>

              <h1>{selectedModule.title}</h1>

              <p>
                Complete each lesson and track your learning progress.
              </p>
            </div>
          </section>

          <section className="ai-panel">
            {(() => {
              const progress = getModuleProgress(selectedModule);

              return (
                <div className="ai-module-progress-panel">
                  <div className="ai-panel-heading">
                    <div>
                      <h2>Module Progress</h2>
                      <p>Keep going until you complete this module.</p>
                    </div>

                    <strong className="ai-big-percent">
                      {progress.percent}%
                    </strong>
                  </div>

                  <div
                    className="ai-progress-track"
                    role="progressbar"
                    aria-label="Module progress"
                    aria-valuenow={progress.percent}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="ai-progress-fill"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>

                  <div className="ai-progress-summary">
                    <span>{progress.completed} completed</span>
                    <span>{progress.pending} remaining</span>
                  </div>

                  {progress.isComplete && (
                    <div className="ai-module-success">
                      🎉 Congratulations! You completed this module!
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="ai-lessons-heading">
              <div>
                <h2>📖 Lessons & Subtopics</h2>
                <p>Tick each lesson after you finish studying it.</p>
              </div>
            </div>

            <div className="ai-filter-buttons">
              <button
                type="button"
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                All ({selectedModule.topics.length})
              </button>

              <button
                type="button"
                className={filter === 'pending' ? 'active' : ''}
                onClick={() => setFilter('pending')}
              >
                Pending ({getModuleProgress(selectedModule).pending})
              </button>

              <button
                type="button"
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => setFilter('completed')}
              >
                Completed ({getModuleProgress(selectedModule).completed})
              </button>
            </div>

            <div className="ai-lesson-list">
              {filteredTopics.length > 0 ? (
                filteredTopics.map(topic => {
                  const originalIndex = selectedModule.topics.indexOf(topic);

                  const checked = checks[
                    `${selectedModule.id}-${topic}`
                  ] === true;

                  return (
                    <label
                      className={`ai-lesson-row ${
                        checked ? 'completed' : ''
                      }`}
                      key={`${selectedModule.id}-${topic}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleTopic(selectedModule.id, topic)
                        }
                      />

                      <span className="ai-lesson-number">
                        {String(originalIndex + 1).padStart(2, '0')}
                      </span>

                      <span className="ai-lesson-name">
                        <small>LESSON {originalIndex + 1}</small>
                        <strong>{topic}</strong>
                      </span>

                      <span className="ai-lesson-status">
                        {checked ? '✓ Completed' : '○ Pending'}
                      </span>
                    </label>
                  );
                })
              ) : (
                <div className="ai-empty-state">
                  {filter === 'completed'
                    ? 'No completed lessons yet. Start learning!'
                    : 'Great! There are no pending lessons in this module.'}
                </div>
              )}
            </div>
          </section>

          <button
            type="button"
            className="ai-back-button ai-bottom-back"
            onClick={goBack}
          >
            ← Back to all modules
          </button>
        </>
      )}
    </div>
  );
}

export default AILearning;