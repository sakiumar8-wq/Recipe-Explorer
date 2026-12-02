import { LuRefreshCw } from "react-icons/lu";

const ErrorState = ({ errorType, message, icon, onRetry }) => {
  return (
    <div className="mt-7 h-130 bg-main-background flex flex-col gap-10 justify-center items-center max-w-300 mx-auto px-6 py-10 rounded-xl border border-borders">
      <div>{icon}</div>
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold text-center text-heading-text">
          {errorType}
        </h1>
        <p className="text-descriptions font-medium text-center">{message}</p>
      </div>
      <button
        type="button"
        role="alert"
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-xl bg-primary-accent cursor-pointer px-5 py-2.5 font-medium text-white"
      >
        <LuRefreshCw className="h-4 w-4" />
        <span>Try Again</span>
      </button>
    </div>
  );
};

export default ErrorState;
