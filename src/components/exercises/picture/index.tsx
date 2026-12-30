import OpenAnswerExercise from "./OpenAnswerExercise";
import PictureChoiceExercise from "./PictureChoiceExercise";
import PictureColourExercise from "./PictureColourExercise";
import PictureLabelExercise from "./PictureLabelExercise";
import PictureMatchExercise from "./PictureMatchExercise";
import { PictureExerciseProps } from "./shared";

export { SectionMedia, isPictureType, pictureStats } from "./shared";

/** Chọn component theo quiz.type cho các dạng bài có tranh. */
export default function PictureExercise(props: PictureExerciseProps) {
  switch (props.quiz.type) {
    case "picture_match": return <PictureMatchExercise {...props} />;
    case "picture_choice": return <PictureChoiceExercise {...props} />;
    case "picture_colour": return <PictureColourExercise {...props} />;
    case "open_answer": return <OpenAnswerExercise {...props} />;
    default: return <PictureLabelExercise {...props} />;
  }
}
