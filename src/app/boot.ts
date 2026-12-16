// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Imported FIRST by main.ts: applies a queued backup import / reset before any other module
// reads the stores (some, like the alerts store, read localStorage when they are loaded).
import { runPendingBootAction } from './backup';

export const bootNotice = runPendingBootAction();
