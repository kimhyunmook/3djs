"use client";

import { SPEECH_BUBBLE_DURATION_MS } from "@/lib/character/speech";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type SpeechShowOptions = {
  /** true이면 자동 대사 예약 타이머를 초기화합니다. */
  resetAutoSchedule?: boolean;
};

type CharacterSpeechContextValue = {
  /** 현재 말풍선에 표시 중인 대사 */
  speech: string | null;
  /** 캐릭터 말풍선에 대사를 표시합니다. */
  showSpeech: (text: string, options?: SpeechShowOptions) => void;
  /** 말풍선을 즉시 숨깁니다. */
  clearSpeech: () => void;
  /** 수동 말풍선 표시 시 자동 대사 타이머 초기화 리스너를 등록합니다. */
  registerAutoScheduleReset: (listener: () => void) => () => void;
};

const CharacterSpeechContext =
  createContext<CharacterSpeechContextValue | null>(null);

/** 캐릭터 말풍선 상태를 2D 입력 UI와 3D 씬이 공유합니다. */
export function CharacterSpeechProvider({ children }: { children: ReactNode }) {
  const [speech, setSpeech] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoScheduleResetListenersRef = useRef(new Set<() => void>());

  const clearSpeech = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSpeech(null);
  }, []);

  const registerAutoScheduleReset = useCallback((listener: () => void) => {
    autoScheduleResetListenersRef.current.add(listener);
    return () => {
      autoScheduleResetListenersRef.current.delete(listener);
    };
  }, []);

  const showSpeech = useCallback(
    (text: string, options?: SpeechShowOptions) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const resetAutoSchedule = options?.resetAutoSchedule ?? true;

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setSpeech(trimmed);
      timeoutRef.current = setTimeout(() => {
        setSpeech(null);
      }, SPEECH_BUBBLE_DURATION_MS);

      if (resetAutoSchedule) {
        autoScheduleResetListenersRef.current.forEach((listener) => listener());
      }
    },
    [],
  );

  return (
    <CharacterSpeechContext.Provider
      value={{ speech, showSpeech, clearSpeech, registerAutoScheduleReset }}
    >
      {children}
    </CharacterSpeechContext.Provider>
  );
}

/** 캐릭터 말풍선 Context를 사용합니다. */
export function useCharacterSpeech() {
  const context = useContext(CharacterSpeechContext);
  if (!context) {
    throw new Error(
      "useCharacterSpeech는 CharacterSpeechProvider 안에서 사용해야 합니다.",
    );
  }
  return context;
}
