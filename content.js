/* ============================================================
   EDIT THIS FILE to fill in your site.
   Each section is a list. Copy an entry { ... }, paste it below
   the last one (keep the comma between entries), and fill it in.
   Empty fields ("") are simply hidden on the page.
   Images go in the images/ folder; use the path, e.g.
   "images/publications/my-paper.png".
   ============================================================ */

const SITE = {
  name: "Dora Balog",
  tagline: "",            // e.g. "PhD Candidate, Biomedical Engineering · Boston University"
  photo: "images/headshot.jpg",

  // Bio: one string per paragraph.
  bio: [
    "Dora is a PhD Candidate in Biomedical Engineering at Boston University. Her research focuses on validating statistical methods against biophysically detailed compartmental models of the brain. She also serves as the President of BU's Graduate Women in Science and Engineering (GWISE) and hosts the Neurophotonics Podcast.",
  ],

  // Links in the header. Leave "" to hide one.
  links: {
    email: "",            // e.g. "you@bu.edu"
    linkedin: "https://www.linkedin.com/in/dorabalog/",
    github: "https://github.com/dorabalog",
    scholar: "",          // Google Scholar URL
    orcid: "https://orcid.org/0009-0004-5296-5725",
    cv: "",               // e.g. "files/CV.pdf" (put the PDF in a files/ folder)
  },
};

/* ---------- PROJECTS ---------- */
const PROJECTS = [
  {
    title: "Neurophotonics Podcast",
    year: "2024–2026 · 10 episodes",
    description:
      "Host of the Boston University Neurophotonics Center podcast, interviewing researchers about breakthroughs across neuroscience, photonics, and data science.",
    image: "images/projects/npc-podcast.jpg",
    tags: ["Science communication", "Podcast"],
    links: [
      { label: "Website", url: "https://www.bu.edu/neurophotonics/news-events/neurophotonics-podcast/" },
    ],
  },
  {
    title: "Behavior Tracking",
    year: "2023",
    description:
      "Tools for tracking pupillometry and whisker activity in mouse experiments.",
    image: "",            // e.g. "images/projects/behavior-tracking.gif"
    tags: ["Python", "Computer vision", "Neuroscience"],
    links: [
      { label: "Code", url: "https://github.com/dorabalog/behavior-tracking" },
    ],
  },
  // {
  //   title: "",
  //   year: "",
  //   description: "",
  //   image: "",
  //   tags: [],
  //   links: [{ label: "Code", url: "" }],
  // },
];

/* ---------- PUBLICATIONS ---------- */
// thumbnail: a small image from the paper/journal page (a figure or the
// journal's preview image). Save it in images/publications/.
const PUBLICATIONS = [
  {
    title: "The neurovascular impulse response function differentially reflects intrinsic neuromodulation across cortical regions",
    authors: "B. Rauscher, N. Fomin-Thunemann, S. Kura, P. Doran, P. Perez, K. Kılıç, E. Martin, D. Balog, … D. Boas, A. Devor",
    venue: "Nature Neuroscience",
    year: "2026",
    url: "https://doi.org/10.1038/s41593-026-02239-7",
    thumbnail: "images/publications/natneuro-2026-irf.jpg",
    links: [
      { label: "Paper", url: "https://doi.org/10.1038/s41593-026-02239-7" },
      { label: "Preprint", url: "https://doi.org/10.1101/2024.09.14.612514" },
    ],
  },
  {
    title: "Widefield in vivo imaging system with two fluorescence and two reflectance channels, a single sCMOS detector, and shielded illumination",
    authors: "P. Doran, N. Fomin-Thunemann, R. Tang, D. Balog, B. Zimmerman, K. Kılıç, … I. Chen, M. Thunemann",
    venue: "Neurophotonics",
    year: "2024",
    url: "https://doi.org/10.1117/1.NPh.11.3.034310",
    thumbnail: "images/publications/nph-2024-widefield.jpg",
    links: [
      { label: "Paper", url: "https://doi.org/10.1117/1.NPh.11.3.034310" },
    ],
  },
  // {
  //   title: "",
  //   authors: "",       // your name is bolded automatically
  //   venue: "",         // journal / conference
  //   year: "",
  //   url: "",           // link to the paper
  //   thumbnail: "",
  //   links: [{ label: "PDF", url: "" }, { label: "Code", url: "" }],
  // },
];

/* ---------- PEER REVIEW ---------- */
// Journals you've reviewed for (from ORCID). Add a year to "years" for repeat reviews.
const REVIEWS = [
  {
    journal: "Communications Biology",
    publisher: "Springer Nature",
    years: "2025",
    url: "https://www.nature.com/commsbio/",
  },
];
// Link shown under the list so people can verify reviews on ORCID.
const REVIEWS_PROFILE = "https://orcid.org/0009-0004-5296-5725";

