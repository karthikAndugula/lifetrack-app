import { useEffect, useState } from 'react';

const STORAGE_KEY = 'lifetrack-timetable-progress';

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function getTimetable(date) {
  const selected = new Date(date + 'T12:00:00');
  const year = selected.getFullYear();
  const month = selected.getMonth();

  // IELTS: January and February 2027.
  // AI: March 2027 onwards.
  const isIELTSPhase = year < 2027 || (year === 2027 && month <= 1);

  const mainSubject = isIELTSPhase ? 'IELTS' : 'AI';

  const morningStudy = isIELTSPhase
    ? {
        id: 'ielts-morning',
        time: '6:45–8:15 AM',
        title: 'IELTS Study – Main Session 📚',
        duration: '1 hour 30 min',
      }
    : {
        id: 'ai-morning',
        time: '6:45–8:15 AM',
        title: 'AI Learning – Main Session 🤖',
        duration: '1 hour 30 min',
      };

  const eveningStudy = isIELTSPhase
    ? {
        id: 'ielts-evening',
        time: '8:10–9:40 PM',
        title: 'IELTS Study – Practice Session 📚',
        duration: '1 hour 30 min',
      }
    : {
        id: 'ai-evening',
        time: '8:10–9:40 PM',
        title: 'AI Learning – Practice Session 🤖',
        duration: '1 hour 30 min',
      };

  return {
    mainSubject,
    phaseTitle: isIELTSPhase
      ? 'IELTS Priority – January to February'
      : 'AI Learning Priority – March onwards',

    sections: [
      {
        name: 'Morning',
        icon: '🌅',
        time: '5:45 AM – 9:00 AM',
        activities: [
          {
            id: 'wake',
            time: '5:45–6:00 AM',
            title: 'Wake up and freshen up',
            duration: '15 min',
          },
          {
            id: 'prayer',
            time: '6:00–6:15 AM',
            title: 'Prayer 🙏',
            duration: '15 min',
          },
          {
            id: 'bible',
            time: '6:15–6:45 AM',
            title: 'Bible Reading 📖',
            duration: '30 min',
          },
          morningStudy,
          {
            id: 'breakfast',
            time: '8:15–9:00 AM',
            title: 'Breakfast and get ready for office',
            duration: '45 min',
          },
        ],
      },
      {
        name: 'Office',
        icon: '💼',
        time: '9:00 AM – 5:40 PM',
        activities: [
          {
            id: 'office-one',
            time: '9:00 AM–1:00 PM',
            title: 'Office Work – Session 1',
            duration: '4 hours',
          },
          {
            id: 'lunch',
            time: '1:00–2:00 PM',
            title: 'Lunch Break',
            duration: '1 hour',
          },
          {
            id: 'office-two',
            time: '2:00–5:00 PM',
            title: 'Office Work – Session 2',
            duration: '3 hours',
          },
          {
            id: 'travel',
            time: '5:00–5:40 PM',
            title: 'Travel from office to home',
            duration: '40 min',
          },
        ],
      },
      {
        name: 'Evening',
        icon: '🌙',
        time: '5:40 PM – 11:00 PM',
        activities: [
          {
            id: 'gym-ready',
            time: '5:40–6:00 PM',
            title: 'Freshen up and get ready for gym',
            duration: '20 min',
          },
          {
            id: 'gym',
            time: '6:00–7:30 PM',
            title: 'Gym & Fitness 💪',
            duration: '1 hour 30 min',
            note: 'Gym Monday–Saturday; Sunday recovery.',
          },
          {
            id: 'dinner',
            time: '7:30–8:10 PM',
            title: 'Bath, refresh and dinner',
            duration: '40 min',
          },
          eveningStudy,
          {
            id: 'guitar',
            time: '9:40–10:10 PM',
            title: 'Guitar Learning 🎸',
            duration: '30 min',
          },
          {
            id: 'github',
            time: '10:10–10:40 PM',
            title: 'Git & GitHub Learning 💻',
            duration: '30 min',
          },
          {
            id: 'review',
            time: '10:40–11:00 PM',
            title: 'Personal Tasks and Daily Review',
            duration: '20 min',
          },
        ],
      },
    ],
  };
}

