export default function Loading() {
  return (
    <main
      className="flex min-h-[60vh] items-center justify-center"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />
        <p className="mt-4 text-sm font-medium text-gray-600">
          Loading KrishiHaat...
        </p>
      </div>
    </main>
  );
}
