import { Motif } from '../components/Marks';

const IDEAS = [
  {
    id: 1,
    label: 'Idea One',
    title: 'The Veil',
    text: 'A cinematic first screen. One tap, and the whole invitation lifts away.',
  },
  {
    id: 2,
    label: 'Idea Two',
    title: 'The Story',
    text: 'Hold to begin, then swipe through the evening. Flip each detail yourself.',
  },
  {
    id: 3,
    label: 'Idea Three',
    title: 'The Pieces',
    text: 'Drag the seal open, then tap each piece into place on the card.',
  },
  {
    id: 4,
    label: 'Idea Four',
    title: 'Pop the Secret',
    text: 'Balloons wobble, dodge, and burst. Pop them and the evening falls out.',
  },
];

export function Chooser({ onPick }) {
  return (
    <main className="chooser">
      <Motif />
      <p className="eyebrow">Four invitations</p>
      <h1>Which way should we open the evening?</h1>
      <p className="lede chooser-lede">
        Same Saturday, same photograph, four different welcomes. Each one is meant to be opened on a phone.
      </p>
      <div className="chooser-grid">
        {IDEAS.map((idea) => (
          <button key={idea.id} type="button" className="chooser-card" onClick={() => onPick(idea.id)}>
            <span className="chooser-label">{idea.label}</span>
            <strong>{idea.title}</strong>
            <span>{idea.text}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
