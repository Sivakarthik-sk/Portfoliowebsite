import CustomCursor from '../CustomCursor';

export default function CustomCursorExample() {
  return (
    <div className="h-screen flex items-center justify-center bg-background">
      <CustomCursor />
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Move your cursor</h1>
        <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md">
          Hover over me
        </button>
      </div>
    </div>
  );
}
