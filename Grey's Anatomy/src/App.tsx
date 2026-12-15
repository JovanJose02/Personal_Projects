import { useMemo, useState } from "react";
import { cast } from "./cast";
import { credits, type PhotoCredit } from "./credits";

type Level = "Marriage" | "Dating" | "Hookup";
type Relationship = {
  season: string;
  a: string;
  b: string;
  level: Level;
  duration: string;
  status: string;
  implied: boolean;
};

const raw = `1|Meredith Grey|Derek Shepherd|Marriage|S1–11|Ended, he died
1|Cristina Yang|Preston Burke|Dating|S1–3|Ended, were engaged
1|Alex Karev|Olivia Harper|Hookup|S1–2|Ended
1|George O'Malley|Olivia Harper|Dating|S1|Ended
1|Izzie Stevens|Hank|Dating|S1|Ended
1|Derek Shepherd|Addison Montgomery|Marriage|Past–S3|Divorced
1|Addison Montgomery|Mark Sloan|Dating|Past–S3|Ended
1|Richard Webber|Adele Webber|Marriage|Past–S9|Ended, she died
1|Miranda Bailey|Tucker Jones|Marriage|Past–S5|Divorced
1|Thatcher Grey|Susan Grey|Marriage|Past–S3|Ended, she died
1|Ellis Grey|Thatcher Grey|Marriage|Past|Divorced
1|Richard Webber|Ellis Grey|Dating|Past|Ended
1|Catherine Fox|Robert Avery|Marriage|Past|Divorced
1|Cristina Yang|Colin Marlowe|Dating|Past|Ended
1|Meredith Grey|Sadie Harris (implied)|Hookup|Past|Ended
1|Mark Sloan|Nancy Shepherd|Hookup|Past|Ended
1|Mark Sloan|Samantha Riley|Dating|Past|Ended
2|Alex Karev|Izzie Stevens|Marriage|S2–6, S16|Back together
2|George O'Malley|Callie Torres|Marriage|S2–4|Divorced
2|Izzie Stevens|Denny Duquette|Dating|S2|Engaged, he died
2|Meredith Grey|George O'Malley|Hookup|S2|Ended
2|Meredith Grey|Finn Dandridge|Dating|S2–3|Ended
2|Meredith Grey|Steve Murphy|Hookup|S2|Ended
2|Alex Karev|Callie Torres|Hookup|Past, revealed S6|Ended
2|Joe|Walter|Dating|S2–4|Together
3|Mark Sloan|Callie Torres|Hookup|S3–7|Ended
3|Addison Montgomery|Alex Karev|Hookup|S3|Ended
3|Alex Karev|Rebecca Pope (Ava)|Dating|S3–4|Ended
3|Izzie Stevens|George O'Malley|Dating|S3–4|Ended
3|Derek Shepherd|Sydney Heron|Dating|One date|Ended
4|Derek Shepherd|Rose|Dating|S4–5|Ended
4|Alex Karev|Lexie Grey|Dating|S4, S6|Ended
4|Callie Torres|Erica Hahn|Dating|S4–5|Ended
4|Mark Sloan|Olivia Harper (implied)|Hookup|S4|Ended
5|Mark Sloan|Lexie Grey|Dating|S5–8|Ended, both died
5|Cristina Yang|Owen Hunt|Marriage|S5–10|Divorced
5|Callie Torres|Arizona Robbins|Marriage|S5–11|Divorced
5|Megan Nowland|Steve Mostow|Marriage|S5|Married
5|Megan Nowland|Dr. Pierce (not Maggie)|Dating|S5|Ended
5|Arizona Robbins|Julie|Dating|One date|Ended
5|Arizona Robbins|Joanne|Dating|Past|Ended
5|Owen Hunt|Beth Whitman|Dating|Past|Ended, were engaged
6|Miranda Bailey|Ben Warren|Marriage|S6–now|Married
6|Mark Sloan|Teddy Altman|Dating|S6|Ended
6|Mark Sloan|Reed Adamson|Hookup|S6|Ended
6|Teddy Altman|Allison Brown|Dating|Past|Ended, she died
6|Allison Brown|Claire|Dating|Past|Ended, Allison died
7|Teddy Altman|Henry Burton|Marriage|S7–8|Ended, he died
7|Teddy Altman|Andrew Perkins|Dating|S7|Ended
7|Jackson Avery|Lexie Grey|Dating|S7–8|Ended
7|Mark Sloan|Amelia Shepherd|Hookup|S7|Ended
7|Alex Karev|Lucy Fields|Dating|S7|Ended
7|April Kepner|Robert Stark|Dating|S7|Ended
7|Miranda Bailey|Eli Lloyd|Dating|S7|Ended
7|Thatcher Grey|Danielle|Dating|S7–8|Ended
8|Jackson Avery|April Kepner|Marriage|S8–12, S17–now|Back together
8|Richard Webber|Catherine Fox|Marriage|S8–now|Married
8|Mark Sloan|Julia Canner|Dating|S8|Ended
8|Owen Hunt|unnamed woman|Hookup|S8|Ended
9|April Kepner|Matthew Taylor|Marriage|S9–10, S14–17|Divorced
9|Jackson Avery|Stephanie Edwards|Dating|S9–10|Ended
9|Arizona Robbins|Lauren Boswell|Hookup|S9|Ended
9|Cristina Yang|Darren Parker|Hookup|S9|Ended
9|Alex Karev|Leah Murphy|Hookup|S9|Ended
9|Alex Karev|Heather Brooks|Hookup|S9|Ended
9|Jo Wilson|Jason Myers|Dating|S9|Ended
9|Jo Wilson|Paul Stadler|Marriage|Past|Divorced, he died
9|Jo Wilson|Chris Cleaver|Dating|Past|Ended
9|Jo Wilson|Logan|Dating|Past|Ended
10|Alex Karev|Jo Wilson|Marriage|S10–16|Divorced
10|Cristina Yang|Shane Ross|Hookup|S10|Ended
10|Arizona Robbins|Leah Murphy|Hookup|S10|Ended
10|Owen Hunt|Emma Marling|Dating|S10|Ended
10|Preston Burke|Edra Burke|Marriage|S10|Married
11|Owen Hunt|Amelia Shepherd|Marriage|S11–15|Divorced
11|Maggie Pierce|Ethan Boyd|Dating|S11–12|Ended
11|Maggie Pierce|Dean|Dating|Past|Ended
12|Meredith Grey|Nathan Riggs|Dating|S12–14|Ended
12|Meredith Grey|William Thorpe|Hookup|S12|Ended
12|Callie Torres|Penny Blake|Dating|S12|Ended
12|Andrew DeLuca|Maggie Pierce|Dating|S12–13|Ended
12|Stephanie Edwards|Kyle Diaz|Dating|S12|Ended, he died
12|Nathan Riggs|Megan Hunt|Dating|Past, S14–17|Ended, were engaged
13|Arizona Robbins|Eliza Minnick|Dating|S13|Ended
14|Meredith Grey|Nick Marsh|Dating|S14, S18–now|Engaged
14|Owen Hunt|Teddy Altman|Marriage|S14–22|Back together
14|Jackson Avery|Maggie Pierce|Dating|S14–16|Ended
14|Arizona Robbins|Carina DeLuca|Dating|S14|Ended
14|Owen Hunt|Carina DeLuca|Hookup|S14|Ended
14|April Kepner|Tom Koracick|Hookup|S14|Ended
14|April Kepner|Vikram Roy|Hookup|S14|Ended
14|Amelia Shepherd|Tom Koracick|Hookup|S14|Ended
14|Jo Wilson|Levi Schmitt|Hookup|S14|Ended
14|Andrew DeLuca|Sam Bello|Dating|S14|Ended
14|Maggie Pierce|Clive Johnson|Dating|S14|Ended
14|Tom Koracick|Dana|Marriage|Past|Divorced
15|Meredith Grey|Andrew DeLuca|Dating|S15–16|Ended
15|Meredith Grey|John|Dating|One blind date|Ended
15|Link Lincoln|Amelia Shepherd|Dating|S15–18|Ended
15|Teddy Altman|Tom Koracick|Dating|S15–16|Ended
15|Levi Schmitt|Nico Kim|Dating|S15–20|Ended
15|Link Lincoln|Bronwyn Murphy|Dating|Past|Ended
16|Maggie Pierce|Winston Ndugu|Marriage|S16–19|Divorced
16|Jackson Avery|Vic Hughes|Dating|S16|Ended
16|Cormac Hayes|Abigail Hayes|Marriage|Past|Ended, she died
17|Jackson Avery|Jo Wilson|Hookup|S17|Ended
18|Amelia Shepherd|Kai Bartley|Dating|S18–19|Ended
18|Jo Wilson|Todd Eames|Dating|S18|Ended
19|Jo Wilson|Link Lincoln|Marriage|S19–now|Married
19|Simone Griffith|Lucas Adams|Dating|S19–22|Ended
19|Simone Griffith|Trey|Dating|Past–S19|Ended, were engaged
19|Link Lincoln|Jules Millin|Hookup|S19|Ended
19|Jules Millin|Blue Kwan|Dating|S19–20|Ended
19|Mika Yasuda|Taryn Helm|Dating|S19–20|Ended
19|Lucas Adams|Cara Ford|Hookup|S19|Ended
19|Blue Kwan|Molly Tran|Dating|Past, S21|Ended, were engaged
20|Winston Ndugu|Monica Beltran|Hookup|S20|Ended
21|Teddy Altman|Cass Beckman|Dating|S21–22|Ended
21|Owen Hunt|Nora Young|Hookup|S21|Ended
21|Cass Beckman|David Beckman|Marriage|S21|Not confirmed
21|Jules Millin|Mika Yasuda|Dating|S21|Ended
21|Jules Millin|Adriana|Hookup|S21|Ended
21|Monica Beltran|Adriana|Marriage|Past|Divorced
21|Levi Schmitt|James Morgan|Dating|S21|Left together
22|Winston Ndugu|Jules Millin|Dating|S22–now|Together
22|Amelia Shepherd|Toni Wright|Dating|S22–now|Together
22|Amelia Shepherd|Cass Beckman|Hookup|S22|Ended
22|Simone Griffith|Wes Bryant|Dating|S22–23|Ended
22|Lucas Adams|Katie|Dating|S22|Ended, she died
Spin-offs|Addison Montgomery|Jake Reilly|Marriage|Private Practice|Married
Spin-offs|Addison Montgomery|Sam Bennett|Dating|Private Practice|Ended
Spin-offs|Addison Montgomery|Pete Wilder|Dating|Private Practice|Ended
Spin-offs|Addison Montgomery|Kevin Nelson|Dating|Private Practice|Ended
Spin-offs|Amelia Shepherd|James Peterson|Dating|Private Practice|Ended, were engaged
Spin-offs|Amelia Shepherd|Ryan Kerrigan|Dating|Private Practice|Engaged, he died
Spin-offs|Carina DeLuca|Maya Bishop|Marriage|Station 19|Married
Unknown|Jackson Avery|Mara Keaton|Hookup|—|Ended
Unknown|Jackson Avery|Priya|Dating|—|Ended`;

