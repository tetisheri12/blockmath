import { Quest, BiText } from '../types';

export const UI_TEXT: Record<string, BiText> = {
  appName: { sv: 'BlockMath', en: 'BlockMath' },
  tagline: {
    sv: 'Interaktiva matteuppdrag för spelare • Årskurs 5',
    en: 'Interactive Math Quests for Gamers • Grade 5',
  },
  heroTitle: {
    sv: 'Bygg din mattekraft, block för block.',
    en: 'Level up your math, block by block.',
  },
  heroDesc: {
    sv: 'Lös interaktiva pussel med basbyggen, kistor, koordinater och byteshandel. Perfekt träning för både matten i skolan och framtida kodning!',
    en: 'Solve interactive puzzles with base building, chests, coordinates, and trading scales. Great practice for school math and future coding!',
  },
  emeralds: { sv: 'Smaragder', en: 'Emeralds' },
  streak: { sv: 'Svit', en: 'Streak' },
  completed: { sv: 'Klar!', en: 'Completed!' },
  startQuest: { sv: 'Starta uppdrag', en: 'Start Quest' },
  continueQuest: { sv: 'Fortsätt', en: 'Continue' },
  replayQuest: { sv: 'Spela igen', en: 'Play Again' },
  backToHub: { sv: 'Tillbaka till kartan', en: 'Back to Quest Map' },
  stepOf: { sv: 'Steg', en: 'Step' },
  checkAnswer: { sv: 'Kontrollera', en: 'Check Answer' },
  nextStep: { sv: 'Nästa steg', en: 'Next Step' },
  finishQuest: { sv: 'Hämta smaragder!', en: 'Claim Emeralds!' },
  showHint: { sv: 'Ledtråd', en: 'Hint' },
  hideHint: { sv: 'Dölj ledtråd', en: 'Hide Hint' },
  reset: { sv: 'Rensa', en: 'Reset' },
  correct: { sv: 'Snyggt byggt! Helt rätt!', en: 'Awesome build! Spot on!' },
  tryAgain: {
    sv: 'Nästan! Testa att justera eller kika på ledtråden.',
    en: 'Almost there! Try adjusting or check the hint.',
  },
  whyItWorks: { sv: 'Varför det funkar', en: 'Why it works' },
  codingLink: { sv: 'Kodkoppling', en: 'Coding Connection' },
  vocabTitle: { sv: 'Matteord (SV ↔ EN)', en: 'Math Words (SV ↔ EN)' },
  questCompleteTitle: { sv: 'Uppdraget avklarat!', en: 'Quest Complete!' },
  questCompleteDesc: {
    sv: 'Du bemästrade alla steg och tjänade smaragder till ditt förråd.',
    en: 'You mastered every step and earned emeralds for your inventory.',
  },
  areaLabel: { sv: 'Area', en: 'Area' },
  perimeterLabel: { sv: 'Omkrets', en: 'Perimeter' },
  blocksLabel: { sv: 'block', en: 'blocks' },
  fenceLabel: { sv: 'staket', en: 'fence edges' },
  filledLabel: { sv: 'Fyllda platser', en: 'Filled slots' },
  yourPos: { sv: 'Din position', en: 'Your position' },
  targetLabel: { sv: 'Mål', en: 'Target' },
  leftSide: { sv: 'Vänster sida', en: 'Left side' },
  rightSide: { sv: 'Höger sida', en: 'Right side' },
  balanced: { sv: 'I balans!', en: 'Balanced!' },
  tooLight: { sv: 'För lätt på vänster sida', en: 'Left side is too light' },
  tooHeavy: { sv: 'För tung på vänster sida', en: 'Left side is too heavy' },
  redstonePower: { sv: 'Redstone-värde', en: 'Redstone Value' },
  doorOpen: { sv: 'Dörren är ÖPPEN!', en: 'Door is OPEN!' },
  doorClosed: { sv: 'Dörren är STÄNGD', en: 'Door is CLOSED' },
  fullStacks: { sv: 'Fulla stackar', en: 'Full stacks' },
  leftover: { sv: 'Rest (lösa)', en: 'Remainder (leftover)' },
  totalItems: { sv: 'Totalt', en: 'Total' },
  symmetryAxis: { sv: 'Symmetrilinje', en: 'Line of symmetry' },
  currentAngle: { sv: 'Nuvarande vinkel', en: 'Current angle' },
  dropChance: { sv: 'Drop-chans', en: 'Drop chance' },
  averageLine: { sv: 'Medelvärde', en: 'Average (mean)' },
  wholes: { sv: 'Hela (1)', en: 'Wholes (1)' },
  tenths: { sv: 'Tiondelar (0,1)', en: 'Tenths (0.1)' },
  speedLabel: { sv: 'Hastighet', en: 'Speed' },
  timeLabel: { sv: 'Tid', en: 'Time' },
  distanceLabel: { sv: 'Sträcka', en: 'Distance' },
  startVal: { sv: 'Startvärde', en: 'Start value' },
  stepVal: { sv: 'Ökning per steg', en: 'Add each step' },
  questsDone: { sv: 'uppdrag klara', en: 'quests completed' },
};

