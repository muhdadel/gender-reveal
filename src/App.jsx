import { useEffect } from 'react';
import { IdeaOne } from './ideas/IdeaOne';

export default function App() {
  useEffect(() => {
    document.title = "You're Invited · A Little Surprise";
  }, []);

  return <IdeaOne />;
}
