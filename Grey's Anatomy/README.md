# The On-Call Heart

An interactive map of the romantic relationships in *Grey's Anatomy*, with a few from *Private Practice* and *Station 19*. Each person is a node, each relationship is a line, and selecting someone shows their history.

> **Spoilers:** this page and the site cover the show through season 23.

## At a glance

| Item | Detail |
| --- | --- |
| Relationships | 138: 30 marriages, 76 dating, 32 hookups |
| Characters with a listed actor | 101 |
| Characters with a listed specialty or role | 106 |
| Filters | Relationship level, the seasons it started in, and how it ended |
| Other controls | Search by name, zoom, and select a person to isolate their connections |
| Built with | React 19, TypeScript, Vite 8, Tailwind CSS 4 |

## Run it locally

You need Node.js 22 or later and pnpm 10.

```bash
pnpm install
FIGMA_DEV_SERVER_HOST=localhost pnpm dev
```

Then open <http://localhost:8443>. Without `FIGMA_DEV_SERVER_HOST=localhost`, the site is also reachable from other devices on your network.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server with live reload |
| `pnpm build` | Builds the production site into `dist/` |
| `pnpm preview` | Serves the production build locally |
| `pnpm format` | Formats the code with oxfmt |

## Architecture

The site runs entirely in the browser. There is no backend, database or API: the data is bundled with the code, and the photos are static files.

```mermaid
flowchart TD
    HTML["index.html"] --> MAIN["src/main.tsx"]
    MAIN --> APP["src/App.tsx"]
    MAIN --> CSS["src/index.css"]

    subgraph DATA["Data"]
        REL["Relationships<br/>(in App.tsx)"]
        SPEC["Specialties and roles<br/>(in App.tsx)"]
        CAST["Actors and photo paths<br/>(src/cast.ts)"]
        IMG["Portraits<br/>(public/cast)"]
    end

    subgraph UI["Interface, all in App.tsx"]
        FILTERS["Filters"]
        FILTERED["Filtered relationships"]
        LAYOUT["Ring layout"]
        GRAPH["SVG network"]
        PANEL["Detail panel"]
    end

    APP --> UI
    FILTERS --> FILTERED
    REL --> FILTERED
    FILTERED --> LAYOUT --> GRAPH
    CAST --> GRAPH
    IMG --> CAST
    GRAPH -->|"select a person"| PANEL
    REL --> PANEL
    SPEC --> PANEL
    CAST --> PANEL
```

| File | Responsibility |
| --- | --- |
| `index.html` | Page shell that loads the app |
| `src/main.tsx` | Mounts React and loads the global styles |
| `src/App.tsx` | Relationship and specialty data, filters, graph layout, and the whole interface |
| `src/cast.ts` | Maps each character to an actor and a photo |
| `src/credits.ts` | Source, photographer and license for each portrait |
| `src/index.css` | Styling, fonts, and the small-screen layout |
| `public/cast/` | Character portraits |
| `vite.config.ts` | Build setup, the `@` alias for `src`, and Figma Make plugins |
| `.figma/make/` | Figma Make scripts and site settings, including `site.json` |

### How the graph is drawn

| Step | What happens |
| --- | --- |
| 1. Parse | Each line of the relationship list becomes a record with a season, two people, a level, a duration and a status |
| 2. Filter | The level, season and status filters decide which records remain |
| 3. Rank | People are sorted by how many of the remaining relationships they have |
| 4. Place | The most connected people go on the inner of four rings, and the rest fill outward |
| 5. Draw | SVG lines connect the people. Nodes grow with the number of relationships, up to 10 |
| 6. Focus | Selecting or searching for a person fades everyone they aren't connected to |

### Updating the data

| To change | Edit |
| --- | --- |
| A relationship | `raw` in `src/App.tsx`, one per line: `season\|person A\|person B\|level\|duration\|status` |
| A specialty or role | `specialties` in `src/App.tsx` |
| An actor or photo | `src/cast.ts`, with the image in `public/cast/` and its credit in `src/credits.ts` |

Names must be spelled the same everywhere, because they link the data together. The tables below are a copy, so update them too.

## Relationships

| Term | Meaning |
| --- | --- |
| Season | When the relationship started on the show, or when the show introduced it if it happened earlier |
| Level | The most serious stage it reached: marriage, dating or hookup |
| Past | It happened, or began, before the show's timeline |
| (implied) | Suggested on the show but not confirmed |

