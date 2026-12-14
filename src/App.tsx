function App() {
  const cardInfo = [
    {
      id: 1,
      title: "Supervisor",
      desc: "Monitors activity to identify project roadblocks",
      image: "../public/images/icon-supervisor.svg",
      alt: "supervisor",
      borderColor: "border-t-cyan",
      mdRowStart: "md:row-start-2",
      mdRowEnd: "md:row-end-3",
    },
    {
      id: 2,
      title: "Team Builder",
      desc: "Scans our talent network to create the optimal team for your project",
      image: "../images/icon-team-builder.svg",
      alt: "team builder",
      borderColor: "border-t-red",
      mdRowStart: "md:row-start-1",
      mdRowEnd: "md:row-end-3",
      mdColStart: "md:col-start-2",
    },
    {
      id: 3,
      title: "Karma",
      desc: " Regularly evaluates our talent to ensure quality",
      image: "../images/icon-karma.svg",
      alt: "karma",
      borderColor: "border-t-orange",
      mdRowStart: "md:row-start-2",
      mdRowEnd: "md:row-end-4",
      mdColStart: "md:col-start-2",
    },
    {
      id: 4,
      title: "Calculator",
      desc: "Uses data from past projects to provide better delivery estimates",
      image: "../images/icon-calculator.svg",
      alt: "calculator",
      borderColor: "border-t-blue",
      mdRowStart: "md:row-start-2",
      mdRowEnd: "md:row-end-3",
      mdColStart: "md:col-start-3",
    },
  ];

  return (
    <>
      <div className="mx-auto max-w-md text-center px-6 text-lg md:max-w-6xl md:mt-24 mt-10 font-poppins">
        <header className="space-y-3 ">
          <h1 className="text-2xl md:text-[2.6rem]">
            <span className="font-extralight text-grey-400">Reliable, efficient delivery</span> <br />
            <span className="font-bold text-grey-500">Powered by Technology</span>
          </h1>
          <p className="leading-6 max-w-[35ch] mx-auto md:max-w-[58ch] text-grey-400">
            Our Artificial Intelligence powered tools use millions of project
            data points to ensure that your project is successful
          </p>
        </header>

        <div className="space-y-4.5 mt-18 flex items-center flex-col md:grid md:grid-cols-3 md:grid-rows-3 md:gap-4 md:mt-0">
          {cardInfo.map((card) => (
            <section
              className={`supervisor text-left bg-white border-t-4  px-8 pt-6 rounded-md shadow-lg ${card.borderColor} ${card.mdRowStart} ${card.mdRowEnd} ${card.mdColStart}`}
              key={card.id}
            >
              <h2 className="font-semibold text-xl text-grey-500">{card.title}</h2>
              <p className="text-sm  max-w-[30ch] text-grey-400">{card.desc}</p>
              <span className="flex justify-end pt-10 pb-8">
                <img src={card.image} alt="icon supervisor" />
              </span>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
