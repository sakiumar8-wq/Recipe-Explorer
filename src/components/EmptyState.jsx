const EmptyState = ({ image, title, description }) => {
  return (
    <div className="mt-7 h-80 bg-main-background flex flex-col gap-5 justify-center items-center max-w-300 mx-auto px-6 py-10 rounded-xl border border-borders mb-6">
      <img src={image} alt="" className="w-64 mx-auto" />
      <div className="flex flex-col gap-2 items-center justify-center text-center">
        <h2 className="text-primary-accent font-serif text-3xl font-bold ">
          {title}
        </h2>
        <p className="text-descriptions font-medium">{description}</p>
      </div>
    </div>
  );
};

export default EmptyState;
