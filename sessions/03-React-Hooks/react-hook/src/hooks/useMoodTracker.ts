import { useEffect, useMemo, useState } from 'react';
import { save, getItem } from '../helpers/localStorageHelper';

const MOOD_KEY = 'moodHistory';

export function useMoodTracker() {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const stored = getItem(MOOD_KEY);
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    save(MOOD_KEY, JSON.stringify(history));
  }, [history]);

  const addMood = (mood: string) => {
    const newEntry = `${new Date().toLocaleDateString()} · ${mood}`;
    setHistory(prev => {
      const next = [...prev, newEntry];
      return next.slice(-7); // solo guardamos la última semana
    });
  };

  const averageMood = useMemo(() => {
    if (history.length === 0) return 'No hay datos suficientes';

    // mapeamos a un puntaje según el emoji
    const scores: Record<string, number> = {
      '😎': 5,
      '🔥': 4,
      '🤔': 3,
      '😌': 2,
      '😴': 1,
    };

    const values = history.map(item => {
      const emoji = item.split(' ')[1]; // ejemplo: "25/09/2025 · 😎 Energizado"
      return scores[emoji] ?? 0;
    });

    const avg = values.reduce((a, b) => a + b, 0) / values.length;

    if (avg >= 4.5) return 'Excelente ánimo 😎';
    if (avg >= 3.5) return 'Muy bien 🔥';
    if (avg >= 2.5) return 'Regular 🤔';
    if (avg >= 1.5) return 'Cansado 😌';
    return 'Muy bajo 😴';
  }, [history]);

  return { history, addMood, averageMood };
}