// "(implied)" describes the relationship, not the person, so it is kept out of the name.
const IMPLIED = " (implied)";

const relationships: Relationship[] = raw.split("\n").map((row) => {
  const [season, a, b, level, duration, status] = row.split("|");
  return {
    season,
    a: a.replace(IMPLIED, ""),
    b: b.replace(IMPLIED, ""),
    level: level as Level,
    duration,
    status,
    implied: a.includes(IMPLIED) || b.includes(IMPLIED),
  };
});

const levelMeta: Record<Level, { color: string; dash?: string; label: string }> = {
  Marriage: { color: "#d23d65", label: "Marriage" },
  Dating: { color: "#f09a3e", label: "Dating" },
  Hookup: { color: "#2e9c91", dash: "5 5", label: "Hookup" },
};

const castFor = (name: string) => cast[name];

const specialties: Record<string, string> = {
  "Derek Shepherd": "Neurosurgery",
  "Amelia Shepherd": "Neurosurgery",
  "Tom Koracick": "Neurosurgery",
  "Lexie Grey": "Resident, leaning neurosurgery",
  "Lucas Adams": "Resident, considering neurosurgery in S23",
  "Kai Bartley": "Neuroscience research (not a surgeon)",
  "Cristina Yang": "Cardiothoracic surgery",
  "Preston Burke": "Cardiothoracic surgery",
  "Erica Hahn": "Cardiothoracic surgery",
  "Teddy Altman": "Cardiothoracic surgery",
  "Maggie Pierce": "Cardiothoracic surgery",
  "Nathan Riggs": "Cardiothoracic surgery",
  "Winston Ndugu": "Cardiothoracic surgery",
  "Colin Marlowe": "Cardiothoracic surgery",
  "Darren Parker": "Cardiothoracic surgery",
  "David Beckman": "Cardiothoracic surgery",
  "Shane Ross": "Resident, cardiothoracic",
  "Jules Millin": "Resident, aiming for cardiothoracic",
  "Meredith Grey": "General surgery",
  "Miranda Bailey": "General surgery",
  "Richard Webber": "General surgery",
  "Ellis Grey": "General surgery",
  "Andrew DeLuca": "General surgery",
  "Sydney Heron": "General surgery",
  "Owen Hunt": "Trauma surgery",
  "April Kepner": "Trauma surgery",
  "Megan Hunt": "Army trauma surgeon",
  "Cass Beckman": "Trauma surgery",
  "George O'Malley": "Resident, chose trauma",
  "Mark Sloan": "Plastic surgery and ENT",
  "Jackson Avery": "Plastic surgery and ENT",
  "Toni Wright": "Plastic surgery",
  "Lauren Boswell": "Craniofacial surgery",
  "Ben Warren": "Anesthesiology first, now a plastics fellow",
  "Callie Torres": "Orthopedic surgery",
  "Link Lincoln": "Orthopedic surgery",
  "Nico Kim": "Orthopedic surgery",
  "Alex Karev": "Pediatric surgery",
  "Arizona Robbins": "Pediatric and fetal surgery",
  "Robert Stark": "Pediatric surgery",
  "Cormac Hayes": "Pediatric surgery",
  "Monica Beltran": "Pediatric surgery",
  "Levi Schmitt": "Resident, left for pediatric surgery",
  "Addison Montgomery": "OB-GYN and neonatal surgery",
  "Jo Wilson": "OB-GYN, after general surgery. She quit in the S23 premiere, then was back treating patients",
  "Carina DeLuca": "OB-GYN",
  "Lucy Fields": "OB-GYN",
  "Nancy Shepherd": "OB-GYN",
  "Emma Marling": "Maternal-fetal medicine",
  "Jason Myers": "OB-GYN resident",
  "Jake Reilly": "Fertility and OB-GYN",
  "Catherine Fox": "Urology",
  "Nick Marsh": "Transplant surgery",
  "Izzie Stevens": "Surgical oncology (revealed in S16)",
  "Julia Canner": "Ophthalmology",
  "Ethan Boyd": "Radiology",
  "Andrew Perkins": "Psychiatry, trauma counseling",
  "Sam Bennett": "Internal medicine and cardiac surgery",
  "Pete Wilder": "Alternative medicine",
  "James Peterson": "Emergency medicine",
  "William Thorpe": "Army doctor, exact field not confirmed",
  "Paul Stadler": "Surgeon, field not confirmed",
  "Eliza Minnick": "Residency program consultant",
  "Simone Griffith": "Surgical resident",
  "Blue Kwan": "Surgical resident",
  "Mika Yasuda": "Surgical resident",
  "Taryn Helm": "Surgical resident",
  "Stephanie Edwards": "Surgical resident",
  "Leah Murphy": "Surgical resident",
  "Penny Blake": "Surgical resident",
  "Reed Adamson": "Surgical resident",
  "Wes Bryant": "Surgical intern",
  "Heather Brooks": "Surgical intern",
  "Sadie Harris": "Surgical intern",
  "Steve Mostow": "Surgical intern",
  "Megan Nowland": "Surgical intern",
  "Dr. Pierce (not Maggie)": "Surgical intern",
  "Sam Bello": "Surgical intern",
  "Vikram Roy": "Surgical intern",
  "Cara Ford": "Internal medicine intern",
  "Olivia Harper": "Nurse",
  "Rose": "Scrub nurse",
  "Eli Lloyd": "Nurse",
  "Matthew Taylor": "Paramedic",
  "Maya Bishop": "Firefighter",
  "Vic Hughes": "Firefighter",
  "Finn Dandridge": "Veterinarian",
  "James Morgan": "Hospital chaplain",
  "Kevin Nelson": "Police officer",
  "Joe": "Bartender and bar owner",
  "Hank": "Hockey player",
  "Thatcher Grey": "Professor",
  "Robert Avery": "Diner owner",
  "Kyle Diaz": "Musician, patient",
  "Denny Duquette": "Patient",
  "Rebecca Pope (Ava)": "Patient",
  "Henry Burton": "Patient",
  "Steve Murphy": "Patient",
  "Katie": "Patient",
  "Nora Young": "Patient, Owen's childhood friend",
  "Molly Tran": "Patient, Blue's ex-fiancée",
  "Adele Webber": "Richard's wife",
  "Susan Grey": "Lexie's mother",
  "Tucker Jones": "Bailey's ex-husband",
  "Ryan Kerrigan": "Amelia's ex-fiancé",
  "Allison Brown": "Teddy's best friend",
};

