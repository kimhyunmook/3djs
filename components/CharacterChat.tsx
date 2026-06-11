"use client";

import { FormEvent, useState } from "react";
import { useCharacterSpeech } from "@/components/CharacterSpeechProvider";
import { getCharacterReply } from "@/lib/character/message";
import SubmitButton from "./common/buttons/SubmitButton";
import Input from "./common/inputs/Input";

/** 캐릭터에게 메시지를 보내는 입력 UI */
export function CharacterChat() {
  const [input, setInput] = useState("");
  const { showSpeech } = useCharacterSpeech();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = input.trim();
    if (!trimmed) return;

    showSpeech(getCharacterReply(trimmed));
    setInput("");
  };

  return (
    <section className="border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="flex align-center justify-center gap-2"
      >
        <Input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="캐릭터에게 말 걸기..."
        />
        <SubmitButton>전송</SubmitButton>
      </form>
    </section>
  );
}
