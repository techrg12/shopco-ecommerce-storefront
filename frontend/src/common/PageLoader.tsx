const PageLoader = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="size-10 animate-spin rounded-full border-2 border-line border-t-ink" />
        <span className="eyebrow">Loading</span>
      </div>
    </div>
  );
};

export default PageLoader;
