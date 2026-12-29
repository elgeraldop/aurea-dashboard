import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const madridFormatter = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function MadridClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="madrid-clock" id="madrid-clock" title="Hora actual en Madrid (CET/CEST)">
      <Clock size={13} color="var(--gold-bright)" />
      <span className="madrid-clock-label">Madrid</span>
      <span className="madrid-clock-time">{madridFormatter.format(now)}</span>
    </div>
  );
}
