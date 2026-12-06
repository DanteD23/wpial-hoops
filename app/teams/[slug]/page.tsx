import Link from "next/link";
import { notFound } from "next/navigation";
import { classifications } from "@/data/teams";

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function generateStaticParams() {
  return classifications.flatMap((classification) =>
    classification.sections.flatMap((section) =>
      section.teams.map((team) => ({ slug: slugify(team.name) }))
    )
  );
}

export default async function TeamPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const match = classifications.flatMap((classification) =>
    classification.sections.flatMap((section) =>
      section.teams.map((team) => ({ team, section, classification }))
    )
  ).find((entry) => slugify(entry.team.name) === slug);

  if (!match) notFound();

  const { team, section, classification } = match;

  return (
    <main className="site-shell">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">W</span><span>WPIAL<span className="brand-light"> HOOPS</span></span></Link>
        <span className="season-pill">2026–27 SEASON</span>
      </header>
      <section className="team-page">
        <Link className="back-link" href="/">← All schools</Link>
        <p className="eyebrow">CLASS {classification.name} · {section.name}</p>
        <h1 className="team-title">{team.name}</h1>
        <p className="team-intro">2026–27 boys basketball</p>
        <div className="team-panels">
          <section className="team-panel">
            <p className="eyebrow">SCORES & RESULTS</p>
            <h2>Game results</h2>
            <p>Scores will appear here once verified game data is connected.</p>
          </section>
          <section className="team-panel">
            <p className="eyebrow">UPCOMING GAMES</p>
            <h2>Schedule</h2>
            <p>The team schedule has not been added yet.</p>
          </section>
          <section className="team-panel">
            <p className="eyebrow">SECTION</p>
            <h2>{section.name}</h2>
            <p>Class {classification.name} · WPIAL</p>
          </section>
        </div>
      </section>
      <footer><Link className="brand footer-brand" href="/"><span className="brand-mark">W</span><span>WPIAL<span className="brand-light"> HOOPS</span></span></Link><span>Independent WPIAL boys basketball coverage · 2026–27</span></footer>
    </main>
  );
}
