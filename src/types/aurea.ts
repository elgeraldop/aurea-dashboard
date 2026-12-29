export type EmpresaId =
  | 'ag'
  | 'mady'
  | 'glace'
  | 'latam'
  | 'conclart'
  | 'wopress'
  | 'ecom';

export type ViewId =
  | 'dashboard'
  | EmpresaId
  | 'kanban'
  | 'calendario'
  | 'agente'
  | 'generador'
  | 'config';

export interface TaskItem {
  id: string;
  text: string;
  notes?: string;
  urgent?: boolean;
  hoy?: boolean;
  completed?: boolean;
  guide?: string;
  empresaId: EmpresaId;
  faseId: string;
  dueDateLabel?: string;
  isCustom?: boolean;
}

export interface FaseItem {
  id: string;
  title: string;
  period: string;
  urgent?: boolean;
  madrid?: boolean;
  tasks: TaskItem[];
}

export interface GuideStep {
  num: number;
  text: string;
}

export interface GuideItem {
  id: string;
  title: string;
  steps: GuideStep[];
  note?: string;
}

export interface EmpresaKpi {
  label: string;
  value: string;
  description: string;
}

export interface EmpresaGoal {
  text: string;
}

export interface EmpresaTip {
  text: string;
}

export interface Empresa {
  id: EmpresaId;
  nombre: string;
  color: string;
  tag: string;
  tagline: string;
  capital: string;
  m3: string;
  m6: string;
  meta1?: string;
  kpis: EmpresaKpi[];
  goals: EmpresaGoal[];
  tips: EmpresaTip[];
  fases: FaseItem[];
  guides?: GuideItem[];
}

export interface HoldingKpi {
  id: string;
  label: string;
  current: string;
  target: string;
  targetNumeric?: number;
  unit?: string;
  color: string;
}

export interface GeneratorTemplate {
  id: string;
  label: string;
  icon: string;
  description: string;
  prompt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface CustomTask {
  id: string;
  empresaId: EmpresaId;
  faseId: string;
  text: string;
  notes: string;
  urgent: boolean;
  hoy: boolean;
  dueDateLabel: string;
  createdAt: number;
}

export interface AureaState {
  apiKey: string;
  apiModel: string;
  tasksCompleted: string[];
  kpiValues: Record<string, string>;
  notes: Record<string, string>;
  chatHistory: ChatMessage[];
  customTasks: CustomTask[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

export interface CalendarEvent {
  id: string;
  day: number;
  month: number; // 0-indexed (0 = Enero, 11 = Diciembre)
  year: number;
  title: string;
  description: string;
  color: string;
  empresaId: EmpresaId | 'madrid' | 'holding';
}
