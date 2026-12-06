"use client";

import { useMemo, useState } from "react";
import { classifications, totalTeams } from "@/data/teams";

export default function Home() {
  const [activeClass, setActiveClass] = useState("6A");
  const [search, setSearch] = useState("");
  const selected = classifications.find((item) => item.name === activeClass) ?? classifications[0];
  const teamHref = (name: string) => `/teams/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return selected.sections.map((section) => ({
      ...section,
      teams: section.teams.filter((team) => team.name.toLowerCase().includes(term)),
    })).filter((section) => section.teams.length > 0);
  }, [selected, search]);

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">W</span><span>WPIAL<span className="brand-light"> HOOPS</span></span></a>
        <span className="season-pill">2026–27 SEASON</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">WESTERN PENNSYLVANIA HIGH SCHOOL BASKETBALL</p>
          <h1>Every team.<br/><span>Every score.</span></h1>
          <p className="hero-subtitle">Your home for WPIAL boys basketball. Scores, schedules, standings and coverage across all six classifications.</p>
          <a className="hero-link" href="#classifications">Explore the classifications <span>↓</span></a>
        </div>
        <div className="hero-stats">
          <div className="stat"><strong>{totalTeams}</strong><span>WPIAL TEAMS</span></div>
          <div className="stat"><strong>6</strong><span>CLASSIFICATIONS</span></div>
          <div className="stat"><strong>{classifications.reduce((sum,c)=>sum+c.sections.length,0)}</strong><span>SECTIONS</span></div>
        </div>
      </section>

      <section className="score-strip" aria-label="Scoreboard status">
        <div><span className="status-dot"/><strong>SCOREBOARD</strong><span className="muted">Season hub is being set up</span></div>
        <span className="score-note">Verified game results will appear here.</span>
      </section>

      <section className="content-section" id="classifications">
        <div className="section-heading"><div><p className="eyebrow">THE LEAGUE</p><h2>Browse by classification</h2></div><p className="section-description">Choose a class to view its sections and member schools.</p></div>
        <div className="class-tabs" role="tablist" aria-label="Classifications">
          {classifications.map((item) => <button key={item.name} role="tab" aria-selected={activeClass === item.name} className={activeClass === item.name ? "class-tab active" : "class-tab"} onClick={() => {setActiveClass(item.name);setSearch("");}}><strong>{item.name}</strong><span>{item.teamCount} teams</span></button>)}
        </div>
        <div className="directory-heading"><div><p className="eyebrow">CLASS {selected.name}</p><h3>{selected.teamCount} schools <span>·</span> {selected.sections.length} sections</h3></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a school..." aria-label="Find a school"/></label></div>
        <div className="section-grid">
          {filtered.map((section) => <article className="section-card" key={section.name}><div className="card-heading"><h4>{section.name}</h4><span>{section.teams.length} schools</span></div><ul>{section.teams.map((team) => <li key={team.name}><a className="team-link" href={teamHref(team.name)}>{team.name}{team.voluntaryUpgrade && <small className="upgrade" title="Voluntary classification upgrade">VU</small>}</a><span className="team-arrow">↗</span></li>)}</ul></article>)}
          {filtered.length === 0 && <p className="empty-state">No schools match “{search}” in Class {selected.name}.</p>}
        </div>
        <p className="data-note">Team alignment transcribed from the WPIAL 2026–27 boys basketball alignment supplied for this project. VU indicates a voluntary upgrade marked with ** in the source.</p>
      </section>

      <section className="coming-section"><div><p className="eyebrow">WHAT'S NEXT</p><h2>The season, all in one place.</h2><p>We're building out verified scores, schedules, section standings, team pages and weekly recaps.</p></div><div className="coming-list"><span>01 <b>Scores & results</b></span><span>02 <b>Schedules</b></span><span>03 <b>Section standings</b></span><span>04 <b>Rankings & recaps</b></span></div></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">W</span><span>WPIAL<span className="brand-light"> HOOPS</span></span></a><span>Independent WPIAL boys basketball coverage · 2026–27</span></footer>
    </main>
  );
}
