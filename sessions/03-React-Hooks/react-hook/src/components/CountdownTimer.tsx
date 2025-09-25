import { useCallback, useEffect, useMemo, useState } from 'react';

import styles from './CountdownTimer.module.css';

//puede ser type o interfaz, un tipo no esta casado con un objeto a diferencia de la interfaz
type CountdownTimerProps = { 
  initialSeconds?: number; //el ? indica que es opcional
  label?: string;
  onFinish?: () => void; //porque no se retorna nada es una funcion de tipo void
  autoRestart?: boolean;
};

let nombre:string;

const pad = (value: number) => value.toString().padStart(2, '0');

export function CountdownTimer({
  //pide el valor inicial, la etiqueta, la funcion onFinish y si se reinicia automaticamente
  initialSeconds = 1500,
  label = 'Pomodoro',
  onFinish,
  autoRestart = false,
}: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false); //estado que inidica si el contador esta o no corriendo

  useEffect(() => { //atento a algun cambio en isRunning o seconds
    if (!isRunning || seconds <= 0) {
      return; //si no esta corriendo o los segundos son 0, no hace nada
    }

    const interval = window.setInterval(() => {
      setSeconds(prev => (prev > 0 ? prev - 1 : 0)); //cada segundo se decrementa en 1 el contador hasta llegar a 0
    }, 1000);

    return () => {
      window.clearInterval(interval);//limpia el intervalo cuando el componente muere o no esta pintado en la pantalla
    };
  }, [isRunning, seconds]);

  useEffect(() => { //atento a algun cambio en seconds, isRunning, autoRestart, initialSeconds o onFinish
    if (seconds === 0 && isRunning) {
      setIsRunning(false);
      onFinish?.(); //si onFinish existe, la ejecuta, sino no hace nada
      if (autoRestart) { //si autoRestart es true, reinicia el contador y lo pone a correr
        setSeconds(initialSeconds);
        setIsRunning(true);
      }
    }
  }, [seconds, isRunning, autoRestart, initialSeconds, onFinish]);

  const formatted = useMemo(() => { //formatea los segundos a mm:ss
    const minutes = Math.floor(seconds / 60); 
    const remainder = seconds % 60;
    return `${pad(minutes)}:${pad(remainder)}`; //pad es una funcion que agrega un 0 a la izquierda si el numero es menor a 10
  }, [seconds]);

  const progress = useMemo(() => { //calcula el progreso del contador en porcentaje
    if (initialSeconds <= 0) {
      return 1;
    }

    return 1 - seconds / initialSeconds; //cada segundo que pasa, el progreso aumenta
  }, [seconds, initialSeconds]);

  const handleReset = useCallback(() => { //reinicia el contador y lo pone en pausa
    setIsRunning(false);
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  return (
    <div className={styles.card}> {/* contenedor del componente */}
      <div className={styles.header}>{/* cabecera del componente */}
        <h3 className={styles.title}>{label}</h3>
        <span className={styles.status}>{isRunning ? 'En curso' : 'En pausa'}</span> {/* muestra si el contador esta corriendo o en pausa */}
      </div>
      <div className={styles.time}>{formatted}</div>
      <div className={styles.progressTrack}>
        <div className={styles.progress} style={{ transform: `scaleX(${Math.min(progress, 1)})` }} />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => setIsRunning(prev => !prev)}> {/* cambia el estado de isRunning */}
          {isRunning ? 'Pausar' : 'Iniciar'}
        </button>
        <button type="button" onClick={handleReset}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}
