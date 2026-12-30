import { useRef, useState } from 'react';
import {
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Bell,
  Cloud,
  Download,
  Upload,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { AVAILABLE_GEMINI_MODELS } from '../hooks/useAureaState';
import type { SyncStatus } from '../types/aurea';

interface ConfiguracionProps {
  apiKey: string;
  apiModel: string;
  syncStatus: SyncStatus;
  syncError: string | null;
  lastSyncedAt: string | null;
  onApiKeyChange: (key: string) => void;
  onApiModelChange: (model: string) => void;
  onSyncNow: () => Promise<boolean>;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => boolean;
}

declare global {
  interface Window {
    OneSignal?: {
      Notifications: {
        permission: boolean;
        requestPermission: () => Promise<void>;
      };
    };
  }
}

export function Configuracion({
  apiKey,
  apiModel,
  syncStatus,
  syncError,
  lastSyncedAt,
  onApiKeyChange,
  onApiModelChange,
  onSyncNow,
  onExportBackup,
  onImportBackup,
}: ConfiguracionProps) {
  const [draftKey, setDraftKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [testState, setTestState] = useState<'idle' | 'testing' | 'ok' | 'error'>('idle');
  const [testMsg, setTestMsg] = useState('');
  const [importMsg, setImportMsg] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveKey = () => {
    onApiKeyChange(draftKey.trim());
    setTestState('idle');
    setTestMsg('API key guardada localmente en este navegador.');
  };

  const handleTestConnection = async () => {
    const key = draftKey.trim();
    if (!key) {
      setTestState('error');
      setTestMsg('Ingresa primero tu Gemini API key.');
      return;
    }
    onApiKeyChange(key);
    setTestState('testing');
    setTestMsg(`Verificando conexión con ${apiModel}...`);

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${apiModel}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': key,
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: 'Responde solo: OK' }] }],
          }),
        }
      );

      if (res.ok) {
        setTestState('ok');
        setTestMsg(`Conexión exitosa con ${apiModel}. Tu clave está activa.`);
      } else {
        const body = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
        setTestState('error');
        setTestMsg(body.error?.message || `Error HTTP ${res.status}`);
      }
    } catch {
      setTestState('error');
      setTestMsg('No se pudo conectar con generativelanguage.googleapis.com.');
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportBackup(text);
      setImportMsg(
        ok
          ? 'Respaldo restaurado correctamente (tareas, notas y KPIs).'
          : 'El archivo seleccionado no es un respaldo JSON válido de AUREA.'
      );
    } catch {
      setImportMsg('No se pudo leer el archivo seleccionado.');
    }
    e.target.value = '';
  };

  const getNotifPermission = (): NotificationPermission | 'unsupported' => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return window.Notification.permission;
  };

  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(
    getNotifPermission
  );

  const sendTestNotification = () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (window.Notification.permission !== 'granted') return;
    try {
      new window.Notification('AUREA Digital Office', {
        body: 'Las notificaciones están activas y funcionando correctamente.',
        icon: 'icon-192.png',
      });
      setNotifMsg('Notificación de prueba enviada.');
    } catch {
      setNotifMsg('Permiso activo. En iPhone PWA las notificaciones push se reciben vía OneSignal.');
    }
  };

  const handleEnableNotifications = async () => {
    setNotifMsg('Solicitando permiso de notificaciones...');

    // 1. Trigger OneSignal v16 via official deferred queue (never fails silently)
    try {
      const win = window as Window & {
        OneSignalDeferred?: Array<(os: { Notifications: { requestPermission: () => Promise<void> } }) => Promise<void> | void>;
      };
      win.OneSignalDeferred = win.OneSignalDeferred || [];
      win.OneSignalDeferred.push(async (OneSignal) => {
        try {
          await OneSignal.Notifications.requestPermission();
        } catch {
          // Ignore OneSignal domain mismatch in local previews
        }
      });
    } catch {
      // Ignore
    }

    // 2. Also invoke native Web Notifications API directly for immediate response
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifPerm('unsupported');
      setNotifMsg(
        'En iPhone debes abrir AUREA desde el ícono de la pantalla de inicio (iOS 16.4+) para activar notificaciones push.'
      );
      return;
    }

    try {
      const permission = await window.Notification.requestPermission();
      setNotifPerm(permission);
      if (permission === 'granted') {
        setNotifMsg('¡Notificaciones activadas correctamente!');
        try {
          new window.Notification('AUREA Digital Office', {
            body: 'Notificaciones activadas. Listo para el arranque del 11 Ene 2027.',
            icon: 'icon-192.png',
          });
        } catch {
          // iOS standalone may require ServiceWorkerRegistration.showNotification
        }
      } else if (permission === 'denied') {
        setNotifMsg(
          'Permiso bloqueado en el navegador. Actívalo manualmente en el candado de la barra de dirección o Ajustes del teléfono.'
        );
      } else {
        setNotifMsg('Solicitud cerrada sin respuesta. Toca de nuevo para permitirlas.');
      }
    } catch {
      setNotifMsg('No se pudo abrir el diálogo de notificaciones en este navegador.');
    }
  };

  return (
    <div style={{ maxWidth: 820 }}>
      <header className="page-header">
        <div>
          <h1 className="page-title">Configuración</h1>
          <p className="page-subtitle">
            Motor Gemini IA, privacidad de credenciales, sincronización en la nube y notificaciones.
          </p>
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Gemini API Key & Security */}
        <section className="card">
          <div className="section-header">
            <h2 className="section-title">
              <KeyRound size={16} color="var(--gold-bright)" />
              Google Gemini API Key
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                className={`tag ${
                  testState === 'ok'
                    ? 'tag-emerald'
                    : testState === 'error'
                      ? 'tag-red'
                      : apiKey.trim()
                        ? 'tag-gold'
                        : 'tag-muted'
                }`}
              >
                {testState === 'ok'
                  ? 'Verificada ✓'
                  : testState === 'error'
                    ? 'Error'
                    : apiKey.trim()
                      ? 'Guardada'
                      : 'Sin clave'}
              </span>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Obtener clave
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 10,
              background: 'var(--emerald-soft)',
              border: '1px solid rgba(16, 185, 129, 0.24)',
              fontSize: 12.5,
              color: '#a7f3d0',
              marginBottom: 14,
            }}
          >
            <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Protección activa:</strong> acepta el nuevo formato oficial de Google AI Studio (
              <code>AQ.</code>). Tu clave se guarda solo en <code>localStorage</code> y{' '}
              <strong>nunca se sube a Supabase</strong>.
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
            <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 0 }}>
              <input
                type={showKey ? 'text' : 'password'}
                className="input"
                style={{ paddingRight: 40, fontFamily: 'var(--font-mono)' }}
                placeholder="AQ.... (clave de Google AI Studio)"
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
              />
              <button
                type="button"
                className="icon-btn"
                style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)' }}
                onClick={() => setShowKey((p) => !p)}
                aria-label={showKey ? 'Ocultar clave' : 'Mostrar clave'}
              >
                {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleSaveKey}>
              Guardar
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={testState === 'testing'}
              onClick={handleTestConnection}
            >
              {testState === 'testing' ? 'Probando...' : 'Probar'}
            </button>
          </div>

          {testMsg && (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 7,
                fontSize: 12.5,
                color:
                  testState === 'ok'
                    ? '#6ee7b7'
                    : testState === 'error'
                      ? '#fca5a5'
                      : 'var(--text-secondary)',
              }}
            >
              {testState === 'ok' && <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 2 }} />}
              {testState === 'error' && <XCircle size={14} style={{ flexShrink: 0, marginTop: 2 }} />}
              <span>{testMsg}</span>
            </div>
          )}
        </section>

        {/* Model Selector (Gemini 3 series) */}
        <section className="card">
          <div className="section-header">
            <h2 className="section-title">Modelo de Inteligencia Artificial</h2>
            <span className="tag tag-gold">{apiModel}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {AVAILABLE_GEMINI_MODELS.map((m) => {
              const active = apiModel === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onApiModelChange(m.id)}
                  style={{
                    textAlign: 'left',
                    padding: '14px',
                    borderRadius: 12,
                    border: active ? '1.5px solid var(--gold)' : '1px solid var(--border-subtle)',
                    background: active ? 'var(--gold-soft)' : 'rgba(255,255,255,0.02)',
                    transition: 'border-color 0.15s ease, background 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 13.5 }}>{m.name}</span>
                    <span className={`tag ${active ? 'tag-gold' : 'tag-muted'}`}>{m.badge}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {m.description}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                    {m.id}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Cloud Sync & Backups */}
        <section className="card">
          <div className="section-header">
            <h2 className="section-title">
              <Cloud size={16} color="var(--gold-bright)" />
              Sincronización y Respaldo
            </h2>
            <span className={`tag ${syncStatus === 'synced' ? 'tag-emerald' : syncStatus === 'error' ? 'tag-red' : 'tag-muted'}`}>
              {syncStatus === 'synced'
                ? 'Sincronizado'
                : syncStatus === 'syncing'
                  ? 'Sincronizando...'
                  : syncStatus === 'error'
                    ? 'Error de red'
                    : 'Local'}
            </span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            Tus tareas, KPIs y notas siempre se guardan localmente en tu dispositivo al instante y se sincronizan en la nube con Supabase.
            {lastSyncedAt && (
              <>
                {' '}
                Última sincronización:{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {new Date(lastSyncedAt).toLocaleTimeString('es-ES')}
                </strong>
                .
              </>
            )}
          </p>

          {syncError && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: 'var(--crimson-soft)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#fca5a5',
                fontSize: 12.5,
                marginBottom: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div>
                <strong>Detalle:</strong> {syncError}
              </div>
              <div style={{ color: '#fecaca' }}>
                En el plan gratuito, Supabase pausa proyectos tras 7 días de inactividad (o algunos proveedores bloquean <code>supabase.co</code>). Revisa tu proyecto y pulsa <strong>Restore project</strong> si está pausado:
              </div>
              <div>
                <a
                  href="https://supabase.com/dashboard/project/rogdxrvsupqzgxfbkxsa"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Abrir proyecto en Supabase
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => onSyncNow()}>
              <RefreshCw size={14} className={syncStatus === 'syncing' ? 'spin' : ''} />
              Sincronizar ahora
            </button>
            <button type="button" className="btn btn-secondary" onClick={onExportBackup}>
              <Download size={14} />
              Descargar respaldo JSON
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              Importar respaldo JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={async () => {
                try {
                  if ('caches' in window) {
                    const keys = await caches.keys();
                    await Promise.all(keys.map((k) => caches.delete(k)));
                  }
                } catch {
                  // Ignore cache clear errors
                }
                const url = new URL(window.location.href);
                url.searchParams.set('v', String(Date.now()));
                window.location.replace(url.toString());
              }}
            >
              <RefreshCw size={14} />
              Forzar actualización (v4.0)
            </button>
          </div>

          {importMsg && (
            <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--gold-bright)' }}>
              {importMsg}
            </div>
          )}
        </section>

        {/* Notifications (Native Web + OneSignal) */}
        <section className="card">
          <div className="section-header">
            <h2 className="section-title">
              <Bell size={16} color="var(--gold-bright)" />
              Notificaciones (Navegador + OneSignal)
            </h2>
            <span
              className={`tag ${
                notifPerm === 'granted'
                  ? 'tag-emerald'
                  : notifPerm === 'denied'
                    ? 'tag-red'
                    : 'tag-muted'
              }`}
            >
              {notifPerm === 'granted'
                ? 'Activadas ✓'
                : notifPerm === 'denied'
                  ? 'Bloqueadas'
                  : notifPerm === 'unsupported'
                    ? 'Solo en PWA/Desktop'
                    : 'Pendiente'}
            </span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            Activa alertas en tu navegador o iPhone (desde la pantalla de inicio) para recibir recordatorios del holding desde el 11 de enero de 2027.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleEnableNotifications}>
              <Bell size={14} />
              {notifPerm === 'granted' ? 'Re-verificar permiso' : 'Activar notificaciones'}
            </button>
            {notifPerm === 'granted' && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={sendTestNotification}>
                Enviar prueba
              </button>
            )}
          </div>
          {notifMsg && (
            <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--gold-bright)' }}>{notifMsg}</div>
          )}
        </section>
      </div>
    </div>
  );
}
