import { Utensils } from "lucide-react";
import CTA from "./CTA";

const CTABanner = () => {
  return (
    <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6 bg-main-background rounded-[20px] shadow-sm border border-borders overflow-hidden">
      <div className="flex flex-col justify-center gap-4 p-8 lg:p-10">
        <p className="text-nowrap text-sm  flex items-center gap-2 w-fit px-6 py-2.5 rounded-3xl bg-soft-sage-hover text-primary-accent font-bold">
          <Utensils size={18} />
          Good Food, Good Mood
        </p>

        <h2 className="font-Font text-4xl lg:text-5xl leading-tight text-primary-accent font-bold">
          Ready to create something{" "}
          <span className="text-warm-accent">delicious?</span>
        </h2>

        <p className="text-descriptions font-medium leading-relaxed">
          Explore our collection of easy and tasty recipes, and start cooking
          something amazing today.
        </p>

        <CTA text="Explore Recipes →" />
      </div>

      <div className="relative min-h-80 md:min-h-105 flex items-center justify-center p-6 overflow-hidden">
        <div className="absolute w-[85%] aspect-square bg-soft-sage-hover rounded-[40%_60%_65%_35%/45%_40%_60%_55%] rotate-12"></div>

        <img
          src="CTAimage.jpg"
          alt="Delicious creamy pasta with fresh basil"
          className="relative z-10 w-full h-75 md:h-95 object-cover rounded-[30px]"
        />
      </div>
    </div>
  );
};

export default CTABanner;
