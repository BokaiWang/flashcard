import Dashboard from "@/components/homePage/Dashboard";

const HomePage = () => {
  return (
    <main>
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-[url(/image/background.png)]" />
        <div className="p-5 flex flex-col gap-4">
          <p className="flex gap-4">
            <span className="font-semibold text-4xl">Welcome Back!</span>
            <span className="text-4xl">こんにちは</span>
          </p>
          <p className="text-muted-foreground">
            Ready for another step in your Japanese learning journey?
          </p>
        </div>
      </div>
      <Dashboard />
    </main>
  );
};

export default HomePage;
