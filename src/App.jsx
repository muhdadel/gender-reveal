import { useEffect, useState } from 'react';
import { IdeaFour } from './ideas/IdeaFour';
import { IdeaOne } from './ideas/IdeaOne';
import { IdeaThree } from './ideas/IdeaThree';
import { IdeaTwo } from './ideas/IdeaTwo';
import { Chooser } from './studio/Chooser';

const TITLES = {
  0: 'Choose an idea · A Little Surprise',
  1: 'Idea One · The Veil',
  2: 'Idea Two · The Story',
  3: 'Idea Three · The Pieces',
  4: 'Idea Four · Pop the Secret',
};

function readIdea() {
  switch (window.location.hash) {
    case '#idea-1':
      return 1;
    case '#idea-2':
      return 2;
    case '#idea-3':
      return 3;
    case '#idea-4':
      return 4;
    default:
      return 0;
  }
}

export default function App() {
  const [idea, setIdea] = useState(readIdea);

  useEffect(() => {
    const sync = () => {
      setIdea(readIdea());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    document.title = TITLES[idea];
  }, [idea]);

  const openIdea = (next) => {
    window.location.hash = `idea-${next}`;
    setIdea(next);
    window.scrollTo(0, 0);
  };

  if (idea === 1) return <IdeaOne />;
  if (idea === 2) return <IdeaTwo />;
  if (idea === 3) return <IdeaThree />;
  if (idea === 4) return <IdeaFour />;
  return <Chooser onPick={openIdea} />;
}
