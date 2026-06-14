import { CharacterViewer } from "@/components/canvas/CharacterViewer";
import { CharacterSpeechProvider } from "@/components/CharacterSpeechProvider";

export default function Home() {
  return (
    <CharacterSpeechProvider>
      <main className="flex flex-1 flex-col overflow-hidden">
        <CharacterViewer />
      </main>
    </CharacterSpeechProvider>
  );
}
