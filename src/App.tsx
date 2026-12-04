function App() {
  return (
    <>
      <div className="mx-auto max-w-md text-center px-6 text-lg">
        <header className="space-y-3">
          <h1 className="text-2xl">
            Reliable, efficient delivery <br />{" "}
            <span className="font-bold">Powered by Technology</span>
          </h1>
          <p className="leading-6">
            Our Artificial Intelligence powered tools use millions of project
            data points to ensure that your project is successful
          </p>
        </header>

        <div className="space-y-4.5">
          <section className="supervisor text-left bg-amber-300 p-4 rounded-md shadow-lg">
            <h2>Supervisor</h2>
            <p className="text-sm">
              Monitors activity to identify project roadblocks
            </p>
            <span className="flex justify-end pt-10 pb-4">
              <img
                src="../images/icon-supervisor.svg"
                alt="icon supervisor"
              />
            </span>
          </section>

          <section className="teambuilder text-left bg-amber-600 p-4 rounded-md shadow-lg">
            <h2>Team Builder</h2>
            <p className="text-sm">
              Scans our talent network to create the optimal team for your
              project
            </p>
            <span className="flex justify-end pt-10 pb-4 rounded-md">
              <img
                src="../images/icon-team-builder.svg"
                alt="icon supervisor"
              />
            </span>
          </section>

          <section className="karma text-left bg-amber-400 p-4 rounded-md shadow-lg">
            <h2>Karma</h2>
            <p className="text-sm">
              Regularly evaluates our talent to ensure quality
            </p>
            <span className="flex justify-end pt-10 pb-4">
              <img
                src="../images/icon-karma.svg"
                alt="icon supervisor"
              />
            </span>
          </section>

          <section className="calculator text-left bg-amber-500 p-4 rounded-md shadow-lg">
            <h2>Calculator</h2>
            <p className="text-sm">
              Uses data from past projects to provide better delivery estimates
            </p>
            <span className="flex justify-end pt-10 pb-4">
              <img
                src="../images/icon-calculator.svg"
                alt="icon supervisor"
              />
            </span>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
