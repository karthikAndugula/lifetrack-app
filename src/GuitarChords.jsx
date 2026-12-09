
import React from 'react';

const chords = [
  {
    name: 'C Major',
    fingers: [
      { string: 1, fret: 3, finger: 3 },
      { string: 2, fret: 2, finger: 2 },
      { string: 4, fret: 1, finger: 1 }
    ],
    open: [3, 5],
    muted: [0]
  },
  {
    name: 'G Major',
    fingers: [
      { string: 0, fret: 3, finger: 2 },
      { string: 1, fret: 2, finger: 1 },
      { string: 5, fret: 3, finger: 3 }
    ],
    open: [2, 3, 4],
    muted: []
  },
  {
    name: 'D Major',
    fingers: [
      { string: 2, fret: 2, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 5, fret: 2, finger: 2 }
    ],
    open: [3],
    muted: [0, 1]
  },
  {
    name: 'E Minor',
    fingers: [
      { string: 1, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 }
    ],
    open: [0, 3, 4, 5],
    muted: []
  },
  {
    name: 'A Minor',
    fingers: [
      { string: 1, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
      { string: 3, fret: 1, finger: 1 }
    ],
    open: [4, 5],
    muted: [0]
  },
  {
    name: 'E Major',
    fingers: [
      { string: 1, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
      { string: 3, fret: 1, finger: 1 }
    ],
    open: [0, 4, 5],
    muted: []
  }
];

function ChordDiagram({ chord }) {
  const x = index => 35 + index * 25;
  const y = fret => 42 + (fret - 0.5) * 28;

  return (
    <div className="chord-card">
      <h3>{chord.name}</h3>

      <svg viewBox="0 0 170 190" className="chord-svg">
        {Array.from({ length: 6 }, (_, i) => (
          <line
            key={`string-${i}`}
            x1={x(i)}
            y1="42"
            x2={x(i)}
            y2="154"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}

        {Array.from({ length: 5 }, (_, i) => (
          <line
            key={`fret-${i}`}
            x1="35"
            y1={42 + i * 28}
            x2="160"
            y2={42 + i * 28}
            stroke="currentColor"
            strokeWidth={i === 0 ? 5 : 1.5}
          />
        ))}

        {Array.from({ length: 6 }, (_, i) => {
          const isOpen = chord.open.includes(i);
          const isMuted = chord.muted.includes(i);

          return (
            <text
              key={`mark-${i}`}
              x={x(i)}
              y="25"
              textAnchor="middle"
              fontSize="16"
              fill="currentColor"
            >
              {isOpen ? 'O' : isMuted ? 'X' : ''}
            </text>
          );
        })}

        {chord.fingers.map((f, i) => (
          <g key={i}>
            <circle
              cx={x(f.string)}
              cy={y(f.fret)}
              r="10"
              fill="#2563eb"
            />
            <text
              x={x(f.string)}
              y={y(f.fret) + 4}
              fill="white"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
            >
              {f.finger}
            </text>
          </g>
        ))}

        {['E', 'A', 'D', 'G', 'B', 'e'].map((s, i) => (
          <text
            key={s + i}
            x={x(i)}
            y="177"
            textAnchor="middle"
            fontSize="11"
            fill="currentColor"
          >
            {s}
          </text>
        ))}
      </svg>

      <p className="chord-help">
        Blue numbers show which finger to use.
      </p>
    </div>
  );
}

export default function GuitarChords() {
  return (
    <section className="guitar-chords">
      <div className="chords-heading">
        <span>YOUR FIRST GUITAR CHORDS 🎸</span>
        <h2>Beginner Chord Library</h2>
        <p>Learn where to place your fingers on the fretboard.</p>
      </div>

      <div className="finger-guide">
        <h3>Finger Number Guide</h3>
        <div className="finger-list">
          <span><b>1</b> Index finger</span>
          <span><b>2</b> Middle finger</span>
          <span><b>3</b> Ring finger</span>
          <span><b>4</b> Little finger</span>
        </div>
      </div>

      <div className="chord-legend">
        <span><b>O</b> Play open string</span>
        <span><b>X</b> Do not play string</span>
        <span><b>●</b> Press this fret</span>
      </div>

      <div className="chord-grid">
        {chords.map(chord => (
          <ChordDiagram key={chord.name} chord={chord} />
        ))}
      </div>

      <div className="chord-tips">
        <h3>Practice Tips</h3>
        <ol>
          <li>Place your fingers just behind the metal fret.</li>
          <li>Press with your fingertips, not the flat part.</li>
          <li>Keep your fingers curved.</li>
          <li>Play each string separately to check the sound.</li>
          <li>Practice changing between two chords slowly.</li>
        </ol>
      </div>
    </section>
  );
}