export default function DailyTimetable({ selectedDate }) {
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const date = selectedDate || new Date().toLocaleDateString('en-CA');

  const timetable = getTimetable(date);

  const allActivities = timetable.sections.flatMap(
    (section) => section.activities
  );

  const completed = allActivities.filter(
    (activity) => progress[date]?.[activity.id]
  ).length;

  const total = allActivities.length;
  const percentage = Math.round((completed / total) * 100);

  function toggleActivity(id) {
    setProgress((previous) => ({
      ...previous,
      [date]: {
        ...previous[date],
        [id]: !previous[date]?.[id],
      },
    }));
  }

  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString(
    'en-IN',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  );

  return (
    <section
      className="panel"
      style={{
        marginBottom: '24px',
        padding: '22px',
        borderRadius: '16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <span className="eyebrow">YOUR DAILY ROUTINE</span>

          <h2 style={{ margin: '6px 0' }}>My Daily Timetable 🗓️</h2>

          <p style={{ margin: 0, opacity: 0.7 }}>{formattedDate}</p>
        </div>

        <div
          style={{
            padding: '12px 18px',
            borderRadius: '12px',
            background: 'rgba(34, 160, 100, 0.10)',
            textAlign: 'center',
          }}
        >
          <strong style={{ fontSize: '24px' }}>{percentage}%</strong>

          <div style={{ fontSize: '12px' }}>Daily Progress</div>
        </div>
      </div>

      <div
        style={{
          padding: '14px',
          borderRadius: '12px',
          background: 'rgba(34, 160, 100, 0.10)',
          marginBottom: '18px',
        }}
      >
        <strong>
          {timetable.mainSubject === 'IELTS'
            ? '📚 IELTS Priority'
            : '🤖 AI Learning Priority'}
        </strong>

        <p style={{ margin: '5px 0 0', fontSize: '13px' }}>
          {timetable.phaseTitle}
        </p>

        <p style={{ margin: '5px 0 0', fontSize: '13px' }}>
          {timetable.mainSubject === 'IELTS'
            ? 'Focus on completing IELTS preparation and taking your exam by February.'
            : 'Focus on completing your AI Learning roadmap.'}
        </p>
      </div>

      <div
        style={{
          height: '10px',
          background: 'rgba(128,128,128,0.18)',
          borderRadius: '20px',
          overflow: 'hidden',
          marginBottom: '10px',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            background: '#22a06b',
            borderRadius: '20px',
            transition: 'width 0.25s ease',
          }}
        />
      </div>

      <p
        style={{
          margin: '0 0 22px',
          fontSize: '14px',
          opacity: 0.75,
        }}
      >
        {completed} of {total} activities completed · {total - completed}{' '}
        remaining
      </p>

      {timetable.sections.map((section) => {
        const sectionDone = section.activities.filter(
          (activity) => progress[date]?.[activity.id]
        ).length;

        return (
          <div key={section.name} style={{ marginBottom: '22px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '12px 14px',
                background: 'rgba(128,128,128,0.10)',
                borderRadius: '10px',
                marginBottom: '10px',
              }}
            >
              <div>
                <h3 style={{ margin: 0 }}>
                  {section.icon} {section.name}
                </h3>

                <small style={{ opacity: 0.7 }}>{section.time}</small>
              </div>

              <strong style={{ fontSize: '13px' }}>
                {sectionDone}/{section.activities.length} done
              </strong>
            </div>

            <div style={{ display: 'grid', gap: '8px' }}>
              {section.activities.map((activity) => {
                const done = !!progress[date]?.[activity.id];

                return (
                  <label
                    key={activity.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      border: '1px solid rgba(128,128,128,0.20)',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      opacity: done ? 0.65 : 1,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleActivity(activity.id)}
                      style={{
                        width: '18px',
                        height: '18px',
                        flexShrink: 0,
                        accentColor: '#22a06b',
                      }}
                    />

                    <span style={{ flex: 1, minWidth: 0 }}>
                      <strong
                        style={{
                          display: 'block',
                          textDecoration: done ? 'line-through' : 'none',
                        }}
                      >
                        {activity.title}
                      </strong>

                      <small style={{ opacity: 0.7 }}>
                        {activity.time}
                        {activity.note ? ` · ${activity.note}` : ''}
                      </small>
                    </span>

                    <span
                      style={{
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                        opacity: 0.7,
                      }}
                    >
                      {activity.duration}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}

      {percentage === 100 && (
        <div
          style={{
            padding: '15px',
            borderRadius: '10px',
            background: 'rgba(34,160,100,0.12)',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          🎉 Excellent! You completed your daily timetable!
        </div>
      )}
    </section>
  );
}
