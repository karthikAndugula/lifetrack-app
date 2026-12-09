import { useEffect, useState } from 'react';
import './DailyMotivation.css';

const STORAGE_KEY = 'lifeTrackMotivationData';

const quotes = [
  'Small steps every day lead to big results.',
  'Discipline is choosing what you want most over what you want now.',
  'Your future is created by what you do today.',
  'Consistency is more important than perfection.',
  'Do something today that your future self will thank you for.',
  'Every day is another opportunity to improve.',
  'Dream big, start small, and keep going.',
  'Success is the sum of small efforts repeated every day.',
];

const badges = [
  { days: 7, name: 'One Week Warrior', icon: '🥉' },
  { days: 14, name: 'Two Week Champion', icon: '🥈' },
  { days: 30, name: 'Monthly Master', icon: '🥇' },
  { days: 100, name: 'Legend', icon: '🏆' },
];

const getDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

function calculateStreak(checkIns) {
  const dates = [...new Set(checkIns)].sort().reverse();

  if (!dates.length) return 0;

  const today = getDateKey();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getDateKey(yesterdayDate);

  if (dates[0] !== today && dates[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  let previousDate = new Date(`${dates[0]}T12:00:00`);

  for (let i = 1; i < dates.length; i++) {
    const currentDate = new Date(`${dates[i]}T12:00:00`);

    const difference = Math.round(
      (previousDate - currentDate) / 86400000
    );

    if (difference === 1) {
      streak++;
      previousDate = currentDate;
    } else {
      break;
    }
  }

  return streak;
}

function readMotivationData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return {
      checkIns: Array.isArray(saved?.checkIns)
        ? [...new Set(saved.checkIns)]
        : [],
      longestStreak: Number(saved?.longestStreak) || 0,
    };
  } catch {
    return {
      checkIns: [],
      longestStreak: 0,
    };
  }
}

export default function DailyMotivation({
  isDayComplete = false,
  completedGoals = 0,
  totalGoals = 0,
}) {
  const [motivationData, setMotivationData] = useState(readMotivationData);

  const { checkIns, longestStreak } = motivationData;

  const today = getDateKey();
  const completedToday = checkIns.includes(today);
  const currentStreak = calculateStreak(checkIns);

  const quoteIndex =
    Math.floor(new Date(`${today}T12:00:00`).getTime() / 86400000) %
    quotes.length;

  // Automatically check in when all daily goals are completed.
  useEffect(() => {
    if (!isDayComplete) return;

    setMotivationData((previous) => {
      if (previous.checkIns.includes(today)) {
        return previous;
      }

      return {
        ...previous,
        checkIns: [...previous.checkIns, today],
      };
    });
  }, [isDayComplete, today]);

  // Update the longest streak whenever the current streak increases.
  useEffect(() => {
    setMotivationData((previous) => {
      const updatedLongest = Math.max(
        previous.longestStreak,
        currentStreak
      );

      if (updatedLongest === previous.longestStreak) {
        return previous;
      }

      return {
        ...previous,
        longestStreak: updatedLongest,
      };
    });
  }, [currentStreak]);

  // Save streak information.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(motivationData)
    );
  }, [motivationData]);

  const unlockedBadges = badges.filter(
    (badge) => longestStreak >= badge.days
  );

  const nextBadge = badges.find(
    (badge) => longestStreak < badge.days
  );

  const daysRemaining = nextBadge
    ? Math.max(0, nextBadge.days - currentStreak)
    : 0;

  return (
    <section className="motivation-section">
      <div className="motivation-heading">
        <div>
          <span className="motivation-label">
            YOUR DAILY PROGRESS
          </span>

          <h2>Motivation & Streaks 🔥</h2>

          <p>Build consistency. One day at a time.</p>
        </div>

        <div className="motivation-date">
          {new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </div>
      </div>

      <div className="streak-grid">
        <div className="streak-card main-streak">
          <span className="streak-icon">🔥</span>
          <span className="streak-number">{currentStreak}</span>
          <span className="streak-title">Current Streak</span>
          <span className="streak-description">
            {currentStreak === 1 ? 'Day' : 'Days'} in a row
          </span>
        </div>

        <div className="streak-card">
          <span className="streak-icon">🏆</span>
          <span className="streak-number">{longestStreak}</span>
          <span className="streak-title">Longest Streak</span>
          <span className="streak-description">
            Personal record
          </span>
        </div>

        <div className="streak-card">
          <span className="streak-icon">✅</span>
          <span className="streak-number">{checkIns.length}</span>
          <span className="streak-title">Total Check-ins</span>
          <span className="streak-description">
            Days completed
          </span>
        </div>
      </div>

      <div className="daily-quote-card">
        <span className="quote-icon">💡</span>

        <div>
          <span className="quote-label">
            TODAY'S MOTIVATION
          </span>

          <h3>"{quotes[quoteIndex]}"</h3>
        </div>
      </div>

      <div className="daily-checkin-card">
        <div>
          <h3>Today's Check-in</h3>

          <p>
            {completedToday
              ? "Excellent work! Today's check-in is complete."
              : 'Complete all your Daily Goals to automatically check in.'}
          </p>

          {!completedToday && totalGoals > 0 && (
            <p>
              {completedGoals} of {totalGoals} daily goals completed.
            </p>
          )}
        </div>

        <div
          className={`checkin-button ${
            completedToday ? 'checked' : ''
          }`}
        >
          {completedToday
            ? '✓ Completed Today'
            : `${completedGoals}/${totalGoals} Goals`}
        </div>
      </div>

      <div className="badges-card">
        <div className="badges-heading">
          <div>
            <h3>Achievement Badges</h3>
            <p>Reach milestones and unlock rewards.</p>
          </div>

          <span>
            {unlockedBadges.length}/{badges.length} unlocked
          </span>
        </div>

        <div className="badges-grid">
          {badges.map((badge) => {
            const unlocked = longestStreak >= badge.days;

            return (
              <div
                className={`achievement-badge ${
                  unlocked ? 'unlocked' : 'locked'
                }`}
                key={badge.days}
              >
                <span className="badge-icon">
                  {unlocked ? badge.icon : '🔒'}
                </span>

                <strong>{badge.name}</strong>

                <small>{badge.days} day streak</small>

                <span className="badge-status">
                  {unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
            );
          })}
        </div>

        {nextBadge && (
          <p className="next-badge-message">
            {daysRemaining} more consecutive
            {daysRemaining === 1 ? ' day' : ' days'} to reach
            your next milestone: {nextBadge.name}.
          </p>
        )}

        {!nextBadge && (
          <p className="next-badge-message">
            Congratulations! You unlocked every badge! 🎉
          </p>
        )}
      </div>
    </section>
  );
}