export const TIPS = Object.freeze([
  {
    id: 'grid-layout',
    category: 'Layout',
    priority: 'Hög',
    title: 'Byt flex-raden mot CSS Grid med namngivna ytor',
    file: 'src/components/About/About.tsx',
    problem:
      'Content är en flex-rad från 1100px där Biography får 50% och fotot resten. Allt som hamnar i Biography (även Skills) trycks in i den halva kolumnen, och ytan under fotot blir tom.',
    suggestion:
      'Låt Content vara ett grid med namngivna ytor. Då styr du placeringen per breakpoint utan att flytta JSX, och mobilordningen blir enkel att ändra.',
    code: `const Content = styled('div')({
  display: 'grid',
  gap: '2rem',
  gridTemplateAreas: '"bio" "photo" "skills"',
  '@media (min-width: 1100px)': {
    gridTemplateColumns: 'minmax(0, 1fr) 280px',
    gridTemplateAreas: '"bio photo" "skills skills"',
    alignItems: 'start',
  },
});
// Biography: { gridArea: 'bio' }, ProfileFrame: { gridArea: 'photo' }`,
  },
  {
    id: 'skills-own-row',
    category: 'Layout',
    priority: 'Hög',
    title: 'Flytta <Skills /> ut ur Biography',
    file: 'src/components/About/About.tsx',
    problem:
      'Skills renderas inuti Biography. Därför ärver listan 50%-bredden, cirklarna radbryts efter fyra stycken och den högra halvan av sidan står tom.',
    suggestion:
      'Rendera Skills som ett eget syskon till Biography och ProfileFrame och ge det gridArea "skills" så att det sträcker sig över hela bredden.',
    code: `<Content>
  <Biography>{/* rubrik + stycken */}</Biography>
  <ProfileFrame>{/* foto */}</ProfileFrame>
  <SkillsArea><Skills /></SkillsArea>
</Content>

const SkillsArea = styled('div')({ gridArea: 'skills' });`,
  },
  {
    id: 'photo-size',
    category: 'Layout',
    priority: 'Medel',
    title: 'Ge fotot mer tyngd och låt det följa med',
    file: 'src/components/About/About.tsx',
    problem:
      'ProfileImage är låst till 150×250px och ser litet ut bredvid det stora textblocket.',
    suggestion:
      'Låt bilden fylla sin grid-kolumn (t.ex. 280px) med fast bildförhållande. På desktop kan ramen vara sticky så att den följer med medan man läser.',
    code: `const ProfileImage = styled('img')({
  display: 'block',
  width: '100%',
  aspectRatio: '3 / 4',
  objectFit: 'cover',
  borderRadius: '10px',
});

// ProfileFrame, inom @media (min-width: 1100px):
// position: 'sticky', top: '6rem'`,
  },
  {
    id: 'breakpoints',
    category: 'Layout',
    priority: 'Medel',
    title: 'Samla breakpoints och ta bort 767/768-glappet',
    file: 'src/components/About/About.tsx',
    problem:
      'useMediaQuery använder min-width: 767px medan CSS använder 768px och 1100px. Vid exakt 767px visas BackgroundTitle och PhotoLayer med mobilstilar.',
    suggestion:
      'Lägg breakpoints i en delad konstant (t.ex. src/utils/theme.ts) och använd samma värde i både useMediaQuery och styled-komponenterna.',
    code: `export const breakpoints = { md: 768, lg: 1100 } as const;
export const mq = {
  md: \`@media (min-width: \${breakpoints.md}px)\`,
  lg: \`@media (min-width: \${breakpoints.lg}px)\`,
};

const isDesktop = useMediaQuery(\`(min-width: \${breakpoints.md}px)\`);`,
  },
  {
    id: 'paragraph-spacing',
    category: 'Typografi',
    priority: 'Hög',
    title: 'Ge styckena luft',
    file: 'src/components/About/About.tsx',
    problem:
      'BiographyParagraph har margin: 0, så fem stycken flyter ihop till en textvägg. Det syns tydligt i skärmdumpen.',
    suggestion:
      'Lägg till avstånd mellan styckena och lite högre radavstånd.',
    code: `const BiographyParagraph = styled('p')({
  margin: '0 0 1em',
  lineHeight: 1.6,
  '&:last-of-type': { marginBottom: 0 },
});`,
  },
  {
    id: 'line-length',
    category: 'Typografi',
    priority: 'Hög',
    title: 'Begränsa radlängden',
    file: 'src/components/About/About.tsx',
    problem:
      'Raderna blir långa när texten fyller hela kolumnen, vilket gör det svårare att hitta nästa rad.',
    suggestion:
      'Ungefär 60–75 tecken per rad är lättläst. Sätt maxWidth på brödtexten.',
    code: `const BiographyBody = styled('div')({
  maxWidth: '65ch',
  /* ... */
});`,
  },
  {
    id: 'font-size',
    category: 'Typografi',
    priority: 'Medel',
    title: 'Mjukare textstorlek med clamp()',
    file: 'src/components/About/About.tsx',
    problem:
      'Brödtexten hoppar från 16px till 24px vid 768px. 24px är stort för löptext och gör blocket väldigt högt.',
    suggestion:
      'Låt storleken skala mjukt mellan ett min- och maxvärde i stället för ett hårt hopp.',
    code: `const BiographyBody = styled('div')({
  fontSize: 'clamp(1rem, 0.9rem + 0.4vw, 1.25rem)',
});`,
  },
  {
    id: 'lead-paragraph',
    category: 'Typografi',
    priority: 'Låg',
    title: 'Gör första stycket till en ingress',
    file: 'src/components/About/About.tsx',
    problem:
      'Alla stycken har samma vikt, så det finns ingen tydlig ingång i texten.',
    suggestion:
      'Gör första stycket större och ljusare och de följande något dämpade. Behåll minst 4.5:1 i kontrast för den dämpade färgen.',
    code: `const BiographyParagraph = styled('p')({
  color: '#c5ccd3',
  '&:first-of-type': {
    fontSize: '1.2em',
    color: '#edf2f4',
  },
});`,
  },
  {
    id: 'reorder-story',
    category: 'Innehåll',
    priority: 'Medel',
    title: 'Börja med det viktigaste',
    file: 'src/utils/data.tsx',
    problem:
      'Nuvarande roll (Skandia) kommer sist, efter fritid och CS:GO. En rekryterare som skummar ser den inte.',
    suggestion:
      'Ordning: 1) vem du är + nuvarande roll, 2) bakgrund (2014, ASP.NET → frontend), 3) vad CS:GO lärde dig om lagarbete, 4) fritid.',
  },
  {
    id: 'copy-fixes',
    category: 'Innehåll',
    priority: 'Medel',
    title: 'Putsa språket och håll terminologin enhetlig',
    file: 'src/utils/data.tsx',
    problem:
      '"Im" → "I\'m", "dont" → "don\'t", "Even tho" → "Even though", "Counter Strike - Global Offensive" → "Counter-Strike: Global Offensive", "movies/tvshows" → "movies and TV shows". About säger "graphical framework" medan projektlistan säger "design system".',
    suggestion:
      'Rätta stavningen och använd samma begrepp ("design system") på båda ställena.',
  },
  {
    id: 'link-style',
    category: 'Tillgänglighet',
    priority: 'Hög',
    title: 'Stila länken och gör texten beskrivande',
    file: 'src/components/About/About.tsx',
    problem:
      'Länken "webpage" har webbläsarens standardblå (#0000EE), ungefär 2:1 i kontrast mot den mörka bakgrunden. Länktexten säger inte vart den leder, och href är hårdkodad i komponenten medan texten ligger i data.',
    suggestion:
      'Ge länkar en egen stil med god kontrast och understrykning, skriv t.ex. "Skandia\'s website" och flytta href in i BiographyEntry.',
    code: `const BiographyLink = styled('a')({
  color: '#ff3858',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  '&:hover, &:focus-visible': { color: '#edf2f4' },
});

// data: { id, text, linkLabel, linkHref, suffix }`,
  },
  {
    id: 'photo-alt',
    category: 'Tillgänglighet',
    priority: 'Medel',
    title: 'Ge fotolänken ett begripligt namn',
    file: 'src/components/About/About.tsx',
    problem:
      'Bilden har alt="profile" och ligger i en länk till LinkedIn. En skärmläsare läser då bara "profile, link".',
    suggestion:
      'Beskriv vart länken går, eftersom bilden är länkens enda innehåll.',
    code: `<ProfileImage
  src='/KELEDW.jpg'
  alt="Edward Jostell – LinkedIn profile"
/>`,
  },
  {
    id: 'skills-group',
    category: 'Skills',
    priority: 'Medel',
    title: 'Gruppera skills i kategorier',
    file: 'src/utils/data.tsx',
    problem:
      'Tolv likadana cirklar utan ordning blir svåra att skanna och väger HTML5 lika tungt som React.',
    suggestion:
      'Dela upp i grupper med en h4 per grupp, t.ex. Språk (HTML, CSS, JavaScript, TypeScript), Ramverk & animation (React, Framer Motion), Styling (Sass/Less, Emotion, MUI, Bootstrap) och CMS (EPiServer).',
    code: `type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'] },
  { title: 'Frameworks', skills: ['React', 'Framer Motion'] },
  // ...
];`,
  },
  {
    id: 'skills-grid',
    category: 'Skills',
    priority: 'Medel',
    title: 'Låt skill-listan fylla bredden',
    file: 'src/components/Skills/Skills.tsx',
    problem:
      'Cirklarna är fasta 150px med marginaler i en flex-wrap, så raden fylls inte jämnt och det blir glapp i högerkanten.',
    suggestion:
      'Använd grid med auto-fill och låt cirkeln vara kvadratisk via aspect-ratio. Alternativt "chips"/piller som tar mindre plats om listan växer.',
    code: `const SkillsList = styled('ul')({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
  gap: '16px',
  padding: 0,
  listStyle: 'none',
});

// SkillsListItem: width: '100%', aspectRatio: '1', ta bort height/margin`,
  },
  {
    id: 'skills-update',
    category: 'Skills',
    priority: 'Låg',
    title: 'Uppdatera vad listan säger om dig',
    file: 'src/utils/data.tsx',
    problem:
      'Semantic UI och Bootstrap signalerar äldre stack, medan det du faktiskt jobbar med (Emotion, Vite, Vitest, Testing Library, Tailwind, design system, WCAG) saknas.',
    suggestion:
      'Visa det du vill bli anlitad för. Ta bort eller nedprioritera det du inte längre använder.',
  },
]);

export const TIP_IDS = new Set(TIPS.map((tip) => tip.id));
