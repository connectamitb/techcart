// Shows a banner when running in mock/preview mode (VITE_MOCK=true)
// Invisible in production

export default function MockBanner() {
  if (import.meta.env.VITE_MOCK !== 'true') return null;

  return (
    <div className="sticky top-0 z-50 w-full bg-amber-500 text-amber-950 text-xs font-semibold text-center py-1.5 px-4">
      PREVIEW MODE — Local mock data, no AWS backend. Changes here are in-memory only.
    </div>
  );
}
