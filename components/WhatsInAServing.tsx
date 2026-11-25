const INGREDIENTS = [
  {
    name: "Caffeine",
    amount: "125 mg",
    about:
      "A natural stimulant found in tea and coffee. A cup of brewed coffee usually has about 80 to 100 mg.",
  },
  {
    name: "Creatine monohydrate",
    amount: "3 g",
    about: "A widely used ingredient in performance drink mixes.",
  },
  {
    name: "Taurine",
    amount: "500 mg",
    about: "An amino acid found in food and in many performance drinks.",
  },
  {
    name: "B-complex vitamins",
    amount: "As on the pack",
    about: "A group of vitamins that help the body use food.",
  },
  {
    name: "Sweetener",
    amount: "Sucralose",
    about: "An artificial sweetener. There is no sugar in the mix.",
  },
];

const wide = "font-wide uppercase";

export default function WhatsInAServing() {
  return (
    <section
      aria-labelledby="serving-heading"
      className="bg-white px-4 py-20 font-body text-gray-900 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="serving-heading"
          className="font-wide text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-black"
        >
          What is in a serving
        </h2>
        <p className="mt-4 text-sm text-gray-900/70 sm:text-base">
          Every flavour has the same recipe. The full list is printed on the pack.
        </p>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-[15px]">
            <thead>
              <tr className="border-b border-black/10">
                <th scope="col" className={`${wide} px-3 py-3 text-xs font-bold tracking-wide text-gray-900/70`}>
                  Ingredient
                </th>
                <th scope="col" className={`${wide} px-3 py-3 text-xs font-bold tracking-wide text-gray-900/70`}>
                  Per serving
                </th>
                <th scope="col" className={`${wide} px-3 py-3 text-xs font-bold tracking-wide text-gray-900/70`}>
                  What it is
                </th>
              </tr>
            </thead>
            <tbody>
              {INGREDIENTS.map((row) => (
                <tr key={row.name} className="border-b border-black/10">
                  <th scope="row" className="whitespace-nowrap px-3 py-4 font-medium">
                    {row.name}
                  </th>
                  <td className="whitespace-nowrap px-3 py-4">{row.amount}</td>
                  <td className="px-3 py-4 text-gray-900/80">{row.about}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