const specialtyFor = (name: string) =>
  specialties[name] || "Not specified";

const photoId = (name: string) =>
  `portrait-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const statusGroup = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes("died")) return "Death";
  if (s.includes("divorced")) return "Divorced";
  // Must come before the "engaged" check: "Ended, were engaged" is not current.
  if (s.startsWith("ended")) return "Ended";
  if (
    s.includes("married") ||
    s.includes("together") ||
    s.includes("engaged") ||
    s.includes("left together")
  )
    return "Current";
  return "Ended";
};

function Icon({ name }: { name: "search" | "plus" | "minus" | "reset" | "close" | "heart" }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    reset: <><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6" /><path d="M4 4v4.6h4.6" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

function CreditLine({ credit }: { credit: PhotoCredit }) {
  return <>
    <a href={credit.source} target="_blank" rel="noreferrer">{credit.by}</a>
    {credit.license && <>, <a href={credit.license.url} target="_blank" rel="license noreferrer">{credit.license.name}</a></>}
  </>;
}

const creditList = Object.keys(cast).filter((name) => credits[name]);

export default function App() {
  const [levels, setLevels] = useState<Level[]>(["Marriage", "Dating", "Hookup"]);
  const [era, setEra] = useState("All seasons");
  const [status, setStatus] = useState("All statuses");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const filtered = useMemo(() => relationships.filter((r) => {
    const n = Number(r.season);
    const inEra = era === "All seasons" ||
      (era === "S1–5" && n <= 5) ||
      (era === "S6–10" && n >= 6 && n <= 10) ||
      (era === "S11–15" && n >= 11 && n <= 15) ||
      (era === "S16–20" && n >= 16 && n <= 20) ||
      (era === "S21+" && n >= 21) ||
      (era === "Spin-offs" && r.season === "Spin-offs");
    return levels.includes(r.level) && inEra &&
      (status === "All statuses" || statusGroup(r.status) === status);
  }), [levels, era, status]);

  const graph = useMemo(() => {
    const degree = new Map<string, number>();
    filtered.forEach(({ a, b }) => {
      degree.set(a, (degree.get(a) || 0) + 1);
      degree.set(b, (degree.get(b) || 0) + 1);
    });
    const names = [...degree.keys()].sort((a, b) => (degree.get(b)! - degree.get(a)!) || a.localeCompare(b));
    const positions = new Map<string, { x: number; y: number; degree: number }>();
    const rings = [
      { count: 10, radius: 150 },
      { count: 22, radius: 280 },
      { count: 34, radius: 400 },
      { count: 100, radius: 510 },
    ];
    let index = 0;
    rings.forEach((ring, ri) => {
      const group = names.slice(index, index + ring.count);
      group.forEach((name, i) => {
        const angle = -Math.PI / 2 + (i / group.length) * Math.PI * 2 + ri * 0.11;
        positions.set(name, {
          x: 650 + Math.cos(angle) * ring.radius,
          y: 540 + Math.sin(angle) * ring.radius * 0.78,
          degree: degree.get(name)!,
        });
      });
      index += ring.count;
    });
    return { positions, names };
  }, [filtered]);

  const focusName = selected || (query.trim() && graph.names.find((n) => n.toLowerCase().includes(query.toLowerCase()))) || null;
  const connected = useMemo(() => {
    if (!focusName) return new Set<string>();
    const set = new Set([focusName]);
    filtered.forEach((r) => {
      if (r.a === focusName) set.add(r.b);
      if (r.b === focusName) set.add(r.a);
    });
    return set;
  }, [focusName, filtered]);
  const selectedRelationships = selected ? relationships.filter((r) => r.a === selected || r.b === selected) : [];

  const toggleLevel = (level: Level) =>
    setLevels((current) => current.includes(level) ? current.filter((x) => x !== level) : [...current, level]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 52 52">
              <circle className="mark-ring" cx="26" cy="26" r="22" />
              <path className="mark-heart" d="M26 37.5 14.7 27c-6.2-6.1 2.3-15.5 8.8-8.9L26 21l2.5-2.9c6.5-6.6 15 2.8 8.8 8.9Z" />
              <path className="mark-pulse" d="M8 28h10l2.6-5.3 4.2 10.8 3.3-7 2.1 3.1H44" />
              <path className="mark-cross" d="M39 8v6M36 11h6" />
            </svg>
          </span>
          <div className="brand-type">
            <strong><span>THE</span> ON-CALL HEART</strong>
            <span>Grey&apos;s Anatomy <i /> Relationship atlas</span>
          </div>
        </div>
        <div className="header-stat">
          <span>{filtered.length}</span> relationships <i /> <span>{graph.names.length}</span> people
        </div>
      </header>

      <section className="intro">
        <p className="eyebrow">THE COMPLETE ROMANTIC NETWORK · SEASONS 1–23</p>
        <h1>It&apos;s a beautiful day to <em>save relationships.</em></h1>
        <p>Twenty years of love, loss, weddings, and on-call room decisions — mapped.</p>
      </section>

      <section className="workspace">
        <aside className="filters">
          <div className="panel-heading">
            <span>FILTER THE CHAOS</span>
            <button onClick={() => { setLevels(["Marriage", "Dating", "Hookup"]); setEra("All seasons"); setStatus("All statuses"); setQuery(""); }}>Reset</button>
          </div>
          <label className="search">
            <Icon name="search" />
            <input value={query} onChange={(e) => { setQuery(e.target.value); setSelected(null); }} placeholder="Find a person..." />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search"><Icon name="close" /></button>}
          </label>

          <fieldset>
            <legend>RELATIONSHIP LEVEL</legend>
            {(["Marriage", "Dating", "Hookup"] as Level[]).map((level) => (
              <label className="check-row" key={level}>
                <input type="checkbox" checked={levels.includes(level)} onChange={() => toggleLevel(level)} />
                <span className="fake-check" style={{ "--level": levelMeta[level].color } as React.CSSProperties} />
                <span className={`line-swatch ${level.toLowerCase()}`} />
                <b>{level}</b>
                <small>{relationships.filter((r) => r.level === level).length}</small>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>WHEN IT STARTED</legend>
            <div className="chip-grid">
              {["All seasons", "S1–5", "S6–10", "S11–15", "S16–20", "S21+", "Spin-offs"].map((item) => (
                <button className={era === item ? "active" : ""} onClick={() => setEra(item)} key={item}>{item}</button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>HOW IT ENDED</legend>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {["All statuses", "Current", "Ended", "Divorced", "Death"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </fieldset>

          <div className="reading-key">
            <span>HOW TO READ IT</span>
            <p>Node size reflects number of relationships. Select a person to isolate their connections.</p>
          </div>
        </aside>

        <div className="chart-wrap">
          <div className="chart-label">
            <b>THE WEB</b>
            <span>{focusName ? `Showing ${focusName}'s orbit` : "Select any node to explore"}</span>
          </div>
          {graph.names.length ? (
            <svg className="network" viewBox={`${650 - 650 / zoom} ${540 - 540 / zoom} ${1300 / zoom} ${1080 / zoom}`} role="img" aria-label="Relationship network diagram">
              <defs>
                {graph.names.map((name) => {
                  const p = graph.positions.get(name)!;
                  const r = 8 + Math.min(p.degree, 10) * 1.3;
                  return <clipPath id={photoId(name)} key={name}><circle cx={p.x} cy={p.y} r={Math.max(5, r - 1)} /></clipPath>;
                })}
              </defs>
              <g className="edges">
                {filtered.map((r, i) => {
                  const p1 = graph.positions.get(r.a)!;
                  const p2 = graph.positions.get(r.b)!;
                  const faded = focusName && !(r.a === focusName || r.b === focusName);
                  return <line key={`${r.a}-${r.b}-${i}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                    stroke={levelMeta[r.level].color} strokeDasharray={levelMeta[r.level].dash}
                    className={faded ? "faded" : ""} />;
                })}
              </g>
              <g className="nodes">
                {graph.names.map((name) => {
                  const p = graph.positions.get(name)!;
                  const r = 8 + Math.min(p.degree, 10) * 1.3;
                  const faded = focusName && !connected.has(name);
                  const isFocus = focusName === name;
                  const first = name.split(" ")[0];
                  const last = name.split(" ").slice(1).join(" ");
                  const person = castFor(name);
                  return (
                    <g key={name} transform={`translate(${p.x},${p.y})`} className={`node ${faded ? "faded" : ""} ${isFocus ? "selected" : ""}`}
                      onClick={() => { setSelected(name === selected ? null : name); setQuery(""); }} role="button" tabIndex={0}
                      onKeyDown={(e) => e.key === "Enter" && setSelected(name)}>
                      <circle r={r} />
                      {person?.photo ? (
                        <image
                          className="node-photo"
                          href={person.photo}
                          x={-r + 1}
                          y={-r + 1}
                          width={(r - 1) * 2}
                          height={(r - 1) * 2}
                          preserveAspectRatio="xMidYMid slice"
                        />
                      ) : p.degree >= 3 && <text className="initial" y="1">{first[0]}{last[0] || ""}</text>}
                      <text className="node-label" y={r + 12}>
                        <tspan x="0">{first}</tspan>
                        {last && <tspan x="0" dy="10">{last}</tspan>}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          ) : <div className="empty"><Icon name="heart" /><h3>No tangled threads here.</h3><p>Try widening your filters.</p></div>}
          <div className="zoom-controls">
            <button onClick={() => setZoom((z) => Math.min(1.8, z + 0.2))} aria-label="Zoom in"><Icon name="plus" /></button>
            <button onClick={() => setZoom((z) => Math.max(0.7, z - 0.2))} aria-label="Zoom out"><Icon name="minus" /></button>
            <button onClick={() => setZoom(1)} aria-label="Reset zoom"><Icon name="reset" /></button>
          </div>
          <div className="legend">
            {(Object.keys(levelMeta) as Level[]).map((level) => <span key={level}><i className={level.toLowerCase()} />{level}</span>)}
          </div>
        </div>

        {selected && (
          <aside className="detail-panel">
            <button className="detail-close" onClick={() => setSelected(null)} aria-label="Close details"><Icon name="close" /></button>
            <p className="eyebrow">RELATIONSHIP FILE</p>
            <div className="profile">
              {castFor(selected)?.photo ? (
                <img src={castFor(selected).photo} alt={`${castFor(selected).actor} as ${selected}`} />
              ) : <span>{selected.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>}
              <div>
                <h2>{selected}</h2>
                {castFor(selected) && <p>Played by <strong>{castFor(selected).actor}</strong></p>}
                <p className="specialty">Specialty <strong>{specialtyFor(selected)}</strong></p>
                {credits[selected] && <p className="photo-credit">Photo: <CreditLine credit={credits[selected]} /></p>}
              </div>
            </div>
            <div className="big-stat"><strong>{selectedRelationships.length}</strong><span>known<br />relationships</span></div>
            <div className="relationship-list">
              {selectedRelationships.map((r, i) => {
                const other = r.a === selected ? r.b : r.a;
                return <article key={`${other}-${i}`}>
                  <div className="relationship-name">
                    {castFor(other)?.photo ? <img src={castFor(other).photo} alt="" /> : <i style={{ background: levelMeta[r.level].color }} />}
                    <b>{other}</b><span>{r.level}{r.implied && " (implied)"}</span>
                  </div>
                  <dl><div><dt>Timeline</dt><dd>{r.duration}</dd></div><div><dt>Status</dt><dd>{r.status}</dd></div></dl>
                </article>;
              })}
            </div>
          </aside>
        )}
      </section>
      <footer>
        Data spans Grey&apos;s Anatomy, Private Practice &amp; Station 19 <span>·</span> Cast portraits via Wikimedia Commons &amp; TVmaze.
        <details className="credits">
          <summary>Photo credits</summary>
          <p>Photos are resized, and cropped to circles in the network. Each name links to the original photo or the actor&apos;s page at the source.</p>
          <ul>
            {creditList.map((name) => (
              <li key={name}><b>{cast[name].actor}</b> ({name}): <CreditLine credit={credits[name]} /></li>
            ))}
          </ul>
        </details>
      </footer>
    </main>
  );
}
