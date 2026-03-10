import { disciplines } from "@/lib/data/disciplines";
import RankingClient from "./RankingClient";

export function generateStaticParams() {
  return [
    { disciplina: "tutti" },
    ...disciplines.map((d) => ({ disciplina: d.slug })),
  ];
}

export function generateMetadata({ params }: { params: { disciplina: string } }) {
  const disc = disciplines.find((d) => d.slug === params.disciplina);
  const name = disc ? disc.name : "Tutte le Discipline";
  return {
    title: `Ranking Cavalieri — ${name} | WesternItalia`,
    description: `Classifica aggiornata dei migliori cavalieri italiani di ${name}. Punti, risultati e profili completi.`,
  };
}

export default function RankingDisciplinaPage({
  params,
}: {
  params: { disciplina: string };
}) {
  return <RankingClient disciplina={params.disciplina} />;
}
