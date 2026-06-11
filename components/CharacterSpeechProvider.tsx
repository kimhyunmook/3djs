"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type CharacterSpeechContextValue = {
  /** 현재 말풍선에 표시 중인 대사 */
  speech: string | null;
  /** 캐릭터 말풍선에 대사를 표시합니다. */
  showSpeech: (text: string) => void;
  /** 말풍선을 즉시 숨깁니다. */
  clearSpeech: () => void;
};

const CharacterSpeechContext =
  createContext<CharacterSpeechContextValue | null>(null);

/** 말풍선이 자동으로 사라지기까지의 시간(ms) */
const SPEECH_DURATION_MS = 4000;

/** 캐릭터 말풍선 상태를 2D 입력 UI와 3D 씬이 공유합니다. */
export function CharacterSpeechProvider({ children }: { children: ReactNode }) {
  const [speech, setSpeech] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSpeech = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSpeech(null);
  }, []);

  const showSpeech = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSpeech(trimmed);
    timeoutRef.current = setTimeout(() => {
      setSpeech(null);
    }, SPEECH_DURATION_MS);
  }, []);

  return (
    <CharacterSpeechContext.Provider
      value={{ speech, showSpeech, clearSpeech }}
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
