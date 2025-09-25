import { useEffect, useMemo, useState } from 'react';
import { save } from '../helpers/localStorageHelper';
import styles from './SessionNotes.module.css';

type SessionNotesProps = {
  storageKey?: string;
};

export function SessionNotes({ storageKey = 'session-notes' }: SessionNotesProps) {
  //se crean tres estados: las notas, la ultima vez que se guardaron y si hay cambios sin guardar
  const [notes, setNotes] = useState<string>("");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isDirty, setIsDirty] = useState<boolean>(false);

  useEffect(() => { //verifica si alguien ya ha modificado algo en el localStorage
    if (!isDirty) { //si no hay cambios, no hace nada
      return;
    }

    const timeout = window.setTimeout(() => { //sino, espera 400ms y guarda las notas en el localStorage
      setLastSaved(new Date());
      setIsDirty(false);
    }, 400);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [isDirty, notes]);

  const helperText = useMemo(() => { //texto si es que es dirty
    if (isDirty) {
      return 'Guardando…';
    }

    if (lastSaved) {
      //guardar en el localStorage
      save('PRUEBA', 'VALOR');
      return `Guardado a las ${lastSaved.toLocaleTimeString()}`;
    }

    return 'Tus notas se guardan automáticamente en este navegador.';
  }, [isDirty, lastSaved]);

  

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h3>Notas rápidas</h3>
        <span>{helperText}</span>
      </header>
      <textarea
        value={notes}
        onChange={event => {
          setNotes(event.target.value);
          setIsDirty(true);
        }}
        placeholder="Escribe aprendizajes, blockers o acuerdos de la sesión…"
      />
    </section>
  );
}
