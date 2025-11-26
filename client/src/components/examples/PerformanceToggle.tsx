import PerformanceToggle from '../PerformanceToggle';

export default function PerformanceToggleExample() {
  return (
    <div className="h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Performance Toggle</h1>
        <PerformanceToggle />
      </div>
    </div>
  );
}