<details>
<summary><b>Seasons 1–5 (42 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| 1 | Meredith Grey + Derek Shepherd | Marriage | S1–11 | Ended, he died |
| 1 | Cristina Yang + Preston Burke | Dating | S1–3 | Ended, were engaged |
| 1 | Alex Karev + Olivia Harper | Hookup | S1–2 | Ended |
| 1 | George O'Malley + Olivia Harper | Dating | S1 | Ended |
| 1 | Izzie Stevens + Hank | Dating | S1 | Ended |
| 1 | Derek Shepherd + Addison Montgomery | Marriage | Past–S3 | Divorced |
| 1 | Addison Montgomery + Mark Sloan | Dating | Past–S3 | Ended |
| 1 | Richard Webber + Adele Webber | Marriage | Past–S9 | Ended, she died |
| 1 | Miranda Bailey + Tucker Jones | Marriage | Past–S5 | Divorced |
| 1 | Thatcher Grey + Susan Grey | Marriage | Past–S3 | Ended, she died |
| 1 | Ellis Grey + Thatcher Grey | Marriage | Past | Divorced |
| 1 | Richard Webber + Ellis Grey | Dating | Past | Ended |
| 1 | Catherine Fox + Robert Avery | Marriage | Past | Divorced |
| 1 | Cristina Yang + Colin Marlowe | Dating | Past | Ended |
| 1 | Meredith Grey + Sadie Harris (implied) | Hookup | Past | Ended |
| 1 | Mark Sloan + Nancy Shepherd | Hookup | Past | Ended |
| 1 | Mark Sloan + Samantha Riley | Dating | Past | Ended |
| 2 | Alex Karev + Izzie Stevens | Marriage | S2–6, S16 | Back together |
| 2 | George O'Malley + Callie Torres | Marriage | S2–4 | Divorced |
| 2 | Izzie Stevens + Denny Duquette | Dating | S2 | Engaged, he died |
| 2 | Meredith Grey + George O'Malley | Hookup | S2 | Ended |
| 2 | Meredith Grey + Finn Dandridge | Dating | S2–3 | Ended |
| 2 | Meredith Grey + Steve Murphy | Hookup | S2 | Ended |
| 2 | Alex Karev + Callie Torres | Hookup | Past, revealed S6 | Ended |
| 2 | Joe + Walter | Dating | S2–4 | Together |
| 3 | Mark Sloan + Callie Torres | Hookup | S3–7 | Ended |
| 3 | Addison Montgomery + Alex Karev | Hookup | S3 | Ended |
| 3 | Alex Karev + Rebecca Pope (Ava) | Dating | S3–4 | Ended |
| 3 | Izzie Stevens + George O'Malley | Dating | S3–4 | Ended |
| 3 (approx.) | Derek Shepherd + Sydney Heron | Dating | One date | Ended |
| 4 | Derek Shepherd + Rose | Dating | S4–5 | Ended |
| 4 | Alex Karev + Lexie Grey | Dating | S4, S6 | Ended |
| 4 | Callie Torres + Erica Hahn | Dating | S4–5 | Ended |
| 4 | Mark Sloan + Olivia Harper (implied) | Hookup | S4 | Ended |
| 5 | Mark Sloan + Lexie Grey | Dating | S5–8 | Ended, both died |
| 5 | Cristina Yang + Owen Hunt | Marriage | S5–10 | Divorced |
| 5 | Callie Torres + Arizona Robbins | Marriage | S5–11 | Divorced |
| 5 | Megan Nowland + Steve Mostow | Marriage | S5 | Married |
| 5 | Megan Nowland + Dr. Pierce (not Maggie) | Dating | S5 | Ended |
| 5 | Arizona Robbins + Julie | Dating | One date | Ended |
| 5 | Arizona Robbins + Joanne | Dating | Past | Ended |
| 5 | Owen Hunt + Beth Whitman | Dating | Past | Ended, were engaged |

</details>

<details>
<summary><b>Seasons 6–10 (32 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| 6 | Miranda Bailey + Ben Warren | Marriage | S6–now | Married |
| 6 | Mark Sloan + Teddy Altman | Dating | S6 | Ended |
| 6 | Mark Sloan + Reed Adamson | Hookup | S6 | Ended |
| 6 | Teddy Altman + Allison Brown | Dating | Past | Ended, she died |
| 6 | Allison Brown + Claire | Dating | Past | Ended, Allison died |
| 7 | Teddy Altman + Henry Burton | Marriage | S7–8 | Ended, he died |
| 7 | Teddy Altman + Andrew Perkins | Dating | S7 | Ended |
| 7 | Jackson Avery + Lexie Grey | Dating | S7–8 | Ended |
| 7 | Mark Sloan + Amelia Shepherd | Hookup | S7 | Ended |
| 7 | Alex Karev + Lucy Fields | Dating | S7 | Ended |
| 7 | April Kepner + Robert Stark | Dating | S7 | Ended |
| 7 | Miranda Bailey + Eli Lloyd | Dating | S7 | Ended |
| 7 | Thatcher Grey + Danielle | Dating | S7–8 | Ended |
| 8 | Jackson Avery + April Kepner | Marriage | S8–12, S17–now | Back together |
| 8 | Richard Webber + Catherine Fox | Marriage | S8–now | Married |
| 8 | Mark Sloan + Julia Canner | Dating | S8 | Ended |
| 8 | Owen Hunt + unnamed woman | Hookup | S8 | Ended |
| 9 | April Kepner + Matthew Taylor | Marriage | S9–10, S14–17 | Divorced |
| 9 | Jackson Avery + Stephanie Edwards | Dating | S9–10 | Ended |
| 9 | Arizona Robbins + Lauren Boswell | Hookup | S9 | Ended |
| 9 | Cristina Yang + Darren Parker | Hookup | S9 | Ended |
| 9 | Alex Karev + Leah Murphy | Hookup | S9 | Ended |
| 9 | Alex Karev + Heather Brooks | Hookup | S9 | Ended |
| 9 | Jo Wilson + Jason Myers | Dating | S9 | Ended |
| 9 | Jo Wilson + Paul Stadler | Marriage | Past | Divorced, he died |
| 9 | Jo Wilson + Chris Cleaver | Dating | Past | Ended |
| 9 | Jo Wilson + Logan | Dating | Past | Ended |
| 10 | Alex Karev + Jo Wilson | Marriage | S10–16 | Divorced |
| 10 | Cristina Yang + Shane Ross | Hookup | S10 | Ended |
| 10 | Arizona Robbins + Leah Murphy | Hookup | S10 | Ended |
| 10 | Owen Hunt + Emma Marling | Dating | S10 | Ended |
| 10 | Preston Burke + Edra Burke | Marriage | S10 | Married |

</details>

<details>
<summary><b>Seasons 11–15 (28 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| 11 | Owen Hunt + Amelia Shepherd | Marriage | S11–15 | Divorced |
| 11 | Maggie Pierce + Ethan Boyd | Dating | S11–12 | Ended |
| 11 | Maggie Pierce + Dean | Dating | Past | Ended |
| 12 | Meredith Grey + Nathan Riggs | Dating | S12–14 | Ended |
| 12 | Meredith Grey + William Thorpe | Hookup | S12 | Ended |
| 12 | Callie Torres + Penny Blake | Dating | S12 | Ended |
| 12 | Andrew DeLuca + Maggie Pierce | Dating | S12–13 | Ended |
| 12 | Stephanie Edwards + Kyle Diaz | Dating | S12 | Ended, he died |
| 12 | Nathan Riggs + Megan Hunt | Dating | Past, S14–17 | Ended, were engaged |
| 13 | Arizona Robbins + Eliza Minnick | Dating | S13 | Ended |
| 14 | Meredith Grey + Nick Marsh | Dating | S14, S18–now | Engaged |
| 14 | Owen Hunt + Teddy Altman | Marriage | S14–22 | Back together |
| 14 | Jackson Avery + Maggie Pierce | Dating | S14–16 | Ended |
| 14 | Arizona Robbins + Carina DeLuca | Dating | S14 | Ended |
| 14 | Owen Hunt + Carina DeLuca | Hookup | S14 | Ended |
| 14 | April Kepner + Tom Koracick | Hookup | S14 | Ended |
| 14 | April Kepner + Vikram Roy | Hookup | S14 | Ended |
| 14 | Amelia Shepherd + Tom Koracick | Hookup | S14 | Ended |
| 14 | Jo Wilson + Levi Schmitt | Hookup | S14 | Ended |
| 14 | Andrew DeLuca + Sam Bello | Dating | S14 | Ended |
| 14 | Maggie Pierce + Clive Johnson | Dating | S14 | Ended |
| 14 | Tom Koracick + Dana | Marriage | Past | Divorced |
| 15 | Meredith Grey + Andrew DeLuca | Dating | S15–16 | Ended |
| 15 | Meredith Grey + John | Dating | One blind date | Ended |
| 15 | Link Lincoln + Amelia Shepherd | Dating | S15–18 | Ended |
| 15 | Teddy Altman + Tom Koracick | Dating | S15–16 | Ended |
| 15 | Levi Schmitt + Nico Kim | Dating | S15–20 | Ended |
| 15 | Link Lincoln + Bronwyn Murphy | Dating | Past | Ended |

</details>

<details>
<summary><b>Seasons 16–20 (15 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| 16 | Maggie Pierce + Winston Ndugu | Marriage | S16–19 | Divorced |
| 16 | Jackson Avery + Vic Hughes | Dating | S16 | Ended |
| 16 | Cormac Hayes + Abigail Hayes | Marriage | Past | Ended, she died |
| 17 | Jackson Avery + Jo Wilson | Hookup | S17 | Ended |
| 18 | Amelia Shepherd + Kai Bartley | Dating | S18–19 | Ended |
| 18 | Jo Wilson + Todd Eames | Dating | S18 | Ended |
| 19 | Jo Wilson + Link Lincoln | Marriage | S19–now | Married |
| 19 | Simone Griffith + Lucas Adams | Dating | S19–22 | Ended |
| 19 | Simone Griffith + Trey | Dating | Past–S19 | Ended, were engaged |
| 19 | Link Lincoln + Jules Millin | Hookup | S19 | Ended |
| 19 | Jules Millin + Blue Kwan | Dating | S19–20 | Ended |
| 19 | Mika Yasuda + Taryn Helm | Dating | S19–20 | Ended |
| 19 | Lucas Adams + Cara Ford | Hookup | S19 | Ended |
| 19 | Blue Kwan + Molly Tran | Dating | Past, S21 | Ended, were engaged |
| 20 | Winston Ndugu + Monica Beltran | Hookup | S20 | Ended |

</details>

<details>
<summary><b>Seasons 21–23 (12 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| 21 | Teddy Altman + Cass Beckman | Dating | S21–22 | Ended |
| 21 | Owen Hunt + Nora Young | Hookup | S21 | Ended |
| 21 | Cass Beckman + David Beckman | Marriage | S21 | Not confirmed |
| 21 | Jules Millin + Mika Yasuda | Dating | S21 | Ended |
| 21 | Jules Millin + Adriana | Hookup | S21 | Ended |
| 21 | Monica Beltran + Adriana | Marriage | Past | Divorced |
| 21 | Levi Schmitt + James Morgan | Dating | S21 | Left together |
| 22 | Winston Ndugu + Jules Millin | Dating | S22–now | Together |
| 22 | Amelia Shepherd + Toni Wright | Dating | S22–now | Together |
| 22 | Amelia Shepherd + Cass Beckman | Hookup | S22 | Ended |
| 22 | Simone Griffith + Wes Bryant | Dating | S22–23 | Ended |
| 22 | Lucas Adams + Katie | Dating | S22 | Ended, she died |
| 23 | No new couples yet | – | – | Lucas + Dani Spencer only planned a date |

</details>

<details>
<summary><b>Spin-offs and season not confirmed (9 relationships)</b></summary>

| Season | Couple | Level | How long | Status |
| --- | --- | --- | --- | --- |
| Spin-offs | Addison Montgomery + Jake Reilly | Marriage | Private Practice | Married |
| Spin-offs | Addison Montgomery + Sam Bennett | Dating | Private Practice | Ended |
| Spin-offs | Addison Montgomery + Pete Wilder | Dating | Private Practice | Ended |
| Spin-offs | Addison Montgomery + Kevin Nelson | Dating | Private Practice | Ended |
| Spin-offs | Amelia Shepherd + James Peterson | Dating | Private Practice | Ended, were engaged |
| Spin-offs | Amelia Shepherd + Ryan Kerrigan | Dating | Private Practice | Engaged, he died |
| Spin-offs | Carina DeLuca + Maya Bishop | Marriage | Station 19 | Married |
| Season not confirmed | Jackson Avery + Mara Keaton | Hookup | – | Ended |
| Season not confirmed | Jackson Avery + Priya | Dating | – | Ended |

</details>

## Cast

<details>
<summary><b>All 101 characters and actors</b></summary>

| Character | Actor |
| --- | --- |
| Meredith Grey | Ellen Pompeo |
| Derek Shepherd | Patrick Dempsey |
| Cristina Yang | Sandra Oh |
| Alex Karev | Justin Chambers |
| Izzie Stevens | Katherine Heigl |
| George O'Malley | T.R. Knight |
| Miranda Bailey | Chandra Wilson |
| Richard Webber | James Pickens Jr. |
| Preston Burke | Isaiah Washington |
| Addison Montgomery | Kate Walsh |
| Callie Torres | Sara Ramirez |
| Mark Sloan | Eric Dane |
| Lexie Grey | Chyler Leigh |
| Owen Hunt | Kevin McKidd |
| Arizona Robbins | Jessica Capshaw |
| Teddy Altman | Kim Raver |
| April Kepner | Sarah Drew |
| Jackson Avery | Jesse Williams |
| Jo Wilson | Camilla Luddington |
| Ben Warren | Jason George |
| Catherine Fox | Debbie Allen |
| Shane Ross | Gaius Charles |
| Leah Murphy | Tessa Ferrer |
| Stephanie Edwards | Jerrika Hinton |
| Heather Brooks | Tina Majorino |
| Maggie Pierce | Kelly McCreary |
| Amelia Shepherd | Caterina Scorsone |
| Nathan Riggs | Martin Henderson |
| Andrew DeLuca | Giacomo Gianniotti |
| Carina DeLuca | Stefania Spampinato |
| Levi Schmitt | Jake Borelli |
| Nico Kim | Alex Landi |
| Link Lincoln | Chris Carmack |
| Tom Koracick | Greg Germann |
| Cormac Hayes | Richard Flood |
| Winston Ndugu | Anthony Hill |
| Taryn Helm | Jaicy Elliot |
| Nick Marsh | Scott Speedman |
| Kai Bartley | E.R. Fightmaster |
| Simone Griffith | Alexis Floyd |
| Lucas Adams | Niko Terho |
| Jules Millin | Adelaide Kane |
| Blue Kwan | Harry Shum Jr. |
| Mika Yasuda | Midori Francis |
| Wes Bryant | Trevor Jackson |
| Toni Wright | Jen Landon |
| Cass Beckman | Sophia Bush |
| Monica Beltran | Natalie Morales |
| Nora Young | Floriana Lima |
| James Morgan | Michael Thomas Grant |
| Molly Tran | Dianne Doan |
| Trey | Will Martinez |
| Ellis Grey | Kate Burton |
| Thatcher Grey | Jeff Perry |
| Susan Grey | Mare Winningham |
| Adele Webber | Loretta Devine |
| Robert Avery | Eric Roberts |
| Tucker Jones | Cress Williams |
| Nancy Shepherd | Embeth Davidtz |
| Megan Hunt | Abigail Spencer |
| Denny Duquette | Jeffrey Dean Morgan |
| Finn Dandridge | Chris O'Donnell |
| Hank | Jonathan Scarfe |
| Olivia Harper | Sarah Utterback |
| Joe | Steven W. Bailey |
| Sydney Heron | Kali Rocha |
| Colin Marlowe | Roger Rees |
| Rebecca Pope (Ava) | Elizabeth Reaser |
| Rose | Lauren Stamile |
| Erica Hahn | Brooke Smith |
| Sadie Harris | Melissa George |
| Steve Mostow | Mark Saul |
| Megan Nowland | Molly Kidder |
| Reed Adamson | Nora Zehetner |
| Allison Brown | Sherri Saum |
| Henry Burton | Scott Foley |
| Andrew Perkins | James Tupper |
| Lucy Fields | Rachael Taylor |
| Robert Stark | Peter MacNicol |
| Eli Lloyd | Daniel Sunjata |
| Julia Canner | Holley Fain |
| Matthew Taylor | Justin Bruening |
| Lauren Boswell | Hilarie Burton |
| Darren Parker | Steven Culp |
| Jason Myers | Charles Michael Davis |
| Paul Stadler | Matthew Morrison |
| Emma Marling | Marguerite Moreau |
| Penny Blake | Samantha Sloyan |
| William Thorpe | Scott Elrod |
| Kyle Diaz | Wilmer Valderrama |
| Eliza Minnick | Marika Dominczyk |
| Sam Bello | Jeanine Mason |
| Vikram Roy | Rushi Kota |
| Vic Hughes | Barrett Doss |
| Maya Bishop | Danielle Savre |
| Jake Reilly | Benjamin Bratt |
| Sam Bennett | Taye Diggs |
| Pete Wilder | Tim Daly |
| Kevin Nelson | David Sutcliffe |
| James Peterson | Matt Long |
| Ryan Kerrigan | Wes Brown |

</details>

## Specialties and roles

<details>
<summary><b>Doctors (80)</b></summary>

| Character | Specialty | Group |
| --- | --- | --- |
| Derek Shepherd | Neurosurgery | Neurosurgery |
| Amelia Shepherd | Neurosurgery | Neurosurgery |
| Tom Koracick | Neurosurgery | Neurosurgery |
| Lexie Grey | Resident, leaning neurosurgery | Neurosurgery |
| Lucas Adams | Resident, considering neurosurgery in S23 | Neurosurgery |
| Kai Bartley | Neuroscience research (not a surgeon) | Neurosurgery |
| Cristina Yang | Cardiothoracic surgery | Cardiothoracic surgery |
| Preston Burke | Cardiothoracic surgery | Cardiothoracic surgery |
| Erica Hahn | Cardiothoracic surgery | Cardiothoracic surgery |
| Teddy Altman | Cardiothoracic surgery | Cardiothoracic surgery |
| Maggie Pierce | Cardiothoracic surgery | Cardiothoracic surgery |
| Nathan Riggs | Cardiothoracic surgery | Cardiothoracic surgery |
| Winston Ndugu | Cardiothoracic surgery | Cardiothoracic surgery |
| Colin Marlowe | Cardiothoracic surgery | Cardiothoracic surgery |
| Darren Parker | Cardiothoracic surgery | Cardiothoracic surgery |
| David Beckman | Cardiothoracic surgery | Cardiothoracic surgery |
| Shane Ross | Resident, cardiothoracic | Cardiothoracic surgery |
| Jules Millin | Resident, aiming for cardiothoracic | Cardiothoracic surgery |
| Meredith Grey | General surgery | General surgery |
| Miranda Bailey | General surgery | General surgery |
| Richard Webber | General surgery | General surgery |
| Ellis Grey | General surgery | General surgery |
| Andrew DeLuca | General surgery | General surgery |
| Sydney Heron | General surgery | General surgery |
| Owen Hunt | Trauma surgery | Trauma surgery |
| April Kepner | Trauma surgery | Trauma surgery |
| Megan Hunt | Army trauma surgeon | Trauma surgery |
| Cass Beckman | Trauma surgery | Trauma surgery |
| George O'Malley | Resident, chose trauma | Trauma surgery |
| Mark Sloan | Plastic surgery and ENT | Plastic surgery |
| Jackson Avery | Plastic surgery and ENT | Plastic surgery |
| Toni Wright | Plastic surgery | Plastic surgery |
| Lauren Boswell | Craniofacial surgery | Plastic surgery |
| Ben Warren | Anesthesiology first, now a plastics fellow | Plastic surgery |
| Callie Torres | Orthopedic surgery | Orthopedic surgery |
| Link Lincoln | Orthopedic surgery | Orthopedic surgery |
| Nico Kim | Orthopedic surgery | Orthopedic surgery |
| Alex Karev | Pediatric surgery | Pediatric surgery |
| Arizona Robbins | Pediatric and fetal surgery | Pediatric surgery |
| Robert Stark | Pediatric surgery | Pediatric surgery |
| Cormac Hayes | Pediatric surgery | Pediatric surgery |
| Monica Beltran | Pediatric surgery | Pediatric surgery |
| Levi Schmitt | Resident, left for pediatric surgery | Pediatric surgery |
| Addison Montgomery | OB-GYN and neonatal surgery | OB-GYN and fertility |
| Jo Wilson | OB-GYN, after general surgery. She quit in the S23 premiere, then was back treating patients | OB-GYN and fertility |
| Carina DeLuca | OB-GYN | OB-GYN and fertility |
| Lucy Fields | OB-GYN | OB-GYN and fertility |
| Nancy Shepherd | OB-GYN | OB-GYN and fertility |
| Emma Marling | Maternal-fetal medicine | OB-GYN and fertility |
| Jason Myers | OB-GYN resident | OB-GYN and fertility |
| Jake Reilly | Fertility and OB-GYN | OB-GYN and fertility |
| Catherine Fox | Urology | Other specialties |
| Nick Marsh | Transplant surgery | Other specialties |
| Izzie Stevens | Surgical oncology (revealed in S16) | Other specialties |
| Julia Canner | Ophthalmology | Other specialties |
| Ethan Boyd | Radiology | Other specialties |
| Andrew Perkins | Psychiatry, trauma counseling | Other specialties |
| Sam Bennett | Internal medicine and cardiac surgery | Other specialties |
| Pete Wilder | Alternative medicine | Other specialties |
| James Peterson | Emergency medicine | Other specialties |
| William Thorpe | Army doctor, exact field not confirmed | Other specialties |
| Paul Stadler | Surgeon, field not confirmed | Other specialties |
| Eliza Minnick | Residency program consultant | Other specialties |
| Simone Griffith | Surgical resident | Residents and interns, no specialty set |
| Blue Kwan | Surgical resident | Residents and interns, no specialty set |
| Mika Yasuda | Surgical resident | Residents and interns, no specialty set |
| Taryn Helm | Surgical resident | Residents and interns, no specialty set |
| Stephanie Edwards | Surgical resident | Residents and interns, no specialty set |
| Leah Murphy | Surgical resident | Residents and interns, no specialty set |
| Penny Blake | Surgical resident | Residents and interns, no specialty set |
| Reed Adamson | Surgical resident | Residents and interns, no specialty set |
| Wes Bryant | Surgical intern | Residents and interns, no specialty set |
| Heather Brooks | Surgical intern | Residents and interns, no specialty set |
| Sadie Harris | Surgical intern | Residents and interns, no specialty set |
| Steve Mostow | Surgical intern | Residents and interns, no specialty set |
| Megan Nowland | Surgical intern | Residents and interns, no specialty set |
| Dr. Pierce (not Maggie) | Surgical intern | Residents and interns, no specialty set |
| Sam Bello | Surgical intern | Residents and interns, no specialty set |
| Vikram Roy | Surgical intern | Residents and interns, no specialty set |
| Cara Ford | Internal medicine intern | Residents and interns, no specialty set |

</details>

<details>
<summary><b>Not doctors (26)</b></summary>

| Character | Job or role |
| --- | --- |
| Olivia Harper | Nurse |
| Rose | Scrub nurse |
| Eli Lloyd | Nurse |
| Matthew Taylor | Paramedic |
| Maya Bishop | Firefighter |
| Vic Hughes | Firefighter |
| Finn Dandridge | Veterinarian |
| James Morgan | Hospital chaplain |
| Kevin Nelson | Police officer |
| Joe | Bartender and bar owner |
| Hank | Hockey player |
| Thatcher Grey | Professor |
| Robert Avery | Diner owner |
| Kyle Diaz | Musician, patient |
| Denny Duquette | Patient |
| Rebecca Pope (Ava) | Patient |
| Henry Burton | Patient |
| Steve Murphy | Patient |
| Katie | Patient |
| Nora Young | Patient, Owen's childhood friend |
| Molly Tran | Patient, Blue's ex-fiancée |
| Adele Webber | Richard's wife |
| Susan Grey | Lexie's mother |
| Tucker Jones | Bailey's ex-husband |
| Ryan Kerrigan | Amelia's ex-fiancé |
| Allison Brown | Teddy's best friend |

</details>

## Credits

Cast portraits come from Wikimedia Commons and TVmaze. Each one is credited on the site under "Photo credits", and the sources and licenses are listed in [`src/credits.ts`](src/credits.ts). This is a fan project and is not affiliated with ABC or the makers of *Grey's Anatomy*.
