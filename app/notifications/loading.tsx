export default function Loading() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto space-y-4">
      <div className="h-9 w-56 shimmer" />
      <div className="h-4 w-80 shimmer" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {[...Array(4)].map((_,i) => <div key={i} className="h-28 rounded-2xl shimmer" />)}
      </div>
      <div className="grid lg:grid-cols-2 gap-4 mt-2">
        {[...Array(2)].map((_,i) => <div key={i} className="h-64 rounded-2xl shimmer" />)}
      </div>
    </div>
  );
}
