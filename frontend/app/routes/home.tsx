import { Decisions } from "~/components/home/decisions";
import { Exchange } from "~/components/home/exchange";
import { Hero } from "~/components/home/hero";
import { PanelInvite } from "~/components/home/panel-invite";

export const meta = () => [
  { title: "Hotel Desk AI, recepcja w języku gościa" },
  {
    name: "description",
    content:
      "Gość mówi w swoim języku, recepcja czyta po polsku, a hotel od razu realizuje prośbę. Projekt studencki.",
  },
];

export default function Home() {
  return (
    <>
      <a className="button skip" href="#tresc">
        Przejdź do treści
      </a>
      <Hero />
      <main id="tresc">
        <Exchange />
        <Decisions />
        <PanelInvite />
      </main>
    </>
  );
}
