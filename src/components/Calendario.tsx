import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, ArrowUpRight, CalendarDays } from 'lucide-react';
import { EMPRESAS } from '../data/empresas';
import {
  CALENDAR_EVENTS_2027,
  MONTH_NAMES,
  TIMELINE_2027,
  WEEKDAY_NAMES,
} from '../data/calendar';
import { AUREA_START_DATE } from '../data/dates';
import type { CalendarEvent, ViewId } from '../types/aurea';

interface CalendarioProps {
  onNavigate: (view: ViewId) => void;
}

export function Calendario({ onNavigate }: CalendarioProps) {
  const today = new Date();
  const initialFocus = today < AUREA_START_DATE ? AUREA_START_DATE : today;

  const [month, setMonth] = useState(initialFocus.getMonth());
  const [year, setYear] = useState(initialFocus.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number>(initialFocus.getDate());

  const firstDayRaw = new Date(year, month, 1).getDay();
  const leadingEmpty = firstDayRaw === 0 ? 6 : firstDayRaw - 1; // Monday-first calendar
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventsForDay = (d: number): CalendarEvent[] =>
    CALENDAR_EVENTS_2027.filter((ev) => ev.day === d && ev.month === month && ev.year === year);

  const monthEvents = CALENDAR_EVENTS_2027.filter((ev) => ev.month === month && ev.year === year);
  const selectedEvents = eventsForDay(selectedDay);

  const goPrev = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
    setSelectedDay(1);
  };

  const goNext = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
    setSelectedDay(1);
  };

  const jumpTo = (m: number, d: number) => {
    setYear(2027);
    setMonth(m);
    setSelectedDay(d);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Calendario AUREA 2027</h1>
          <p className="page-subtitle">
            Arranque <strong style={{ color: 'var(--gold-bright)' }}>11 Ene 2027</strong> · Viaje Exploratorio Madrid <strong style={{ color: 'var(--gold-bright)' }}>15–24 Jun</strong> · Misión Cierre <strong style={{ color: 'var(--gold-bright)' }}>15–24 Dic</strong>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => jumpTo(0, 11)}>
            11 Ene · Arranque
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => jumpTo(1, 7)}>
            Feb · Cierres
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => jumpTo(5, 15)}>
            <MapPin size={13} />
            15 Jun · Exploratorio
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => jumpTo(11, 15)}>
            <MapPin size={13} />
            15 Dic · Cierre
          </button>
        </div>
      </header>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 16 }}>
        {EMPRESAS.map((emp) => (
          <div key={emp.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
            <span className="company-dot" style={{ backgroundColor: emp.color }} />
            <span>{emp.nombre}</span>
          </div>
        ))}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--gold-bright)', fontWeight: 600 }}>
          <MapPin size={12} />
          <span>Misión Madrid</span>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <button type="button" className="icon-btn" onClick={goPrev} aria-label="Mes anterior">
            <ChevronLeft size={18} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CalendarDays size={16} color="var(--gold-bright)" />
            <span style={{ fontSize: 15, fontWeight: 700 }}>
              {MONTH_NAMES[month]} {year}
            </span>
            <span className="tag tag-muted">{monthEvents.length} hitos</span>
          </div>
          <button type="button" className="icon-btn" onClick={goNext} aria-label="Mes siguiente">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="calendar-grid">
          {WEEKDAY_NAMES.map((wd) => (
            <div key={wd} className="cal-weekday">
              {wd}
            </div>
          ))}

          {Array.from({ length: leadingEmpty }).map((_, idx) => (
            <div key={`empty-${idx}`} className="cal-cell" style={{ opacity: 0.3 }} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const evs = eventsForDay(day);
            const isLaunch = year === 2027 && month === 0 && day === 11;
            const isSelected = day === selectedDay;

            return (
              <button
                key={day}
                type="button"
                className={`cal-cell interactive ${isSelected || isLaunch ? 'highlight' : ''}`}
                style={{
                  outline: isSelected ? '1.5px solid var(--gold)' : 'none',
                  outlineOffset: -1,
                }}
                onClick={() => setSelectedDay(day)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <span
                    className="cal-day-num"
                    style={{ color: isLaunch || isSelected ? 'var(--gold-bright)' : undefined }}
                  >
                    {day}
                  </span>
                  {isLaunch && (
                    <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--gold-bright)', textTransform: 'uppercase' }}>
                      Arranque
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%', marginTop: 2 }}>
                  {evs.map((ev) => (
                    <div
                      key={ev.id}
                      className="cal-event-chip"
                      style={{
                        backgroundColor: `${ev.color}20`,
                        color: ev.color,
                        borderLeftColor: ev.color,
                      }}
                      title={ev.title}
                    >
                      {ev.title}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Event Details */}
      {selectedEvents.length > 0 && (
        <div className="card" style={{ marginBottom: 22 }}>
          <div className="section-header" style={{ marginBottom: 12 }}>
            <h2 className="section-title">
              Hitos del {selectedDay} de {MONTH_NAMES[month]} {year}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {selectedEvents.map((ev) => {
              const linkedEmpresa = EMPRESAS.find((e) => e.id === ev.empresaId);
              return (
                <div
                  key={ev.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.025)',
                    borderLeft: `3px solid ${ev.color}`,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{ev.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                      {ev.description}
                    </div>
                  </div>
                  {linkedEmpresa && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onNavigate(linkedEmpresa.id)}
                    >
                      Ir a {linkedEmpresa.nombre}
                      <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Strategic 2027 Timeline */}
      <section className="card">
        <div className="section-header">
          <h2 className="section-title">Hoja de Ruta Estratégica 2027</h2>
          <span className="tag tag-gold">Inicio: 11 Ene 2027</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TIMELINE_2027.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                padding: '12px 14px',
                borderRadius: 10,
                background: item.isMadrid ? 'var(--gold-soft)' : 'rgba(255,255,255,0.025)',
                border: item.isMadrid ? '1px solid var(--gold-border)' : '1px solid var(--border-subtle)',
              }}
            >
              <span
                className="company-dot"
                style={{ backgroundColor: item.color, width: 10, height: 10, marginTop: 5 }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: item.color }}>
                    {item.period}
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 700 }}>{item.focus}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                  {item.detail}
                </div>
              </div>
              {item.isMadrid && <MapPin size={18} color="var(--gold-bright)" />}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
