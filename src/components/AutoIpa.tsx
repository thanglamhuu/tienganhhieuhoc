import { useState, useEffect } from 'react';

export function useAutoIpa(english: string, initialIpa?: string) {
  const [fetchedIpa, setFetchedIpa] = useState<string>('');

  useEffect(() => {
    if (!initialIpa) {
      const fetchIpa = async () => {
        try {
          const wordToFetch = english.trim().split(' ')[0];
          const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(wordToFetch)}`);
          if (res.ok) {
            const data = await res.json();
            const phonetics = data[0]?.phonetics || [];
            const textPhonetic = phonetics.find((p: any) => p.text)?.text;
            setFetchedIpa(textPhonetic || data[0]?.phonetic || '');
          }
        } catch (error) {
          // fail silently
        }
      };
      // Reset before fetching
      setFetchedIpa('');
      fetchIpa();
    }
  }, [english, initialIpa]);

  return initialIpa || fetchedIpa;
}

interface AutoIpaProps {
  english: string;
  ipa?: string;
  className?: string;
}

export function AutoIpa({ english, ipa, className = "text-slate-400 font-mono text-sm" }: AutoIpaProps) {
  const displayIpa = useAutoIpa(english, ipa);

  if (!displayIpa) return null;

  return (
    <span className={className}>
      {displayIpa.replace(/\//g, '')}
    </span>
  );
}
