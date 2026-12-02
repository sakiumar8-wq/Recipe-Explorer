import { FaYoutube } from "react-icons/fa";

const RecipeVideo = ({ recipeVideo }) => {
  const youtubeUrl = recipeVideo?.strYoutube;

  let embedUrl = "";

  if (youtubeUrl) {
    try {
      const url = new URL(youtubeUrl);
      const id = url.searchParams.get("v");

      if (id) {
        embedUrl = `https://www.youtube.com/embed/${id}`;
      }
    } catch (error) {
      console.log("Invalid YouTube URL:", error);
    }
  }

  return (
    <div className="rounded-[20px] bg-cards-and-inputs py-4 border border-borders shadow-sm">
      <div className="flex gap-4 items-center px-4">
        <div className="inline-flex justify-center items-center h-10 w-10 rounded-full bg-primary-accent text-white">
          <FaYoutube className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-heading-text">
          Watch Recipe Video
        </h2>
        <span className=" flex-1 h-0.5 bg-primary-accent"></span>
      </div>
      {embedUrl ? (
        <iframe
          src={embedUrl}
          allowFullScreen
          title="watch youtube video"
          className=" mt-6  aspect-video px-1.5 rounded-xl "
        ></iframe>
      ) : (
        <p className="font-medium text-warm-accent mt-3 px-4">
          No video link found!
        </p>
      )}
      {recipeVideo?.strYoutube && (
        <p className="font-medium text-descriptions mt-3 px-4">
          Watch how this recipe is prepared.
        </p>
      )}
    </div>
  );
};

export default RecipeVideo;
