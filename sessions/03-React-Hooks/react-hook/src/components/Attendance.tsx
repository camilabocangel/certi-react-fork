import { useAttendance } from '../hooks/useAttendance';
import styles from './Attendance.module.css';

export function Attendance() {
  const { data, increment, decrement, reset, percentage } = useAttendance();

  return (
    <div className={styles.card}>
      <h2>Attendance</h2>
      <p>✅ Asistencias: {data.assists}</p>
      <p>❌ Inasistencias: {data.absences}</p>
      <p>📊 Porcentaje de asistencia: {percentage}%</p>

      <div className={styles.buttons}>
        <button onClick={increment}>Agregar asistencia</button>
        <button onClick={decrement}>Agregar inasistencia</button>
        <button onClick={reset}>Resetear</button>
      </div>
    </div>
  );
}