/* ---------- WRITING ---------- */
// Essays. "on" is the word(s) after the emphasized "On" in the title.
// Each essay has its own page in the essays/ folder.
const WRITING = [
  {
    on: "Tracking Mental Health",
    subtitle: "Translating neural subprocess detection to wearable mental-health monitoring",
    year: "2026",
    course: "EK 777 · Research Practice within Industry",
    excerpt: "Why do we track our sleep, heart rate, and steps every day, but assess mental health only every few weeks in a clinic? A proposal for bringing an algorithmic depression biomarker to everyday wearables.",
    url: "essays/on-tracking-mental-health.html",
  },
  {
    on: "Trust in Science",
    subtitle: "Theo Baker v Marc Tessier-Lavigne: the fall of the 11th president of Stanford University",
    year: "2024",
    course: "EK 800 · Ethics (Responsible Conduct of Research)",
    excerpt: "How power, legal pressure, and the race for faster results shape the integrity of science, and what changes when generative AI can fabricate a figure from a prompt.",
    url: "essays/on-trust-in-science.html",
  },
];

/* ---------- TALKS & POSTERS ---------- */
// Newest first. thumbnail = small image; image = full-size version opened on click.
const TALKS = [
  {
    type: "Talk",
    title: "Spectral Impacts of Cholinergic Control and Rate-Dependent Calcium Dynamics in L5PCs",
    event: "9th Annual Neurophotonics Symposium, Boston University (selected 3-minute talk)",
    location: "Boston, MA",
    date: "Jan 2026",
    thumbnail: "images/talks/npc-symposium-2026-thumb.jpg",
    image: "images/talks/npc-symposium-2026.jpg",
    imageLabel: "View slide",
    links: [{ label: "Symposium", url: "https://www.bu.edu/neurophotonics/news-events/9th-annual-neurophotonics-symposium/" }],
  },
  {
    type: "Invited talk",
    title: "Tudomány határok nélkül Újvidéktől Bostonig (Science Without Borders: From Novi Sad to Boston)",
    event: "Európa Kollégium",
    location: "Novi Sad, Serbia",
    date: "Jan 2026",
    thumbnail: "images/talks/europa-kollegium-talk.jpg",
    links: [{ label: "Article (in Hungarian)", url: "https://europakollegium.com/tudomany-hatarok-nelkul-ujvidektol-bostonig/" }],
  },
  {
    type: "Poster",
    title: "Simulating the spectral impacts of cholinergic control and rate-dependent calcium in layer 5 pyramidal neurons",
    authors: "D. Balog, D. Bogatova, H. Nguyen, A. Devor, E.P. Stephen",
    event: "Society for Neuroscience (SfN) 2025",
    location: "San Diego, CA",
    date: "Nov 2025",
    thumbnail: "images/talks/sfn-2025-thumb.jpg",
    image: "images/talks/sfn-2025.jpg",
  },
  {
    type: "Poster",
    title: "Graduate Women in Science and Engineering (GWISE) at BU",
    event: "BU College of Engineering Summit 2025",
    location: "Boston, MA",
    date: "2025",
    thumbnail: "images/talks/gwise-eng-summit-2025-thumb.jpg",
    image: "images/talks/gwise-eng-summit-2025.jpg",
  },
  {
    type: "Poster",
    title: "Cholinergic inputs modulate excitability in layer 5 pyramidal neurons",
    authors: "D. Balog, H. Nguyen, A. Devor, E.P. Stephen",
    event: "CRA-WP Grad Cohort for Women 2025",
    location: "Denver, CO",
    date: "Apr 2025",
    thumbnail: "images/talks/crawp-2025-thumb.jpg",
    image: "images/talks/crawp-2025.jpg",
  },
  // {
  //   type: "Talk",      // "Talk", "Poster", "Invited talk", "Panel", ...
  //   title: "",
  //   authors: "",       // optional; your name is bolded automatically
  //   event: "",         // e.g. "Society for Neuroscience 2026"
  //   location: "",      // e.g. "San Diego, CA"
  //   date: "",          // e.g. "Nov 2026"
  //   links: [{ label: "Slides", url: "" }, { label: "Poster", url: "" }],
  // },
];

