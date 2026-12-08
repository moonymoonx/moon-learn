import { impeccableModule } from '../modules/impeccable/manifest';
import { pstackModule } from '../modules/pstack/manifest';
import type { LearningModule } from './types';

export const LEARNING_MODULES: readonly LearningModule[] = [
  impeccableModule,
  pstackModule,
];

export const MODULES_BY_ID: Record<string, LearningModule> = Object.fromEntries(
  LEARNING_MODULES.map((mod) => [mod.id, mod]),
);

export function getModule(id: string): LearningModule {
  const mod = MODULES_BY_ID[id];
  if (!mod) {
    throw new Error(`Unknown learning module "${id}". Registered: ${LEARNING_MODULES.map((m) => m.id).join(', ')}`);
  }
  return mod;
}
