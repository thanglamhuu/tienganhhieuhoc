import React from "react";
import TuVungSection from "./TuVungSection";
import { Word, UserProfile, VocabSection } from "../types";

interface VocabularySectionProps {
  user: UserProfile | null;
  courseId: string;
  lessonId: string;
  words: Word[];
  isCollapsed: boolean;
  onToggle: () => void;
  pinnedWordIds: Set<string>;
  onTogglePin: (word: Word, e: React.MouseEvent) => void;
  onViewDetail: (w: Word) => void;
  onRefresh: () => void;
  onAddScrambled: () => void;
  vocabularyTitle?: string;
  sectionId?: string;
  onAddAutoQuiz?: (type: "auto_en_vi" | "auto_vi_en", sectionId: string, sectionWords: Word[]) => void;
}

export default function VocabularySection({
  user,
  courseId,
  lessonId,
  words,
  isCollapsed,
  onToggle,
  pinnedWordIds,
  onTogglePin,
  onViewDetail,
  onRefresh,
  onAddScrambled,
  vocabularyTitle,
  sectionId = "default",
  onAddAutoQuiz,
}: VocabularySectionProps) {
  const section: VocabSection = {
    id: sectionId,
    title: vocabularyTitle || "Từ vựng",
  };

  return (
    <TuVungSection
      user={user}
      courseId={courseId}
      lessonId={lessonId}
      section={section}
      words={words}
      isCollapsed={isCollapsed}
      onToggle={onToggle}
      pinnedWordIds={pinnedWordIds}
      onTogglePin={onTogglePin}
      onViewDetail={onViewDetail}
      onRefresh={onRefresh}
      onAddScrambled={(_secId, _secWords) => {
        onAddScrambled();
      }}
      onAddAutoQuiz={(type, secId, secWords) => {
        if (onAddAutoQuiz) {
          onAddAutoQuiz(type, secId, secWords);
        }
      }}
    />
  );
}
