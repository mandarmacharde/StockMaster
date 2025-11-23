export default function EmptyState({ title = "No data", description = "" }) {
  return (
    <div className="text-center p-12">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
        <span className="text-4xl">📭</span>
      </div>
      <div className="text-xl font-semibold text-gray-700 mb-2">{title}</div>
      {description && <div className="mt-2 text-sm text-gray-500 max-w-md mx-auto">{description}</div>}
    </div>
  );
}
