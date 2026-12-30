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

  const handleEnableNotifications = async () => {
    if (typeof window.OneSignal === 'undefined') {
      setNotifMsg('OneSignal aún está cargando o está bloqueado en este navegador.');
      return;
    }
    try {
      await window.OneSignal.Notifications.requestPermission();
      const granted = window.OneSignal.Notifications.permission;
      setNotifMsg(
        granted
          ? 'Notificaciones activadas correctamente en este dispositivo.'
          : 'Permiso de notificaciones no concedido.'
      );
    } catch {
      setNotifMsg('No se pudieron activar las notificaciones en este entorno.');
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
            Tus tareas completadas, tareas personalizadas, KPIs y notas se guardan en el dispositivo y se sincronizan con Supabase (usando cabecera <code>apikey</code> compatible con <code>sb_publishable</code>).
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
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--crimson-soft)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#fca5a5',
                fontSize: 12.5,
                marginBottom: 14,
              }}
            >
              <strong>Detalle:</strong> {syncError}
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
              Forzar actualización (v3.8)
            </button>
          </div>

          {importMsg && (
            <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--gold-bright)' }}>
              {importMsg}
            </div>
          )}
        </section>

        {/* OneSignal Push Notifications */}
        <section className="card">
          <div className="section-header">
            <h2 className="section-title">
              <Bell size={16} color="var(--gold-bright)" />
              Notificaciones Push (OneSignal)
            </h2>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            Activa recordatorios diarios en tu teléfono o navegador para mantener el ritmo del holding desde el 11 de enero de 2027.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={handleEnableNotifications}>
              <Bell size={14} />
              Activar notificaciones
            </button>
            {notifMsg && <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{notifMsg}</span>}
          </div>
        </section>
      </div>
    </div>
  );
}
