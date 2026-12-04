// Each layout is drawn as a CSS-grid wireframe. `areas` map grid-area names to
// a block kind (rendered visually by public/app.js) and a short label.
export const LAYOUTS = Object.freeze([
  {
    id: 'two-column',
    name: 'A. Två kolumner + Skills i full bredd',
    summary:
      'Minsta ändringen från idag: texten till vänster, fotot till höger och Skills flyttas ut under båda kolumnerna.',
    pros: ['Liten refaktor av About.tsx', 'Löser den tomma högerytan', 'Skills får plats med 6–8 cirklar per rad'],
    cons: ['Fortfarande ett långt textblock', 'Ingen tydlig ingång i texten'],
    desktop: {
      columns: '2fr 1fr',
      rows: 'auto auto',
      template: '"bio photo" "skills skills"',
    },
    mobile: { columns: '1fr', rows: 'auto', template: '"photo" "bio" "skills"' },
    areas: {
      bio: { kind: 'text', label: 'Biografi', lines: 9 },
      photo: { kind: 'photo', label: 'Foto' },
      skills: { kind: 'circles', label: 'Skills', count: 8 },
    },
    css: `gridTemplateColumns: 'minmax(0, 2fr) minmax(220px, 1fr)',
gridTemplateAreas: '"bio photo" "skills skills"',`,
  },
  {
    id: 'hero-intro',
    name: 'B. Hero med ingress överst',
    summary:
      'Foto och en kort ingress (vem du är + nuvarande roll) bredvid varandra överst. Resten av berättelsen följer i en smal läskolumn.',
    pros: ['Rekryteraren ser roll och ansikte direkt', 'Lättläst textkolumn (~65ch)', 'Tydlig hierarki'],
    cons: ['Kräver att texten delas i ingress + brödtext i data.tsx'],
    desktop: {
      columns: '1fr 2fr',
      rows: 'auto auto auto',
      template: '"photo intro" "story story" "skills skills"',
    },
    mobile: { columns: '1fr', rows: 'auto', template: '"photo" "intro" "story" "skills"' },
    areas: {
      photo: { kind: 'photo', label: 'Foto' },
      intro: { kind: 'lead', label: 'Ingress: roll på Skandia', lines: 3 },
      story: { kind: 'text', label: 'Bakgrund & fritid', lines: 6, narrow: true },
      skills: { kind: 'circles', label: 'Skills', count: 8 },
    },
    css: `gridTemplateColumns: '260px minmax(0, 1fr)',
gridTemplateAreas: '"photo intro" "story story" "skills skills"',`,
  },
  {
    id: 'sticky-sidebar',
    name: 'C. Sticky sidokolumn med foto + skills',
    summary:
      'En smal sidokolumn med foto och skills som chips följer med när man scrollar. Huvudkolumnen innehåller bara texten.',
    pros: ['Skills alltid synliga', 'Kompakt: chips tar mindre plats än cirklar', 'Känns som en profilsida'],
    cons: ['Cirkeldesignen byts mot chips', 'Sidokolumnen blir lång om skills växer'],
    desktop: {
      columns: '1fr 2fr',
      rows: 'auto auto',
      template: '"photo bio" "skills bio"',
    },
    mobile: { columns: '1fr', rows: 'auto', template: '"photo" "bio" "skills"' },
    areas: {
      photo: { kind: 'photo', label: 'Foto (sticky)' },
      skills: { kind: 'chips', label: 'Skills som chips', count: 10 },
      bio: { kind: 'text', label: 'Biografi', lines: 12 },
    },
    css: `gridTemplateColumns: '280px minmax(0, 1fr)',
gridTemplateAreas: '"photo bio" "skills bio"',
// sidokolumnens wrapper: position: 'sticky', top: '6rem'`,
  },
  {
    id: 'cards',
    name: 'D. Innehållskort',
    summary:
      'Dela texten i tre kort: "Idag", "Min väg hit" och "Utanför jobbet". Foto och skills får egna kort i samma rutnät.',
    pros: ['Lätt att skumma', 'Varje kort kan få en ikon', 'Passar framer-motion: korten kan animeras in i tur och ordning'],
    cons: ['Mer struktur i data.tsx (rubrik per stycke)', 'Kan kännas uppstyckat om korten blir för små'],
    desktop: {
      columns: '1fr 1fr 1fr',
      rows: 'auto auto auto',
      template: '"now now photo" "path life photo" "skills skills skills"',
    },
    mobile: { columns: '1fr', rows: 'auto', template: '"photo" "now" "path" "life" "skills"' },
    areas: {
      now: { kind: 'card', label: 'Idag: Skandia', lines: 3 },
      path: { kind: 'card', label: 'Min väg hit', lines: 4 },
      life: { kind: 'card', label: 'Utanför jobbet', lines: 4 },
      photo: { kind: 'photo', label: 'Foto' },
      skills: { kind: 'circles', label: 'Skills', count: 8 },
    },
    css: `gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
gridTemplateAreas: '"now now photo" "path life photo" "skills skills skills"',`,
  },
  {
    id: 'timeline',
    name: 'E. Tidslinje',
    summary:
      'Berättelsen som en tidslinje: 2014 ASP.NET → frontendutbildning → COOP 2018–2019 → Skandia idag. Fritid och CS:GO som en kort avslutning.',
    pros: ['Visar utveckling över tid', 'Kopplar ihop About med Projects', 'Unikt jämfört med vanliga portfolios'],
    cons: ['Störst omskrivning av innehållet', 'Överlappar delvis Projects-sektionen'],
    desktop: {
      columns: '2fr 1fr',
      rows: 'auto auto auto',
      template: '"timeline photo" "timeline outro" "skills skills"',
    },
    mobile: { columns: '1fr', rows: 'auto', template: '"photo" "timeline" "outro" "skills"' },
    areas: {
      timeline: { kind: 'timeline', label: 'Tidslinje', steps: ['2014', '2016', '2018', 'Idag'] },
      photo: { kind: 'photo', label: 'Foto' },
      outro: { kind: 'text', label: 'Utanför jobbet', lines: 3 },
      skills: { kind: 'circles', label: 'Skills', count: 8 },
    },
    css: `gridTemplateColumns: 'minmax(0, 2fr) minmax(220px, 1fr)',
gridTemplateAreas: '"timeline photo" "timeline outro" "skills skills"',`,
  },
  {
    id: 'grouped-skills',
    name: 'F. Text överst, grupperade skills under',
    summary:
      'Foto och text i två kolumner, därefter skills uppdelade i grupper (Språk, Ramverk, Styling, CMS) sida vid sida.',
    pros: ['Skills blir lätta att skanna', 'Visar bredd och djup', 'Fungerar med både cirklar och chips'],
    cons: ['Kräver gruppering i data.tsx', 'Grupperna blir ojämnt långa'],
    desktop: {
      columns: '1fr 1fr 1fr 1fr',
      rows: 'auto auto',
      template: '"bio bio bio photo" "g1 g2 g3 g4"',
    },
    mobile: { columns: '1fr 1fr', rows: 'auto', template: '"photo photo" "bio bio" "g1 g2" "g3 g4"' },
    areas: {
      bio: { kind: 'text', label: 'Biografi', lines: 7 },
      photo: { kind: 'photo', label: 'Foto' },
      g1: { kind: 'group', label: 'Språk', count: 4 },
      g2: { kind: 'group', label: 'Ramverk', count: 2 },
      g3: { kind: 'group', label: 'Styling', count: 4 },
      g4: { kind: 'group', label: 'CMS', count: 1 },
    },
    css: `gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
gridTemplateAreas: '"bio bio bio photo" "g1 g2 g3 g4"',`,
  },
]);

export const LAYOUT_IDS = new Set(LAYOUTS.map((layout) => layout.id));
