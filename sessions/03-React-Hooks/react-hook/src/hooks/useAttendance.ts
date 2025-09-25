import { useEffect, useMemo, useState } from 'react';
import { save, getItem } from '../helpers/localStorageHelper';

const ATTENDANCE_KEY = 'attendanceData';

type AttendanceData = {
  assists: number;
  absences: number;
};

export function useAttendance() {
  const [data, setData] = useState<AttendanceData>({ assists: 0, absences: 0 });

  useEffect(() => {
    const stored = getItem(ATTENDANCE_KEY);
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    save(ATTENDANCE_KEY, JSON.stringify(data));
  }, [data]);

  const increment = () => setData(prev => ({ ...prev, assists: prev.assists + 1 }));
  const decrement = () => setData(prev => ({ ...prev, absences: prev.absences + 1 }));
  const reset = () => setData({ assists: 0, absences: 0 });

  const percentage = useMemo(() => {
    const total = data.assists + data.absences;
    if (total === 0) return 0;
    return Math.round((data.assists / total) * 100);
  }, [data]);

  return { data, increment, decrement, reset, percentage };
}
