export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative">
        <div className="animate-spin h-12 w-12 border-4 border-blue-200 border-t-blue-600 rounded-full" />
        <div className="absolute inset-0 animate-ping h-12 w-12 border-4 border-blue-400 rounded-full opacity-20" />
      </div>
      <span className="mt-4 text-sm font-medium text-gray-600 animate-pulse">{label}</span>
    </div>
  );
}
