import { STORAGE_KEYS } from "./constants";
import type {
  AppSettings,
  InternshipRecord,
  InternshipRecordInput,
} from "./types";

const DEFAULT_SETTINGS: AppSettings = { theme: "system" };
const EMPTY_RECORDS: InternshipRecord[] = [];

function isBrowser() {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function generateId(): string {
  if (isBrowser() && "randomUUID" in window.crypto) {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * localStorageをuseSyncExternalStoreで購読できるようにする最小限のストア。
 * getSnapshotは同一値の間は同じ参照を返す必要があるため、書き込み時のみキャッシュを更新する。
 */
function createStore<T>(key: string, fallback: T) {
  let cache: T | null = null;
  const listeners = new Set<() => void>();

  function getSnapshot(): T {
    if (cache === null) {
      cache = readJson<T>(key, fallback);
    }
    return cache;
  }

  function getServerSnapshot(): T {
    return fallback;
  }

  function set(value: T) {
    cache = value;
    if (isBrowser()) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    function onStorage(event: StorageEvent) {
      if (event.key === key) {
        cache = null;
        listener();
      }
    }
    if (isBrowser()) window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      if (isBrowser()) window.removeEventListener("storage", onStorage);
    };
  }

  return { getSnapshot, getServerSnapshot, set, subscribe };
}

const recordsStore = createStore<InternshipRecord[]>(
  STORAGE_KEYS.records,
  EMPTY_RECORDS
);
const settingsStore = createStore<AppSettings>(
  STORAGE_KEYS.settings,
  DEFAULT_SETTINGS
);

export const getRecords = recordsStore.getSnapshot;
export const getRecordsServerSnapshot = recordsStore.getServerSnapshot;
export const subscribeRecords = recordsStore.subscribe;

export function createRecord(
  input: InternshipRecordInput
): InternshipRecord {
  const now = new Date().toISOString();
  const record: InternshipRecord = {
    ...input,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  recordsStore.set([...getRecords(), record]);
  return record;
}

export function updateRecord(
  id: string,
  input: InternshipRecordInput
): InternshipRecord | undefined {
  const records = getRecords();
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return undefined;
  const updated: InternshipRecord = {
    ...records[index],
    ...input,
    id,
    updatedAt: new Date().toISOString(),
  };
  const next = [...records];
  next[index] = updated;
  recordsStore.set(next);
  return updated;
}

export function deleteRecord(id: string): void {
  recordsStore.set(getRecords().filter((record) => record.id !== id));
}

export const getSettings = settingsStore.getSnapshot;
export const getSettingsServerSnapshot = settingsStore.getServerSnapshot;
export const subscribeSettings = settingsStore.subscribe;

export function saveSettings(settings: AppSettings): void {
  settingsStore.set(settings);
}