export const QUESTS: Quest[] = [
  {
    id: 'base-builder',
    theme: 'emerald',
    icon: 'pickaxe',
    title: { sv: 'Basbyggaren: Area & Omkrets', en: 'Base Builder: Area & Perimeter' },
    subtitle: {
      sv: 'Bygg golv och staket på rutnätet för att skydda din bas mot creepers.',
      en: 'Build floors and fences on the grid to protect your base from creepers.',
    },
    lgrTag: { sv: 'Geometri • Åk 5', en: 'Geometry • Grade 5' },
    codingBridge: { sv: '2D-rutnät & arrays', en: '2D grids & arrays' },
    vocab: [
      { sv: 'Area', en: 'Area' },
      { sv: 'Omkrets', en: 'Perimeter' },
      { sv: 'Rektangel', en: 'Rectangle' },
    ],
    emeraldReward: 50,
    steps: [
      {
        id: 'bb-1',
        type: 'grid-builder',
        title: { sv: 'Golv till startbasen', en: 'Starter Base Floor' },
        prompt: {
          sv: 'Klicka på rutorna för att placera ut träblock. Bygg ett sammanhängande golv med en AREA på exakt 12 block.',
          en: 'Click squares to place oak blocks. Build a connected floor with an AREA of exactly 12 blocks.',
        },
        hint: {
          sv: 'Area är antalet rutor inuti formen. Till exempel ger en 3 × 4 rektangel exakt 12 block!',
          en: 'Area is the number of blocks inside the shape. For example, a 3 × 4 rectangle gives 12 blocks!',
        },
        insight: {
          sv: 'Area mäter ytan — hur många 1×1-block som behövs för att täcka golvet. För en rektangel är Area = bredd × höjd.',
          en: 'Area measures the surface — how many 1×1 blocks cover the floor. For a rectangle, Area = width × height.',
        },
        codingTip: {
          sv: 'I spel som Minecraft sparas kartor som 2D- och 3D-rutnät (arrays), där varje ruta har ett eget block.',
          en: 'In games like Minecraft, worlds are stored as 2D/3D grids (arrays), where each cell holds a block.',
        },
        rows: 5,
        cols: 6,
        targetArea: 12,
        requireConnected: true,
        blockStyle: 'oak',
      },
      {
        id: 'bb-2',
        type: 'grid-builder',
        title: { sv: 'Staket mot mobs', en: 'Mob-Proof Fence' },
        prompt: {
          sv: 'Nu räknar vi staket runt kanten! Bygg en sammanhängande bas med en OMKRETS på exakt 12 staketbitar.',
          en: 'Now let’s count the fence around the outside! Build a connected base with a PERIMETER of exactly 12 fence edges.',
        },
        hint: {
          sv: 'En 3 × 3 kvadrat har 3 + 3 + 3 + 3 = 12 i omkrets. En 4 × 2 rektangel har också 12!',
          en: 'A 3 × 3 square has perimeter 3 + 3 + 3 + 3 = 12. A 4 × 2 rectangle also has perimeter 12!',
        },
        insight: {
          sv: 'Omkrets är sträckan runt hela utsidan. Två block som sitter ihop delar en vägg, så du behöver inget staket emellan dem.',
          en: 'Perimeter is the distance around the outside edge. Blocks that touch share an inner edge, so no fence goes between them.',
        },
        rows: 5,
        cols: 6,
        targetPerimeter: 12,
        requireConnected: true,
        blockStyle: 'grass',
      },
      {
        id: 'bb-3',
        type: 'grid-builder',
        title: { sv: 'Smart byggare: Stor area, kort staket', en: 'Smart Builder: Max Area, Short Fence' },
        prompt: {
          sv: 'Du har bara 16 staketbitar, men vill ha så stor golvyta som möjligt! Bygg en bas med AREA = 16 och OMKRETS = 16.',
          en: 'You only have 16 fence pieces, and want the biggest floor possible! Build a base with AREA = 16 and PERIMETER = 16.',
        },
        hint: {
          sv: 'Kompakta former (kvadrater!) ger störst area för minst staket. Testa en 4 × 4 kvadrat.',
          en: 'Compact shapes (squares!) give the most area for the least fence. Try a 4 × 4 square.',
        },
        insight: {
          sv: 'En 4 × 4 kvadrat har area 16 och omkrets 16. En långsmal 1 × 16 gång har samma area, men skulle kräva hela 34 staket!',
          en: 'A 4 × 4 square has area 16 and perimeter 16. A skinny 1 × 16 hallway has the same area, but needs 34 fence edges!',
        },
        rows: 5,
        cols: 6,
        targetArea: 16,
        targetPerimeter: 16,
        requireConnected: true,
        blockStyle: 'stone',
      },
      {
        id: 'bb-4',
        type: 'grid-builder',
        title: { sv: 'Boss-utmaning: L-formad diamantbas', en: 'Boss Challenge: Diamond Vault' },
        prompt: {
          sv: 'Bygg en sammanhängande diamantbas med AREA = 9 och OMKRETS = 16. (Tips: en 3×3 kvadrat har bara omkrets 12, så du måste göra den mer utsträckt!)',
          en: 'Build a connected diamond vault with AREA = 9 and PERIMETER = 16. (Tip: a 3×3 square only has perimeter 12, so stretch the shape out!)',
        },
        hint: {
          sv: 'Bygg en 2 × 3 rektangel (6 block) och lägg till en svans med 3 block i rad — det ger area 9 och omkrets 16!',
          en: 'Build a 2 × 3 rectangle (6 blocks) and attach a 3-block tail in a row — that gives area 9 and perimeter 16!',
        },
        insight: {
          sv: 'Samma area kan ha helt olika omkrets! Ju fler hörn och kanter som sticker ut, desto större blir omkretsen.',
          en: 'The exact same area can have very different perimeters! The more edges sticking out, the larger the perimeter.',
        },
        rows: 5,
        cols: 6,
        targetArea: 9,
        targetPerimeter: 16,
        requireConnected: true,
        blockStyle: 'diamond',
      },
    ],
  },
  {
    id: 'chest-fractions',
    theme: 'amber',
    icon: 'chest',
    title: { sv: 'Kistan: Bråk & Procent', en: 'Loot Chest: Fractions & Percentages' },
    subtitle: {
      sv: 'Packa kistor med smaragder, guld och redstone genom att räkna bråk och procent.',
      en: 'Pack loot chests with emeralds, gold, and redstone using fractions and percentages.',
    },
    lgrTag: { sv: 'Bråk & Procent • Åk 5', en: 'Fractions & % • Grade 5' },
    codingBridge: { sv: 'Proportioner & laddningsmätare', en: 'Ratios & progress bars' },
    vocab: [
      { sv: 'Bråk', en: 'Fraction' },
      { sv: 'Täljare / Nämnare', en: 'Numerator / Denominator' },
      { sv: 'Procent', en: 'Percentage' },
    ],
    emeraldReward: 50,
    steps: [
      {
        id: 'cf-1',
        type: 'chest-fraction',
        title: { sv: 'Halva kistan', en: 'Half the Chest' },
        prompt: {
          sv: 'Kistan har 8 platser. Klicka på platserna för att fylla exakt 1/2 av kistan med smaragder.',
          en: 'This chest has 8 slots. Click slots to fill exactly 1/2 of the chest with emeralds.',
        },
        hint: {
          sv: 'Dela totala antalet platser (8) med 2. Hur många platser blir det?',
          en: 'Divide the total slots (8) by 2. How many slots is that?',
        },
        insight: {
          sv: '1/2 av 8 är 4, så 4/8 är lika mycket som 1/2. Det spelar ingen roll vilka 4 rutor du väljer!',
          en: '1/2 of 8 is 4, so 4/8 equals 1/2. It doesn’t matter which 4 slots you pick!',
        },
        totalSlots: 8,
        cols: 4,
        targetFilled: 4,
        fractionLabel: '1/2',
        itemType: 'emerald',
      },
      {
        id: 'cf-2',
        type: 'chest-fraction',
        title: { sv: 'Tre fjärdedelar guld', en: 'Three Quarters Gold' },
        prompt: {
          sv: 'Nu har kistan 12 platser. Fyll exakt 3/4 av kistan med guldtackor!',
          en: 'Now the chest has 12 slots. Fill exactly 3/4 of the chest with gold ingots!',
        },
        hint: {
          sv: 'Börja med 1/4 av 12: 12 ÷ 4 = 3. Sedan tar du 3 gånger så många: 3 × 3 = ?',
          en: 'Start with 1/4 of 12: 12 ÷ 4 = 3. Then take 3 of those groups: 3 × 3 = ?',
        },
        insight: {
          sv: 'För att hitta 3/4 av ett tal: dela först med nämnaren (4) och multiplicera sedan med täljaren (3). 12 ÷ 4 = 3, och 3 × 3 = 9.',
          en: 'To find 3/4 of a number: divide by the denominator (4) first, then multiply by the numerator (3). 12 ÷ 4 = 3, and 3 × 3 = 9.',
        },
        totalSlots: 12,
        cols: 4,
        targetFilled: 9,
        fractionLabel: '3/4',
        itemType: 'gold',
      },
      {
        id: 'cf-3',
        type: 'chest-fraction',
        title: { sv: 'Redstone-laddning i procent', en: 'Redstone Charge in %' },
        prompt: {
          sv: 'En batterikista har 10 platser. Fyll exakt 30% av kistan med redstone!',
          en: 'A power chest has 10 slots. Fill exactly 30% of the chest with redstone!',
        },
        hint: {
          sv: 'Procent betyder "hundradelar". 10% av 10 platser är 1 plats. Hur många platser är 30%?',
          en: 'Percent means "out of 100". 10% of 10 slots is 1 slot. How many slots is 30%?',
        },
        insight: {
          sv: '30% = 30/100 = 3/10. Eftersom kistan har 10 platser motsvarar varje plats exakt 10%!',
          en: '30% = 30/100 = 3/10. Since the chest has 10 slots, each slot represents exactly 10%!',
        },
        codingTip: {
          sv: 'Hälsomätare (HP-bars) i spel räknar ut hur bred mätaren ska vara med procent: nuvarandeHP / maxHP × 100%.',
          en: 'Health bars (HP) in games calculate bar width with percentages: currentHP / maxHP × 100%.',
        },
        totalSlots: 10,
        cols: 5,
        targetFilled: 3,
        fractionLabel: '30%',
        itemType: 'redstone',
      },
      {
        id: 'cf-4',
        type: 'chest-fraction',
        title: { sv: 'Boss-utmaning: 25% av en 16-kista', en: 'Boss Challenge: 25% of a 16-Slot Chest' },
        prompt: {
          sv: 'Kistan har 16 platser (precis som en stack med Ender-pärlor!). Fyll exakt 25% med diamanter.',
          en: 'This chest has 16 slots (just like a stack of ender pearls!). Fill exactly 25% with diamonds.',
        },
        hint: {
          sv: '25% är samma sak som 1/4 (en fjärdedel). Vad är 16 ÷ 4?',
          en: '25% is the exact same as 1/4 (one quarter). What is 16 ÷ 4?',
        },
        insight: {
          sv: 'Bra jobbat! 25% = 1/4, 50% = 1/2, och 75% = 3/4. Att kunna hoppa mellan bråk och procent gör huvudräkning supersnabb!',
          en: 'Nice work! 25% = 1/4, 50% = 1/2, and 75% = 3/4. Switching between fractions and percentages makes mental math super fast!',
        },
        totalSlots: 16,
        cols: 4,
        targetFilled: 4,
        fractionLabel: '25%',
        itemType: 'diamond',
      },
    ],
  },
  {
    id: 'world-coords',
    theme: 'sky',
    icon: 'compass',
    title: { sv: 'F3-Kartläsaren: Koordinater (X, Y)', en: 'F3 Navigator: Coordinates (X, Y)' },
    subtitle: {
      sv: 'Hitta gömda diamanter och styr din utforskare med X- och Y-koordinater.',
      en: 'Find hidden diamonds and steer your explorer using X and Y coordinates.',
    },
    lgrTag: { sv: 'Koordinatsystem • Åk 5', en: 'Coordinates • Grade 5' },
    codingBridge: { sv: 'Spelpositioner & vektorer', en: 'Game positions & vectors' },
    vocab: [
      { sv: 'Koordinatsystem', en: 'Coordinate plane' },
      { sv: 'X-axel / Y-axel', en: 'X-axis / Y-axis' },
      { sv: 'Origo (0, 0)', en: 'Origin (0, 0)' },
    ],
    emeraldReward: 60,
    steps: [
      {
        id: 'wc-1',
        type: 'coord-explorer',
        title: { sv: 'Hitta skatten med (X, Y)', en: 'Find the Treasure at (X, Y)' },
        prompt: {
          sv: 'Din F3-skärm visar att en diamant gömmer sig vid (4, 2). Klicka på rätt punkt på kartan! Kom ihåg: X går åt höger först, sedan Y uppåt.',
          en: 'Your F3 screen says a diamond is hidden at (4, 2). Click the right spot on the map! Remember: X goes right first, then Y goes up.',
        },
        hint: {
          sv: 'Börja vid (0, 0) längst ner till vänster. Gå 4 steg åt höger (X = 4) och 2 steg uppåt (Y = 2).',
          en: 'Start at (0, 0) in the bottom-left. Go 4 steps right (X = 4) and 2 steps up (Y = 2).',
        },
        insight: {
          sv: 'I en koordinat (X, Y) kommer alltid X först (vågrätt) och Y sedan (lodrätt). En bra minnesregel: gå in i hissen (X) innan du åker upp (Y)!',
          en: 'In a coordinate (X, Y), X always comes first (horizontal) and Y second (vertical). Easy trick: walk into the elevator (X) before going up (Y)!',
        },
        codingTip: {
          sv: 'Varje spelare, monster och block i ett spel har en (x, y)-position i koden!',
          en: 'Every player, mob, and block in a game is tracked by an (x, y) position in code!',
        },
        gridSize: 7,
        startPos: [0, 0],
        targetPos: [4, 2],
        mode: 'click-target',
      },
      {
        id: 'wc-2',
        type: 'coord-explorer',
        title: { sv: 'Se upp för (2, 5) vs (5, 2)!', en: 'Watch out: (2, 5) vs (5, 2)!' },
        prompt: {
          sv: 'Nu ligger en gömd portal vid (2, 5). Klicka på exakt rätt koordinat!',
          en: 'Now a hidden portal is located at (2, 5). Click the exact coordinate!',
        },
        hint: {
          sv: 'X = 2 (bara 2 steg åt höger), Y = 5 (högt upp på rad 5!).',
          en: 'X = 2 (just 2 steps right), Y = 5 (high up on row 5!).',
        },
        insight: {
          sv: 'Ordningen spelar stor roll! (2, 5) och (5, 2) är helt olika platser på kartan.',
          en: 'Order matters! (2, 5) and (5, 2) are completely different places on the map.',
        },
        gridSize: 7,
        startPos: [0, 0],
        targetPos: [2, 5],
        mode: 'click-target',
      },
      {
        id: 'wc-3',
        type: 'coord-explorer',
        title: { sv: 'Styr med +X och +Y', en: 'Move with +X and +Y' },
        prompt: {
          sv: 'Du står på (1, 1). Använd styrknapparna (X+1, X-1, Y+1, Y-1) för att gå till diamanten på (5, 4) utan att trampa i lavan!',
          en: 'You are at (1, 1). Use the movement controls (X+1, X-1, Y+1, Y-1) to reach the diamond at (5, 4) without stepping in lava!',
        },
        hint: {
          sv: 'För att gå från X=1 till X=5 behöver du öka X med +4. För att gå från Y=1 till Y=4 behöver du öka Y med +3.',
          en: 'To go from X=1 to X=5, add +4 to X. To go from Y=1 to Y=4, add +3 to Y.',
        },
        insight: {
          sv: 'Att flytta från (1, 1) till (5, 4) är en förflyttning på (+4, +3) — oavsett vilken väg du tar runt lavan!',
          en: 'Moving from (1, 1) to (5, 4) is a change of (+4, +3) — no matter which path you take around the lava!',
        },
        codingTip: {
          sv: 'När du trycker på D eller högerpil i ett spel kör koden ungefär: player.x = player.x + 1.',
          en: 'When you press D or Right Arrow in a game, the code literally runs: player.x = player.x + 1.',
        },
        gridSize: 7,
        startPos: [1, 1],
        targetPos: [5, 4],
        obstacles: [
          [3, 1],
          [3, 2],
          [3, 3],
          [4, 3],
        ],
        mode: 'step-buttons',
        showTargetHint: true,
      },
      {
        id: 'wc-4',
        type: 'coord-explorer',
        title: { sv: 'Boss-utmaning: Gå bakåt (-X, -Y)', en: 'Boss Challenge: Moving Backwards (-X, -Y)' },
        prompt: {
          sv: 'Du är på (5, 5) och har tappat din karta! Ta dig hem till lägret på (1, 2) genom att minska X och Y. Undvik lavan!',
          en: 'You are at (5, 5)! Navigate back to base camp at (1, 2) by subtracting from X and Y. Avoid the lava!',
        },
        hint: {
          sv: 'Målet har mindre X (1 < 5) och mindre Y (2 < 5), så använd X-1 och Y-1 för att ta dig neråt-vänster.',
          en: 'The target has smaller X (1 < 5) and smaller Y (2 < 5), so use X-1 and Y-1 to head down and left.',
        },
        insight: {
          sv: 'Från (5, 5) till (1, 2) ändras X med -4 och Y med -3. Du har precis använt negativa förändringar (vektorer)!',
          en: 'From (5, 5) to (1, 2), X changes by -4 and Y changes by -3. You just used negative changes (vectors)!',
        },
        gridSize: 7,
        startPos: [5, 5],
        targetPos: [1, 2],
        obstacles: [
          [4, 4],
          [3, 4],
          [3, 3],
          [2, 2],
          [2, 3],
        ],
        mode: 'step-buttons',
        showTargetHint: true,
      },
    ],
  },
  {
    id: 'trading-scale',
    theme: 'violet',
    icon: 'scale',
    title: { sv: 'Balansvågen: Mystiska block (x)', en: 'Trading Scale: Mystery Blocks (x)' },
    subtitle: {
      sv: 'Lista ut hur många smaragder en mystisk låda (x) är värd hos bybon!',
      en: 'Figure out how many emeralds a mystery box (x) is worth at the villager trade!',
    },
    lgrTag: { sv: 'Algebra & Ekvationer • Åk 5', en: 'Algebra & Equations • Grade 5' },
    codingBridge: { sv: 'Variabler (let x = ...)', en: 'Variables (let x = ...)' },
    vocab: [
      { sv: 'Ekvation', en: 'Equation' },
      { sv: 'Variabel (x)', en: 'Variable (x)' },
      { sv: 'Likhetstecken (=)', en: 'Equals sign (=)' },
    ],
    emeraldReward: 60,
    steps: [
      {
        id: 'ts-1',
        type: 'balance-scale',
        title: { sv: 'En mystisk låda', en: 'One Mystery Box' },
        prompt: {
          sv: 'Vänster sida har 1 mystisk låda (x) + 3 smaragder. Höger sida har 8 smaragder. Hur mycket är x värt för att vågen ska vara i balans?',
          en: 'Left side has 1 mystery box (x) + 3 emeralds. Right side has 8 emeralds. What value of x balances the scale?',
        },
        hint: {
          sv: 'Tänk dig att du tar bort 3 smaragder från BÅDA sidorna. Hur många blir kvar på höger sida?',
          en: 'Imagine removing 3 emeralds from BOTH sides. How many are left on the right side?',
        },
        insight: {
          sv: 'x + 3 = 8 betyder att x = 8 - 3 = 5. Likhetstecknet (=) funkar precis som en balansvåg!',
          en: 'x + 3 = 8 means x = 8 - 3 = 5. The equals sign (=) works just like a balance scale!',
        },
        codingTip: {
          sv: 'I programmering kallas x för en variabel — en låda som sparar ett tal, t.ex. let x = 5;',
          en: 'In programming, x is called a variable — a named box that stores a number, like let x = 5;',
        },
        leftX: 1,
        leftConst: 3,
        rightConst: 8,
        solution: 5,
        minGuess: 1,
        maxGuess: 12,
      },
      {
        id: 'ts-2',
        type: 'balance-scale',
        title: { sv: 'Två likadana lådor', en: 'Two Identical Boxes' },
        prompt: {
          sv: 'Nu finns det 2 likadana mystiska lådor (2x) på vänster sida och 12 smaragder på höger sida. Vad är varje x värt?',
          en: 'Now there are 2 identical mystery boxes (2x) on the left and 12 emeralds on the right. What is each x worth?',
        },
        hint: {
          sv: 'Båda lådorna väger lika mycket. Dela 12 smaragder lika mellan de 2 lådorna!',
          en: 'Both boxes weigh the same. Split 12 emeralds equally between the 2 boxes!',
        },
        insight: {
          sv: '2x = 12 betyder 2 · x = 12. När vi delar båda sidorna med 2 får vi x = 6.',
          en: '2x = 12 means 2 × x = 12. Dividing both sides by 2 gives x = 6.',
        },
        leftX: 2,
        leftConst: 0,
        rightConst: 12,
        solution: 6,
        minGuess: 1,
        maxGuess: 12,
      },
      {
        id: 'ts-3',
        type: 'balance-scale',
        title: { sv: 'Tvåstegs-handel', en: 'Two-Step Trade' },
        prompt: {
          sv: 'Vänster sida: 2 lådor (2x) + 3 smaragder. Höger sida: 11 smaragder. Testa dig fram eller räkna ut x!',
          en: 'Left side: 2 boxes (2x) + 3 emeralds. Right side: 11 emeralds. Experiment or solve for x!',
        },
        hint: {
          sv: 'Steg 1: Ta bort 3 från båda sidor → 2x = 8. Steg 2: Dela med 2 → x = ?',
          en: 'Step 1: Subtract 3 from both sides → 2x = 8. Step 2: Divide by 2 → x = ?',
        },
        insight: {
          sv: 'Snyggt! 2 · 4 + 3 = 8 + 3 = 11. Att lösa ekvationer i två steg är precis som att packa upp en present baklänges!',
          en: 'Nice! 2 × 4 + 3 = 8 + 3 = 11. Solving two-step equations is like unwrapping a gift in reverse!',
        },
        leftX: 2,
        leftConst: 3,
        rightConst: 11,
        solution: 4,
        minGuess: 1,
        maxGuess: 12,
      },
      {
        id: 'ts-4',
        type: 'balance-scale',
        title: { sv: 'Boss-utmaning: Mästerhandlaren', en: 'Boss Challenge: Master Trader' },
        prompt: {
          sv: 'Bybon lägger 3 lådor (3x) + 2 smaragder mot 23 smaragder. Vad måste x vara?',
          en: 'The villager puts 3 boxes (3x) + 2 emeralds against 23 emeralds. What must x be?',
        },
        hint: {
          sv: 'Ta bort 2 från 23 → 21. Nu ska 3 lådor väga 21 tillsammans. Vad är 21 ÷ 3?',
          en: 'Subtract 2 from 23 → 21. Now 3 boxes equal 21. What is 21 ÷ 3?',
        },
        insight: {
          sv: '3 · 7 + 2 = 21 + 2 = 23! Du har precis löst en riktig mellanstadie-ekvation — samma tänk används överallt i spelprogrammering.',
          en: '3 × 7 + 2 = 21 + 2 = 23! You just solved a real algebra equation — the exact same thinking used everywhere in game programming.',
        },
        leftX: 3,
        leftConst: 2,
        rightConst: 23,
        solution: 7,
        minGuess: 1,
        maxGuess: 12,
      },
    ],
  },
  {
    id: 'redstone-logic',
    theme: 'rose',
    icon: 'zap',
    title: { sv: 'Redstone-labbet: Binärt & Logik', en: 'Redstone Lab: Binary & Logic' },
    subtitle: {
      sv: 'Tänd redstone-lampor med binära tal (1, 2, 4, 8) och öppna dörrar med logiska grindar.',
      en: 'Power redstone lamps with binary numbers (1, 2, 4, 8) and open doors with logic gates.',
    },
    lgrTag: { sv: 'Taluppfattning & Logik • Åk 5', en: 'Number Sense & Logic • Grade 5' },
    codingBridge: { sv: 'Binära tal, AND/OR/XOR', en: 'Binary, AND/OR/XOR' },
    vocab: [
      { sv: 'Binärt tal', en: 'Binary number' },
      { sv: 'Sant / Falskt', en: 'True / False' },
      { sv: 'Logisk grind', en: 'Logic gate' },
    ],
    emeraldReward: 70,
    steps: [
      {
        id: 'rl-1',
        type: 'redstone-binary',
        title: { sv: 'Bygg talet 5 med redstone-lampor', en: 'Build 5 with Redstone Lamps' },
        prompt: {
          sv: 'Varje spak tänder en redstone-lampa värd 8, 4, 2 eller 1. Slå PÅ rätt spakar så att summan blir exakt 5!',
          en: 'Each lever powers a redstone lamp worth 8, 4, 2, or 1. Flip ON the right levers so the total is exactly 5!',
        },
        hint: {
          sv: 'Slå PÅ lampa 4 och lampa 1 (låt 8 och 2 vara AV). Tillsammans blir de 5!',
          en: 'Turn ON lamp 4 and lamp 1 (leave 8 and 2 OFF). Together they make 5!',
        },
        insight: {
          sv: 'Du skrev precis talet 5 binärt: 0101! Datorer använder bara PÅ (1) och AV (0) med talen 1, 2, 4, 8, 16...',
          en: 'You just wrote 5 in binary: 0101! Computers only use ON (1) and OFF (0) with values 1, 2, 4, 8, 16...',
        },
        codingTip: {
          sv: 'Allt i en dator — även hela din Minecraft-värld — lagras som ettor och nollor (bitar)!',
          en: 'Everything inside a computer — even your entire Minecraft world — is stored as 1s and 0s (bits)!',
        },
        mode: 'binary',
        bitWeights: [8, 4, 2, 1],
        targetNumber: 5,
      },
      {
        id: 'rl-2',
        type: 'redstone-binary',
        title: { sv: 'Binär kod: Talet 13', en: 'Binary Code: Make 13' },
        prompt: {
          sv: 'Kan du bygga talet 13 med spakarna 8, 4, 2 och 1?',
          en: 'Can you build the number 13 using the 8, 4, 2, and 1 levers?',
        },
        hint: {
          sv: 'Slå PÅ lampa 8, lampa 4 och lampa 1 (låt 2 vara AV). 8 + 4 + 1 = 13!',
          en: 'Turn ON lamp 8, lamp 4, and lamp 1 (leave 2 OFF). 8 + 4 + 1 = 13!',
        },
        insight: {
          sv: '8 + 4 + 1 = 13, alltså 1101 i binära tal. Med bara 4 lampor kan du bygga alla tal från 0 till 15!',
          en: '8 + 4 + 1 = 13, which is 1101 in binary. With just 4 lamps you can make every number from 0 to 15!',
        },
        mode: 'binary',
        bitWeights: [8, 4, 2, 1],
        targetNumber: 13,
      },
      {
        id: 'rl-3',
        type: 'redstone-binary',
        title: { sv: 'AND-grinden (OCH)', en: 'The AND Gate' },
        prompt: {
          sv: 'En hemlig järndörr har en AND-grind: dörren öppnas BARA när både spak A OCH spak B är PÅ. Öppna dörren!',
          en: 'A secret iron door has an AND gate: it opens ONLY when both lever A AND lever B are ON. Open the door!',
        },
        hint: {
          sv: 'Slå PÅ både spak A och spak B så att båda redstone-ledningarna lyser.',
          en: 'Turn ON both lever A and lever B so both redstone wires light up.',
        },
        insight: {
          sv: 'AND (OCH) kräver att ALLA villkor är sanna samtidigt. Perfekt för dubbla säkerhetslås!',
          en: 'AND requires ALL conditions to be true at the same time. Great for double security locks!',
        },
        codingTip: {
          sv: 'I kod skriver man: if (harNyckel && vidDörren) { öppnaDörr(); }',
          en: 'In code you write: if (hasKey && atDoor) { openDoor(); }',
        },
        mode: 'gate',
        gateType: 'AND',
        targetOutput: true,
      },
      {
        id: 'rl-4',
        type: 'redstone-binary',
        title: { sv: 'Boss-utmaning: XOR-grinden', en: 'Boss Challenge: The XOR Gate' },
        prompt: {
          sv: 'En XOR-grind öppnar dörren när EXAKT EN spak är PÅ — men stänger den om båda är PÅ eller båda är AV! Öppna dörren.',
          en: 'An XOR gate opens the door when EXACTLY ONE lever is ON — and closes it if both are ON or both are OFF! Open the door.',
        },
        hint: {
          sv: 'Testa att slå på bara spak A (eller bara spak B), men inte båda samtidigt!',
          en: 'Try turning on only lever A (or only lever B), but not both at once!',
        },
        insight: {
          sv: 'XOR står för "Exclusive OR" (antingen eller). Det används i trappbelysning och när datorer adderar binära tal!',
          en: 'XOR stands for "Exclusive OR". It’s used in two-way light switches and inside computer CPUs to add numbers!',
        },
        mode: 'gate',
        gateType: 'XOR',
        targetOutput: true,
      },
    ],
  },
  {
    id: 'stack-master',
    theme: 'orange',
    icon: 'layers',
    title: { sv: 'Förrådsmästaren: Stackar & Rest', en: 'Stack Master: Multiplication & Remainders' },
    subtitle: {
      sv: 'Packa malm, pärlor och facklor i fulla stackar av 16 och 64 — och räkna ut resten!',
      en: 'Pack ore, pearls, and torches into full stacks of 16 and 64 — and find the remainder!',
    },
    lgrTag: { sv: 'Multiplikation & Division • Åk 5', en: 'Multiplication & Division • Grade 5' },
    codingBridge: { sv: 'Heltalsdivision & modulo (%)', en: 'Integer division & modulo (%)' },
    vocab: [
      { sv: 'Multiplikation', en: 'Multiplication' },
      { sv: 'Division med rest', en: 'Division with remainder' },
      { sv: 'Modulo (%)', en: 'Modulo (%)' },
    ],
    emeraldReward: 60,
    steps: [
      {
        id: 'sm-1',
        type: 'stack-math',
        title: { sv: 'Packa Ender-pärlor (16/stack)', en: 'Pack Ender Pearls (16/stack)' },
        prompt: {
          sv: 'Du har hittat 38 Ender-pärlor! Varje stack rymmer 16 pärlor. Ställ in hur många FULLA stackar och hur många LÖSA pärlor (rest) det blir.',
          en: 'You found 38 Ender Pearls! Each stack holds 16 pearls. Set how many FULL stacks and how many LEFTOVER pearls (remainder) that makes.',
        },
        hint: {
          sv: '2 stackar är 2 × 16 = 32. Hur många fattas upp till 38?',
          en: '2 stacks is 2 × 16 = 32. How many more to reach 38?',
        },
        insight: {
          sv: '38 ÷ 16 = 2 med rest 6, eftersom 2 × 16 + 6 = 38. Perfekt inventory-matte!',
          en: '38 ÷ 16 = 2 remainder 6, because 2 × 16 + 6 = 38. Pure inventory math!',
        },
        codingTip: {
          sv: 'I programmering räknar modulo-operatorn (%) ut resten direkt: 38 % 16 ger 6!',
          en: 'In programming, the modulo operator (%) finds the remainder instantly: 38 % 16 equals 6!',
        },
        stackSize: 16,
        totalTarget: 38,
        expectedStacks: 2,
        expectedRemainder: 6,
        itemLabel: { sv: 'Ender-pärlor', en: 'Ender Pearls' },
        itemStyle: 'pearl',
      },
      {
        id: 'sm-2',
        type: 'stack-math',
        title: { sv: 'Järnmalm i 64-stackar', en: 'Iron Ore in 64-Stacks' },
        prompt: {
          sv: 'Efter en lång gruvtur har du 75 järnmalm! En full stack är 64. Hur många fulla stackar och hur stor rest blir det?',
          en: 'After a mining trip you have 75 iron ore! One full stack is 64. How many full stacks and what is the remainder?',
        },
        hint: {
          sv: '1 stack = 64. 2 stackar skulle vara 128 (för mycket!). Räkna 75 - 64 för resten.',
          en: '1 stack = 64. 2 stacks would be 128 (too much!). Calculate 75 - 64 for the remainder.',
        },
        insight: {
          sv: '1 × 64 + 11 = 75! Att dela upp stora tal i jämna paket + rest gör huvudräkning mycket enklare.',
          en: '1 × 64 + 11 = 75! Splitting big numbers into full bundles + remainder makes mental math much easier.',
        },
        stackSize: 64,
        totalTarget: 75,
        expectedStacks: 1,
        expectedRemainder: 11,
        itemLabel: { sv: 'Järnmalm', en: 'Iron Ore' },
        itemStyle: 'iron',
      },
      {
        id: 'sm-3',
        type: 'stack-math',
        title: { sv: 'Facklor till grottan', en: 'Torches for the Cave' },
        prompt: {
          sv: 'Du tillverkar 140 facklor (64 per stack). Packa dem i fulla stackar + rest!',
          en: 'You craft 140 torches (64 per stack). Pack them into full stacks + remainder!',
        },
        hint: {
          sv: '2 × 64 = 128. Hur långt är det från 128 upp till 140?',
          en: '2 × 64 = 128. How far is it from 128 up to 140?',
        },
        insight: {
          sv: '2 × 64 = 128, och 140 - 128 = 12. Alltså 2 fulla stackar och 12 lösa facklor!',
          en: '2 × 64 = 128, and 140 - 128 = 12. That’s 2 full stacks and 12 extra torches!',
        },
        stackSize: 64,
        totalTarget: 140,
        expectedStacks: 2,
        expectedRemainder: 12,
        itemLabel: { sv: 'Facklor', en: 'Torches' },
        itemStyle: 'torch',
      },
      {
        id: 'sm-4',
        type: 'stack-math',
        title: { sv: 'Boss-utmaning: Stor skogsavverkning', en: 'Boss Challenge: Mega Timber Haul' },
        prompt: {
          sv: 'Du har huggit exakt 200 ekblock (64 per stack)! Hur många fulla stackar och hur många lösa block har du?',
          en: 'You chopped exactly 200 oak logs (64 per stack)! How many full stacks and leftover logs do you have?',
        },
        hint: {
          sv: '3 × 64 = 3 × 60 + 3 × 4 = 180 + 12 = 192. Hur många fattas till 200?',
          en: '3 × 64 = 3 × 60 + 3 × 4 = 180 + 12 = 192. How many more to reach 200?',
        },
        insight: {
          sv: '3 × 64 + 8 = 200! Genom att dela upp 64 i 60 + 4 blir 3 × 64 superlätt att räkna i huvudet.',
          en: '3 × 64 + 8 = 200! Splitting 64 into 60 + 4 makes 3 × 64 easy to calculate in your head.',
        },
        stackSize: 64,
        totalTarget: 200,
        expectedStacks: 3,
        expectedRemainder: 8,
        itemLabel: { sv: 'Ekblock', en: 'Oak Logs' },
        itemStyle: 'oak',
      },
    ],
  },
  {
    id: 'mirror-angles',
    theme: 'teal',
    icon: 'mirror',
    title: { sv: 'Spegelbygget: Symmetri & Vinklar', en: 'Mirror Build: Symmetry & Angles' },
    subtitle: {
      sv: 'Spegelvänd pixelbaner över symmetrilinjen och sikta med bågen i exakta grader!',
      en: 'Mirror pixel banners across the line of symmetry and aim your bow in exact degrees!',
    },
    lgrTag: { sv: 'Symmetri & Vinklar • Åk 5', en: 'Symmetry & Angles • Grade 5' },
    codingBridge: { sv: 'Spegling & rotation i spelgrafik', en: 'Flipping & rotation in game graphics' },
    vocab: [
      { sv: 'Symmetri', en: 'Symmetry' },
      { sv: 'Rät vinkel (90°)', en: 'Right angle (90°)' },
      { sv: 'Grader (°)', en: 'Degrees (°)' },
    ],
    emeraldReward: 65,
    steps: [
      {
        id: 'ma-1',
        type: 'symmetry-angle',
        title: { sv: 'Spegla Creeper-baneret', en: 'Mirror the Creeper Banner' },
        prompt: {
          sv: 'Vänstra halvan av ditt baner är redan målad. Klicka på rutorna till höger om symmetrilinjen så att båda sidorna blir spegelbilder!',
          en: 'The left half of your banner is already painted. Click tiles on the right side of the symmetry line to mirror it!',
        },
        hint: {
          sv: 'En ruta som ligger precis intill mittlinjen på vänster sida ska också ligga precis intill mittlinjen på höger sida.',
          en: 'A tile right next to the center line on the left goes right next to the center line on the right.',
        },
        insight: {
          sv: 'Vid spegelsymmetri har varje punkt exakt lika långt avstånd till symmetrilinjen på båda sidor!',
          en: 'In mirror symmetry, every block is the exact same distance from the line of symmetry on both sides!',
        },
        codingTip: {
          sv: 'Spelutvecklare speglar ofta 3D-modeller och sprites automatiskt med en rad kod så de slipper rita båda sidorna!',
          en: 'Game devs mirror sprites and 3D models with a single line of code so they only have to draw half!',
        },
        mode: 'symmetry',
        rows: 5,
        halfCols: 3,
        leftPattern: [
          [1, 1],
          [2, 2],
          [3, 1],
          [3, 2],
          [4, 1],
        ],
      },
      {
        id: 'ma-2',
        type: 'symmetry-angle',
        title: { sv: 'Spegla Diamantskölden', en: 'Mirror the Diamond Shield' },
        prompt: {
          sv: 'Gör klart din diamantsköld genom att spegla mönstret exakt på höger sida!',
          en: 'Finish crafting your diamond shield by mirroring the pattern on the right side!',
        },
        hint: {
          sv: 'Kolla rad för rad! Om en ruta ligger längst ut till vänster, ska dess spegelbild ligga längst ut till höger.',
          en: 'Check row by row! A tile on the far left mirrors to the far right.',
        },
        insight: {
          sv: 'Snyggt! Skölden har vertikal symmetri — viker du den längs mittlinjen passar halvorna perfekt på varandra.',
          en: 'Awesome! The shield has vertical symmetry — if you fold it along the center line, both halves match perfectly.',
        },
        mode: 'symmetry',
        rows: 5,
        halfCols: 3,
        leftPattern: [
          [0, 1],
          [0, 2],
          [1, 0],
          [2, 0],
          [2, 2],
          [3, 1],
          [4, 2],
        ],
      },
      {
        id: 'ma-3',
        type: 'symmetry-angle',
        title: { sv: 'Rät vinkel: Sikta 90° rakt upp', en: 'Right Angle: Aim 90° Straight Up' },
        prompt: {
          sv: 'Rotera bågen från 0° (rakt åt höger) till en RÄT VINKEL på 90° för att träffa måltavlan!',
          en: 'Rotate the bow from 0° (straight right) to a RIGHT ANGLE of 90° to hit the target!',
        },
        hint: {
          sv: '90° är ett kvarts varv — precis som hörnet på ett Minecraft-block!',
          en: '90° is a quarter turn — just like the corner of a Minecraft block!',
        },
        insight: {
          sv: '90° kallas en rät vinkel. En hel cirkel är 360°, så 90° är exakt 1/4 av ett helt varv.',
          en: '90° is called a right angle. A full circle is 360°, so 90° is exactly 1/4 of a full turn.',
        },
        mode: 'angle',
        targetAngle: 90,
        angleStep: 15,
      },
      {
        id: 'ma-4',
        type: 'symmetry-angle',
        title: { sv: 'Boss-utmaning: Trubbig vinkel 135°', en: 'Boss Challenge: Obtuse Angle 135°' },
        prompt: {
          sv: 'Målet ligger snett uppåt-vänster! Ställ in en TRUBBIG VINKEL på exakt 135° (90° + 45°).',
          en: 'The target is up and to the left! Set an OBTUSE ANGLE of exactly 135° (90° + 45°).',
        },
        hint: {
          sv: 'Börja vid 90° (rakt upp) och vrid 45° till åt vänster (tre steg på 15°)!',
          en: 'Start at 90° (straight up) and turn 45° further left (three 15° steps)!',
        },
        insight: {
          sv: 'Vinklar under 90° kallas spetsiga, 90° är rät, och mellan 90° och 180° kallas trubbiga. 135° ligger precis mitt emellan 90° och 180°!',
          en: 'Angles under 90° are acute, 90° is right, and between 90° and 180° are obtuse. 135° is right halfway between 90° and 180°!',
        },
        codingTip: {
          sv: 'När du siktar med pilbåge eller roterar kameran i spel räknar spelmotorn med vinklar i grader (0°–360°)!',
          en: 'When aiming a bow or rotating a camera in games, the game engine calculates angles in degrees (0°–360°)!',
        },
        mode: 'angle',
        targetAngle: 135,
        angleStep: 15,
      },
    ],
  },
  {
    id: 'loot-probability',
    theme: 'indigo',
    icon: 'dice',
    title: { sv: 'Tärningsgrottan: Sannolikhet & Medelvärde', en: 'Loot Drop Lab: Probability & Averages' },
    subtitle: {
      sv: 'Bygg egna loot-tabeller med exakta drop-chanser och jämna ut gruvfynd för att hitta medelvärdet.',
      en: 'Build custom loot tables with exact drop chances and level mining hauls to find the average.',
    },
    lgrTag: { sv: 'Sannolikhet & Statistik • Åk 5', en: 'Probability & Stats • Grade 5' },
    codingBridge: { sv: 'Slump (Math.random) & loot-tabeller', en: 'Randomness (Math.random) & loot tables' },
    vocab: [
      { sv: 'Sannolikhet', en: 'Probability' },
      { sv: 'Medelvärde', en: 'Average / Mean' },
      { sv: 'Utfall', en: 'Outcome' },
    ],
    emeraldReward: 70,
    steps: [
      {
        id: 'lp-1',
        type: 'loot-probability',
        title: { sv: 'Ställ in 1/4 diamantchans', en: 'Set a 1/4 Diamond Drop Chance' },
        prompt: {
          sv: 'En boss-kista har 8 loot-platser. Hur många platser måste innehålla diamanter för att chansen ska bli exakt 1/4 (25%)?',
          en: 'A boss chest has 8 loot slots. How many slots must hold diamonds so the drop chance is exactly 1/4 (25%)?',
        },
        hint: {
          sv: '1/4 av 8 platser är 8 ÷ 4 = 2 platser!',
          en: '1/4 of 8 slots is 8 ÷ 4 = 2 slots!',
        },
        insight: {
          sv: '2 av 8 är 2/8 = 1/4 = 25%. Sannolikhet = (antal gynnsamma utfall) ÷ (alla möjliga utfall).',
          en: '2 out of 8 is 2/8 = 1/4 = 25%. Probability = (desired outcomes) ÷ (total possible outcomes).',
        },
        codingTip: {
          sv: 'Spel använder slumpgeneratorer som Math.random() för att bestämma om en mob droppar en sällsynt sak!',
          en: 'Games use random generators like Math.random() to decide whether a mob drops rare loot!',
        },
        mode: 'loot-chance',
        totalSlots: 8,
        targetRare: 2,
        targetLabel: '1/4 (25%)',
      },
      {
        id: 'lp-2',
        type: 'loot-probability',
        title: { sv: '50% chans på smaragd', en: '50% Emerald Drop Rate' },
        prompt: {
          sv: 'Nu har loot-tabellen 10 platser. Ställ in antalet diamanter så att drop-chansen blir exakt 50% (hälften)!',
          en: 'Now the loot table has 10 slots. Set the number of diamonds so the drop chance is exactly 50% (half)!',
        },
        hint: {
          sv: 'Hälften av 10 är 5!',
          en: 'Half of 10 is 5!',
        },
        insight: {
          sv: '5 av 10 är 5/10 = 1/2 = 50% — precis lika stor chans som att singla slant!',
          en: '5 out of 10 is 5/10 = 1/2 = 50% — the exact same odds as flipping a coin!',
        },
        mode: 'loot-chance',
        totalSlots: 10,
        targetRare: 5,
        targetLabel: '50% (1/2)',
      },
      {
        id: 'lp-3',
        type: 'loot-probability',
        title: { sv: 'Medelvärde på 4 gruvdagar', en: 'Average Over 4 Mining Days' },
        prompt: {
          sv: 'Du hittade 2, 4, 6 och 8 diamanter under 4 dagar. Om du delar ut dem jämnt mellan dagarna, vad blir MEDELVÄRDET per dag?',
          en: 'You mined 2, 4, 6, and 8 diamonds over 4 days. If you spread them evenly across the 4 days, what is the AVERAGE per day?',
        },
        hint: {
          sv: 'Lägg ihop alla: 2 + 4 + 6 + 8 = 20. Dela sedan med antalet dagar (4): 20 ÷ 4 = ?',
          en: 'Add them all up: 2 + 4 + 6 + 8 = 20. Then divide by the number of days (4): 20 ÷ 4 = ?',
        },
        insight: {
          sv: 'Medelvärde = (summan av alla värden) ÷ (antalet värden). 20 ÷ 4 = 5 diamanter/dag!',
          en: 'Average (mean) = (sum of all values) ÷ (count of values). 20 ÷ 4 = 5 diamonds/day!',
        },
        mode: 'average-towers',
        towers: [2, 4, 6, 8],
        targetAverage: 5,
        minAvg: 1,
        maxAvg: 10,
      },
      {
        id: 'lp-4',
        type: 'loot-probability',
        title: { sv: 'Boss-utmaning: Ojämna gruvfynd', en: 'Boss Challenge: Uneven Mining Hauls' },
        prompt: {
          sv: 'Under 4 expeditioner fick du 3, 9, 4 och 8 smaragder. Flytta medelvärdeslinjen till exakt rätt MEDELVÄRDE!',
          en: 'On 4 expeditions you collected 3, 9, 4, and 8 emeralds. Move the average line to the exact MEAN!',
        },
        hint: {
          sv: '3 + 9 + 4 + 8 = 24. Dela 24 med 4 expeditioner!',
          en: '3 + 9 + 4 + 8 = 24. Divide 24 by 4 expeditions!',
        },
        insight: {
          sv: '24 ÷ 4 = 6! Fast ingen av dagarna faktiskt hade 6 smaragder, så är 6 det exakta medelvärdet.',
          en: '24 ÷ 4 = 6! Even though no single day had 6 emeralds, 6 is the exact average.',
        },
        mode: 'average-towers',
        towers: [3, 9, 4, 8],
        targetAverage: 6,
        minAvg: 1,
        maxAvg: 10,
      },
    ],
  },
  {
    id: 'speedrun-decimals',
    theme: 'lime',
    icon: 'gauge',
    title: { sv: 'Speedrun: Decimaltal & Hastighet', en: 'Speedrun: Decimals & Speed' },
    subtitle: {
      sv: 'Brygg exakta trolldrycker med tiondelar (0,1) och räkna ut sträcka = hastighet × tid på gruvvagnen!',
      en: 'Brew exact potions with tenths (0.1) and calculate distance = speed × time on a minecart!',
    },
    lgrTag: { sv: 'Decimaltal & Samband • Åk 5', en: 'Decimals & Rates • Grade 5' },
    codingBridge: { sv: 'Flyttal (float) & spelfysik', en: 'Floats & game physics' },
    vocab: [
      { sv: 'Decimaltal', en: 'Decimal' },
      { sv: 'Tiondel (0,1)', en: 'Tenth (0.1)' },
      { sv: 'Hastighet × Tid', en: 'Speed × Time' },
    ],
    emeraldReward: 70,
    steps: [
      {
        id: 'sd-1',
        type: 'speedrun-decimal',
        title: { sv: 'Brygg 1,4 liter snabbdryck', en: 'Brew 1.4 Liters of Swiftness' },
        prompt: {
          sv: 'Använd hela flaskor (1) och tiondelar (0,1) för att mäta upp exakt 1,4 liter i bryggstället!',
          en: 'Use whole bottles (1) and tenths (0.1) to measure out exactly 1.4 liters in the brewing stand!',
        },
        hint: {
          sv: '1,4 består av 1 hel + 4 tiondelar (0,1 + 0,1 + 0,1 + 0,1).',
          en: '1.4 is made of 1 whole + 4 tenths (0.1 × 4).',
        },
        insight: {
          sv: 'Siffran före kommat visar hela (1), och första siffran efter kommat visar tiondelar (0,1). 10 tiondelar = 1 hel!',
          en: 'The digit before the decimal point is wholes (1), and the first digit after is tenths (0.1). 10 tenths = 1 whole!',
        },
        codingTip: {
          sv: 'I programmering kallas decimaltal för floats (med punkt, t.ex. 1.4) och används för allt från fart till timers.',
          en: 'In programming, decimals are called floats (like 1.4) and power everything from speed to timers.',
        },
        mode: 'potion-decimal',
        targetWhole: 1,
        targetTenths: 4,
      },
      {
        id: 'sd-2',
        type: 'speedrun-decimal',
        title: { sv: 'Brygg 2,7 liter mörkerseende', en: 'Brew 2.7 Liters of Night Vision' },
        prompt: {
          sv: 'Du blandar 1,2 liter + 1,5 liter. Mät upp den sammanlagda volymen i bryggstället!',
          en: 'You mix 1.2 liters + 1.5 liters. Measure out the combined total in the brewing stand!',
        },
        hint: {
          sv: 'Addera hela för sig (1 + 1 = 2) och tiondelar för sig (0,2 + 0,5 = 0,7) → 2,7!',
          en: 'Add wholes (1 + 1 = 2) and tenths (0.2 + 0.5 = 0.7) → 2.7!',
        },
        insight: {
          sv: '1,2 + 1,5 = 2,7! Precis som med heltal adderar man samma talsort med varandra.',
          en: '1.2 + 1.5 = 2.7! Just like whole numbers, you line up and add matching place values.',
        },
        mode: 'potion-decimal',
        targetWhole: 2,
        targetTenths: 7,
      },
      {
        id: 'sd-3',
        type: 'speedrun-decimal',
        title: { sv: 'Gruvvagnens bromssträcka', en: 'Minecart Target Stop' },
        prompt: {
          sv: 'Din gruvvagn åker i 8 block/sekund. Ställ in tiden (sekunder) så att vagnen åker exakt 40 block och stannar på guldplattan!',
          en: 'Your minecart travels at 8 blocks/second. Set the time (seconds) so it travels exactly 40 blocks onto the gold plate!',
        },
        hint: {
          sv: 'Sträcka = Hastighet × Tid. Vilket tal gånger 8 blir 40? (40 ÷ 8 = ?)',
          en: 'Distance = Speed × Time. What number times 8 equals 40? (40 ÷ 8 = ?)',
        },
        insight: {
          sv: '8 block/sek × 5 sek = 40 block! Formeln s = v · t (sträcka = hastighet × tid) är en av fysikens viktigaste.',
          en: '8 blocks/sec × 5 sec = 40 blocks! Distance = speed × time is one of the most useful formulas in physics and games.',
        },
        codingTip: {
          sv: 'Varje sekund i en spelmotor flyttas en karaktär med: position += speed * deltaTime.',
          en: 'Every frame in a game engine moves a character using: position += speed * deltaTime.',
        },
        mode: 'minecart-speed',
        speed: 8,
        targetDistance: 40,
        expectedTime: 5,
        maxTime: 10,
      },
      {
        id: 'sd-4',
        type: 'speedrun-decimal',
        title: { sv: 'Boss-utmaning: Elytra-flygning', en: 'Boss Challenge: Elytra Flight' },
        prompt: {
          sv: 'Du glider med Elytra i 15 block/sekund och ska nå en svävande ö 90 block bort. Hur många sekunder tar flygningen?',
          en: 'You glide with Elytra at 15 blocks/second toward a floating island 90 blocks away. How many seconds does the flight take?',
        },
        hint: {
          sv: 'Testa dig fram eller räkna: 2 sek = 30 block, 4 sek = 60 block, så 90 block = ?',
          en: 'Count by 15s: 2 sec = 30 blocks, 4 sec = 60 blocks, so 90 blocks = ?',
        },
        insight: {
          sv: '15 × 6 = 90 block! Genom att dubbla och gruppera (2 × 15 = 30, och 3 × 30 = 90) blir stora tal superlätta.',
          en: '15 × 6 = 90 blocks! Grouping (2 × 15 = 30, and 3 × 30 = 90) makes big numbers super fast to solve.',
        },
        mode: 'minecart-speed',
        speed: 15,
        targetDistance: 90,
        expectedTime: 6,
        maxTime: 10,
      },
    ],
  },
  {
    id: 'pattern-crafter',
    theme: 'fuchsia',
    icon: 'repeat',
    title: { sv: 'Mönstermaskinen: Talföljder & Loopar', en: 'Pattern Crafter: Sequences & Loops' },
    subtitle: {
      sv: 'Knäck hemliga blockmönster och programmera din egen loop-regel för att bygga torn!',
      en: 'Crack secret block sequences and program your own loop rule to generate towers!',
    },
    lgrTag: { sv: 'Mönster & Programmering • Åk 5', en: 'Patterns & Loops • Grade 5' },
    codingBridge: { sv: 'For-loopar & algoritmer', en: 'For-loops & algorithms' },
    vocab: [
      { sv: 'Talföljd', en: 'Sequence' },
      { sv: 'Mönsterregel', en: 'Pattern rule' },
      { sv: 'Loop (upprepning)', en: 'Loop' },
    ],
    emeraldReward: 75,
    steps: [
      {
        id: 'pc-1',
        type: 'pattern-loop',
        title: { sv: 'Trappmönstret (+3)', en: 'The Staircase Pattern (+3)' },
        prompt: {
          sv: 'Titta på tornens höjder: 2, 5, 8, 11, ... Hur högt blir nästa torn i mönstret?',
          en: 'Look at the tower heights: 2, 5, 8, 11, ... How tall is the next tower in the pattern?',
        },
        hint: {
          sv: 'Hur mycket växer varje torn? 5 - 2 = 3, 8 - 5 = 3. Lägg till 3 på 11!',
          en: 'How much does each tower grow? 5 - 2 = 3, 8 - 5 = 3. Add 3 to 11!',
        },
        insight: {
          sv: 'Varje steg ökar med +3, så 11 + 3 = 14. Det kallas en aritmetisk talföljd!',
          en: 'Each step adds +3, so 11 + 3 = 14. That’s called an arithmetic sequence!',
        },
        mode: 'next-number',
        sequence: [2, 5, 8, 11],
        answer: 14,
        choices: [12, 13, 14, 15],
      },
      {
        id: 'pc-2',
        type: 'pattern-loop',
        title: { sv: 'Slimes som dubblas (×2)', en: 'Doubling Slimes (×2)' },
        prompt: {
          sv: 'Varje gång du slår en slime dubblas antalet: 2, 4, 8, 16, ... Hur många slimes blir det i nästa steg?',
          en: 'Every time you split a slime, the count doubles: 2, 4, 8, 16, ... How many slimes come next?',
        },
        hint: {
          sv: 'Multiplicera förra talet med 2: 16 × 2 = ?',
          en: 'Multiply the last number by 2: 16 × 2 = ?',
        },
        insight: {
          sv: '16 × 2 = 32! Dubblingsmönster (2, 4, 8, 16, 32, 64...) är samma potenser av 2 som vi använde i Redstone-binärt och Minecraft-stackar!',
          en: '16 × 2 = 32! Doubling patterns (2, 4, 8, 16, 32, 64...) are the exact same powers of 2 used in binary and Minecraft stacks!',
        },
        mode: 'next-number',
        sequence: [2, 4, 8, 16],
        answer: 32,
        choices: [24, 30, 32, 36],
      },
      {
        id: 'pc-3',
        type: 'pattern-loop',
        title: { sv: 'Pyramidtalen (+2, +3, +4...)', en: 'Growing Pyramid (+2, +3, +4...)' },
        prompt: {
          sv: 'En blockpyramid växer så här: 1, 3, 6, 10, ... Hur många block behövs i nästa steg?',
          en: 'A block pyramid grows like this: 1, 3, 6, 10, ... How many blocks are in the next step?',
        },
        hint: {
          sv: 'Kolla hoppen mellan talen: +2, sedan +3, sedan +4. Nästa hopp måste vara +5!',
          en: 'Look at the jumps between numbers: +2, then +3, then +4. The next jump must be +5!',
        },
        insight: {
          sv: '10 + 5 = 15! De här kallas triangeltal (1, 3, 6, 10, 15, 21...) — en klassiker inom både matte och tävlingsprogrammering.',
          en: '10 + 5 = 15! These are called triangular numbers (1, 3, 6, 10, 15, 21...) — a classic in both math and coding.',
        },
        mode: 'next-number',
        sequence: [1, 3, 6, 10],
        answer: 15,
        choices: [13, 14, 15, 16],
      },
      {
        id: 'pc-4',
        type: 'pattern-loop',
        title: { sv: 'Boss-utmaning: Programmera en loop!', en: 'Boss Challenge: Program a Loop!' },
        prompt: {
          sv: 'Din byggrobot ska bygga tornen: 4, 9, 14, 19. Ställ in rätt STARTVÄRDE och ÖKNING PER STEG i loopen!',
          en: 'Your builder bot must generate the towers: 4, 9, 14, 19. Set the right START VALUE and ADD EACH STEP in the loop!',
        },
        hint: {
          sv: 'Det första tornet är 4 (startvärdet). Mellan 4 och 9 är det +5!',
          en: 'The first tower is 4 (start value). From 4 to 9 is +5!',
        },
        insight: {
          sv: 'Start = 4 och steg = +5 ger exakt 4, 9, 14, 19! Du har precis skrivit din första for-loop-regel.',
          en: 'Start = 4 and step = +5 generates 4, 9, 14, 19! You just configured your very first for-loop rule.',
        },
        codingTip: {
          sv: 'I JavaScript/Python ser din loop ut så här: for (let h = 4; h <= 19; h += 5) { buildTower(h); }',
          en: 'In JavaScript/Python your loop looks like: for (let h = 4; h <= 19; h += 5) { buildTower(h); }',
        },
        mode: 'loop-rule',
        targetSequence: [4, 9, 14, 19],
        expectedStart: 4,
        expectedStep: 5,
      },
    ],
  },
  {
    id: 'agent-coder',
    theme: 'sky',
    icon: 'bot',
    title: { sv: 'Kodroboten: Algoritmer & Loopar', en: 'Agent Coder: Algorithms & Loops' },
    subtitle: {
      sv: 'Programmera din Minecraft-robot med kodblock och tryck på Kör för att hämta diamanten!',
      en: 'Program your Minecraft Agent with code blocks and press Run to collect the diamond!',
    },
    lgrTag: { sv: 'Programmering • Kodlabbet', en: 'Coding • Code Lab' },
    codingBridge: { sv: 'Sekvenser, svängar & repeat-loopar', en: 'Sequences, turns & repeat loops' },
    vocab: [
      { sv: 'Algoritm', en: 'Algorithm' },
      { sv: 'Sekvens', en: 'Sequence' },
      { sv: 'Loop (Upprepa)', en: 'Loop (Repeat)' },
    ],
    emeraldReward: 80,
    steps: [
      {
        id: 'ac-1',
        type: 'code-bot',
        title: { sv: 'Ditt första program', en: 'Your First Program' },
        prompt: {
          sv: 'Roboten tittar åt höger. Lägg till 3 st move() i programmet och tryck på Kör kod (eller Kontrollera) för att nå diamanten!',
          en: 'The Agent faces right. Add 3 move() blocks to your program and hit Run Code (or Check Answer) to reach the diamond!',
        },
        hint: {
          sv: 'Tryck på move() 3 gånger så att roboten går 3 steg åt höger!',
          en: 'Tap move() 3 times so the Agent steps 3 tiles to the right!',
        },
        insight: {
          sv: 'En algoritm är en lista med exakta steg som datorn kör uppifrån och ner — ett steg i taget!',
          en: 'An algorithm is a list of exact steps that a computer runs from top to bottom — one step at a time!',
        },
        codingTip: {
          sv: 'I Python och JavaScript körs varje rad kod i ordning, precis som din kommandolista!',
          en: 'In Python and JavaScript, each line of code runs in order, just like your command list!',
        },
        rows: 3,
        cols: 5,
        startPos: [1, 0],
        startDir: 0,
        targetPos: [1, 3],
        allowedCommands: ['FWD'],
        maxBlocks: 5,
      },
      {
        id: 'ac-2',
        type: 'code-bot',
        title: { sv: 'Sväng runt hörnet', en: 'Turn the Corner' },
        prompt: {
          sv: 'Diamanten ligger runt hörnet! Kombinera move() och turnRight() för att ta dig dit utan att trampa i lavan.',
          en: 'The diamond is around the corner! Combine move() and turnRight() to reach it without touching the lava.',
        },
        hint: {
          sv: 'Gå 2 steg fram (move, move), sväng höger (turnRight), och gå 2 steg fram igen!',
          en: 'Move forward 2 steps (move, move), turnRight(), then move forward 2 more steps!',
        },
        insight: {
          sv: 'turnRight() flyttar inte roboten — den ändrar bara vilken riktning roboten tittar åt innan nästa move()!',
          en: 'turnRight() doesn’t move the Agent forward — it only rotates which way it faces before the next move()!',
        },
        rows: 4,
        cols: 4,
        startPos: [0, 0],
        startDir: 0,
        targetPos: [2, 2],
        lava: [
          [1, 0],
          [1, 1],
          [2, 1],
        ],
        allowedCommands: ['FWD', 'RIGHT', 'LEFT'],
        maxBlocks: 6,
      },
      {
        id: 'ac-3',
        type: 'code-bot',
        title: { sv: 'Kraften i en loop!', en: 'The Power of a Loop!' },
        prompt: {
          sv: 'Du får bara använda MAX 2 kodblock! Använd loop-blocket repeat(4): move() för att korsa bron till diamanten.',
          en: 'You can only use MAX 2 code blocks! Use the loop block repeat(4): move() to cross the bridge to the diamond.',
        },
        hint: {
          sv: 'Istället för fyra vanliga move(), klicka på repeat(4): move() — ett enda block gör 4 steg!',
          en: 'Instead of four separate move() blocks, tap repeat(4): move() — one block does 4 steps!',
        },
        insight: {
          sv: 'Loopar låter programmerare slippa skriva samma sak om och om igen. Kortare kod = smartare kod!',
          en: 'Loops let programmers avoid repeating the same line over and over. Shorter code = cleaner code!',
        },
        codingTip: {
          sv: 'I Python skriver man: for i in range(4): agent.move()',
          en: 'In Python you write: for i in range(4): agent.move()',
        },
        rows: 3,
        cols: 5,
        startPos: [1, 0],
        startDir: 0,
        targetPos: [1, 4],
        lava: [
          [0, 1],
          [0, 2],
          [0, 3],
          [2, 1],
          [2, 2],
          [2, 3],
        ],
        allowedCommands: ['FWD', 'FWD_2', 'FWD_4'],
        maxBlocks: 2,
      },
      {
        id: 'ac-4',
        type: 'code-bot',
        title: { sv: 'Boss-utmaning: Lavalabyrinten', en: 'Boss Challenge: Lava Maze' },
        prompt: {
          sv: 'Navigera runt lavan till diamanten med max 4 block! Tips: kombinera repeat-block med svängar.',
          en: 'Navigate around the lava to the diamond using at most 4 blocks! Tip: combine repeat blocks with turns.',
        },
        hint: {
          sv: 'Testa: repeat(3): move(), turnRight(), repeat(2): move()!',
          en: 'Try: repeat(3): move(), turnRight(), repeat(2): move()!',
        },
        insight: {
          sv: 'Grymt kodat! Du kombinerade sekvenser, riktningar och loopar — de tre grundpelarna i all programmering!',
          en: 'Awesome coding! You combined sequences, turns, and loops — the core building blocks of all programming!',
        },
        rows: 4,
        cols: 5,
        startPos: [0, 0],
        startDir: 0,
        targetPos: [2, 3],
        lava: [
          [1, 0],
          [1, 1],
          [1, 2],
          [2, 2],
          [0, 4],
        ],
        allowedCommands: ['FWD', 'FWD_2', 'FWD_3', 'RIGHT', 'LEFT'],
        maxBlocks: 4,
      },
    ],
  },
  {
    id: 'if-else-crafter',
    theme: 'emerald',
    icon: 'cpu',
    title: { sv: 'Om-Då-Maskinen: Villkor (if / else)', en: 'If-Else Crafter: Conditionals' },
    subtitle: {
      sv: 'Lär spelet ta smarta beslut med if, else, <, > och && — precis som riktig spelkod!',
      en: 'Teach the game to make smart decisions with if, else, <, > and && — just like real game code!',
    },
    lgrTag: { sv: 'Villkor & Logik • Kodlabbet', en: 'Conditionals • Code Lab' },
    codingBridge: { sv: 'if / else & jämförelser', en: 'if / else & comparisons' },
    vocab: [
      { sv: 'Villkor (if)', en: 'Condition (if)' },
      { sv: 'Annars (else)', en: 'Otherwise (else)' },
      { sv: 'Jämförelse (<, >)', en: 'Comparison (<, >)' },
    ],
    emeraldReward: 80,
    steps: [
      {
        id: 'ie-1',
        type: 'code-logic',
        title: { sv: 'Automatisk fackla i mörkret', en: 'Auto-Torch in the Dark' },
        prompt: {
          sv: 'Titta på spelkoden nedan. Just nu är light = 3. Vad gör koden när den körs?',
          en: 'Read the game code below. Right now light = 3. What does the code do when it runs?',
        },
        hint: {
          sv: 'Är 3 mindre än 5 (3 < 5)? Ja! Då körs koden inuti if-blocket.',
          en: 'Is 3 less than 5 (3 < 5)? Yes! So the code inside the if-block runs.',
        },
        insight: {
          sv: 'Eftersom 3 < 5 är SANT (true) körs placeTorch(). Annars hade den hoppat till else!',
          en: 'Because 3 < 5 is TRUE, placeTorch() runs. Otherwise it would have jumped to else!',
        },
        conceptCard: {
          title: { sv: 'Lär dig först: if och else', en: 'Learn First: if & else' },
          bullets: [
            { sv: 'if (...) betyder "OM det här stämmer, gör det här!"', en: 'if (...) means "IF this is true, do this!"' },
            { sv: 'else betyder "ANNARS gör detta istället!"', en: 'else means "OTHERWISE do this instead!"' },
            { sv: 'Tecknet < betyder "mindre än" (t.ex. 3 < 5 är SANT).', en: 'The symbol < means "less than" (e.g. 3 < 5 is TRUE).' },
          ],
        },
        codeLines: [
          'let light = 3;',
          'if (light < 5) {',
          '  placeTorch();',
          '} else {',
          '  saveTorch();',
          '}',
        ],
        questionLabel: { sv: 'Vilken rad körs?', en: 'Which action runs?' },
        choices: [
          { id: 'torch', label: { sv: 'placeTorch() — Tänder fackla!', en: 'placeTorch() — Places a torch!' } },
          { id: 'save', label: { sv: 'saveTorch() — Sparar facklan', en: 'saveTorch() — Saves the torch' } },
          { id: 'both', label: { sv: 'Båda körs samtidigt', en: 'Both run at the same time' } },
          { id: 'none', label: { sv: 'Ingenting händer', en: 'Nothing happens' } },
        ],
        correctChoiceId: 'torch',
      },
      {
        id: 'ie-2',
        type: 'code-logic',
        title: { sv: 'Dags för hälsodryck?', en: 'Time for a Health Potion?' },
        prompt: {
          sv: 'Spelaren har 7 hjärtan (hp = 7). Vilket val körs i koden?',
          en: 'The player has 7 hearts (hp = 7). Which branch runs in the code?',
        },
        hint: {
          sv: 'Kolla villkoret: är 7 <= 4 (mindre än eller lika med 4)? Nej! Då körs else.',
          en: 'Check the condition: is 7 <= 4 (less than or equal to 4)? No! So else runs.',
        },
        insight: {
          sv: '7 <= 4 är FALSKT (false), så spelet hoppar över if-blocket och kör else: keepFighting()!',
          en: '7 <= 4 is FALSE, so the game skips the if-block and runs else: keepFighting()!',
        },
        conceptCard: {
          title: { sv: 'Nytt tecken: <= (mindre eller lika)', en: 'New Symbol: <= (less or equal)' },
          bullets: [
            { sv: '<= betyder "mindre än ELLER lika med" (4 <= 4 är SANT, 7 <= 4 är FALSKT).', en: '<= means "less than OR equal to" (4 <= 4 is TRUE, 7 <= 4 is FALSE).' },
            { sv: 'När if-villkoret är FALSKT hoppar datorn direkt till else!', en: 'When the if-condition is FALSE, the computer jumps straight to else!' },
          ],
        },
        codeLines: [
          'let hp = 7;',
          'if (hp <= 4) {',
          '  drinkPotion();',
          '} else {',
          '  keepFighting();',
          '}',
        ],
        questionLabel: { sv: 'Vad gör spelaren?', en: 'What does the player do?' },
        choices: [
          { id: 'potion', label: { sv: 'drinkPotion() — Dricker dryck', en: 'drinkPotion() — Drinks potion' } },
          { id: 'fight', label: { sv: 'keepFighting() — Fortsätter strida!', en: 'keepFighting() — Keeps fighting!' } },
          { id: 'error', label: { sv: 'Spelet kraschar', en: 'The game crashes' } },
          { id: 'both', label: { sv: 'Dricker dryck OCH strider', en: 'Drinks potion AND fights' } },
        ],
        correctChoiceId: 'fight',
      },
      {
        id: 'ie-3',
        type: 'code-logic',
        title: { sv: 'Kan du tillverka diamantsvärdet?', en: 'Can You Craft the Diamond Sword?' },
        prompt: {
          sv: 'Villkoret använder && (OCH): du behöver minst 2 diamanter OCH minst 1 pinne. Kan du tillverka svärdet?',
          en: 'The condition uses && (AND): you need at least 2 diamonds AND at least 1 stick. Can you craft the sword?',
        },
        hint: {
          sv: 'diamonds = 3 (≥ 2, sant!), sticks = 0 (≥ 1, falskt!). För && måste BÅDA vara sanna.',
          en: 'diamonds = 3 (≥ 2, true!), sticks = 0 (≥ 1, false!). For && BOTH must be true.',
        },
        insight: {
          sv: 'Även om du har 3 diamanter saknar du pinnar! Med && räcker det att ett villkor är falskt för att else ska köras.',
          en: 'Even with 3 diamonds, you have 0 sticks! With &&, if even one part is false, else runs.',
        },
        conceptCard: {
          title: { sv: 'Nytt tecken: && betyder OCH', en: 'New Symbol: && means AND' },
          bullets: [
            { sv: '>= betyder "större än eller lika med".', en: '>= means "greater than or equal to".' },
            { sv: '&& betyder OCH — BÅDA sidorna måste vara sanna för att if ska köras!', en: '&& means AND — BOTH sides must be true for the if-block to run!' },
          ],
        },
        codeLines: [
          'let diamonds = 3;',
          'let sticks = 0;',
          'if (diamonds >= 2 && sticks >= 1) {',
          '  craftSword();',
          '} else {',
          '  needMoreItems();',
          '}',
        ],
        questionLabel: { sv: 'Vad händer vid arbetsbänken?', en: 'What happens at the crafting table?' },
        choices: [
          { id: 'craft', label: { sv: 'craftSword() — Svärdet blir klart!', en: 'craftSword() — Sword crafted!' } },
          { id: 'need', label: { sv: 'needMoreItems() — Saknar material!', en: 'needMoreItems() — Missing items!' } },
          { id: 'two', label: { sv: 'Tillverkar 2 svärd', en: 'Crafts 2 swords' } },
          { id: 'none', label: { sv: 'Ingenting', en: 'Nothing' } },
        ],
        correctChoiceId: 'need',
      },
      {
        id: 'ie-4',
        type: 'code-logic',
        title: { sv: 'Boss-utmaning: ELLER-villkor (||)', en: 'Boss Challenge: OR Condition (||)' },
        prompt: {
          sv: '|| betyder ELLER (det räcker att MINS EN sak är sann). Öppnas skattkistan?',
          en: '|| means OR (at least ONE part needs to be true). Does the treasure chest open?',
        },
        hint: {
          sv: 'hasKey är false, men level >= 5 är true (6 >= 5). Med || räcker det att en är true!',
          en: 'hasKey is false, but level >= 5 is true (6 >= 5). With ||, just one true is enough!',
        },
        insight: {
          sv: 'Rätt! Med || (OR) öppnas kistan så länge du har nyckel ELLER är minst level 5!',
          en: 'Correct! With || (OR), the chest opens as long as you have a key OR are at least level 5!',
        },
        conceptCard: {
          title: { sv: 'Nytt tecken: || betyder ELLER', en: 'New Symbol: || means OR' },
          bullets: [
            { sv: 'Med || (ELLER) räcker det att MINST EN sida är sann!', en: 'With || (OR), only AT LEAST ONE side needs to be true!' },
            { sv: 'false betyder falskt, true betyder sant.', en: 'false means no/off, true means yes/on.' },
          ],
        },
        codeLines: [
          'let hasKey = false;',
          'let level = 6;',
          'if (hasKey || level >= 5) {',
          '  openTreasure();',
          '} else {',
          '  stayLocked();',
          '}',
        ],
        questionLabel: { sv: 'Vad händer med kistan?', en: 'What happens to the chest?' },
        choices: [
          { id: 'open', label: { sv: 'openTreasure() — Skatten öppnas!', en: 'openTreasure() — Treasure opens!' } },
          { id: 'lock', label: { sv: 'stayLocked() — Förblir låst', en: 'stayLocked() — Stays locked' } },
          { id: 'lose', label: { sv: 'Du tappar din level', en: 'You lose your level' } },
          { id: 'none', label: { sv: 'Ingenting', en: 'Nothing' } },
        ],
        correctChoiceId: 'open',
      },
    ],
  },
  {
    id: 'variable-lab',
    theme: 'violet',
    icon: 'terminal',
    title: { sv: 'Kodvariabler: Spåra spelets kod', en: 'Variable Lab: Trace Game Code' },
    subtitle: {
      sv: 'Läs riktig spelkod rad för rad och räkna ut vad poängen, XP och bossens HP blir!',
      en: 'Read real game scripts line by line and trace the final score, XP, and boss HP!',
    },
    lgrTag: { sv: 'Variabler & Spelkod • Kodlabbet', en: 'Variables & Tracing • Code Lab' },
    codingBridge: { sv: 'Variabler, matte & loop-spårning', en: 'Variables, math & loop tracing' },
    vocab: [
      { sv: 'Variabel (let)', en: 'Variable (let)' },
      { sv: 'Uppdatera värde', en: 'Update value' },
      { sv: 'Spåra kod', en: 'Trace code' },
    ],
    emeraldReward: 85,
    steps: [
      {
        id: 'vl-1',
        type: 'code-logic',
        title: { sv: 'Poängräknaren', en: 'The Score Counter' },
        prompt: {
          sv: 'Spåra variabeln emeralds rad för rad! Vad är emeralds värt efter sista raden?',
          en: 'Trace the variable emeralds line by line! What is emeralds equal to after the last line?',
        },
        hint: {
          sv: 'Börja på 10. Lägg till 5 → 15. Ta bort 3 → ?',
          en: 'Start at 10. Add 5 → 15. Subtract 3 → ?',
        },
        insight: {
          sv: '10 + 5 = 15, och 15 - 3 = 12! En variabel kan ändra värde hur många gånger som helst medan ett spel körs.',
          en: '10 + 5 = 15, and 15 - 3 = 12! A variable can update its value over and over while a game runs.',
        },
        conceptCard: {
          title: { sv: 'Lär dig först: Variabler (let)', en: 'Learn First: Variables (let)' },
          bullets: [
            { sv: 'let emeralds = 10 skapar en låda som heter emeralds med talet 10 inuti.', en: 'let emeralds = 10 creates a box named emeralds holding the number 10.' },
            { sv: 'emeralds = emeralds + 5 tar värdet i lådan, lägger till 5, och sparar det nya värdet!', en: 'emeralds = emeralds + 5 takes the value in the box, adds 5, and saves the new total!' },
          ],
        },
        codeLines: [
          'let emeralds = 10;',
          'emeralds = emeralds + 5;',
          'emeralds = emeralds - 3;',
        ],
        questionLabel: { sv: 'Vad är emeralds nu?', en: 'What is emeralds now?' },
        choices: [
          { id: '10', label: { sv: '10', en: '10' } },
          { id: '12', label: { sv: '12', en: '12' } },
          { id: '15', label: { sv: '15', en: '15' } },
          { id: '18', label: { sv: '18', en: '18' } },
        ],
        correctChoiceId: '12',
      },
      {
        id: 'vl-2',
        type: 'code-logic',
        title: { sv: 'Dubbel XP-boost!', en: 'Double XP Boost!' },
        prompt: {
          sv: 'Du plockar upp en 2× XP-boost! Vad blir slutvärdet på xp?',
          en: 'You grab a 2× XP boost! What is the final value of xp?',
        },
        hint: {
          sv: 'Rad 1: xp = 6. Rad 2: 6 * 2 = 12. Rad 3: 12 + 4 = ?',
          en: 'Line 1: xp = 6. Line 2: 6 * 2 = 12. Line 3: 12 + 4 = ?',
        },
        insight: {
          sv: '6 × 2 = 12, och 12 + 4 = 16! I programmering använder man stjärna (*) för multiplikation.',
          en: '6 × 2 = 12, and 12 + 4 = 16! In almost every programming language, * means multiply.',
        },
        codeLines: [
          'let xp = 6;',
          'xp = xp * 2;',
          'xp = xp + 4;',
        ],
        questionLabel: { sv: 'Slutvärde på xp:', en: 'Final value of xp:' },
        choices: [
          { id: '12', label: { sv: '12', en: '12' } },
          { id: '14', label: { sv: '14', en: '14' } },
          { id: '16', label: { sv: '16', en: '16' } },
          { id: '20', label: { sv: '20', en: '20' } },
        ],
        correctChoiceId: '16',
      },
      {
        id: 'vl-3',
        type: 'code-logic',
        title: { sv: 'Variabel inuti en loop', en: 'Variable Inside a Loop' },
        prompt: {
          sv: 'Loopen körs 4 gånger och lägger till 3 block varje gång. Hur många block finns det när loopen är klar?',
          en: 'The loop runs 4 times and adds 3 blocks each time. How many blocks exist when the loop finishes?',
        },
        hint: {
          sv: 'Starta på 2. Efter 4 varv med +3 lägger vi till 4 × 3 = 12. Vad är 2 + 12?',
          en: 'Start at 2. After 4 loops of +3 we add 4 × 3 = 12. What is 2 + 12?',
        },
        insight: {
          sv: '2 + (4 × 3) = 2 + 12 = 14! Loopar + variabler är i princip multiplikation i kodform!',
          en: '2 + (4 × 3) = 2 + 12 = 14! Loops + variables are basically multiplication in code!',
        },
        conceptCard: {
          title: { sv: 'Lär dig först: for-loopar', en: 'Learn First: for-loops' },
          bullets: [
            { sv: 'for (let i = 0; i < 4; i++) betyder helt enkelt: "Upprepa koden inuti { } exakt 4 gånger!"', en: 'for (let i = 0; i < 4; i++) simply means: "Repeat the code inside { } exactly 4 times!"' },
          ],
        },
        codeLines: [
          'let blocks = 2;',
          'for (let i = 0; i < 4; i++) {',
          '  blocks = blocks + 3;',
          '}',
        ],
        questionLabel: { sv: 'Hur många blocks efter loopen?', en: 'How many blocks after the loop?' },
        choices: [
          { id: '12', label: { sv: '12', en: '12' } },
          { id: '14', label: { sv: '14', en: '14' } },
          { id: '15', label: { sv: '15', en: '15' } },
          { id: '18', label: { sv: '18', en: '18' } },
        ],
        correctChoiceId: '14',
      },
      {
        id: 'vl-4',
        type: 'code-logic',
        title: { sv: 'Boss-utmaning: Ender-drakens HP', en: 'Boss Challenge: Dragon HP' },
        prompt: {
          sv: 'Bossen startar med 30 HP. Du träffar den 3 gånger med 8 i skada varje gång. Hur mycket bossHP har den kvar?',
          en: 'The boss starts with 30 HP. You hit it 3 times for 8 damage each time. How much bossHP is left?',
        },
        hint: {
          sv: '3 träffar × 8 skada = 24 skada totalt. Räkna 30 - 24!',
          en: '3 hits × 8 damage = 24 total damage. Calculate 30 - 24!',
        },
        insight: {
          sv: '30 - (3 × 8) = 30 - 24 = 6 HP kvar! Du läser nu riktig JavaScript-kod med variabler och for-loopar!',
          en: '30 - (3 × 8) = 30 - 24 = 6 HP left! You are now reading real JavaScript with variables and for-loops!',
        },
        codeLines: [
          'let bossHP = 30;',
          'let damage = 8;',
          'for (let hit = 0; hit < 3; hit++) {',
          '  bossHP = bossHP - damage;',
          '}',
        ],
        questionLabel: { sv: 'Hur mycket bossHP är kvar?', en: 'How much bossHP is left?' },
        choices: [
          { id: '4', label: { sv: '4 HP', en: '4 HP' } },
          { id: '6', label: { sv: '6 HP', en: '6 HP' } },
          { id: '8', label: { sv: '8 HP', en: '8 HP' } },
          { id: '14', label: { sv: '14 HP', en: '14 HP' } },
        ],
        correctChoiceId: '6',
      },
    ],
  },
  {
    id: 'grade6-algebra',
    theme: 'violet',
    icon: 'scale',
    title: { sv: 'Åk 6: Mäster-ekvationer (4x + b)', en: 'Grade 6: Master Equations (4x + b)' },
    subtitle: {
      sv: 'Lös tuffare tvåstegsekvationer på balansvågen och räkna ut spelformler med flera variabler!',
      en: 'Solve tougher two-step equations on the balance scale and evaluate multi-variable game formulas!',
    },
    lgrTag: { sv: 'Algebra • Åk 6', en: 'Algebra • Grade 6' },
    codingBridge: { sv: 'Flervariabel-formler & balans', en: 'Multi-variable formulas' },
    vocab: [
      { sv: 'Ekvationslösning', en: 'Solving equations' },
      { sv: 'Uttryck', en: 'Expression' },
      { sv: 'Koefficient (4x)', en: 'Coefficient (4x)' },
    ],
    emeraldReward: 95,
    steps: [
      {
        id: 'g6a-1',
        type: 'balance-scale',
        title: { sv: 'Fyra lådor i balans', en: 'Four Boxes in Balance' },
        prompt: {
          sv: 'Vänster sida har 4 mystiska lådor (4x) + 5 smaragder. Höger sida har 29 smaragder. Vad är x?',
          en: 'Left side has 4 mystery boxes (4x) + 5 emeralds. Right side has 29 emeralds. Solve for x!',
        },
        hint: {
          sv: 'Ta bort 5 från båda sidor: 4x = 24. Dela sedan 24 med 4!',
          en: 'Subtract 5 from both sides: 4x = 24. Then divide 24 by 4!',
        },
        insight: {
          sv: '4 · 6 + 5 = 24 + 5 = 29! Samma balansmetod fungerar för hur stora ekvationer som helst.',
          en: '4 × 6 + 5 = 24 + 5 = 29! The exact same balance method works for any linear equation.',
        },
        leftX: 4,
        leftConst: 5,
        rightConst: 29,
        solution: 6,
        minGuess: 1,
        maxGuess: 15,
      },
      {
        id: 'g6a-2',
        type: 'balance-scale',
        title: { sv: 'Fem lådor hos mästerhandlaren', en: 'Five Boxes at the Master Trader' },
        prompt: {
          sv: '5x + 3 = 43. Hitta det exakta värdet på x!',
          en: '5x + 3 = 43. Find the exact value of x!',
        },
        hint: {
          sv: '43 - 3 = 40. Hur många gånger går 5 i 40?',
          en: '43 - 3 = 40. What is 40 ÷ 5?',
        },
        insight: {
          sv: '5 · 8 + 3 = 40 + 3 = 43! Snabb huvudräkning i två steg.',
          en: '5 × 8 + 3 = 40 + 3 = 43! Fast two-step mental algebra.',
        },
        leftX: 5,
        leftConst: 3,
        rightConst: 43,
        solution: 8,
        minGuess: 1,
        maxGuess: 15,
      },
      {
        id: 'g6a-3',
        type: 'balance-scale',
        title: { sv: 'Större tal: 3x + 7 = 40', en: 'Bigger Numbers: 3x + 7 = 40' },
        prompt: {
          sv: 'Lös ekvationen 3x + 7 = 40 på vågen!',
          en: 'Solve 3x + 7 = 40 on the balance scale!',
        },
        hint: {
          sv: '40 - 7 = 33. Vad är 33 ÷ 3?',
          en: '40 - 7 = 33. What is 33 ÷ 3?',
        },
        insight: {
          sv: '3 · 11 + 7 = 33 + 7 = 40! När du kan multiplikationstabellen upp till 12 går åk 6-algebra blixtsnabbt.',
          en: '3 × 11 + 7 = 33 + 7 = 40! Knowing times tables up to 12 makes Grade 6 algebra lightning fast.',
        },
        leftX: 3,
        leftConst: 7,
        rightConst: 40,
        solution: 11,
        minGuess: 1,
        maxGuess: 15,
      },
      {
        id: 'g6a-4',
        type: 'code-logic',
        title: { sv: 'Boss-utmaning: Poängformel i kod', en: 'Boss Challenge: Game Score Formula' },
        prompt: {
          sv: 'Räkna ut totalScore med prioriteringsreglerna (multiplikation före addition)!',
          en: 'Calculate totalScore using order of operations (multiplication before addition)!',
        },
        hint: {
          sv: 'Räkna ut multiplikationerna först: (4 * 15) = 60 och (3 * 25) = 75. Addera sedan 60 + 75!',
          en: 'Do the multiplications first: (4 * 15) = 60 and (3 * 25) = 75. Then add 60 + 75!',
        },
        insight: {
          sv: '60 + 75 = 135! Precis som i matematiken räknar datorer alltid * och / före + och -.',
          en: '60 + 75 = 135! Just like in math class, computers always evaluate * and / before + and -.',
        },
        codeLines: [
          'let quests = 4;',
          'let bonuses = 3;',
          'let totalScore = quests * 15 + bonuses * 25;',
        ],
        questionLabel: { sv: 'Vad blir totalScore?', en: 'What is totalScore?' },
        choices: [
          { id: '115', label: { sv: '115', en: '115' } },
          { id: '135', label: { sv: '135', en: '135' } },
          { id: '150', label: { sv: '150', en: '150' } },
          { id: '160', label: { sv: '160', en: '160' } },
        ],
        correctChoiceId: '135',
      },
    ],
  },
  {
    id: 'grade6-percent-scale',
    theme: 'amber',
    icon: 'chest',
    title: { sv: 'Åk 6: Procentrabatt & Skala', en: 'Grade 6: Discounts, % & Map Scale' },
    subtitle: {
      sv: 'Räkna ut procentrabatter i bybutiken, skala 1:100 på kartor och avancerade bråk!',
      en: 'Calculate percentage discounts in the village shop, 1:100 map scales, and advanced fractions!',
    },
    lgrTag: { sv: 'Procent & Skala • Åk 6', en: 'Percentages & Scale • Grade 6' },
    codingBridge: { sv: 'Skalfaktorer & butikspriser', en: 'Scaling factors & shop pricing' },
    vocab: [
      { sv: 'Rabatt (%)', en: 'Discount (%)' },
      { sv: 'Skala (1:100)', en: 'Scale (1:100)' },
      { sv: 'Förminskning', en: 'Scale down' },
    ],
    emeraldReward: 95,
    steps: [
      {
        id: 'g6p-1',
        type: 'code-logic',
        title: { sv: '20% rabatt på diamantyxa!', en: '20% Off Diamond Pickaxe!' },
        prompt: {
          sv: 'En förtrollad yxa kostar 200 smaragder, men bybon ger 20% rabatt. Vad blir det nya priset?',
          en: 'An enchanted pickaxe costs 200 emeralds, and the villager gives a 20% discount. What is the new price?',
        },
        hint: {
          sv: '10% av 200 är 20. Så 20% är 40 smaragder i rabatt! Räkna 200 - 40.',
          en: '10% of 200 is 20. So 20% is 40 emeralds off! Calculate 200 - 40.',
        },
        insight: {
          sv: '20% rabatt på 200 är 40, så nytt pris = 200 - 40 = 160 smaragder (eller direkt 0,8 × 200 = 160)!',
          en: '20% off 200 is 40, so the new price is 200 - 40 = 160 emeralds (or directly 0.8 × 200 = 160)!',
        },
        codeLines: [
          'let price = 200;',
          'let discount = price * 0.20;',
          'let finalPrice = price - discount;',
        ],
        questionLabel: { sv: 'Vad blir finalPrice?', en: 'What is finalPrice?' },
        choices: [
          { id: '140', label: { sv: '140 smaragder', en: '140 emeralds' } },
          { id: '160', label: { sv: '160 smaragder', en: '160 emeralds' } },
          { id: '180', label: { sv: '180 smaragder', en: '180 emeralds' } },
          { id: '40', label: { sv: '40 smaragder', en: '40 emeralds' } },
        ],
        correctChoiceId: '160',
      },
      {
        id: 'g6p-2',
        type: 'chest-fraction',
        title: { sv: '75% av en 16-kista', en: '75% of a 16-Slot Chest' },
        prompt: {
          sv: 'Fyll exakt 75% (3/4) av denna 16-kista med diamanter!',
          en: 'Fill exactly 75% (3/4) of this 16-slot chest with diamonds!',
        },
        hint: {
          sv: '25% (1/4) av 16 är 4. Så 75% (3/4) är 3 × 4 = ?',
          en: '25% (1/4) of 16 is 4. So 75% (3/4) is 3 × 4 = ?',
        },
        insight: {
          sv: '12 av 16 platser är 12/16 = 3/4 = 75%! Att räkna via 25% gör 75% jättelätt.',
          en: '12 out of 16 slots is 12/16 = 3/4 = 75%! Finding 25% first makes 75% super easy.',
        },
        totalSlots: 16,
        cols: 4,
        targetFilled: 12,
        fractionLabel: '75%',
        itemType: 'diamond',
      },
      {
        id: 'g6p-3',
        type: 'code-logic',
        title: { sv: 'Kartskala 1:50', en: 'Map Scale 1:50' },
        prompt: {
          sv: 'På din skattkarta i skala 1:50 är avståndet till borgen 6 cm. Hur långt är det i verkligheten (i centimeter)?',
          en: 'On your treasure map at scale 1:50, the castle is 6 cm away. How far is that in real life (in cm)?',
        },
        hint: {
          sv: 'Skala 1:50 betyder att 1 cm på kartan är 50 cm i verkligheten. Räkna 6 × 50!',
          en: 'Scale 1:50 means 1 cm on the map equals 50 cm in real life. Calculate 6 × 50!',
        },
        insight: {
          sv: '6 × 50 = 300 cm (alltså 3 meter)! Skala används i både kartor, arkitektur och 3D-spelgrafik.',
          en: '6 × 50 = 300 cm (which is 3 meters)! Scale is used in maps, architecture, and 3D game worlds.',
        },
        codeLines: [
          'let mapDistanceCm = 6;',
          'let scaleFactor = 50; // 1:50',
          'let realDistanceCm = mapDistanceCm * scaleFactor;',
        ],
        questionLabel: { sv: 'Hur långt är det i verkligheten?', en: 'What is the real distance?' },
        choices: [
          { id: '56', label: { sv: '56 cm', en: '56 cm' } },
          { id: '250', label: { sv: '250 cm', en: '250 cm' } },
          { id: '300', label: { sv: '300 cm (3 m)', en: '300 cm (3 m)' } },
          { id: '600', label: { sv: '600 cm (6 m)', en: '600 cm (6 m)' } },
        ],
        correctChoiceId: '300',
      },
      {
        id: 'g6p-4',
        type: 'code-logic',
        title: { sv: 'Boss-utmaning: 15% av 80', en: 'Boss Challenge: 15% of 80' },
        prompt: {
          sv: 'En kritisk träff ger 15% extra skada på ett slag som normalt ger 80 skada. Hur mycket är 15% av 80?',
          en: 'A critical hit deals 15% bonus damage on an 80-damage strike. How much is 15% of 80?',
        },
        hint: {
          sv: 'Dela upp 15% i 10% + 5%! 10% av 80 = 8. 5% är hälften av 10%, alltså 4. Addera 8 + 4!',
          en: 'Split 15% into 10% + 5%! 10% of 80 = 8. 5% is half of 10%, so 4. Add 8 + 4!',
        },
        insight: {
          sv: '8 + 4 = 12! Tricket att dela upp procent i 10% + 5% är ett av de bästa huvudräkningsknepen i årskurs 6.',
          en: '8 + 4 = 12! Splitting percentages into 10% + 5% is one of the strongest Grade 6 mental math tricks.',
        },
        codeLines: [
          'let baseDamage = 80;',
          'let tenPercent = baseDamage * 0.10;',
          'let fivePercent = tenPercent / 2;',
          'let critBonus = tenPercent + fivePercent;',
        ],
        questionLabel: { sv: 'Hur stor blir bonusen (15% av 80)?', en: 'How big is the bonus (15% of 80)?' },
        choices: [
          { id: '8', label: { sv: '8', en: '8' } },
          { id: '10', label: { sv: '10', en: '10' } },
          { id: '12', label: { sv: '12', en: '12' } },
          { id: '16', label: { sv: '16', en: '16' } },
        ],
        correctChoiceId: '12',
      },
    ],
  },
  {
    id: 'grade6-angles-procode',
    theme: 'teal',
    icon: 'terminal',
    title: { sv: 'Åk 6: Vinkelsumma & Pro-kod', en: 'Grade 6: Angles & Pro Coding' },
    subtitle: {
      sv: 'Räkna ut okända vinklar i trianglar (180°), använd modulo (%) och skriv smarta else-if-kedjor!',
      en: 'Find missing triangle angles (180°), use modulo (%), and master else-if chains!',
    },
    lgrTag: { sv: 'Geometri & Kod • Åk 6', en: 'Geometry & Code • Grade 6' },
    codingBridge: { sv: 'else if, modulo (%) & funktioner', en: 'else if, modulo (%) & functions' },
    vocab: [
      { sv: 'Vinkelsumma (180°)', en: 'Angle sum (180°)' },
      { sv: 'Jämnt / Udda (%)', en: 'Even / Odd (%)' },
      { sv: 'Funktion', en: 'Function' },
    ],
    emeraldReward: 100,
    steps: [
      {
        id: 'g6c-1',
        type: 'symmetry-angle',
        title: { sv: 'Rak vinkel: 180°', en: 'Straight Angle: 180°' },
        prompt: {
          sv: 'Vrid bågen ett helt halvt varv till en RAK VINKEL (180°)!',
          en: 'Rotate the bow a full half-turn to a STRAIGHT ANGLE (180°)!',
        },
        hint: {
          sv: '180° är exakt två räta vinklar (90° + 90°) — rakt åt vänster!',
          en: '180° is exactly two right angles (90° + 90°) — pointing straight left!',
        },
        insight: {
          sv: '180° kallas en rak vinkel — och summan av alla tre vinklarna i VARJE triangel är också alltid 180°!',
          en: '180° is a straight angle — and the three angles inside EVERY triangle also always add up to 180°!',
        },
        mode: 'angle',
        targetAngle: 180,
        angleStep: 15,
      },
      {
        id: 'g6c-2',
        type: 'code-logic',
        title: { sv: 'Triangelns vinkelsumma (180°)', en: 'Triangle Angle Sum (180°)' },
        prompt: {
          sv: 'Två vinklar i en triangel är 60° och 50°. Vad måste den tredje vinkeln vara?',
          en: 'Two angles in a triangle are 60° and 50°. What must the third angle be?',
        },
        hint: {
          sv: 'Alla tre vinklar tillsammans blir 180°. Räkna 60 + 50 = 110, sedan 180 - 110!',
          en: 'All three angles add up to 180°. Calculate 60 + 50 = 110, then 180 - 110!',
        },
        insight: {
          sv: '180° - 110° = 70°! Den här regeln gäller för precis alla trianglar i hela universum.',
          en: '180° - 110° = 70°! This rule works for literally every triangle in the universe.',
        },
        codeLines: [
          'let angleA = 60;',
          'let angleB = 50;',
          'let angleC = 180 - (angleA + angleB);',
        ],
        questionLabel: { sv: 'Hur stor är angleC?', en: 'How big is angleC?' },
        choices: [
          { id: '60', label: { sv: '60°', en: '60°' } },
          { id: '70', label: { sv: '70°', en: '70°' } },
          { id: '80', label: { sv: '80°', en: '80°' } },
          { id: '90', label: { sv: '90°', en: '90°' } },
        ],
        correctChoiceId: '70',
      },
      {
        id: 'g6c-3',
        type: 'code-logic',
        title: { sv: 'Jämnt eller udda med modulo (%)', en: 'Even or Odd with Modulo (%)' },
        prompt: {
          sv: 'I kod testar man om ett tal är jämnt med `n % 2 == 0` (resten vid delning med 2). Vad skriver koden ut för n = 17?',
          en: 'In code, `n % 2 == 0` checks if a number is even (remainder when divided by 2). What prints for n = 17?',
        },
        hint: {
          sv: '17 ÷ 2 = 8 med rest 1. Alltså är 17 % 2 lika med 1 (inte 0)!',
          en: '17 ÷ 2 = 8 remainder 1. So 17 % 2 equals 1 (not 0)!',
        },
        insight: {
          sv: 'Eftersom 17 är udda blir resten 1, så else körs och placerar en Fackla! Perfekt för schackrutemönster i Minecraft!',
          en: 'Since 17 is odd, the remainder is 1, so else runs and places a Torch! Great for checkerboard patterns in Minecraft!',
        },
        codeLines: [
          'let n = 17;',
          'if (n % 2 == 0) {',
          '  placeBlock("Stone");',
          '} else {',
          '  placeBlock("Torch");',
          '}',
        ],
        questionLabel: { sv: 'Vilket block placeras?', en: 'Which block gets placed?' },
        choices: [
          { id: 'stone', label: { sv: 'Stone (jämnt tal)', en: 'Stone (even number)' } },
          { id: 'torch', label: { sv: 'Torch (udda tal)', en: 'Torch (odd number)' } },
          { id: 'both', label: { sv: 'Både Stone och Torch', en: 'Both Stone and Torch' } },
          { id: 'none', label: { sv: 'Inget block', en: 'No block' } },
        ],
        correctChoiceId: 'torch',
      },
      {
        id: 'g6c-4',
        type: 'code-logic',
        title: { sv: 'Boss-utmaning: Din första funktion!', en: 'Boss Challenge: Your First Function!' },
        prompt: {
          sv: 'En funktion är ett återanvändbart recept! Vad returnerar doubleAndAdd(9)?',
          en: 'A function is a reusable recipe! What does doubleAndAdd(9) return?',
        },
        hint: {
          sv: 'Stoppa in x = 9 i funktionen: 9 * 2 + 5 = 18 + 5 = ?',
          en: 'Plug x = 9 into the function: 9 * 2 + 5 = 18 + 5 = ?',
        },
        insight: {
          sv: '9 × 2 + 5 = 23! Du har precis läst och kört en riktig programmeringsfunktion — välkommen till nästa nivå!',
          en: '9 × 2 + 5 = 23! You just read and evaluated a real programming function — welcome to the next level!',
        },
        conceptCard: {
          title: { sv: 'Lär dig först: Funktioner', en: 'Learn First: Functions' },
          bullets: [
            { sv: 'En funktion tar emot ett tal (x), räknar ut ett svar och skickar tillbaka det med return.', en: 'A function takes an input number (x), calculates a result, and sends it back with return.' },
            { sv: 'doubleAndAdd(9) betyder: kör funktionen med x = 9!', en: 'doubleAndAdd(9) means: run the function with x = 9!' },
          ],
        },
        codeLines: [
          'function doubleAndAdd(x) {',
          '  return x * 2 + 5;',
          '}',
          'let result = doubleAndAdd(9);',
        ],
        questionLabel: { sv: 'Vad blir result?', en: 'What is result?' },
        choices: [
          { id: '18', label: { sv: '18', en: '18' } },
          { id: '21', label: { sv: '21', en: '21' } },
          { id: '23', label: { sv: '23', en: '23' } },
          { id: '28', label: { sv: '28', en: '28' } },
        ],
        correctChoiceId: '23',
      },
    ],
  },
  // ==================== CHAPTER 2: THE RUNAWAY LOOP ====================
  {
    id: 'frost-negatives',
    theme: 'sky',
    icon: 'thermometer',
    title: { sv: 'Kap 2: Iskristallerna (Negativa tal)', en: 'Ch 2: Frost Caverns (Negative Numbers)' },
    subtitle: {
      sv: 'Väktaren Kip behöver hjälp i isgrottan! Styr termometern under noll på tallinjen.',
      en: 'Guardian Kip needs help in the Frost Caverns! Master temperatures below zero on the number line.',
    },
    lgrTag: { sv: 'Negativa tal • Kap 2', en: 'Negative Numbers • Ch 2' },
    codingBridge: { sv: 'Heltal under 0 & koordinater', en: 'Signed integers & Y-depth' },
    vocab: [
      { sv: 'Negativa tal', en: 'Negative numbers' },
      { sv: 'Tallinje', en: 'Number line' },
      { sv: 'Skillnad', en: 'Difference' },
    ],
    emeraldReward: 90,
    steps: [
      {
        id: 'fn-1',
        type: 'number-line',
        title: { sv: 'Kips frusna termometer', en: 'Kip’s Frozen Thermometer' },
        prompt: {
          sv: 'Väktaren Kip ropar: "Glitchen frös vår generator! Temperaturen är +3°C och faller med 7 grader. Var hamnar vi?"',
          en: 'Guardian Kip calls out: "The Glitch froze our generator! It’s +3°C and drops by 7 degrees. Where do we land?"',
        },
        hint: {
          sv: 'Börja på +3. Gå 3 steg ner till 0, och sedan 4 steg till under noll → -4°C!',
          en: 'Start at +3. Go 3 steps down to 0, then 4 more steps below zero → -4°C!',
        },
        insight: {
          sv: '3 - 7 = -4°C! När du subtraherar mer än du har, passerar du 0 in i de negativa talen.',
          en: '3 - 7 = -4°C! Whenever you subtract more than you have, you cross 0 into negative numbers.',
        },
        min: -12,
        max: 12,
        startValue: 3,
        targetValue: -4,
        unit: '°C',
      },
      {
        id: 'fn-2',
        type: 'number-line',
        title: { sv: 'Tänd facklorna! (+9 grader)', en: 'Light the Torches! (+9 degrees)' },
        prompt: {
          sv: 'Nu är det -6°C i grottan. Du placerar ut lava-facklor så temperaturen stiger med 9 grader. Ställ in nya temperaturen!',
          en: 'Now it’s -6°C in the cavern. You place lava torches and the temperature rises by 9 degrees. Set the new temperature!',
        },
        hint: {
          sv: 'Från -6 upp till 0 är 6 steg. Du har 3 steg kvar att gå åt höger → +3°C!',
          en: 'From -6 up to 0 is 6 steps. You have 3 steps left to go right → +3°C!',
        },
        insight: {
          sv: '-6 + 9 = +3°C! Att dela upp hoppet vid 0 gör negativa tal superenkla att räkna i huvudet.',
          en: '-6 + 9 = +3°C! Splitting the jump at 0 makes negative number mental math super easy.',
        },
        min: -12,
        max: 12,
        startValue: -6,
        targetValue: 3,
        unit: '°C',
      },
      {
        id: 'fn-3',
        type: 'number-line',
        title: { sv: 'Djupare ner i gruvan (Y-djup)', en: 'Deeper Underground (Y-Depth)' },
        prompt: {
          sv: 'I Minecraft går gruvor under Y = 0! Du står på Y = -3 och gräver 8 block rakt ner. Vilken Y-nivå hamnar du på?',
          en: 'In Minecraft, deep caves go below Y = 0! You stand at Y = -3 and dig 8 blocks straight down. What Y-level do you reach?',
        },
        hint: {
          sv: 'Börja på -3 och gå 8 steg längre åt vänster (minus): -3 - 8 = ?',
          en: 'Start at -3 and move 8 steps further left (more negative): -3 - 8 = ?',
        },
        insight: {
          sv: '-3 - 8 = -11! Två steg åt minus-hållet lägger ihop djupet: 3 + 8 = 11 block under noll.',
          en: '-3 - 8 = -11! Moving further negative adds the depths together: 3 + 8 = 11 blocks below zero.',
        },
        codingTip: {
          sv: 'I spelkod kan Y-koordinater och temperaturer vara negativa heltal (signed integers) ända ner till -64 i Minecraft!',
          en: 'In game code, Y-coordinates and temperatures are signed integers — going all the way down to Y = -64 in Minecraft!',
        },
        min: -12,
        max: 12,
        startValue: -3,
        targetValue: -11,
        unit: '',
      },
      {
        id: 'fn-4',
        type: 'code-logic',
        title: { sv: 'Vilken grotta är kallast?', en: 'Which Cavern Is Coldest?' },
        prompt: {
          sv: 'Kips sensor visar fyra temperaturer: -9°C, -2°C, +1°C och -12°C. Vilken temperatur är ALLRA KALLAST (minsta talet)?',
          en: 'Kip’s sensor shows four readings: -9°C, -2°C, +1°C, and -12°C. Which temperature is the COLDEST (smallest number)?',
        },
        hint: {
          sv: 'Ju längre åt vänster på tallinjen (längre under 0), desto mindre och kallare är talet!',
          en: 'The further left on the number line (further below 0), the smaller and colder the number!',
        },
        insight: {
          sv: '-12°C är mindre än -9°C och -2°C! Kom ihåg: -12 < -9 < -2 < +1.',
          en: '-12°C is smaller than -9°C and -2°C! Remember: -12 < -9 < -2 < +1.',
        },
        conceptCard: {
          title: { sv: 'Jämföra negativa tal', en: 'Comparing Negative Numbers' },
          bullets: [
            { sv: 'På tallinjen ligger mindre tal alltid längre till vänster.', en: 'On a number line, smaller numbers are always further left.' },
            { sv: '-10 är kallare (mindre) än -2!', en: '-10 is colder (smaller) than -2!' },
          ],
        },
        codeLines: [
          'Cave A:  -9°C',
          'Cave B:  -2°C',
          'Cave C:  +1°C',
          'Cave D: -12°C',
        ],
        questionLabel: { sv: 'Vilken grotta är kallast?', en: 'Which cave is coldest?' },
        choices: [
          { id: 'A', label: { sv: 'Cave A (-9°C)', en: 'Cave A (-9°C)' } },
          { id: 'B', label: { sv: 'Cave B (-2°C)', en: 'Cave B (-2°C)' } },
          { id: 'C', label: { sv: 'Cave C (+1°C)', en: 'Cave C (+1°C)' } },
          { id: 'D', label: { sv: 'Cave D (-12°C)', en: 'Cave D (-12°C)' } },
        ],
        correctChoiceId: 'D',
      },
    ],
  },
  {
    id: 'data-vault',
    theme: 'indigo',
    icon: 'table',
    title: { sv: 'Kap 2: Datakammaren (Tabeller & Median)', en: 'Ch 2: Data Vault (Tables, Median & Mode)' },
    subtitle: {
      sv: 'Handlaren Luna behöver hjälp att läsa handelstabeller och hitta median & typvärde!',
      en: 'Merchant Luna needs help reading village trade tables and finding median & mode!',
    },
    lgrTag: { sv: 'Statistik & Tabeller • Kap 2', en: 'Stats & Tables • Ch 2' },
    codingBridge: { sv: 'Tabeller, sortering & dataanalys', en: 'Data tables & sorting' },
    vocab: [
      { sv: 'Tabell', en: 'Table' },
      { sv: 'Typvärde', en: 'Mode' },
      { sv: 'Sortera', en: 'Sort' },
    ],
    emeraldReward: 95,
    steps: [
      {
        id: 'dv-1',
        type: 'code-logic',
        title: { sv: 'Läs Lunas handelstabell', en: 'Read Luna’s Trade Table' },
        prompt: {
          sv: 'Luna visar veckans smaragdförsäljning i tabellen. Hur många FLER smaragder tjänade hon på Lördag än på Tisdag?',
          en: 'Luna shows this week’s emerald sales in the table. How many MORE emeralds did she earn on Saturday than on Tuesday?',
        },
        hint: {
          sv: 'Läs av Lördag (42) och Tisdag (18) i tabellen. Räkna 42 - 18!',
          en: 'Read Saturday (42) and Tuesday (18) from the table. Calculate 42 - 18!',
        },
        insight: {
          sv: '42 - 18 = 24 smaragder mer! Att läsa av rätt rad i en tabell och hitta skillnaden är en nyckelkompetens i statistik.',
          en: '42 - 18 = 24 more emeralds! Reading the right row and finding the difference is a core data skill.',
        },
        codeLines: [
          'Day       | Emeralds',
          '----------|---------',
          'Mon / Mån |   25',
          'Tue / Tis |   18',
          'Thu / Tor |   31',
          'Sat / Lör |   42',
        ],
        questionLabel: { sv: 'Skillnad mellan Lördag och Tisdag:', en: 'Difference between Saturday and Tuesday:' },
        choices: [
          { id: '20', label: { sv: '20 smaragder', en: '20 emeralds' } },
          { id: '24', label: { sv: '24 smaragder', en: '24 emeralds' } },
          { id: '26', label: { sv: '26 smaragder', en: '26 emeralds' } },
          { id: '60', label: { sv: '60 smaragder', en: '60 emeralds' } },
        ],
        correctChoiceId: '24',
      },
      {
        id: 'dv-2',
        type: 'code-logic',
        title: { sv: 'Hitta MEDIANEN', en: 'Find the MEDIAN' },
        prompt: {
          sv: 'Fem gruvarbetare hittade 12, 4, 9, 15 och 6 diamanter. Vad är MEDIANEN?',
          en: 'Five miners found 12, 4, 9, 15, and 6 diamonds. What is the MEDIAN?',
        },
        hint: {
          sv: 'Sortera först från minst till störst: 4, 6, 9, 12, 15. Vilket tal står exakt i mitten?',
          en: 'Sort from smallest to largest first: 4, 6, 9, 12, 15. Which number is right in the middle?',
        },
        insight: {
          sv: 'När vi sorterar 4, 6, 9, 12, 15 står 9 i mitten — så medianen är 9!',
          en: 'Sorted: 4, 6, 9, 12, 15 — 9 sits right in the middle, so the median is 9!',
        },
        conceptCard: {
          title: { sv: 'Vad är Median?', en: 'What Is Median?' },
          bullets: [
            { sv: 'Sortera ALLTID talen från minst till störst först.', en: 'ALWAYS sort the numbers from smallest to largest first.' },
            { sv: 'Medianen är talet som hamnar precis i mitten!', en: 'The median is the number right in the middle!' },
          ],
        },
        codeLines: [
          'Diamonds found: [ 12, 4, 9, 15, 6 ]',
          'Step 1: Sort smallest → largest',
          'Step 2: Pick the middle value!',
        ],
        questionLabel: { sv: 'Vad är medianen?', en: 'What is the median?' },
        choices: [
          { id: '6', label: { sv: '6', en: '6' } },
          { id: '9', label: { sv: '9', en: '9' } },
          { id: '12', label: { sv: '12', en: '12' } },
          { id: '15', label: { sv: '15', en: '15' } },
        ],
        correctChoiceId: '9',
      },
      {
        id: 'dv-3',
        type: 'code-logic',
        title: { sv: 'Hitta TYPVÄRDET (Mode)', en: 'Find the MODE' },
        prompt: {
          sv: 'Här är antalet pilar i 7 kistor: 8, 5, 12, 5, 9, 5, 12. Vad är TYPVÄRDET?',
          en: 'Here are the arrows in 7 chests: 8, 5, 12, 5, 9, 5, 12. What is the MODE?',
        },
        hint: {
          sv: 'Räkna vilket tal som finns flest gånger i listan!',
          en: 'Count which number shows up the most times in the list!',
        },
        insight: {
          sv: 'Talet 5 dyker upp hela 3 gånger (12 bara 2 gånger), så typvärdet är 5!',
          en: '5 appears 3 times (while 12 appears twice), so the mode is 5!',
        },
        conceptCard: {
          title: { sv: 'Vad är Typvärde (Mode)?', en: 'What Is Mode?' },
          bullets: [
            { sv: 'Typvärdet är det vanligaste värdet — det som förekommer FLEST gånger!', en: 'Mode is the most common value — the one that appears MOST often!' },
          ],
        },
        codeLines: [
          'Arrows: [ 8, 5, 12, 5, 9, 5, 12 ]',
        ],
        questionLabel: { sv: 'Vad är typvärdet?', en: 'What is the mode?' },
        choices: [
          { id: '5', label: { sv: '5', en: '5' } },
          { id: '8', label: { sv: '8', en: '8' } },
          { id: '9', label: { sv: '9', en: '9' } },
          { id: '12', label: { sv: '12', en: '12' } },
        ],
        correctChoiceId: '5',
      },
      {
        id: 'dv-4',
        type: 'code-logic',
        title: { sv: 'Jämför Medelvärde vs Median', en: 'Mean vs. Median' },
        prompt: {
          sv: 'Fyra dagar hittade du 2, 2, 3, 3 smaragder — men dag 5 hittade du en jätteskatt med 40! Vad blir MEDIANEN av [2, 2, 3, 3, 40]?',
          en: 'Four days you found 2, 2, 3, 3 emeralds — then on day 5 you hit a jackpot of 40! What is the MEDIAN of [2, 2, 3, 3, 40]?',
        },
        hint: {
          sv: 'Talen är redan sorterade: 2, 2, 3, 3, 40. Vilket tal står i mitten?',
          en: 'The list is already sorted: 2, 2, 3, 3, 40. Which number is in the middle?',
        },
        insight: {
          sv: 'Medianen är 3 (medan medelvärdet blir 10 på grund av 40!). Medianen påverkas inte av enstaka extremvärden!',
          en: 'The median is 3 (even though the mean jumps to 10 because of 40!). Median ignores extreme outliers!',
        },
        codeLines: [
          'Hauls: [ 2, 2, 3, 3, 40 ]',
          'Mean (medelvärde) = 50 / 5 = 10',
          'Median = ?',
        ],
        questionLabel: { sv: 'Vad är medianen?', en: 'What is the median?' },
        choices: [
          { id: '2', label: { sv: '2', en: '2' } },
          { id: '3', label: { sv: '3', en: '3' } },
          { id: '10', label: { sv: '10', en: '10' } },
          { id: '40', label: { sv: '40', en: '40' } },
        ],
        correctChoiceId: '3',
      },
    ],
  },
  {
    id: 'master-measurements',
    theme: 'emerald',
    icon: 'cube',
    title: { sv: 'Kap 2: Byggmästarens Mått (Volym & Enheter)', en: 'Ch 2: Master Measurements (Volume & Units)' },
    subtitle: {
      sv: 'Byggmästare Ek ska laga fyrens kupol! Räkna 3D-volym, omvandla enheter, tid och avrundning.',
      en: 'Master Builder Oak is repairing the Beacon Dome! Master 3D volume, unit conversion, time & rounding.',
    },
    lgrTag: { sv: 'Volym & Enheter • Kap 2', en: 'Volume & Units • Ch 2' },
    codingBridge: { sv: '3D-volym & tidsenheter', en: '3D volumes & time units' },
    vocab: [
      { sv: 'Volym (l × b × h)', en: 'Volume (l × w × h)' },
      { sv: 'Enhetsomvandling', en: 'Unit conversion' },
      { sv: 'Avrundning', en: 'Rounding' },
    ],
    emeraldReward: 100,
    steps: [
      {
        id: 'mm-1',
        type: 'code-logic',
        title: { sv: '3D-Volym av ett smaragdblock', en: '3D Volume of an Emerald Vault' },
        prompt: {
          sv: 'Byggmästare Ek bygger en solid kuboid som är 4 block lång, 3 block bred och 2 block hög. Hur många block går det åt (VOLYMEN)?',
          en: 'Master Builder Oak builds a solid vault 4 blocks long, 3 blocks wide, and 2 blocks tall. How many blocks total (VOLUME)?',
        },
        hint: {
          sv: 'Ett lager (botten) har 4 × 3 = 12 block. Två lager på höjden blir 12 × 2!',
          en: 'One floor layer has 4 × 3 = 12 blocks. Two layers high is 12 × 2!',
        },
        insight: {
          sv: '4 × 3 × 2 = 24 kubikblock! Volym är helt enkelt Area (längd × bredd) gånger höjden.',
          en: '4 × 3 × 2 = 24 cubic blocks! Volume is simply floor Area (length × width) times height.',
        },
        conceptCard: {
          title: { sv: '3D-Volymformeln', en: '3D Volume Formula' },
          bullets: [
            { sv: 'Volym = längd × bredd × höjd', en: 'Volume = length × width × height' },
          ],
        },
        codeLines: [
          'length = 4 blocks',
          'width  = 3 blocks',
          'height = 2 blocks',
          'volume = length * width * height',
        ],
        questionLabel: { sv: 'Vad blir volymen?', en: 'What is the volume?' },
        choices: [
          { id: '9', label: { sv: '9 block', en: '9 blocks' } },
          { id: '14', label: { sv: '14 block', en: '14 blocks' } },
          { id: '24', label: { sv: '24 block', en: '24 blocks' } },
          { id: '32', label: { sv: '32 block', en: '32 blocks' } },
        ],
        correctChoiceId: '24',
      },
      {
        id: 'mm-2',
        type: 'code-logic',
        title: { sv: 'Omvandla kilometer till meter', en: 'Convert Kilometers to Meters' },
        prompt: {
          sv: 'Tågrälsen mellan Övervärlden och Citadellet är 2,5 km lång. Hur många METER (m) räls behöver Ek?',
          en: 'The rail track between Overworld and Citadel is 2.5 km long. How many METERS (m) of rail does Oak need?',
        },
        hint: {
          sv: '1 km = 1000 m. Så 2 km = 2000 m och 0,5 km = 500 m!',
          en: '1 km = 1000 m. So 2 km = 2000 m and 0.5 km = 500 m!',
        },
        insight: {
          sv: '2,5 × 1000 = 2500 meter! "Kilo" betyder alltid tusen (1 km = 1000 m, 1 kg = 1000 g).',
          en: '2.5 × 1000 = 2500 meters! "Kilo" always means one thousand (1 km = 1000 m, 1 kg = 1000 g).',
        },
        conceptCard: {
          title: { sv: 'Viktiga enheter', en: 'Key Metric Units' },
          bullets: [
            { sv: '1 km = 1000 m  •  1 m = 100 cm', en: '1 km = 1000 m  •  1 m = 100 cm' },
            { sv: '1 kg = 1000 g  •  1 timme = 60 min', en: '1 kg = 1000 g  •  1 hour = 60 min' },
          ],
        },
        codeLines: [
          'trackKm = 2.5 km',
          '1 km = 1000 m',
          'trackMeters = ?',
        ],
        questionLabel: { sv: 'Hur många meter är 2,5 km?', en: 'How many meters is 2.5 km?' },
        choices: [
          { id: '250', label: { sv: '250 m', en: '250 m' } },
          { id: '2050', label: { sv: '2050 m', en: '2050 m' } },
          { id: '2500', label: { sv: '2500 m', en: '2500 m' } },
          { id: '25000', label: { sv: '25000 m', en: '25000 m' } },
        ],
        correctChoiceId: '2500',
      },
      {
        id: 'mm-3',
        type: 'code-logic',
        title: { sv: 'Tidräkning: Timmar & Minuter', en: 'Time Math: Hours & Minutes' },
        prompt: {
          sv: 'Att laga kupolen tar 2 timmar och 35 minuter. Hur många MINUTER är det totalt?',
          en: 'Repairing the dome takes 2 hours and 35 minutes. How many MINUTES is that in total?',
        },
        hint: {
          sv: '2 timmar = 2 × 60 = 120 minuter. Lägg till 35 minuter!',
          en: '2 hours = 2 × 60 = 120 minutes. Add 35 minutes!',
        },
        insight: {
          sv: '120 + 35 = 155 minuter! Timmar går i 60-steg (inte 100-steg!).',
          en: '120 + 35 = 155 minutes! Hours count in 60s (not 100s!).',
        },
        codeLines: [
          'hours = 2',
          'extraMinutes = 35',
          'totalMinutes = hours * 60 + extraMinutes',
        ],
        questionLabel: { sv: 'Hur många minuter totalt?', en: 'Total minutes?' },
        choices: [
          { id: '135', label: { sv: '135 min', en: '135 min' } },
          { id: '155', label: { sv: '155 min', en: '155 min' } },
          { id: '165', label: { sv: '165 min', en: '165 min' } },
          { id: '235', label: { sv: '235 min', en: '235 min' } },
        ],
        correctChoiceId: '155',
      },
      {
        id: 'mm-4',
        type: 'code-logic',
        title: { sv: 'Avrunda till närmaste hundratal', en: 'Round to Nearest Hundred' },
        prompt: {
          sv: 'Ek beställer 468 stenblock, men stenbrottet säljer bara hela hundratal. Vad blir 468 avrundat till närmaste hundratal (100)?',
          en: 'Oak needs 468 stone blocks, and the quarry sells in hundreds. What is 468 rounded to the nearest hundred (100)?',
        },
        hint: {
          sv: 'Kolla tiotalssiffran (6). Eftersom 6 är 5 eller mer avrundar vi UPPÅT!',
          en: 'Check the tens digit (6). Since 6 is 5 or more, round UP!',
        },
        insight: {
          sv: '468 ligger närmare 500 än 400 — så svaret är 500!',
          en: '468 is closer to 500 than 400 — so it rounds to 500!',
        },
        codeLines: [
          'blocks = 468',
          'roundToNearest(blocks, 100) → ?',
        ],
        questionLabel: { sv: '468 avrundat till närmaste hundratal:', en: '468 rounded to nearest hundred:' },
        choices: [
          { id: '400', label: { sv: '400', en: '400' } },
          { id: '460', label: { sv: '460', en: '460' } },
          { id: '470', label: { sv: '470', en: '470' } },
          { id: '500', label: { sv: '500', en: '500' } },
        ],
        correctChoiceId: '500',
      },
    ],
  },
  {
    id: 'boss-runaway-loop',
    theme: 'rose',
    icon: 'skull',
    title: { sv: 'FINALBOSS: Den Skenande Loopen!', en: 'FINAL BOSS: The Runaway Loop!' },
    subtitle: {
      sv: 'Alla väktare samlas! Besegra Glitchen genom att knäcka 4 sköldar av matte och kod!',
      en: 'All Guardians unite! Defeat The Glitch by shattering 4 shields of math and code!',
    },
    lgrTag: { sv: 'Slutboss • Kap 2', en: 'Final Boss • Ch 2' },
    codingBridge: { sv: 'Stoppa oändliga loopar (while)', en: 'Fixing infinite loops' },
    vocab: [
      { sv: 'Oändlig loop', en: 'Infinite loop' },
      { sv: 'Stoppvillkor', en: 'Stop condition' },
      { sv: 'Slutboss', en: 'Final Boss' },
    ],
    emeraldReward: 150,
    steps: [
      {
        id: 'boss-1',
        type: 'number-line',
        title: { sv: 'Sköld 1: Kyl ner Glitch-kärnan!', en: 'Shield 1: Cool the Glitch Core!' },
        prompt: {
          sv: 'THE GLITCH vrålar! Kärnan är på +6°C. Kip ropar: "Sänk den med exakt 11 grader för att frysa första skölden!"',
          en: 'THE GLITCH roars! Its core is at +6°C. Kip shouts: "Drop it by exactly 11 degrees to shatter Shield 1!"',
        },
        hint: {
          sv: '6 - 11: Gå 6 steg ner till 0, och 5 steg till under noll → -5°C!',
          en: '6 - 11: Go 6 steps down to 0, then 5 more below zero → -5°C!',
        },
        insight: {
          sv: 'BOOM! 6 - 11 = -5°C! Sköld 1 är krossad!',
          en: 'BOOM! 6 - 11 = -5°C! Shield 1 shattered!',
        },
        min: -12,
        max: 12,
        startValue: 6,
        targetValue: -5,
        unit: '°C',
      },
      {
        id: 'boss-2',
        type: 'code-logic',
        title: { sv: 'Sköld 2: Obsidian-barriären', en: 'Shield 2: Obsidian Volume Barrier' },
        prompt: {
          sv: 'Byggmästare Ek skannar barriären: den är 5 block lång, 3 block bred och 4 block hög. Hur många block måste sprängas?',
          en: 'Master Builder Oak scans the barrier: 5 blocks long, 3 blocks wide, and 4 blocks tall. How many blocks must be blasted?',
        },
        hint: {
          sv: 'Räkna volymen: 5 × 3 = 15, sedan 15 × 4!',
          en: 'Calculate volume: 5 × 3 = 15, then 15 × 4!',
        },
        insight: {
          sv: '5 × 3 × 4 = 60 block! Sköld 2 sprängdes i bitar!',
          en: '5 × 3 × 4 = 60 blocks! Shield 2 blasted apart!',
        },
        codeLines: [
          'shieldLength = 5',
          'shieldWidth  = 3',
          'shieldHeight = 4',
          'totalBlocks  = 5 * 3 * 4',
        ],
        questionLabel: { sv: 'Hur många block i Sköld 2?', en: 'How many blocks in Shield 2?' },
        choices: [
          { id: '12', label: { sv: '12 block', en: '12 blocks' } },
          { id: '35', label: { sv: '35 block', en: '35 blocks' } },
          { id: '60', label: { sv: '60 block', en: '60 blocks' } },
          { id: '75', label: { sv: '75 block', en: '75 blocks' } },
        ],
        correctChoiceId: '60',
      },
      {
        id: 'boss-3',
        type: 'code-bot',
        title: { sv: 'Sköld 3: Kodroboten Byte till knappen!', en: 'Shield 3: Pilot Byte to the Kill-Switch!' },
        prompt: {
          sv: 'Väktaren Byte gör sig redo! Styr kodroboten runt Glitch-lavan fram till avstängningsdiamanten med max 4 block!',
          en: 'Guardian Byte is ready! Pilot the Code Agent around the Glitch lava to the kill-switch diamond in 4 blocks or less!',
        },
        hint: {
          sv: 'Testa: repeat(2): move(), turnRight(), repeat(3): move()!',
          en: 'Try: repeat(2): move(), turnRight(), repeat(3): move()!',
        },
        insight: {
          sv: 'Sköld 3 nere! Nu är bara själva den oändliga loopen kvar!',
          en: 'Shield 3 is down! Only the Runaway Loop itself remains!',
        },
        rows: 4,
        cols: 4,
        startPos: [0, 0],
        startDir: 0,
        targetPos: [3, 2],
        lava: [
          [1, 0],
          [1, 1],
          [2, 1],
          [0, 3],
        ],
        allowedCommands: ['FWD', 'FWD_2', 'FWD_3', 'RIGHT', 'LEFT'],
        maxBlocks: 4,
      },
      {
        id: 'boss-4',
        type: 'code-logic',
        title: { sv: 'SISTA SLAGET: Stoppa while (true)!', en: 'FINAL STRIKE: Stop while (true)!' },
        prompt: {
          sv: 'Glitchen snurrar för evigt med `while (true)`! Vilken rad kod lägger till ett STOPPVILLKOR så loopen stannar när alla 16 kristaller är tända?',
          en: 'The Glitch spins forever with `while (true)`! Which line adds a STOP CONDITION so the loop stops once all 16 crystals are lit?',
        },
        hint: {
          sv: 'Vi vill stoppa loopen (break) NÄR crystals >= 16!',
          en: 'We want to break out of the loop WHEN crystals >= 16!',
        },
        insight: {
          sv: 'SEGER!! `if (crystals >= 16) break;` stoppade den skenande loopen! Du och Professor Voxel har räddat hela Voxelvärlden!',
          en: 'VICTORY!! `if (crystals >= 16) break;` stopped the Runaway Loop! You and Professor Voxel saved the entire Voxelverse!',
        },
        conceptCard: {
          title: { sv: 'Hur man stoppar en oändlig loop', en: 'Stopping an Infinite Loop' },
          bullets: [
            { sv: 'while (true) körs för evigt tills datorn träffar kommandot break;.', en: 'while (true) runs forever until the computer hits the break; command.' },
          ],
        },
        codeLines: [
          'while (true) {',
          '  spinGlitchStorm();',
          '  // ADD STOP CONDITION HERE',
          '}',
        ],
        questionLabel: { sv: 'Vilken rad stoppar Glitchen?', en: 'Which line stops The Glitch?' },
        choices: [
          { id: 'fix', label: { sv: 'if (crystals >= 16) break;', en: 'if (crystals >= 16) break;' } },
          { id: 'more', label: { sv: 'crystals = 0;', en: 'crystals = 0;' } },
          { id: 'spin', label: { sv: 'spinGlitchStorm();', en: 'spinGlitchStorm();' } },
          { id: 'never', label: { sv: 'if (false) break;', en: 'if (false) break;' } },
        ],
        correctChoiceId: 'fix',
      },
    ],
  },
  {
    id: 'decimal-forge',
    theme: 'lime',
    icon: 'gauge',
    title: {
      sv: 'Decimal-smedjan: Räkna & Överslag',
      en: 'Decimal Forge: Arithmetic & Estimation',
    },
    subtitle: {
      sv: 'Addera, subtrahera, multiplicera & dela decimaltal med olika många decimaler — plus överslagsräkning!',
      en: 'Add, subtract, multiply & divide decimals with different decimal places — plus smart estimation!',
    },
    lgrTag: { sv: 'Decimaltal & Överslag • Åk 5–6', en: 'Decimals & Estimation • Grade 5–6' },
    codingBridge: { sv: 'Flyttal (floats) & avrundning', en: 'Floating-point math & rounding' },
    vocab: [
      { sv: 'Decimaltal', en: 'Decimal' },
      { sv: 'Överslagsräkning', en: 'Estimation' },
      { sv: 'Hundradel', en: 'Hundredth' },
    ],
    emeraldReward: 65,
    steps: [
      {
        id: 'df-1',
        type: 'code-logic',
        title: {
          sv: 'Addera med olika antal decimaler',
          en: 'Adding with Different Decimal Places',
        },
        prompt: {
          sv: 'Du smälter ihop 3,4 kg järn och 1,25 kg guld. Ställ decimaltecknen rakt under varandra! Hur mycket väger tackan?',
          en: 'You smelt 3.4 kg of iron and 1.25 kg of gold together. Line up the decimal points! What is the total weight?',
        },
        hint: {
          sv: 'Skriv 3,4 som 3,40! Räkna sedan 3,40 + 1,25: 40 + 25 = 65 hundradelar.',
          en: 'Write 3.4 as 3.40! Then add 3.40 + 1.25: 40 + 25 = 65 hundredths.',
        },
        insight: {
          sv: '3,40 + 1,25 = 4,65 kg! Ett vanligt fel är att svara 4,29 genom att plussa 4 och 25 — men 4 tiondelar är 40 hundradelar!',
          en: '3.40 + 1.25 = 4.65 kg! Adding a trailing zero (3.40) makes lining up tenths and hundredths effortless.',
        },
        conceptCard: {
          title: { sv: 'Regel: Samma antal decimaler!', en: 'Rule: Line Up the Decimal Point!' },
          bullets: [
            {
              sv: '3,4 är exakt samma sak som 3,40 (fyra tiondelar = 40 hundradelar).',
              en: '3.4 is the exact same as 3.40 (4 tenths = 40 hundredths).',
            },
            {
              sv: 'Ställ alltid decimaltecknen rakt under varandra innan du adderar.',
              en: 'Always line up the decimal points vertically before adding.',
            },
          ],
        },
        codeLines: [
          '  3.40   (3,4 = 3,40)',
          '+ 1.25',
          '------',
          '  ?.??',
        ],
        questionLabel: { sv: 'Vad blir 3,4 + 1,25?', en: 'What is 3.4 + 1.25?' },
        choices: [
          { id: '429', label: { sv: '4,29 kg', en: '4.29 kg' } },
          { id: '465', label: { sv: '4,65 kg', en: '4.65 kg' } },
          { id: '459', label: { sv: '4,59 kg', en: '4.59 kg' } },
          { id: '565', label: { sv: '5,65 kg', en: '5.65 kg' } },
        ],
        correctChoiceId: '465',
      },
      {
        id: 'df-2',
        type: 'code-logic',
        title: {
          sv: 'Subtrahera decimaltal med extra nolla',
          en: 'Subtracting Decimals with a Trailing Zero',
        },
        prompt: {
          sv: 'En brygd-tank har 5,2 liter magisk dryck. Du tappar upp 1,75 liter. Hur mycket finns kvar i tanken?',
          en: 'A potion tank holds 5.2 liters. You bottle 1.75 liters. How much is left in the tank?',
        },
        hint: {
          sv: 'Skriv 5,2 som 5,20! Räkna 5,20 − 1,75 (eller räkna upp från 1,75 till 5,20: +0,25 → 2,00, +3,20 → 5,20).',
          en: 'Write 5.2 as 5.20! Compute 5.20 − 1.75 (or count up: 1.75 + 0.25 = 2.00, then +3.20 = 5.20).',
        },
        insight: {
          sv: '5,20 − 1,75 = 3,45 liter! Kontroll: 3,45 + 1,75 = 5,20.',
          en: '5.20 − 1.75 = 3.45 liters! Check: 3.45 + 1.75 = 5.20.',
        },
        codeLines: [
          '  5.20   (5,2 = 5,20)',
          '- 1.75',
          '------',
          '  ?.??',
        ],
        questionLabel: { sv: 'Vad blir 5,2 − 1,75?', en: 'What is 5.2 − 1.75?' },
        choices: [
          { id: '455', label: { sv: '4,55 L', en: '4.55 L' } },
          { id: '355', label: { sv: '3,55 L', en: '3.55 L' } },
          { id: '345', label: { sv: '3,45 L', en: '3.45 L' } },
          { id: '445', label: { sv: '4,45 L', en: '4.45 L' } },
        ],
        correctChoiceId: '345',
      },
      {
        id: 'df-3',
        type: 'code-logic',
        title: {
          sv: 'Multiplicera & dela decimaltal',
          en: 'Multiplying & Dividing Decimals',
        },
        prompt: {
          sv: 'En energikristall väger 2,4 gram. Hur mycket väger 3 likadana kristaller tillsammans?',
          en: 'One energy crystal weighs 2.4 grams. How much do 3 identical crystals weigh together?',
        },
        hint: {
          sv: 'Dela upp i heltal + tiondelar: (2 × 3) + (0,4 × 3) = 6 + 1,2!',
          en: 'Split into wholes + tenths: (2 × 3) + (0.4 × 3) = 6 + 1.2!',
        },
        insight: {
          sv: '2,4 × 3 = 7,2 g! Och omvänt gäller division: 7,2 ÷ 3 = 2,4 g.',
          en: '2.4 × 3 = 7.2 g! And in reverse, division works the same way: 7.2 ÷ 3 = 2.4 g.',
        },
        conceptCard: {
          title: { sv: 'Knep för × och ÷ med decimaltal', en: 'Trick for × and ÷ with Decimals' },
          bullets: [
            {
              sv: 'Räkna utan komma först (24 × 3 = 72) och sätt tillbaka 1 decimal → 7,2!',
              en: 'Multiply without the decimal first (24 × 3 = 72), then put 1 decimal back → 7.2!',
            },
            {
              sv: 'Samma för division: 4,8 ÷ 4 → 48 ÷ 4 = 12 → 1,2!',
              en: 'Same for division: 4.8 ÷ 4 → 48 ÷ 4 = 12 → 1.2!',
            },
          ],
        },
        codeLines: [
          'crystalWeight = 2.4',
          'count         = 3',
          'totalWeight   = 2.4 * 3',
        ],
        questionLabel: { sv: 'Vad blir 2,4 × 3?', en: 'What is 2.4 × 3?' },
        choices: [
          { id: '62', label: { sv: '6,2 g', en: '6.2 g' } },
          { id: '612', label: { sv: '6,12 g', en: '6.12 g' } },
          { id: '72', label: { sv: '7,2 g', en: '7.2 g' } },
          { id: '84', label: { sv: '8,4 g', en: '8.4 g' } },
        ],
        correctChoiceId: '72',
      },
      {
        id: 'df-4',
        type: 'code-logic',
        title: {
          sv: 'Överslagsräkning (Snabb uppskattning)',
          en: 'Estimation (Quick Mental Check)',
        },
        prompt: {
          sv: 'Du behöver köpa 6 fackelpaket som kostar 4,90 smaragder styck. Gör en ÖVERSLAGSRÄKNING — ungefär hur mycket kostar det?',
          en: 'You need 6 torch packs costing 4.90 emeralds each. ESTIMATE — roughly how much will they cost?',
        },
        hint: {
          sv: 'Avrunda 4,90 till närmaste heltal: 5! Räkna sedan 6 × 5.',
          en: 'Round 4.90 to the nearest whole number: 5! Then calculate 6 × 5.',
        },
        insight: {
          sv: '4,90 ≈ 5, så 6 × 4,90 ≈ 6 × 5 = 30 smaragder! Överslagsräkning avslöjar direkt om ett svar är rimligt.',
          en: '4.90 ≈ 5, so 6 × 4.90 ≈ 6 × 5 = 30 emeralds! Estimation instantly catches decimal-point mistakes.',
        },
        codeLines: [
          'price = 4.90   // ≈ 5',
          'packs = 6',
          'estimate = 6 * 5',
        ],
        questionLabel: { sv: 'Bästa överslaget för 6 × 4,90?', en: 'Best estimate for 6 × 4.90?' },
        choices: [
          { id: '24', label: { sv: '≈ 24 smaragder', en: '≈ 24 emeralds' } },
          { id: '30', label: { sv: '≈ 30 smaragder', en: '≈ 30 emeralds' } },
          { id: '36', label: { sv: '≈ 36 smaragder', en: '≈ 36 emeralds' } },
          { id: '300', label: { sv: '≈ 300 smaragder', en: '≈ 300 emeralds' } },
        ],
        correctChoiceId: '30',
      },
    ],
  },
  {
    id: 'written-methods-tower',
    theme: 'amber',
    icon: 'layers',
    title: {
      sv: 'Uppställningstornet: Skriftliga metoder',
      en: 'Written Methods Tower: Columns & Powers of 10',
    },
    subtitle: {
      sv: 'Bemästra uppställning (+/−/×), kort division och multiplikation/division med 10, 100 och 1000.',
      en: 'Master column addition/subtraction, column multiplication, short division, and ×/÷ by 10, 100 & 1000.',
    },
    lgrTag: { sv: 'Skriftliga metoder • Åk 5–6', en: 'Written Methods • Grade 5–6' },
    codingBridge: { sv: 'Platsvärde & bas-10-skift', en: 'Place value & base-10 shifts' },
    vocab: [
      { sv: 'Uppställning', en: 'Column method' },
      { sv: 'Kort division', en: 'Short division' },
      { sv: 'Växling / Minnessiffra', en: 'Borrowing / Carrying' },
    ],
    emeraldReward: 70,
    steps: [
      {
        id: 'wm-1',
        type: 'code-logic',
        title: {
          sv: 'Uppställning: Subtraktion med växling över noll',
          en: 'Column Subtraction: Borrowing Across Zero',
        },
        prompt: {
          sv: 'Tornet har 604 stenblock. Du använder 278 block till en bro. Ställ upp 604 − 278. Hur många block finns kvar?',
          en: 'The tower holds 604 stone blocks. You use 278 blocks for a bridge. Compute 604 − 278 in columns. How many remain?',
        },
        hint: {
          sv: 'Ental: 14 − 8 = 6. Tiotal (efter växling från 600): 9 − 7 = 2. Hundratal: 5 − 2 = 3!',
          en: 'Ones: 14 − 8 = 6. Tens (after borrowing from 600): 9 − 7 = 2. Hundreds: 5 − 2 = 3!',
        },
        insight: {
          sv: '604 − 278 = 326 block! Snabbkoll med addition: 326 + 278 = 604 ✓.',
          en: '604 − 278 = 326 blocks! Quick check by addition: 326 + 278 = 604 ✓.',
        },
        conceptCard: {
          title: { sv: 'Växla över noll i uppställning', en: 'Borrowing Across Zero' },
          bullets: [
            {
              sv: '600 blir 5 hundratal + 10 tiotal. Växla 1 tiotal till entalen → 5 hundratal, 9 tiotal, 14 ental!',
              en: '600 becomes 5 hundreds + 10 tens. Borrow 1 ten for the ones → 5 hundreds, 9 tens, 14 ones!',
            },
          ],
        },
        codeLines: [
          '  5  9  14',
          '  6  0  4',
          '- 2  7  8',
          '---------',
          '  ?  ?  ?',
        ],
        questionLabel: { sv: 'Vad blir 604 − 278?', en: 'What is 604 − 278?' },
        choices: [
          { id: '336', label: { sv: '336 block', en: '336 blocks' } },
          { id: '326', label: { sv: '326 block', en: '326 blocks' } },
          { id: '426', label: { sv: '426 block', en: '426 blocks' } },
          { id: '374', label: { sv: '374 block', en: '374 blocks' } },
        ],
        correctChoiceId: '326',
      },
      {
        id: 'wm-2',
        type: 'code-logic',
        title: {
          sv: 'Uppställning: Multiplikation med minnessiffra',
          en: 'Column Multiplication with Carrying',
        },
        prompt: {
          sv: 'Varje våning i tornet har 37 facklor och tornet har 6 våningar. Räkna ut 37 × 6 med uppställning!',
          en: 'Each floor of the tower has 37 torches and there are 6 floors. Compute 37 × 6 using column multiplication!',
        },
        hint: {
          sv: 'Ental: 6 × 7 = 42 (skriv 2, spara 4 i minnet). Tiotal: 6 × 3 = 18, plus 4 = 22!',
          en: 'Ones: 6 × 7 = 42 (write 2, carry 4). Tens: 6 × 3 = 18, plus 4 = 22!',
        },
        insight: {
          sv: '37 × 6 = 222 facklor! Samma som (30 × 6) + (7 × 6) = 180 + 42 = 222.',
          en: '37 × 6 = 222 torches! Same as (30 × 6) + (7 × 6) = 180 + 42 = 222.',
        },
        codeLines: [
          '    (4)    <- carry / minnessiffra',
          '    3 7',
          '  ×   6',
          '  -----',
          '  ? ? 2',
        ],
        questionLabel: { sv: 'Vad blir 37 × 6?', en: 'What is 37 × 6?' },
        choices: [
          { id: '182', label: { sv: '182', en: '182' } },
          { id: '212', label: { sv: '212', en: '212' } },
          { id: '222', label: { sv: '222', en: '222' } },
          { id: '242', label: { sv: '242', en: '242' } },
        ],
        correctChoiceId: '222',
      },
      {
        id: 'wm-3',
        type: 'code-logic',
        title: {
          sv: 'Kort division (Siffra för siffra)',
          en: 'Short Division (Digit by Digit)',
        },
        prompt: {
          sv: '168 smaragder ska delas lika mellan 4 kistor. Använd kort division: 168 ÷ 4 = ?',
          en: '168 emeralds must be split equally among 4 chests. Use short division: 168 ÷ 4 = ?',
        },
        hint: {
          sv: '4 går inte i 1 → ta 16! 16 ÷ 4 = 4. Sedan 8 ÷ 4 = 2. Sätt ihop siffrorna!',
          en: '4 does not go into 1 → take 16! 16 ÷ 4 = 4. Then 8 ÷ 4 = 2. Put the digits together!',
        },
        insight: {
          sv: '168 ÷ 4 = 42 smaragder per kista! Kontroll: 42 × 4 = 168 ✓.',
          en: '168 ÷ 4 = 42 emeralds per chest! Check: 42 × 4 = 168 ✓.',
        },
        codeLines: [
          '16 ÷ 4 = 4',
          ' 8 ÷ 4 = 2',
          '----------',
          '168 ÷ 4 = ??',
        ],
        questionLabel: { sv: 'Vad blir 168 ÷ 4?', en: 'What is 168 ÷ 4?' },
        choices: [
          { id: '38', label: { sv: '38', en: '38' } },
          { id: '41', label: { sv: '41', en: '41' } },
          { id: '42', label: { sv: '42', en: '42' } },
          { id: '44', label: { sv: '44', en: '44' } },
        ],
        correctChoiceId: '42',
      },
      {
        id: 'wm-4',
        type: 'code-logic',
        title: {
          sv: 'Multiplicera & dela med 10, 100 och 1000',
          en: 'Multiply & Divide by 10, 100 and 1000',
        },
        prompt: {
          sv: 'En kartskala delar sträckan 350 med 1000. Flytta decimaltecknet 3 steg åt vänster! Vad blir 350 ÷ 1000?',
          en: 'A map scale divides 350 by 1000. Shift the decimal point 3 places left! What is 350 ÷ 1000?',
        },
        hint: {
          sv: '350 ÷ 10 = 35 → ÷ 100 = 3,5 → ÷ 1000 = 0,35!',
          en: '350 ÷ 10 = 35 → ÷ 100 = 3.5 → ÷ 1000 = 0.35!',
        },
        insight: {
          sv: '350 ÷ 1000 = 0,35! Antalet nollor i 10, 100 eller 1000 visar exakt hur många steg decimaltecknet flyttas (höger vid ×, vänster vid ÷).',
          en: '350 ÷ 1000 = 0.35! The number of zeros in 10, 100, or 1000 tells you how many places to shift (right for ×, left for ÷).',
        },
        conceptCard: {
          title: { sv: '10 / 100 / 1000-regeln', en: 'The 10 / 100 / 1000 Shift Rule' },
          bullets: [
            {
              sv: '× 10 / 100 / 1000 → talet blir STÖRRE (flytta decimaltecknet 1, 2 eller 3 steg åt höger).',
              en: '× 10 / 100 / 1000 → number gets BIGGER (shift decimal 1, 2, or 3 places right).',
            },
            {
              sv: '÷ 10 / 100 / 1000 → talet blir MINDRE (flytta decimaltecknet 1, 2 eller 3 steg åt vänster).',
              en: '÷ 10 / 100 / 1000 → number gets SMALLER (shift decimal 1, 2, or 3 places left).',
            },
          ],
        },
        codeLines: [
          '350 ÷ 10   = 35',
          '350 ÷ 100  = 3.5',
          '350 ÷ 1000 = ?.??',
        ],
        questionLabel: { sv: 'Vad blir 350 ÷ 1000?', en: 'What is 350 ÷ 1000?' },
        choices: [
          { id: '35', label: { sv: '3,5', en: '3.5' } },
          { id: '035', label: { sv: '0,35', en: '0.35' } },
          { id: '0035', label: { sv: '0,035', en: '0.035' } },
          { id: '3500', label: { sv: '3500', en: '3500' } },
        ],
        correctChoiceId: '035',
      },
    ],
  },
  {
    id: 'clock-and-scales',
    theme: 'amber',
    icon: 'gauge',
    title: {
      sv: 'Klocktornet & Mått: Tid, Längd & Vikt',
      en: 'Clocktower & Scales: Time, Length & Weight',
    },
    subtitle: {
      sv: 'Räkna tid över hel timme, klockslag och omvandla längd (mm, cm, dm, m, km) och vikt (g, hg, kg, ton).',
      en: 'Calculate elapsed time, clock times, and convert length (mm, cm, dm, m, km) and weight (g, hg, kg, ton).',
    },
    lgrTag: { sv: 'Tid, Längd & Vikt • Åk 5–6', en: 'Time, Length & Weight • Grade 5–6' },
    codingBridge: { sv: 'Tidsstämplar & enhetskonvertering', en: 'Timestamps & unit conversion' },
    vocab: [
      { sv: 'Tidsskillnad', en: 'Elapsed time' },
      { sv: 'Decimeter (dm)', en: 'Decimeter (dm)' },
      { sv: 'Hektogram (hg)', en: 'Hectogram (hg)' },
    ],
    emeraldReward: 65,
    steps: [
      {
        id: 'cs-1',
        type: 'code-logic',
        title: {
          sv: 'Tidsskillnad över hel timme',
          en: 'Elapsed Time Across the Hour',
        },
        prompt: {
          sv: 'Byns tåg avgår kl 09:45 och kommer fram kl 11:20. Hur lång är resan?',
          en: 'The village minecart leaves at 09:45 and arrives at 11:20. How long is the trip?',
        },
        hint: {
          sv: 'Hoppa till hel timme! 09:45 → 10:00 (15 min), 10:00 → 11:00 (1 tim), 11:00 → 11:20 (20 min). Lägg ihop!',
          en: 'Jump to the whole hour! 09:45 → 10:00 (15 min), 10:00 → 11:00 (1 h), 11:00 → 11:20 (20 min). Add them up!',
        },
        insight: {
          sv: '15 min + 1 tim + 20 min = 1 tim 35 min (95 minuter)! Att hoppa via hela timmar gör tidsräkning superlätt.',
          en: '15 min + 1 h + 20 min = 1 h 35 min (95 minutes)! Jumping to whole hours makes elapsed time super clear.',
        },
        conceptCard: {
          title: { sv: 'Hopp-metoden för tid', en: 'The Hour-Jump Method' },
          bullets: [
            {
              sv: '1 timme = 60 minuter (INTE 100!).',
              en: '1 hour = 60 minutes (NOT 100!).',
            },
            {
              sv: 'Hoppa först till närmaste hela timme, räkna hela timmar, lägg till slutminuterna.',
              en: 'Jump to the next whole hour first, count whole hours, then add the remaining minutes.',
            },
          ],
        },
        codeLines: [
          '09:45 -> 10:00  (+15 min)',
          '10:00 -> 11:00  (+1 h)',
          '11:00 -> 11:20  (+20 min)',
          'Total = ?',
        ],
        questionLabel: { sv: 'Hur lång är resan?', en: 'How long is the trip?' },
        choices: [
          { id: '125', label: { sv: '1 tim 25 min', en: '1 h 25 min' } },
          { id: '135', label: { sv: '1 tim 35 min', en: '1 h 35 min' } },
          { id: '175', label: { sv: '1 tim 75 min', en: '1 h 75 min' } },
          { id: '215', label: { sv: '2 tim 15 min', en: '2 h 15 min' } },
        ],
        correctChoiceId: '135',
      },
      {
        id: 'cs-2',
        type: 'code-logic',
        title: {
          sv: 'Lägga till minuter på klockan',
          en: 'Adding Minutes to a Clock Time',
        },
        prompt: {
          sv: 'Ugnen startar kl 14:35 och ska smälta malm i 45 minuter. Vad är klockan när malmen är klar?',
          en: 'The furnace starts at 14:35 and smelts ore for 45 minutes. What time is it when the ore finishes?',
        },
        hint: {
          sv: '14:35 + 25 min = 15:00. Hur många minuter återstår av de 45 minuterna? 45 − 25 = 20 min!',
          en: '14:35 + 25 min = 15:00. How many minutes are left out of 45? 45 − 25 = 20 min!',
        },
        insight: {
          sv: '14:35 + 25 min = 15:00, plus 20 min = 15:20! (Inte 14:80 — varje 60 minuter blir en ny timme.)',
          en: '14:35 + 25 min = 15:00, plus 20 min = 15:20! (Every 60 minutes rolls over into a new hour.)',
        },
        codeLines: [
          'start   = 14:35',
          'smelt   = +45 min',
          '14:35 + 25 min = 15:00',
          '15:00 + 20 min = ??:??',
        ],
        questionLabel: { sv: 'När är malmen klar?', en: 'When does the ore finish?' },
        choices: [
          { id: '1510', label: { sv: '15:10', en: '15:10' } },
          { id: '1520', label: { sv: '15:20', en: '15:20' } },
          { id: '1525', label: { sv: '15:25', en: '15:25' } },
          { id: '1480', label: { sv: '14:80', en: '14:80' } },
        ],
        correctChoiceId: '1520',
      },
      {
        id: 'cs-3',
        type: 'code-logic',
        title: {
          sv: 'Längdenheter: mm, cm, dm, m & km',
          en: 'Length Units: mm, cm, dm, m & km',
        },
        prompt: {
          sv: 'En brobjälke är 2,5 meter (m) lång. Hur många decimeter (dm) är 2,5 m?',
          en: 'A bridge beam is 2.5 meters (m) long. How many decimeters (dm) is 2.5 m?',
        },
        hint: {
          sv: '1 meter = 10 decimeter (dm). Multiplicera 2,5 × 10!',
          en: '1 meter = 10 decimeters (dm). Multiply 2.5 × 10!',
        },
        insight: {
          sv: '2,5 m = 25 dm = 250 cm = 2500 mm! Varje steg mellan m → dm → cm → mm är × 10.',
          en: '2.5 m = 25 dm = 250 cm = 2500 mm! Every step m → dm → cm → mm multiplies by 10.',
        },
        conceptCard: {
          title: { sv: 'Längdtrappan (× 10 per steg)', en: 'The Length Ladder (× 10 per step)' },
          bullets: [
            { sv: '1 km = 1000 m', en: '1 km = 1000 m' },
            { sv: '1 m = 10 dm = 100 cm = 1000 mm', en: '1 m = 10 dm = 100 cm = 1000 mm' },
          ],
        },
        codeLines: [
          '1 m   = 10 dm',
          '2.5 m = 2.5 * 10 dm',
          '      = ?? dm',
        ],
        questionLabel: { sv: 'Hur många dm är 2,5 m?', en: 'How many dm is 2.5 m?' },
        choices: [
          { id: '25', label: { sv: '25 dm', en: '25 dm' } },
          { id: '250', label: { sv: '250 dm', en: '250 dm' } },
          { id: '025', label: { sv: '0,25 dm', en: '0.25 dm' } },
          { id: '2500', label: { sv: '2500 dm', en: '2500 dm' } },
        ],
        correctChoiceId: '25',
      },
      {
        id: 'cs-4',
        type: 'code-logic',
        title: {
          sv: 'Viktenheter: g, hg, kg & ton',
          en: 'Weight Units: g, hg, kg & ton',
        },
        prompt: {
          sv: 'Du köper 6 hg (hektogram) gyllene äpplen och 400 g (gram) bär. Hur mycket väger allt i KILOGRAM (kg)?',
          en: 'You buy 6 hg (hectograms) of golden apples and 400 g (grams) of berries. How much is the total in KILOGRAMS (kg)?',
        },
        hint: {
          sv: '1 hg = 100 g, så 6 hg = 600 g! Lägg ihop 600 g + 400 g = 1000 g = ? kg.',
          en: '1 hg = 100 g, so 6 hg = 600 g! Add 600 g + 400 g = 1000 g = ? kg.',
        },
        insight: {
          sv: '6 hg + 400 g = 600 g + 400 g = 1000 g = 1 kg! Och 1000 kg = 1 ton.',
          en: '6 hg + 400 g = 600 g + 400 g = 1000 g = 1 kg! And 1000 kg = 1 metric ton.',
        },
        conceptCard: {
          title: { sv: 'Vikttrappan (g, hg, kg, ton)', en: 'The Weight Ladder (g, hg, kg, ton)' },
          bullets: [
            { sv: '1 hg = 100 g', en: '1 hg = 100 g' },
            { sv: '1 kg = 10 hg = 1000 g', en: '1 kg = 10 hg = 1000 g' },
            { sv: '1 ton = 1000 kg', en: '1 ton = 1000 kg' },
          ],
        },
        codeLines: [
          'apples  = 6 hg   (= 600 g)',
          'berries = 400 g',
          'total_g = 600 + 400 = 1000 g',
          'total_kg = ? kg',
        ],
        questionLabel: { sv: 'Total vikt i kilogram?', en: 'Total weight in kilograms?' },
        choices: [
          { id: '1', label: { sv: '1 kg', en: '1 kg' } },
          { id: '10', label: { sv: '10 kg', en: '10 kg' } },
          { id: '01', label: { sv: '0,1 kg', en: '0.1 kg' } },
          { id: '64', label: { sv: '6,4 kg', en: '6.4 kg' } },
        ],
        correctChoiceId: '1',
      },
    ],
  },
  {
    id: 'chart-observatory',
    theme: 'indigo',
    icon: 'table',
    title: {
      sv: 'Diagram-observatoriet: Linje, Cirkel & Typvärde',
      en: 'Chart Observatory: Line, Pie & Mode',
    },
    subtitle: {
      sv: 'Läs linjediagram och cirkeldiagram, och hitta typvärdet (mode) i verkliga speldata!',
      en: 'Read line charts and pie charts, and find the mode (typvärde) in real game data!',
    },
    lgrTag: { sv: 'Diagram & Typvärde • Åk 5–6', en: 'Charts & Mode • Grade 5–6' },
    codingBridge: { sv: 'Datavisualisering & statistik', en: 'Data visualization & statistics' },
    vocab: [
      { sv: 'Linjediagram', en: 'Line chart' },
      { sv: 'Cirkeldiagram', en: 'Pie chart' },
      { sv: 'Typvärde', en: 'Mode' },
    ],
    emeraldReward: 70,
    steps: [
      {
        id: 'co-1',
        type: 'code-logic',
        title: {
          sv: 'Läsa ett linjediagram',
          en: 'Reading a Line Chart',
        },
        prompt: {
          sv: 'Linjediagrammet visar antalet smaragder som grävdes Mån–Fre. Mellan vilka två dagar ÖKADE antalet som mest?',
          en: 'The line chart shows emeralds mined Mon–Fri. Between which two days did the count INCREASE the most?',
        },
        hint: {
          sv: 'Jämför ökningarna: Mån→Tis (+4), Tis→Ons (+12), Ons→Tor (−3), Tor→Fre (+5). Vilket hopp är störst?',
          en: 'Compare the jumps: Mon→Tue (+4), Tue→Wed (+12), Wed→Thu (−3), Thu→Fri (+5). Which jump is largest?',
        },
        insight: {
          sv: 'Tis→Ons ökade från 10 till 22 (+12 smaragder)! I ett linjediagram syns den snabbaste ökningen som den brantaste uppförsbacken.',
          en: 'Tue→Wed jumped from 10 to 22 (+12 emeralds)! On a line chart, the steepest upward slope is the biggest increase.',
        },
        codeLines: [
          '25 |          * (22)          * (24)',
          '20 |                 * (19)',
          '15 |',
          '10 |     * (10)',
          ' 5 | * (6)',
          '   +-----------------------------',
          '    Mon  Tue  Wed   Thu   Fri',
        ],
        questionLabel: { sv: 'Största ökningen skedde mellan:', en: 'Biggest increase happened between:' },
        choices: [
          { id: 'mt', label: { sv: 'Mån → Tis', en: 'Mon → Tue' } },
          { id: 'tw', label: { sv: 'Tis → Ons', en: 'Tue → Wed' } },
          { id: 'wt', label: { sv: 'Ons → Tor', en: 'Wed → Thu' } },
          { id: 'tf', label: { sv: 'Tor → Fre', en: 'Thu → Fri' } },
        ],
        correctChoiceId: 'tw',
      },
      {
        id: 'co-2',
        type: 'code-logic',
        title: {
          sv: 'Läsa ett cirkeldiagram (Andelar)',
          en: 'Reading a Pie Chart (Shares)',
        },
        prompt: {
          sv: 'Cirkeldiagrammet visar 80 fynd i gruvan: 50% kol, 25% järn, 15% guld och resten diamanter. Hur många JÄRN hittades?',
          en: 'The pie chart shows 80 mine finds: 50% coal, 25% iron, 15% gold, and the rest diamonds. How many IRON were found?',
        },
        hint: {
          sv: '25% är en fjärdedel (1/4) av hela cirkeln! Dela 80 med 4.',
          en: '25% is one quarter (1/4) of the whole circle! Divide 80 by 4.',
        },
        insight: {
          sv: '25% av 80 = 80 ÷ 4 = 20 järn! Och diamanterna är 100% − (50+25+15)% = 10% = 8 diamanter.',
          en: '25% of 80 = 80 ÷ 4 = 20 iron! And diamonds are 100% − (50+25+15)% = 10% = 8 diamonds.',
        },
        conceptCard: {
          title: { sv: 'Hela cirkeln = 100%', en: 'Whole Pie = 100%' },
          bullets: [
            { sv: '50% = hälften (÷ 2) • 25% = en fjärdedel (÷ 4) • 10% = en tiondel (÷ 10).', en: '50% = half (÷ 2) • 25% = quarter (÷ 4) • 10% = tenth (÷ 10).' },
          ],
        },
        codeLines: [
          'Total finds = 80  (100%)',
          '  Coal     : 50%  (half)',
          '  Iron     : 25%  (quarter)',
          '  Gold     : 15%',
          '  Diamonds : 10%',
        ],
        questionLabel: { sv: 'Hur många järn hittades (25% av 80)?', en: 'How many iron were found (25% of 80)?' },
        choices: [
          { id: '15', label: { sv: '15 järn', en: '15 iron' } },
          { id: '20', label: { sv: '20 järn', en: '20 iron' } },
          { id: '25', label: { sv: '25 järn', en: '25 iron' } },
          { id: '40', label: { sv: '40 järn', en: '40 iron' } },
        ],
        correctChoiceId: '20',
      },
      {
        id: 'co-3',
        type: 'code-logic',
        title: {
          sv: 'Typvärde (Mode) — Det vanligaste värdet',
          en: 'Mode (Typvärde) — Most Frequent Value',
        },
        prompt: {
          sv: 'Sju skattkistor gav dessa antal diamanter: [4, 7, 5, 7, 9, 7, 4]. Vad är TYPVÄRDET (mode)?',
          en: 'Seven loot chests dropped these diamond counts: [4, 7, 5, 7, 9, 7, 4]. What is the MODE (typvärde)?',
        },
        hint: {
          sv: 'Räkna hur många gånger varje tal förekommer: 4 (2 ggr), 5 (1 ggr), 7 (3 ggr), 9 (1 ggr).',
          en: 'Count how often each number appears: 4 (2 times), 5 (1 time), 7 (3 times), 9 (1 time).',
        },
        insight: {
          sv: 'Typvärdet är 7 eftersom 7 förekommer flest gånger (3 gånger)! Kom ihåg: Typvärde = "typiskt vanligast".',
          en: 'The mode is 7 because 7 appears the most times (3 times)! Remember: Mode = Most Often.',
        },
        conceptCard: {
          title: { sv: 'Typvärde vs Median vs Medelvärde', en: 'Mode vs Median vs Mean' },
          bullets: [
            { sv: 'Typvärde (Mode) = värdet som förekommer FLEST gånger.', en: 'Mode = the value that appears MOST often.' },
            { sv: 'Median = det mittersta värdet när listan är sorterad.', en: 'Median = the middle value when sorted.' },
          ],
        },
        codeLines: [
          'drops = [4, 7, 5, 7, 9, 7, 4]',
          'count(4) = 2',
          'count(5) = 1',
          'count(7) = 3  <-- most often!',
          'count(9) = 1',
        ],
        questionLabel: { sv: 'Vad är typvärdet (mode)?', en: 'What is the mode?' },
        choices: [
          { id: '4', label: { sv: '4', en: '4' } },
          { id: '6', label: { sv: '6', en: '6' } },
          { id: '7', label: { sv: '7', en: '7' } },
          { id: '9', label: { sv: '9', en: '9' } },
        ],
        correctChoiceId: '7',
      },
      {
        id: 'co-4',
        type: 'code-logic',
        title: {
          sv: 'Typvärde från en frekvenstabell',
          en: 'Mode from a Frequency Table',
        },
        prompt: {
          sv: 'Tabellen visar hur många mål spelare gjorde i en turnering. Vilket antal mål är TYPVÄRDET?',
          en: 'The table shows how many goals players scored in a tournament. Which goal count is the MODE?',
        },
        hint: {
          sv: 'Titta i kolumnen "Antal spelare" — vilken rad har flest spelare? Svaret är antalet MÅL på den raden!',
          en: 'Look at the "Players" column — which row has the most players? The answer is the GOALS value on that row!',
        },
        insight: {
          sv: '6 spelare gjorde 2 mål — det är flest spelare! Så typvärdet är 2 mål (inte 6, som är antalet spelare).',
          en: '6 players scored 2 goals — the highest frequency! So the mode is 2 goals (not 6, which is the player count).',
        },
        codeLines: [
          'Goals | Players',
          '------+--------',
          '  0   |   2',
          '  1   |   4',
          '  2   |   6   <-- highest frequency',
          '  3   |   3',
        ],
        questionLabel: { sv: 'Vilket antal mål är typvärdet?', en: 'Which goal count is the mode?' },
        choices: [
          { id: '1', label: { sv: '1 mål', en: '1 goal' } },
          { id: '2', label: { sv: '2 mål', en: '2 goals' } },
          { id: '3', label: { sv: '3 mål', en: '3 goals' } },
          { id: '6', label: { sv: '6 mål', en: '6 goals' } },
        ],
        correctChoiceId: '2',
      },
    ],
  },
  {
    id: 'bug-hunter-spec',
    theme: 'violet',
    icon: 'terminal',
    title: {
      sv: 'Buggsökaren: Hitta buggen & Beskriv exakt',
      en: 'Bug Hunter: Find the Bug & Spec Precisely',
    },
    subtitle: {
      sv: 'Granska kod som nästan är rätt, fixa otydliga bot-instruktioner och avgör om koden verkligen gör vad uppgiften säger!',
      en: 'Spot bugs in almost-right code, fix vague bot instructions, and check if code truly matches the task!',
    },
    lgrTag: { sv: 'Kodgranskning & Felsökning • Åk 5–6', en: 'Debugging & Specs • Grade 5–6' },
    codingBridge: { sv: 'Felsökning, specifikation & granskning', en: 'Debugging, specs & code review' },
    vocab: [
      { sv: 'Bugg (fel i kod)', en: 'Bug' },
      { sv: 'Gränsfall', en: 'Edge case' },
      { sv: 'Exakt instruktion', en: 'Precise specification' },
    ],
    emeraldReward: 75,
    steps: [
      {
        id: 'bh-1',
        type: 'code-logic',
        title: {
          sv: 'Hitta buggen: Koden är nästan rätt!',
          en: 'Find the Bug: The Code Is Almost Right!',
        },
        prompt: {
          sv: 'Uppgift: Bygg en bro som är EXAKT 5 block lång. Koden nedan körs utan felmeddelande — men bron blir bara 4 block lång! Var är buggen?',
          en: 'Task: Build a bridge that is EXACTLY 5 blocks long. The code below runs without crashing — but builds only 4 blocks! Where is the bug?',
        },
        hint: {
          sv: 'Räkna värdena på i: i = 1, 2, 3, 4. När i blir 5 är `i < 5` FALSKT så loopen slutar för tidigt!',
          en: 'Count the values of i: i = 1, 2, 3, 4. When i reaches 5, `i < 5` is FALSE so the loop stops one step early!',
        },
        insight: {
          sv: 'Klassisk "off-by-one"-bugg! `i < 5` stannar vid 4. Ändra till `i <= 5` (eller starta på `i = 0`) så byggs alla 5 block!',
          en: 'Classic off-by-one bug! `i < 5` stops at 4. Changing it to `i <= 5` (or starting at `i = 0`) builds all 5 blocks!',
        },
        conceptCard: {
          title: { sv: 'Tänk som en buggjägare', en: 'Think Like a Bug Hunter' },
          bullets: [
            {
              sv: 'Kod som körs utan krasch kan ändå göra fel sak — räkna alltid första och sista steget!',
              en: 'Code that runs without crashing can still be wrong — always check the first and last step!',
            },
          ],
        },
        codeLines: [
          '// Goal: place 5 bridge blocks',
          'for (let i = 1; i < 5; i++) {',
          '  placeBlock("oak");',
          '  moveForward();',
          '}',
        ],
        questionLabel: { sv: 'Vad fixar buggen?', en: 'What fixes the bug?' },
        choices: [
          { id: 'le5', label: { sv: 'Ändra `i < 5` till `i <= 5`', en: 'Change `i < 5` to `i <= 5`' } },
          { id: 'oak', label: { sv: 'Ändra `"oak"` till `"stone"`', en: 'Change `"oak"` to `"stone"`' } },
          { id: 'i2', label: { sv: 'Starta på `i = 2` istället', en: 'Start at `i = 2` instead' } },
          { id: 'no-bug', label: { sv: 'Ingen bugg — den bygger redan 5 block', en: 'No bug — it already builds 5 blocks' } },
        ],
        correctChoiceId: 'le5',
      },
      {
        id: 'bh-2',
        type: 'code-logic',
        title: {
          sv: 'Beskriv exakt: Fixa den otydliga instruktionen!',
          en: 'Describe Precisely: Fix the Vague Instruction!',
        },
        prompt: {
          sv: 'Du sa till Kodroboten: "Sätt upp 4 staket nära fåret." Roboten satte alla 4 staket på en rak rad och fåret sprang iväg! Vilken instruktion är TILLRÄCKLIGT EXAKT?',
          en: 'You told the Code Agent: "Put 4 fences near the sheep." The Agent placed all 4 fences in a straight line and the sheep escaped! Which instruction is PRECISE enough?',
        },
        hint: {
          sv: 'En robot eller AI gissar om du är vag! En exakt instruktion talar om form, storlek OCH var fåret ska vara.',
          en: 'A bot or AI guesses if you are vague! A precise instruction specifies shape, size, AND where the sheep goes.',
        },
        insight: {
          sv: 'Exakta specifikationer slår långa gissningar! När du anger exakt form (sluten 3×3-fyrkant) och position (fåret i mitten) kan boten inte missförstå.',
          en: 'Precise specs beat vague wishes! Naming the exact shape (closed 3×3 square) and position (sheep inside the center) leaves zero room for misunderstanding.',
        },
        codeLines: [
          'YOUR VAGUE PROMPT:',
          '  "Put 4 fences near the sheep."',
          '',
          'WHAT THE BOT ACTUALLY BUILT:',
          '  [Fence][Fence][Fence][Fence]   🐑 (escaped!)',
        ],
        questionLabel: { sv: 'Välj den exakta instruktionen:', en: 'Pick the precise instruction:' },
        choices: [
          {
            id: 'vague1',
            label: {
              sv: 'Sätt upp fler staket och var snäll och skydda fåret.',
              en: 'Put up more fences and please keep the sheep safe.',
            },
          },
          {
            id: 'exact',
            label: {
              sv: 'Bygg en sluten 3×3-fyrkant av staket med fåret i mittrutan, inga öppningar.',
              en: 'Build a closed 3×3 square of fences with the sheep in the center tile, no gaps.',
            },
          },
          {
            id: 'vague2',
            label: {
              sv: 'Placera staket bredvid fåret så snabbt som möjligt.',
              en: 'Place fences next to the sheep as fast as possible.',
            },
          },
          {
            id: 'vague3',
            label: {
              sv: 'Använd minst 10 staket någonstans på kartan.',
              en: 'Use at least 10 fences somewhere on the map.',
            },
          },
        ],
        correctChoiceId: 'exact',
      },
      {
        id: 'bh-3',
        type: 'code-logic',
        title: {
          sv: 'Gör koden vad uppgiften säger?',
          en: 'Does This Code Do What the Task Says?',
        },
        prompt: {
          sv: 'Uppgift: "Ge en bonusdiamant till alla spelare som har 10 ELLER FLER smaragder." Granska koden nedan — gör den verkligen det?',
          en: 'Task: "Give a bonus diamond to every player with 10 OR MORE emeralds." Review the code below — does it really do that?',
        },
        hint: {
          sv: 'Testa gränsfallet `emeralds = 10`! Är `10 > 10` sant eller falskt?',
          en: 'Test the edge case `emeralds = 10`! Is `10 > 10` true or false?',
        },
        insight: {
          sv: 'Nej! `emeralds > 10` missar spelare med EXAKT 10 smaragder! För "10 eller fler" krävs `>= 10`. Att testa gränsfall är en superkraft!',
          en: 'No! `emeralds > 10` skips players with EXACTLY 10 emeralds! "10 or more" requires `>= 10`. Checking edge cases is a superpower!',
        },
        codeLines: [
          '// Task: bonus if 10 OR MORE emeralds',
          'if (emeralds > 10) {',
          '  giveBonusDiamond();',
          '}',
        ],
        questionLabel: { sv: 'Gör koden vad uppgiften säger?', en: 'Does this code match the task?' },
        choices: [
          {
            id: 'yes',
            label: {
              sv: 'Ja, den fungerar för alla tal.',
              en: 'Yes, it works for every number.',
            },
          },
          {
            id: 'edge10',
            label: {
              sv: 'Nej — en spelare med exakt 10 smaragder får ingen diamant (borde vara >= 10).',
              en: 'No — a player with exactly 10 emeralds gets nothing (should be >= 10).',
            },
          },
          {
            id: 'edge0',
            label: {
              sv: 'Nej — den ger diamanter till spelare med 0 smaragder.',
              en: 'No — it gives diamonds to players with 0 emeralds.',
            },
          },
          {
            id: 'crash',
            label: {
              sv: 'Nej — koden kraschar för att `if` är felstavat.',
              en: 'No — the code crashes because `if` is misspelled.',
            },
          },
        ],
        correctChoiceId: 'edge10',
      },
      {
        id: 'bh-4',
        type: 'code-logic',
        title: {
          sv: 'Hitta buggen: Fel ordning i if / else if!',
          en: 'Find the Bug: Wrong Order in if / else if!',
        },
        prompt: {
          sv: 'Uppgift: 20+ poäng = Guld, 10–19 poäng = Silver, under 10 = Brons. En spelare får 25 poäng — vad ger koden nedan och varför?',
          en: 'Task: 20+ points = Gold, 10–19 = Silver, under 10 = Bronze. A player scores 25 — what does the code below give and why?',
        },
        hint: {
          sv: 'Koden kollar uppifrån och ner! För 25 poäng: är `25 >= 10` sant? Då stannar den på första raden och hoppar över `else if`!',
          en: 'Code checks top to bottom! For 25 points: is `25 >= 10` true? Then it stops at the first branch and skips `else if`!',
        },
        insight: {
          sv: '25 >= 10 är SANT, så spelaren får bara Silver! Största gränsen (`>= 20`) måste alltid kollas FÖRST i en if/else-kedja.',
          en: '25 >= 10 is TRUE, so the player only gets Silver! Always check the highest threshold (`>= 20`) FIRST in an if/else chain.',
        },
        codeLines: [
          'if (points >= 10) {',
          '  rank = "Silver";',
          '} else if (points >= 20) {',
          '  rank = "Gold";',
          '} else {',
          '  rank = "Bronze";',
          '}',
        ],
        questionLabel: { sv: 'Vad händer vid 25 poäng?', en: 'What happens at 25 points?' },
        choices: [
          {
            id: 'gold',
            label: { sv: 'Spelaren får Guld — koden är helt rätt!', en: 'Player gets Gold — the code is right!' },
          },
          {
            id: 'silver-bug',
            label: {
              sv: 'Bugg! Spelaren får Silver eftersom `>= 10` kollas före `>= 20`.',
              en: 'Bug! Player gets Silver because `>= 10` is checked before `>= 20`.',
            },
          },
          {
            id: 'bronze',
            label: { sv: 'Spelaren får Brons.', en: 'Player gets Bronze.' },
          },
          {
            id: 'both',
            label: { sv: 'Spelaren får både Silver och Guld.', en: 'Player gets both Silver and Gold.' },
          },
        ],
        correctChoiceId: 'silver-bug',
      },
    ],
  },
];
