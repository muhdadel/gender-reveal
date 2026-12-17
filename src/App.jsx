import { useEffect, useState } from 'react';
import { IdeaOne } from './ideas/IdeaOne';
import { Tally } from './tally/Tally';

function showingTally() {
  return window.location.hash === '#tally';
}

export default function App() {
  const [tally, setTally] = useState(showingTally);

  useEffect(() => {
    const sync = () => {
      setTally(showingTally());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    document.title = tally ? 'Guesses · A Little Surprise' : "You're Invited · A Little Surprise";
  }, [tally]);

  return tally ? <Tally /> : <IdeaOne />;
}
