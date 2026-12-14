import React from 'react';

/**
 * Transforms plain text or paragraphs into Bionic Reading format
 * Boldens the initial fixation point of each word to guide saccadic eye movements.
 */
export function renderBionicText(text: string): React.ReactNode {
  if (!text) return text;

  const words = text.split(/(\s+)/);

  return words.map((word, idx) => {
    if (/^\s+$/.test(word)) {
      return word;
    }

    const cleanWord = word.replace(/[^a-zA-Z0-9əƏıIöÖüÜğĞçÇşŞа-яА-ЯёЁ]/g, '');
    if (cleanWord.length <= 1) {
      return React.createElement('strong', { key: idx, className: 'font-bold text-[var(--text-primary)]' }, word);
    }

    const mid = Math.ceil(word.length * 0.45);
    const boldPart = word.slice(0, mid);
    const restPart = word.slice(mid);

    return React.createElement(
      'span',
      { key: idx },
      React.createElement('strong', { className: 'font-bold text-[var(--text-primary)]' }, boldPart),
      React.createElement('span', null, restPart)
    );
  });
}
