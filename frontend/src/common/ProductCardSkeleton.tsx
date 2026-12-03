const ProductCardSkeleton = () => {
  return (
    <div aria-hidden="true">
      <div className="skeleton aspect-[4/5] rounded-3xl" />
      <div className="mt-4 space-y-2 px-1">
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-3 w-1/3 rounded-full" />
        <div className="skeleton h-5 w-1/4 rounded-full" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
