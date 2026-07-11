"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  createRecord,
  deleteRecord,
  getRecords,
  getRecordsServerSnapshot,
  subscribeRecords,
  updateRecord,
} from "@/lib/storage";
import type { InternshipRecordInput } from "@/lib/types";

export function useRecords() {
  const records = useSyncExternalStore(
    subscribeRecords,
    getRecords,
    getRecordsServerSnapshot
  );

  const addRecord = useCallback((input: InternshipRecordInput) => {
    return createRecord(input);
  }, []);

  const editRecord = useCallback(
    (id: string, input: InternshipRecordInput) => {
      return updateRecord(id, input);
    },
    []
  );

  const removeRecord = useCallback((id: string) => {
    deleteRecord(id);
  }, []);

  const getById = useCallback(
    (id: string) => records.find((r) => r.id === id),
    [records]
  );

  return { records, addRecord, editRecord, removeRecord, getById };
}
