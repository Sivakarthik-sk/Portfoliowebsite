import Navigation from '../Navigation';

export default function NavigationExample() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 px-4 space-y-8">
        <section id="hero" className="h-screen flex items-center justify-center">
          <h1 className="text-4xl font-bold">Hero Section</h1>
        </section>
        <section id="about" className="h-screen flex items-center justify-center">
          <h1 className="text-4xl font-bold">About Section</h1>
        </section>
        <section id="skills" className="h-screen flex items-center justify-center">
          <h1 className="text-4xl font-bold">Skills Section</h1>
        </section>
      </div>
    </div>
  );
}