/* ---------- AWARDS & FELLOWSHIPS ---------- */
const AWARDS = [
  {
    title: "Dositeja Fund for Postgraduate Studies at World's Leading Universities",
    organization: "",
    year: "2022–present",
  },
  {
    title: "Travel Award: AAAS Catalyzing Advocacy in Science and Engineering Workshop",
    organization: "AAAS",
    year: "2025",
  },
  {
    title: "Travel Award: Flatiron Institute Software Workshop",
    organization: "Flatiron Institute",
    year: "2025",
  },
  {
    title: "Travel Award: CRA-WP Grad Cohort for Women Workshop",
    organization: "CRA-WP",
    year: "2025",
  },
  {
    title: "Travel Award: Allen Institute Modeling Workshop",
    organization: "Allen Institute",
    year: "2024",
  },
  {
    title: "Travel Award: BRAIN NeuroAI Workshop",
    organization: "NIH BRAIN Initiative",
    year: "2024",
  },
  {
    title: "Best Master's Student Award in Biomedical Engineering",
    organization: "",
    year: "2021/22",
  },
  {
    title: "Schneider Go Green 2021: 1st Prize (Southeast Europe), 3rd Prize (Europe)",
    organization: "Schneider Electric",
    year: "2021",
    description: "Electronic skin tattoo that monitors lung capacity and respiratory rate for patients with pulmonary diseases and viral infections.",
    url: "https://www.linkedin.com/posts/doras-testimonial-schneider-go-green-2022-ugcPost-6891666033027944448-v3Jo/",
  },
  // {
  //   title: "",
  //   organization: "",  // who gave it
  //   year: "",
  //   description: "",   // optional, one line
  //   url: "",           // optional
  // },
];

/* ---------- CERTIFICATIONS & COURSES ---------- */
// For courses outside your field (e.g. IP law), set status to
// "In progress" while you're taking them, "Completed" when done.
const CERTIFICATIONS = [
  {
    title: "Basic Patent Law Virtual Course",
    issuer: "Morrison Foerster LLP · GSAS Harvard Biotech Club",
    date: "Nov 2026",
    status: "Completed",
    url: "images/certificates/basic-patent-law-2026.jpg",
  },
  {
    title: "Certificate of Recognition: Judge, ABRCMS 2025",
    issuer: "RocketJudge · Annual Biomedical Research Conference for Minoritized Scientists",
    date: "Nov 2025",
    status: "",
    url: "https://credsverse.com/credentials/9ba2dfbd-74b6-41d6-9ee7-6c98ff6a255c",
  },
  // {
  //   title: "",         // e.g. "Intellectual Property Law"
  //   issuer: "",        // e.g. "Coursera · University of Pennsylvania"
  //   date: "",          // e.g. "2026"
  //   status: "",        // "In progress" or "Completed"
  //   url: "",           // certificate or course link
  // },
];

/* ---------- NEWS / MEDIA ---------- */
// Newest first.
const NEWS = [
  {
    date: "Nov 2026",
    title: "Moderated the GWISE 2026 Keynote fireside chat with Dr. Mary Lou Jepsen",
    source: "Graduate Women in Science and Engineering (GWISE) at BU",
    url: "",
    thumbnail: "images/news/gwise-keynote-2026.jpg",
    links: [
      { label: "LinkedIn post", url: "https://lnkd.in/p/gCBVV-QG" },
      { label: "LinkedIn post", url: "https://lnkd.in/p/gyU-m6_Y" },
      { label: "LinkedIn post", url: "https://lnkd.in/p/gYx7rVwy" },
    ],
  },
  {
    date: "Sep 2026",
    title: "Catalyst Summit 2026",
    source: "BU College of Engineering",
    url: "https://www.bu.edu/eng/research-impact/catalyst-summit-2026/",
    thumbnail: "images/news/catalyst-summit.jpg",
    links: [
      { label: "LinkedIn post", url: "https://lnkd.in/p/ej3-BjgG" },
      { label: "LinkedIn post", url: "https://lnkd.in/p/ebVTUwBv" },
    ],
  },
  {
    date: "Jan 2026",
    title: "Tudomány határok nélkül Újvidéktől Bostonig (Science Without Borders: From Novi Sad to Boston)",
    source: "Európa Kollégium · in Hungarian",
    url: "https://europakollegium.com/tudomany-hatarok-nelkul-ujvidektol-bostonig/",
    thumbnail: "images/news/europa-kollegium.jpg",
  },
  {
    date: "Jul 2025",
    title: "One of Myriad Ways to Prepare for a Dissertation Defense",
    source: "BU Today",
    url: "https://www.bu.edu/today/close-ups/2025/knitting/",
    thumbnail: "images/news/bu-today-knitting.jpg",
  },
  {
    date: "Mar 2025",
    title: "Ambassadors for those underrepresented in STEM",
    source: "BU College of Engineering",
    url: "https://www.bu.edu/eng/2025/03/11/ambassadors-for-those-underrepresented-in-stem/",
    thumbnail: "images/news/abrcms-judges.jpg",
  },
  {
    date: "Jan 2022",
    title: "Testimonial: Schneider Go Green 2021 (video interview)",
    source: "Schneider Electric · LinkedIn",
    url: "https://www.linkedin.com/posts/doras-testimonial-schneider-go-green-2022-ugcPost-6891666033027944448-v3Jo/",
    thumbnail: "images/news/schneider-go-green.jpg",
  },
  // {
  //   date: "",          // e.g. "Nov 2026"
  //   title: "",
  //   source: "",        // e.g. "BU Today"
  //   url: "",
  //   thumbnail: "",     // optional
  //   links: [],         // optional extra links, e.g. [{ label: "LinkedIn post", url: "" }]
  // },
];
