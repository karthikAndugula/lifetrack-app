import { useEffect, useMemo, useState } from 'react';
import './GymFitness.css';

const STORAGE_KEY = 'lifetrack-gym-2027';

const MONTHS = [
  {
    name: 'January',
    number: 1,
    focus: 'Foundation & correct form',
    note: 'Learn each movement with light, manageable weights.',
  },
  {
    name: 'February',
    number: 2,
    focus: 'Muscle-building basics',
    note: 'Build consistency and gradually work towards 2–3 quality sets.',
  },
  {
    name: 'March',
    number: 3,
    focus: 'Strength development',
    note: 'Improve control and add repetitions or a small amount of weight only when form is solid.',
  },
  {
    name: 'April',
    number: 4,
    focus: 'Upper-body development',
    note: 'Keep balanced chest, back and shoulder training; do not neglect legs.',
  },
  {
    name: 'May',
    number: 5,
    focus: 'Legs & core development',
    note: 'Practice controlled leg movements and steady core work.',
  },
  {
    name: 'June',
    number: 6,
    focus: 'Muscle growth',
    note: 'Keep a training log and aim for gradual, recoverable progress.',
  },
  {
    name: 'July',
    number: 7,
    focus: 'Strength & conditioning',
    note: 'Maintain good technique while building work capacity.',
  },
  {
    name: 'August',
    number: 8,
    focus: 'Transformation review',
    note: 'Review strength, measurements, recovery and consistency; set the next phase.',
  },
];

const WORKOUTS = [
  {
    title: 'Chest & Triceps',
    subtitle: 'Push A',
    icon: '🏋️',
    exercises: [
      ['Machine chest press', '2–3 sets × 8–12 reps'],
      ['Incline dumbbell press', '2 sets × 8–12 reps'],
      ['Cable or machine chest fly', '2 sets × 10–15 reps'],
      ['Triceps cable pushdown', '2 sets × 10–15 reps'],
      ['Overhead triceps extension', '2 sets × 10–12 reps'],
    ],
  },
  {
    title: 'Back & Biceps',
    subtitle: 'Pull A',
    icon: '💪',
    exercises: [
      ['Lat pulldown', '2–3 sets × 8–12 reps'],
      ['Seated cable row', '2 sets × 8–12 reps'],
      ['Chest-supported row', '2 sets × 10–12 reps'],
      ['Dumbbell biceps curl', '2 sets × 10–15 reps'],
      ['Hammer curl', '2 sets × 10–15 reps'],
    ],
  },
  {
    title: 'Legs & Abs',
    subtitle: 'Legs A',
    icon: '🦵',
    exercises: [
      ['Leg press or goblet squat', '2–3 sets × 10–12 reps'],
      ['Leg extension', '2 sets × 10–12 reps'],
      ['Seated or lying leg curl', '2 sets × 10–12 reps'],
      ['Standing calf raise', '2 sets × 12–15 reps'],
      ['Plank', '2 sets × 20–40 seconds'],
      ['Reverse crunch', '2 sets × 10–15 reps'],
    ],
  },
  {
    title: 'Chest, Shoulders & Triceps',
    subtitle: 'Push B',
    icon: '🏋️',
    exercises: [
      ['Incline machine or dumbbell press', '2–3 sets × 8–12 reps'],
      ['Machine chest press', '2 sets × 10–12 reps'],
      ['Dumbbell lateral raise', '2 sets × 12–15 reps'],
      ['Reverse pec-deck or rear-delt fly', '2 sets × 12–15 reps'],
      ['Cable triceps pushdown', '2 sets × 10–15 reps'],
    ],
  },
  {
    title: 'Back, Rear Shoulders & Biceps',
    subtitle: 'Pull B',
    icon: '💪',
    exercises: [
      ['Lat pulldown (different comfortable grip)', '2 sets × 8–12 reps'],
      ['One-arm cable or machine row', '2 sets × 10–12 reps'],
      ['Straight-arm pulldown', '2 sets × 10–15 reps'],
      ['Rear-delt fly', '2 sets × 12–15 reps'],
      ['Preacher or cable curl', '2 sets × 10–15 reps'],
    ],
  },
  {
    title: 'Legs, Abs & Cardio',
    subtitle: 'Legs B',
    icon: '🦵',
    exercises: [
      ['Goblet squat or leg press', '2 sets × 10–12 reps'],
      ['Light dumbbell Romanian deadlift', '2 sets × 8–10 reps'],
      ['Leg curl', '2 sets × 10–12 reps'],
      ['Calf raise', '2 sets × 12–15 reps'],
      ['Dead bug', '2 sets × 8–10 each side'],
      ['Easy treadmill walk or cycling', '10–20 minutes'],
    ],
  },
];

