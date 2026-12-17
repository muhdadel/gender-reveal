import { useEffect, useState } from 'react';
import { loadGuesses } from '../guesses';

function label(guess) {
  return guess === 'girl' ? 'Team Girl' : 'Team Boy';
}

function asText(rows) {
  const girls = rows.filter((row) => row.guess === 'girl').length;
  const boys = rows.filter((row) => row.guess === 'boy').length;
  const lines = [
    `Everyone — ${rows.length}`,
    `Team Girl — ${girls}`,
    `Team Boy — ${boys}`,
    '',
    ...rows.map((row) => `${row.name} — ${label(row.guess)}`),
  ];
  return lines.join('\n');
}

export function Tally() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const refresh = () => {
    setError('');
    loadGuesses()
      .then((list) => {
        setRows([...list].sort((a, b) => String(a.at || '').localeCompare(String(b.at || ''))));
      })
      .catch(() => setError('The list could not be opened. Try again in a moment.'));
  };

  useEffect(() => {
    refresh();
  }, []);

  const girls = rows?.filter((row) => row.guess === 'girl').length ?? 0;
  const boys = rows?.filter((row) => row.guess === 'boy').length ?? 0;

  const copy = async () => {
    if (!rows) return;
    try {
      await navigator.clipboard.writeText(asText(rows));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="tally">
      <p className="eyebrow">Just for us</p>
      <h1>Who guessed</h1>
      <p className="lede">Names and sides, as people write them on the invitation.</p>

      <div className="tally-counts">
        <article>
          <strong>{rows ? rows.length : '—'}</strong>
          <span>Everyone</span>
        </article>
        <article>
          <strong>{rows ? girls : '—'}</strong>
          <span>Team Girl</span>
        </article>
        <article>
          <strong>{rows ? boys : '—'}</strong>
          <span>Team Boy</span>
        </article>
      </div>

      {error && <p className="guess-note">{error}</p>}

      <ol className="tally-list">
        {rows?.length === 0 && <li className="is-empty">No guesses yet.</li>}
        {rows?.map((row) => (
          <li key={row.id}>
            <span>{row.name}</span>
            <em className={row.guess}>{label(row.guess)}</em>
          </li>
        ))}
      </ol>

      <div className="tally-actions">
        <button type="button" className="btn" onClick={refresh}>
          Refresh
        </button>
        <button type="button" className="btn btn-light" onClick={copy} disabled={!rows}>
          {copied ? 'Copied' : 'Copy as text'}
        </button>
      </div>
      <a className="tally-back" href="./">
        The invitation
      </a>
    </main>
  );
}
