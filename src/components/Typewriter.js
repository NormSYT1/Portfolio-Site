import React, { useEffect, useState } from 'react';

// Kelimeleri sırayla yazıp silen daktilo efekti.
function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    setI(0);
    setText('');
    setDeleting(false);
  }, [words]);

  useEffect(() => {
    if (reduced) return;
    const word = words[i % words.length];
    let delay = deleting ? 40 : 90;
    if (!deleting && text === word) delay = 1600;
    if (deleting && text === '') delay = 300;

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setI((n) => n + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i, words, reduced]);

  if (reduced) return <span className="typewriter">{words[0]}</span>;
  return (
    <span className="typewriter" aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

export default Typewriter;
