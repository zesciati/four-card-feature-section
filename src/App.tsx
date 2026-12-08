function App() {
  const cardInfo = [
    {
      id: 1,
      title: "Supervisor",
      desc: "Monitors activity to identify project roadblocks",
      image:"../images/icon-supervisor.svg",
      alt:"supervisor"
    },
    {
      id: 2,
      name: "Team Builder",
      desc: "Scans our talent network to create the optimal team for your project",
      image:"../images/icon-team-builder.svg",
      alt:"team builder"
    },
    {
      id: 3,
      name: "Karma",
      desc: " Regularly evaluates our talent to ensure quality",
      image:"../images/icon-karma.svg",
      alt:"karma"
    },
    {
      id: 4,
      name: "Calculator",
      desc: "Uses data from past projects to provide better delivery estimates",
      image:"../images/icon-calculator.svg",
      alt:"calculator"
    },
  ];

  return (
    <>
      <div className="mx-auto max-w-md text-center px-6 text-lg">
        <header className="space-y-3">
          <h1 className="text-2xl">
            Reliable, efficient delivery <br />
            <span className="font-bold">Powered by Technology</span>
          </h1>
          <p className="leading-6">
            Our Artificial Intelligence powered tools use millions of project
            data points to ensure that your project is successful
          </p>
        </header>

        <div className="space-y-4.5 mt-18">
            <section className="supervisor text-left bg-white border-t-4 border-t-cyan p-4 rounded-md shadow-lg px-10.5">
              <h2 className="font-semibold text-xl">Supervisor</h2>
              <p className="text-sm  max-w-[30ch]">
                Monitors activity to identify project  roadblocks
              </p>
              <span className="flex justify-end pt-10 pb-4">
                <img src="../images/icon-supervisor.svg" alt="icon supervisor" />
              </span>
            </section>

          <section className="teambuilder text-left bg-white border-t-4 border-t-red p-4 rounded-md shadow-lg px-10.5">
            <h2 className="font-semibold text-xl">Team Builder</h2>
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

          <section className="karma text-left bg-white border-t-4 border-t-orange p-4 rounded-md shadow-lg px-10.5">
            <h2 className="font-semibold">Karma</h2>
            <p className="text-sm">
              Regularly evaluates our talent to  ensure quality
            </p>
            <span className="flex justify-end pt-10 pb-4">
              <img src="../images/icon-karma.svg" alt="icon supervisor" />
            </span>
          </section>

          <section className="calculator text-left bg-white border-t-4 border-t-blue p-4 rounded-md shadow-lg px-10.5">
            <h2 className="font-semibold">Calculator</h2>
            <p className="text-sm">
              Uses data from past projects to provide better delivery estimates
            </p>
            <span className="flex justify-end pt-10 pb-4">
              <img src="../images/icon-calculator.svg" alt="icon supervisor" />
            </span>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
