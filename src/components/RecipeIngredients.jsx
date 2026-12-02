import { ChefHat, Dot } from "lucide-react";
import { LiaMortarPestleSolid } from "react-icons/lia";

const ingredients = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
const RecipeIngredients = ({ recipeDetails }) => {
  return (
    <div className="rounded-[20px] bg-cards-and-inputs p-6 border border-borders shadow-sm">
      <div className="flex gap-4 items-center ">
        <div className="inline-flex justify-center items-center h-10 w-10 rounded-full bg-primary-accent text-white">
          <LiaMortarPestleSolid className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-heading-text">Ingredients</h2>
        <span className=" flex-1 h-0.5 bg-primary-accent"></span>
      </div>
      <ul className="list-none mt-2">
        {ingredients
          .filter((ing) => recipeDetails?.[`strIngredient${ing}`])
          .map((ing) => (
            <li
              key={ing}
              className="text-descriptions  flex  items-center gap-2 font-medium "
            >
              <p>
                <Dot className="text-primary-accent" />
              </p>
              <p>{recipeDetails?.[`strMeasure${ing}`]}</p>
              <p>{recipeDetails?.[`strIngredient${ing}`]}</p>
            </li>
          ))}
      </ul>
    </div>
  );
};

const parseInstructions = (text) => {
  if (!text || !text.trim()) return [];

  // Normalize Windows and Mac line endings
  const normalizedText = text.replace(/\r\n?/g, "\n").trim();

  // Format 1: Step 1, Step 2, Step 3
  const stepPattern = /(?:^|\n)\s*step\s*\d+\s*[:.)-]?\s*/i;

  if (stepPattern.test(normalizedText)) {
    return normalizedText
      .split(/(?:^|\n)\s*step\s*\d+\s*[:.)-]?\s*/i)
      .map((step) => step.trim())
      .filter(Boolean);
  }

  // Format 2: Numbered instructions: 1. or 1)
  const numberedPattern = /^\s*\d+[.)]\s+/m;

  if (numberedPattern.test(normalizedText)) {
    return normalizedText
      .split(/(?:^|\n)\s*\d+[.)]\s+/)
      .map((step) => step.trim())
      .filter(Boolean);
  }

  // Format 3: Instructions separated by blank lines
  if (/\n\s*\n/.test(normalizedText)) {
    return normalizedText
      .split(/\n\s*\n+/)
      .map((step) => step.trim())
      .filter(Boolean);
  }

  // Format 4: Ordinary line breaks
  if (normalizedText.includes("\n")) {
    return normalizedText
      .split(/\n+/)
      .map((step) => step.trim())
      .filter(Boolean);
  }

  // Format 5: One continuous paragraph
  return [normalizedText];
};

export const RecipeInstructions = ({ recipeInstructions }) => {
  const steps = parseInstructions(recipeInstructions?.strInstructions);

  return (
    <div className="rounded-[20px] bg-cards-and-inputs p-6 border border-borders shadow-sm">
      <div className="flex gap-4 items-center">
        <div className="inline-flex justify-center items-center h-10 w-10 rounded-full bg-primary-accent text-white">
          <ChefHat className="w-7 h-7" />
        </div>

        <h2 className="text-xl font-bold text-heading-text">Instructions</h2>

        <span className="flex-1 h-0.5 bg-primary-accent"></span>
      </div>

      <ul className="list-none mt-6 flex flex-col gap-4">
        {steps.map((instruction, index) => (
          <li
            key={`${index}-${instruction}`}
            className="text-descriptions flex items-start gap-3 font-medium"
          >
            <span className="shrink-0 flex justify-center items-center h-10 w-10 rounded-full bg-primary-accent text-white">
              {index + 1}
            </span>

            <p className="leading-relaxed pt-2">{instruction}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeIngredients;