const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const pad = (value) => String(value).padStart(2, '0');

const dateKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

function makeMonthWeeks(monthNumber) {
  const year = 2027;
  const last = new Date(year, monthNumber, 0, 12);
  const weeks = new Map();

  for (let day = monthNumber === 1 ? 4 : 1; day <= last.getDate(); day += 1) {
    const date = new Date(year, monthNumber - 1, day, 12);
    const mondayOffset = (date.getDay() + 6) % 7;

    const monday = new Date(year, monthNumber - 1, day - mondayOffset, 12);

    const key = dateKey(monday);

    if (!weeks.has(key)) {
      weeks.set(key, []);
    }

    weeks.get(key).push(date);
  }

  return [...weeks.entries()].map(([start, dates], index) => ({
    id: `${monthNumber}-${index + 1}`,
    label: `Week ${index + 1}`,
    start,
    dates,
  }));
}

function getWorkoutIndex(date) {
  const day = (date.getDay() + 6) % 7;
  return day === 6 ? -1 : day;
}

export default function GymFitness() {
  const [saved, setSaved] = useState(readSaved);
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [monthOpen, setMonthOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  const month = MONTHS.find((item) => item.number === selectedMonth);

  const weeks = useMemo(() => makeMonthWeeks(selectedMonth), [selectedMonth]);

  const monthDates = useMemo(() => {
    const result = [];
    const total = new Date(2027, selectedMonth, 0).getDate();

    for (let day = selectedMonth === 1 ? 4 : 1; day <= total; day += 1) {
      result.push(new Date(2027, selectedMonth - 1, day, 12));
    }

    return result;
  }, [selectedMonth]);

  const getDayData = (date) =>
    saved[dateKey(date)] || {
      exercises: {},
      status: 'pending',
    };

  const updateDay = (date, updater) => {
    const key = dateKey(date);

    setSaved((previous) => {
      const current = previous[key] || {
        exercises: {},
        status: 'pending',
      };

      return {
        ...previous,
        [key]: updater(current),
      };
    });
  };

  const monthWorkoutDays = monthDates.filter(
    (date) => getWorkoutIndex(date) !== -1
  );

  const monthCompleted = monthWorkoutDays.filter(
    (date) => getDayData(date).status === 'done'
  ).length;

  const monthSkipped = monthWorkoutDays.filter(
    (date) => getDayData(date).status === 'skip'
  ).length;

  const monthPending = monthWorkoutDays.length - monthCompleted - monthSkipped;

  const monthExercisesDone = monthWorkoutDays.reduce(
    (sum, date) =>
      sum +
      Object.values(getDayData(date).exercises || {}).filter(Boolean).length,
    0
  );

  const monthExerciseTotal = monthWorkoutDays.reduce(
    (sum, date) => sum + WORKOUTS[getWorkoutIndex(date)].exercises.length,
    0
  );

  const workoutCompletionRate = monthWorkoutDays.length
    ? Math.round((monthCompleted / monthWorkoutDays.length) * 100)
    : 0;

  const exerciseCompletionRate = monthExerciseTotal
    ? Math.round((monthExercisesDone / monthExerciseTotal) * 100)
    : 0;

  const openMonth = (number) => {
    setSelectedMonth(number);
    setMonthOpen(true);
    setSelectedWeek(null);
    setSelectedDay(null);
  };

  const openWeek = (week) => {
    setSelectedWeek(week);
    setSelectedDay(null);
  };

  const formatRange = (dates) => {
    if (!dates.length) return '';

    const start = dates[0];
    const end = dates[dates.length - 1];

    const opts = {
      day: 'numeric',
      month: 'short',
    };

    return `${start.toLocaleDateString(
      'en-IN',
      opts
    )} – ${end.toLocaleDateString('en-IN', opts)}`;
  };

  return (
    <div className="gym-page">
      {!monthOpen && !selectedWeek && !selectedDay && (
        <>
          <section className="gym-hero">
            <div>
              <span className="gym-eyebrow">YOUR 2027 FITNESS JOURNEY</span>

              <h1>Gym Transformation 💪</h1>

              <p>
                Build strength, develop muscle and train your core consistently.
              </p>

              <div className="gym-hero-meta">
                <span>📅 4 January – 31 August 2027</span>
                <span>🏋️ 6 training days / week</span>
              </div>
            </div>

            <div className="gym-hero-art">💪</div>
          </section>

          <section className="gym-stats-grid">
            <div className="gym-stat">
              <span>Months</span>
              <strong>8</strong>
              <small>January to August</small>
            </div>

            <div className="gym-stat">
              <span>Workouts done this month</span>
              <strong>{monthCompleted}</strong>
              <small>Marked as done</small>
            </div>

            <div className="gym-stat">
              <span>Days skipped this month</span>
              <strong>{monthSkipped}</strong>
              <small>Marked as skipped</small>
            </div>

            <div className="gym-stat">
              <span>Exercise checkpoints</span>
              <strong>
                {monthExercisesDone}/{monthExerciseTotal}
              </strong>
              <small>Checked this month</small>
            </div>
          </section>

          <section className="gym-panel">
            <div className="gym-section-heading">
              <div>
                <h2>Choose a month</h2>
                <p>Open a month to view its weeks and dated workouts.</p>
              </div>

              <span className="gym-count">8 MONTHS</span>
            </div>

            <div className="gym-month-grid">
              {MONTHS.map((item) => {
                const days = [];
                const count = new Date(2027, item.number, 0).getDate();

                for (
                  let day = item.number === 1 ? 4 : 1;
                  day <= count;
                  day += 1
                ) {
                  days.push(new Date(2027, item.number - 1, day, 12));
                }

                const training = days.filter(
                  (date) => getWorkoutIndex(date) !== -1
                );

                const done = training.filter(
                  (date) => getDayData(date).status === 'done'
                ).length;

                return (
                  <button
                    className="gym-month-card"
                    key={item.number}
                    onClick={() => openMonth(item.number)}
                  >
                    <div className="gym-month-card-top">
                      <span className="gym-month-icon">
                        {
                          ['🌱', '💪', '📈', '🏋️', '🦵', '🔥', '⚡', '🏆'][
                            item.number - 1
                          ]
                        }
                      </span>

                      <span className="gym-month-number">
                        MONTH {pad(item.number)}
                      </span>
                    </div>

                    <h3>{item.name} 2027</h3>

                    <p>{item.focus}</p>

                    <div className="gym-mini-progress">
                      <span
                        style={{
                          width: `${
                            training.length ? (done / training.length) * 100 : 0
                          }%`,
                        }}
                      />
                    </div>

                    <small>
                      {done}/{training.length} workouts completed
                    </small>

                    <span className="gym-open-link">Open month →</span>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {monthOpen && !selectedWeek && !selectedDay && (
        <>
          <button className="gym-back" onClick={() => setMonthOpen(false)}>
            ← Back to all months
          </button>

          <section className="gym-detail-hero">
            <span className="gym-eyebrow">2027 TRANSFORMATION PLAN</span>

            <h1>{month.name} 2027</h1>

            <p>
              {month.focus} · {month.note}
            </p>
          </section>

          {/* GYM MONTHLY REPORT */}
          <section className="gym-panel">
            <div className="gym-section-heading">
              <div>
                <h2>📊 {month.name} Monthly Report</h2>
                <p>
                  Your workout performance and exercise progress for this month.
                </p>
              </div>

              <span className="gym-count">MONTH {pad(selectedMonth)}</span>
            </div>

            <div className="gym-stats-grid">
              <div className="gym-stat">
                <span>Workouts completed</span>
                <strong>{monthCompleted}</strong>
                <small>Marked as done</small>
              </div>

              <div className="gym-stat">
                <span>Days skipped</span>
                <strong>{monthSkipped}</strong>
                <small>Marked as skipped</small>
              </div>

              <div className="gym-stat">
                <span>Pending workouts</span>
                <strong>{monthPending}</strong>
                <small>Not marked done or skipped</small>
              </div>

              <div className="gym-stat">
                <span>Total training days</span>
                <strong>{monthWorkoutDays.length}</strong>
                <small>Monday to Saturday</small>
              </div>
            </div>

            <div className="gym-day-progress">
              <div className="gym-progress-label">
                <strong>Workout completion</strong>
                <span>
                  {monthCompleted}/{monthWorkoutDays.length} days ·{' '}
                  {workoutCompletionRate}%
                </span>
              </div>

              <div className="gym-progress-track">
                <span
                  style={{
                    width: `${workoutCompletionRate}%`,
                  }}
                />
              </div>
            </div>

            <div className="gym-day-progress">
              <div className="gym-progress-label">
                <strong>Exercise completion</strong>
                <span>
                  {monthExercisesDone}/{monthExerciseTotal} exercises ·{' '}
                  {exerciseCompletionRate}%
                </span>
              </div>

              <div className="gym-progress-track">
                <span
                  style={{
                    width: `${exerciseCompletionRate}%`,
                  }}
                />
              </div>
            </div>

            <div className="gym-section-heading" style={{ marginTop: '24px' }}>
              <div>
                <h2>Monthly performance summary</h2>
                <p>Your exercise checklist progress for {month.name}.</p>
              </div>
            </div>

            <div className="gym-stats-grid">
              <div className="gym-stat">
                <span>Exercises completed</span>
                <strong>{monthExercisesDone}</strong>
                <small>Checkboxes ticked</small>
              </div>

              <div className="gym-stat">
                <span>Total exercises planned</span>
                <strong>{monthExerciseTotal}</strong>
                <small>Across all training days</small>
              </div>

              <div className="gym-stat">
                <span>Exercises remaining</span>
                <strong>
                  {Math.max(0, monthExerciseTotal - monthExercisesDone)}
                </strong>
                <small>Not checked yet</small>
              </div>

              <div className="gym-stat">
                <span>Exercise completion</span>
                <strong>{exerciseCompletionRate}%</strong>
                <small>Monthly progress</small>
              </div>
            </div>

            <p className="gym-safety-note">
              Your report updates automatically whenever you tick an exercise,
              mark a workout as done, or mark a day as skipped. Your progress is
              saved in this browser.
            </p>
          </section>

          <section className="gym-panel">
            <div className="gym-section-heading">
              <div>
                <h2>{month.name} weekly plan</h2>
                <p>
                  Choose a week to open its dated daily workouts and exercise
                  checklists.
                </p>
              </div>

              <span className="gym-count">{weeks.length} WEEKS</span>
            </div>

            <div className="gym-day-list">
              {weeks.map((weekItem) => {
                const trainingDays = weekItem.dates.filter(
                  (date) => getWorkoutIndex(date) !== -1
                );

                const doneDays = trainingDays.filter(
                  (date) => getDayData(date).status === 'done'
                ).length;

                const skippedDays = trainingDays.filter(
                  (date) => getDayData(date).status === 'skip'
                ).length;

                return (
                  <button
                    className="gym-day-card"
                    key={weekItem.id}
                    onClick={() => openWeek(weekItem)}
                  >
                    <span className="gym-day-date">
                      <strong>{weekItem.label.replace('Week ', '')}</strong>
                      <small>WEEK</small>
                    </span>

                    <span className="gym-day-info">
                      <strong>
                        {weekItem.label} · {formatRange(weekItem.dates)}
                      </strong>

                      <small>
                        {trainingDays.length} training days · {doneDays} done ·{' '}
                        {skippedDays} skipped
                      </small>
                    </span>

                    <span className="gym-chevron">›</span>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {selectedWeek && !selectedDay && (
        <>
          <button className="gym-back" onClick={() => setSelectedWeek(null)}>
            ← Back to {month.name}
          </button>

          <section className="gym-detail-hero">
            <span className="gym-eyebrow">{month.name.toUpperCase()} 2027</span>

            <h1>{selectedWeek.label}</h1>

            <p>
              {formatRange(selectedWeek.dates)} · {month.focus}
            </p>
          </section>

          <section className="gym-panel">
            <div className="gym-section-heading">
              <div>
                <h2>Weekly workout schedule</h2>
                <p>Open a day to see its individual exercise checkboxes.</p>
              </div>

              <span className="gym-count">6 TRAINING DAYS</span>
            </div>

            <div className="gym-day-list">
              {selectedWeek.dates.map((date) => {
                const index = getWorkoutIndex(date);
                const data = getDayData(date);

                const exerciseCount =
                  index === -1 ? 0 : WORKOUTS[index].exercises.length;

                const checked = Object.values(data.exercises || {}).filter(
                  Boolean
                ).length;

                return (
                  <button
                    className="gym-day-card"
                    key={dateKey(date)}
                    onClick={() => setSelectedDay(date)}
                  >
                    <span className="gym-day-date">
                      <strong>{date.getDate()}</strong>
                      <small>
                        {date.toLocaleDateString('en-IN', {
                          month: 'short',
                        })}
                      </small>
                    </span>

                    <span className="gym-day-info">
                      <strong>
                        {DAY_NAMES[(date.getDay() + 6) % 7]} ·{' '}
                        {index === -1
                          ? 'Rest & Recovery'
                          : WORKOUTS[index].title}
                      </strong>

                      <small>
                        {index === -1
                          ? 'Recovery day'
                          : `${checked}/${exerciseCount} exercises completed`}
                      </small>
                    </span>

                    <span className={`gym-status ${data.status}`}>
                      {data.status === 'done'
                        ? 'Done'
                        : data.status === 'skip'
                        ? 'Skipped'
                        : 'Pending'}
                    </span>

                    <span className="gym-chevron">›</span>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {selectedDay && (
        <>
          <button className="gym-back" onClick={() => setSelectedDay(null)}>
            ← Back to {selectedWeek.label}
          </button>

          {(() => {
            const index = getWorkoutIndex(selectedDay);
            const data = getDayData(selectedDay);
            const workout = index === -1 ? null : WORKOUTS[index];

            const checked = workout
              ? workout.exercises.filter((_, i) => data.exercises?.[i]).length
              : 0;

            return (
              <>
                <section className="gym-detail-hero">
                  <span className="gym-eyebrow">
                    {month.name.toUpperCase()} ·{' '}
                    {selectedWeek.label.toUpperCase()}
                  </span>

                  <h1>
                    {DAY_NAMES[(selectedDay.getDay() + 6) % 7]} ·{' '}
                    {selectedDay.getDate()}{' '}
                    {selectedDay.toLocaleDateString('en-IN', { month: 'long' })}
                  </h1>

                  <p>
                    {workout
                      ? `${workout.subtitle} · ${workout.title}`
                      : 'Rest, recover and prepare for your next training day.'}
                  </p>
                </section>

                <section className="gym-panel">
                  {workout ? (
                    <>
                      <div className="gym-section-heading">
                        <div>
                          <h2>{workout.icon} Today's exercises</h2>
                          <p>
                            Tick each exercise when you finish it. Use a
                            comfortable weight and controlled form.
                          </p>
                        </div>

                        <span className="gym-count">
                          {checked}/{workout.exercises.length} DONE
                        </span>
                      </div>

                      <div className="gym-exercise-list">
                        {workout.exercises.map(([name, prescription], i) => (
                          <label
                            className={`gym-exercise-row ${
                              data.exercises?.[i] ? 'checked' : ''
                            }`}
                            key={`${name}-${i}`}
                          >
                            <input
                              type="checkbox"
                              checked={!!data.exercises?.[i]}
                              onChange={(event) =>
                                updateDay(selectedDay, (current) => ({
                                  ...current,
                                  exercises: {
                                    ...(current.exercises || {}),
                                    [i]: event.target.checked,
                                  },
                                }))
                              }
                            />

                            <span className="gym-exercise-number">
                              {pad(i + 1)}
                            </span>

                            <span className="gym-exercise-info">
                              <strong>{name}</strong>
                              <small>{prescription}</small>
                            </span>

                            <span className="gym-exercise-tick">
                              {data.exercises?.[i] ? '✓' : ''}
                            </span>
                          </label>
                        ))}
                      </div>

                      <div className="gym-day-progress">
                        <div className="gym-progress-label">
                          <strong>Exercise progress</strong>
                          <span>
                            {checked} of {workout.exercises.length} completed
                          </span>
                        </div>

                        <div className="gym-progress-track">
                          <span
                            style={{
                              width: `${
                                (checked / workout.exercises.length) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="gym-rest-card">
                      <span>🌿</span>
                      <h2>Rest & Recovery</h2>
                      <p>
                        No weight training today. Gentle walking, easy mobility,
                        hydration and sleep can support recovery.
                      </p>
                    </div>
                  )}

                  <div className="gym-day-status-box">
                    <div>
                      <strong>How did today go?</strong>
                      <small>
                        Mark the whole day separately from the exercise
                        checkboxes.
                      </small>
                    </div>

                    <div className="gym-status-actions">
                      <button
                        className={`gym-action-done ${
                          data.status === 'done' ? 'active' : ''
                        }`}
                        onClick={() =>
                          updateDay(selectedDay, (current) => ({
                            ...current,
                            status:
                              current.status === 'done' ? 'pending' : 'done',
                          }))
                        }
                      >
                        ✓ Done
                      </button>

                      <button
                        className={`gym-action-skip ${
                          data.status === 'skip' ? 'active' : ''
                        }`}
                        onClick={() =>
                          updateDay(selectedDay, (current) => ({
                            ...current,
                            status:
                              current.status === 'skip' ? 'pending' : 'skip',
                          }))
                        }
                      >
                        ↷ Skip
                      </button>
                    </div>
                  </div>

                  <p className="gym-safety-note">
                    Begin with light weights and 5–10 minutes of warm-up. Rest
                    between sets. Stop if you feel sharp pain, and ask a
                    qualified trainer to check your technique. If you miss a
                    day, don't double the next workout to catch up.
                  </p>
                </section>
              </>
            );
          })()}
        </>
      )}

      {!monthOpen && !selectedWeek && !selectedDay && (
        <section className="gym-panel gym-month-detail">
          <div className="gym-section-heading">
            <div>
              <h2>Monthly focus</h2>
              <p>Choose a month to see its focus and weekly calendar.</p>
            </div>
          </div>

          <div className="gym-focus-grid">
            {MONTHS.map((item) => (
              <button
                key={item.number}
                className={`gym-focus-item ${
                  selectedMonth === item.number ? 'active' : ''
                }`}
                onClick={() => openMonth(item.number)}
              >
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedWeek && !selectedDay && (
        <section className="gym-week-summary">
          <strong>{month.name} weekly checklist</strong>
          <span>
            {
              selectedWeek.dates.filter(
                (date) =>
                  getWorkoutIndex(date) !== -1 &&
                  getDayData(date).status === 'done'
              ).length
            }{' '}
            workout days marked done · Sundays are recovery days.
          </span>
        </section>
      )}
    </div>
  );
}
