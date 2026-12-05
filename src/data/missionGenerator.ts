import { BiText } from '../types';

export interface GeneratedQuestion {
  id: string;
  category: 'core' | 'new-topic' | 'boss';
  topicTag: BiText;
  prompt: BiText;
  hint: BiText;
  explanation: BiText;
  choices: { id: string; label: BiText }[];
  correctId: string;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeNumericChoices(
  answer: number,
  offsets: number[],
  suffix?: BiText
): { choices: { id: string; label: BiText }[]; correctId: string } {
  const vals = new Set<number>([answer]);
  for (const off of shuffle(offsets)) {
    if (vals.size >= 4) break;
    const candidate = answer + off;
    if (candidate !== answer) vals.add(candidate);
  }
  let bump = 1;
  while (vals.size < 4) {
    vals.add(answer + bump * 2);
    bump++;
  }
  const list = shuffle(Array.from(vals)).map((v) => ({
    id: String(v),
    label: suffix
      ? { sv: `${v} ${suffix.sv}`, en: `${v} ${suffix.en}` }
      : { sv: `${v}`, en: `${v}` },
  }));
  return { choices: list, correctId: String(answer) };
}

// --- NEW LGR22 TOPICS (Negative Numbers, Median/Mode, Units, Rounding, Volume) ---

function genNegativeNumbers(level: 1 | 2 | 3): GeneratedQuestion {
  const start = -randInt(2, level === 1 ? 6 : 12);
  const goUp = Math.random() > 0.5;
  const delta = randInt(3, level === 1 ? 8 : 15);
  const ans = goUp ? start + delta : start - delta;

  const { choices, correctId } = makeNumericChoices(
    ans,
    [2, -2, delta * 2, -delta, 1, -1, 4, -4],
    { sv: '°C', en: '°C' }
  );

  return {
    id: `neg-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Negativa tal', en: 'Negative Numbers' },
    prompt: goUp
      ? {
          sv: `I isgrottan är det ${start}°C. Du tänder en lägereld så temperaturen stiger med ${delta} grader. Vad blir temperaturen?`,
          en: `Inside the ice cave it is ${start}°C. You light a campfire and the temperature rises by ${delta} degrees. What is the new temperature?`,
        }
      : {
          sv: `På snötoppen är det ${start}°C. En snöstorm gör det ${delta} grader kallare. Vad blir temperaturen?`,
          en: `On the snow peak it is ${start}°C. A blizzard makes it ${delta} degrees colder. What is the new temperature?`,
        },
    hint: goUp
      ? {
          sv: `Börja på ${start} på tallinjen och gå ${delta} steg åt höger (mot plus).`,
          en: `Start at ${start} on the number line and move ${delta} steps right (toward positive).`,
        }
      : {
          sv: `Börja på ${start} på tallinjen och gå ${delta} steg längre åt vänster (ännu kallare!).`,
          en: `Start at ${start} on the number line and move ${delta} steps left (even colder!).`,
        },
    explanation: {
      sv: `${start} ${goUp ? '+' : '-'} ${delta} = ${ans}°C!`,
      en: `${start} ${goUp ? '+' : '-'} ${delta} = ${ans}°C!`,
    },
    choices,
    correctId,
  };
}

function genMedianOrMode(level: 1 | 2 | 3): GeneratedQuestion {
  const askMedian = Math.random() > 0.45;
  const maxN = level === 1 ? 10 : 18;

  if (askMedian) {
    const nums = Array.from({ length: 5 }, () => randInt(1, maxN));
    const sorted = [...nums].sort((a, b) => a - b);
    const ans = sorted[2];
    const { choices, correctId } = makeNumericChoices(ans, [
      1,
      -1,
      2,
      -2,
      sorted[1] - ans,
      sorted[3] - ans,
    ]);
    return {
      id: `med-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Median', en: 'Median' },
      prompt: {
        sv: `Under 5 gruvturer hittade du: ${nums.join(', ')} smaragder. Vad är MEDIANEN (det mittersta talet när de står i storleksordning)?`,
        en: `On 5 mining trips you found: ${nums.join(', ')} emeralds. What is the MEDIAN (the middle number when sorted)?`,
      },
      hint: {
        sv: `Sortera talen från minst till störst först: ${sorted.join(', ')}. Vilket tal står i mitten?`,
        en: `Sort the numbers from smallest to largest first: ${sorted.join(', ')}. Which number is in the middle?`,
      },
      explanation: {
        sv: `I storleksordning blir det ${sorted.join(', ')}. Det mittersta talet (medianen) är ${ans}!`,
        en: `Sorted in order: ${sorted.join(', ')}. The middle number (median) is ${ans}!`,
      },
      choices,
      correctId,
    };
  }

  // Mode (Typvärde)
  const modeVal = randInt(2, maxN);
  const others: number[] = [];
  while (others.length < 3) {
    const v = randInt(1, maxN);
    if (v !== modeVal && !others.includes(v)) others.push(v);
  }
  const nums = shuffle([modeVal, modeVal, ...others]);
  const { choices, correctId } = makeNumericChoices(modeVal, [
    others[0] - modeVal,
    others[1] - modeVal,
    others[2] - modeVal,
    1,
    -1,
  ]);

  return {
    id: `mode-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Typvärde', en: 'Mode' },
    prompt: {
      sv: `Du slog en tärning 5 gånger och fick: ${nums.join(', ')}. Vad är TYPVÄRDET (det tal som förekommer flest gånger)?`,
      en: `You rolled a die 5 times and got: ${nums.join(', ')}. What is the MODE (the number that appears most often)?`,
    },
    hint: {
      sv: 'Räkna vilket tal som dyker upp två gånger i listan!',
      en: 'Spot which number shows up twice in the list!',
    },
    explanation: {
      sv: `Talet ${modeVal} förekommer flest gånger (2 gånger), så typvärdet är ${modeVal}!`,
      en: `The number ${modeVal} appears the most times (twice), so the mode is ${modeVal}!`,
    },
    choices,
    correctId,
  };
}

function genUnitConversion(level: 1 | 2 | 3): GeneratedQuestion {
  const variant = pick(['m-to-cm', 'km-to-m', 'kg-to-g', 'h-to-min']);
  if (variant === 'm-to-cm') {
    const meters = level === 1 ? randInt(2, 9) : pick([1.5, 2.5, 3.5, 4.2, 6.5]);
    const ans = Math.round(meters * 100);
    const { choices, correctId } = makeNumericChoices(
      ans,
      [100, -100, -ans + Math.round(meters * 10), 50, -50],
      { sv: 'cm', en: 'cm' }
    );
    const mStr = String(meters).replace('.', ',');
    return {
      id: `unit-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Enhetsomvandling', en: 'Unit Conversion' },
      prompt: {
        sv: `En bro i din bas är ${mStr} meter lång. Hur många centimeter (cm) är det?`,
        en: `A bridge in your base is ${meters} meters long. How many centimeters (cm) is that?`,
      },
      hint: { sv: '1 meter = 100 cm. Multiplicera med 100!', en: '1 meter = 100 cm. Multiply by 100!' },
      explanation: {
        sv: `${mStr} m × 100 = ${ans} cm!`,
        en: `${meters} m × 100 = ${ans} cm!`,
      },
      choices,
      correctId,
    };
  }
  if (variant === 'km-to-m') {
    const km = level === 1 ? randInt(2, 7) : pick([1.5, 2.5, 3.2, 4.5]);
    const ans = Math.round(km * 1000);
    const { choices, correctId } = makeNumericChoices(
      ans,
      [1000, -1000, 500, -500, -ans + Math.round(km * 100)],
      { sv: 'm', en: 'm' }
    );
    const kStr = String(km).replace('.', ',');
    return {
      id: `unit-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Enhetsomvandling', en: 'Unit Conversion' },
      prompt: {
        sv: `Närmaste by ligger ${kStr} km bort. Hur många meter (m) är det?`,
        en: `The nearest village is ${km} km away. How many meters (m) is that?`,
      },
      hint: { sv: '1 km = 1000 meter!', en: '1 km = 1000 meters!' },
      explanation: { sv: `${kStr} km × 1000 = ${ans} m!`, en: `${km} km × 1000 = ${ans} m!` },
      choices,
      correctId,
    };
  }
  if (variant === 'kg-to-g') {
    const kg = level === 1 ? randInt(2, 6) : pick([1.5, 2.5, 3.5, 0.5]);
    const ans = Math.round(kg * 1000);
    const { choices, correctId } = makeNumericChoices(
      ans,
      [500, -500, 1000, 200],
      { sv: 'g', en: 'g' }
    );
    const kgStr = String(kg).replace('.', ',');
    return {
      id: `unit-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Enhetsomvandling', en: 'Unit Conversion' },
      prompt: {
        sv: `En tung järnkista väger ${kgStr} kg. Hur många gram (g) är det?`,
        en: `A heavy iron chest weighs ${kg} kg. How many grams (g) is that?`,
      },
      hint: { sv: '1 kg = 1000 gram!', en: '1 kg = 1000 grams!' },
      explanation: { sv: `${kgStr} kg × 1000 = ${ans} g!`, en: `${kg} kg × 1000 = ${ans} g!` },
      choices,
      correctId,
    };
  }
  // hours + minutes
  const hrs = randInt(1, 3);
  const mins = pick([15, 20, 30, 45]);
  const ans = hrs * 60 + mins;
  const { choices, correctId } = makeNumericChoices(
    ans,
    [10, -10, 30, -30, 60],
    { sv: 'min', en: 'min' }
  );
  return {
    id: `time-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Tid', en: 'Time' },
    prompt: {
      sv: `Din expedition tog ${hrs} timmar och ${mins} minuter. Hur många minuter är det totalt?`,
      en: `Your expedition took ${hrs} hours and ${mins} minutes. How many minutes is that in total?`,
    },
    hint: {
      sv: `1 timme = 60 minuter. Räkna (${hrs} × 60) + ${mins}!`,
      en: `1 hour = 60 minutes. Calculate (${hrs} × 60) + ${mins}!`,
    },
    explanation: {
      sv: `${hrs} × 60 + ${mins} = ${hrs * 60} + ${mins} = ${ans} minuter!`,
      en: `${hrs} × 60 + ${mins} = ${hrs * 60} + ${mins} = ${ans} minutes!`,
    },
    choices,
    correctId,
  };
}

function genVolume(level: 1 | 2 | 3): GeneratedQuestion {
  const l = randInt(2, level === 1 ? 4 : 6);
  const w = randInt(2, level === 1 ? 4 : 5);
  const h = randInt(2, level === 1 ? 3 : 5);
  const ans = l * w * h;
  const { choices, correctId } = makeNumericChoices(
    ans,
    [l * w, -l, w * 2, l + w + h - ans, 4, -4],
    { sv: 'block', en: 'blocks' }
  );
  return {
    id: `vol-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Volym', en: 'Volume' },
    prompt: {
      sv: `Du bygger ett massivt stenblock som är ${l} block långt, ${w} block brett och ${h} block högt. Vad är VOLYMEN (antal block totalt)?`,
      en: `You build a solid stone vault that is ${l} blocks long, ${w} blocks wide, and ${h} blocks tall. What is the VOLUME (total blocks)?`,
    },
    hint: {
      sv: `Volym = längd × bredd × höjd. Räkna ${l} × ${w} först, och multiplicera sedan med ${h}!`,
      en: `Volume = length × width × height. Multiply ${l} × ${w} first, then multiply by ${h}!`,
    },
    explanation: {
      sv: `${l} × ${w} × ${h} = ${l * w} × ${h} = ${ans} block!`,
      en: `${l} × ${w} × ${h} = ${l * w} × ${h} = ${ans} blocks!`,
    },
    choices,
    correctId,
  };
}

function genRounding(): GeneratedQuestion {
  const toHundred = Math.random() > 0.5;
  const num = toHundred ? randInt(120, 880) : randInt(23, 197);
  const ans = toHundred ? Math.round(num / 100) * 100 : Math.round(num / 10) * 10;
  const step = toHundred ? 100 : 10;
  const { choices, correctId } = makeNumericChoices(ans, [
    step,
    -step,
    step * 2,
    -step * 2,
  ]);
  return {
    id: `rnd-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Avrundning', en: 'Rounding' },
    prompt: {
      sv: `Du har samlat ${num} smaragder. Avrunda ${num} till närmaste ${toHundred ? 'hundratal (100)' : 'tiotal (10)'}!`,
      en: `You collected ${num} emeralds. Round ${num} to the nearest ${toHundred ? 'hundred (100)' : 'ten (10)'}!`,
    },
    hint: {
      sv: 'Siffrorna 0–4 avrundas nedåt, och 5–9 avrundas uppåt!',
      en: 'Digits 0–4 round down, and 5–9 round up!',
    },
    explanation: {
      sv: `${num} ligger närmast ${ans}!`,
      en: `${num} is closest to ${ans}!`,
    },
    choices,
    correctId,
  };
}

// --- CORE DYNAMIC GENERATORS ---

function genEquation(level: 1 | 2 | 3): GeneratedQuestion {
  const a = randInt(2, level === 1 ? 3 : 5);
  const x = randInt(2, level === 1 ? 7 : 11);
  const b = randInt(2, level === 1 ? 8 : 15);
  const c = a * x + b;
  const { choices, correctId } = makeNumericChoices(x, [1, -1, 2, -2, 3]);
  return {
    id: `eq-${Date.now()}-${Math.random()}`,
    category: 'core',
    topicTag: { sv: 'Ekvationer', en: 'Equations' },
    prompt: {
      sv: `Lös ekvationen på balansvågen: ${a}x + ${b} = ${c}. Vad är x?`,
      en: `Solve the balance scale equation: ${a}x + ${b} = ${c}. What is x?`,
    },
    hint: {
      sv: `Steg 1: ${c} - ${b} = ${c - b}. Steg 2: Dela ${c - b} med ${a}!`,
      en: `Step 1: ${c} - ${b} = ${c - b}. Step 2: Divide ${c - b} by ${a}!`,
    },
    explanation: {
      sv: `${a} × ${x} + ${b} = ${a * x} + ${b} = ${c}, så x = ${x}!`,
      en: `${a} × ${x} + ${b} = ${a * x} + ${b} = ${c}, so x = ${x}!`,
    },
    choices,
    correctId,
  };
}

function genPercent(level: 1 | 2 | 3): GeneratedQuestion {
  const pct = pick(level === 1 ? [10, 25, 50] : [10, 20, 25, 50, 75]);
  const base =
    pct === 25 || pct === 75
      ? pick([16, 20, 40, 80, 120])
      : pick([40, 60, 80, 100, 150, 200]);
  const ans = Math.round((base * pct) / 100);
  const { choices, correctId } = makeNumericChoices(ans, [
    5,
    -5,
    10,
    -10,
    Math.max(2, Math.round(ans / 2)),
  ]);
  return {
    id: `pct-${Date.now()}-${Math.random()}`,
    category: 'core',
    topicTag: { sv: 'Procent', en: 'Percentages' },
    prompt: {
      sv: `En skattkista har ${base} smaragder och du får ${pct}% av dem. Hur många smaragder får du?`,
      en: `A loot chest holds ${base} emeralds and you claim ${pct}% of them. How many emeralds do you get?`,
    },
    hint: {
      sv: `Kom ihåg: 50% = hälften, 25% = en fjärdedel, 10% = dela med 10!`,
      en: `Remember: 50% = half, 25% = one quarter, 10% = divide by 10!`,
    },
    explanation: {
      sv: `${pct}% av ${base} är ${ans} smaragder!`,
      en: `${pct}% of ${base} is ${ans} emeralds!`,
    },
    choices,
    correctId,
  };
}

function genCodeLoop(level: 1 | 2 | 3): GeneratedQuestion {
  const start = randInt(2, 10);
  const step = randInt(2, level === 1 ? 5 : 8);
  const loops = randInt(3, level === 1 ? 4 : 6);
  const ans = start + step * loops;
  const { choices, correctId } = makeNumericChoices(ans, [
    step,
    -step,
    start,
    2,
    -2,
  ]);
  return {
    id: `loop-${Date.now()}-${Math.random()}`,
    category: 'core',
    topicTag: { sv: 'Kod & Loopar', en: 'Code & Loops' },
    prompt: {
      sv: `Spåra koden: let xp = ${start}; Upprepa ${loops} gånger: xp = xp + ${step}. Vad är xp efter loopen?`,
      en: `Trace the code: let xp = ${start}; Repeat ${loops} times: xp = xp + ${step}. What is xp after the loop?`,
    },
    hint: {
      sv: `Loopen lägger till ${loops} × ${step} = ${loops * step} till startvärdet ${start}!`,
      en: `The loop adds ${loops} × ${step} = ${loops * step} to the starting value ${start}!`,
    },
    explanation: {
      sv: `${start} + (${loops} × ${step}) = ${start} + ${loops * step} = ${ans}!`,
      en: `${start} + (${loops} × ${step}) = ${start} + ${loops * step} = ${ans}!`,
    },
    choices,
    correctId,
  };
}

function genStacks(): GeneratedQuestion {
  const stackSize = pick([16, 64]);
  const full = randInt(1, 3);
  const rem = randInt(2, stackSize - 2);
  const total = full * stackSize + rem;
  const { choices, correctId } = makeNumericChoices(rem, [1, -1, 2, -2, 4, -4]);
  return {
    id: `stk-${Date.now()}-${Math.random()}`,
    category: 'core',
    topicTag: { sv: 'Division med rest', en: 'Remainders' },
    prompt: {
      sv: `Du har ${total} block och packar dem i fulla stackar av ${stackSize}. Hur många lösa block (REST) blir över?`,
      en: `You have ${total} blocks and pack them into full stacks of ${stackSize}. How many leftover blocks (REMAINDER) remain?`,
    },
    hint: {
      sv: `${full} fulla stackar är ${full * stackSize}. Räkna ${total} - ${full * stackSize}!`,
      en: `${full} full stacks is ${full * stackSize}. Calculate ${total} - ${full * stackSize}!`,
    },
    explanation: {
      sv: `${total} = ${full} × ${stackSize} + ${rem}, så resten är ${rem}!`,
      en: `${total} = ${full} × ${stackSize} + ${rem}, so the remainder is ${rem}!`,
    },
    choices,
    correctId,
  };
}

function genSpeed(): GeneratedQuestion {
  const speed = pick([6, 8, 10, 12, 15]);
  const time = randInt(3, 8);
  const dist = speed * time;
  const { choices, correctId } = makeNumericChoices(
    dist,
    [speed, -speed, 10, -10, 5],
    { sv: 'block', en: 'blocks' }
  );
  return {
    id: `spd-${Date.now()}-${Math.random()}`,
    category: 'core',
    topicTag: { sv: 'Hastighet & Tid', en: 'Speed & Time' },
    prompt: {
      sv: `Din gruvvagn åker i ${speed} block/sekund i exakt ${time} sekunder. Hur många block åker den?`,
      en: `Your minecart travels at ${speed} blocks/second for ${time} seconds. How many blocks does it travel?`,
    },
    hint: {
      sv: `Sträcka = Hastighet × Tid → ${speed} × ${time}!`,
      en: `Distance = Speed × Time → ${speed} × ${time}!`,
    },
    explanation: {
      sv: `${speed} × ${time} = ${dist} block!`,
      en: `${speed} × ${time} = ${dist} blocks!`,
    },
    choices,
    correctId,
  };
}

// --- BOSS WORD PROBLEM (Q8) ---
function genBossWordProblem(level: 1 | 2 | 3): GeneratedQuestion {
  const items = randInt(3, level === 1 ? 4 : 6);
  const unitPrice = pick([6, 8, 12, 15]);
  const shieldPrice = pick([20, 25, 30, 40]);
  const spent = items * unitPrice + shieldPrice;
  const budget = spent + randInt(10, 45);
  const ans = budget - spent;
  const { choices, correctId } = makeNumericChoices(
    ans,
    [unitPrice, -unitPrice, 10, -10, 5, -5],
    { sv: 'smaragder', en: 'emeralds' }
  );

  return {
    id: `boss-${Date.now()}-${Math.random()}`,
    category: 'boss',
    topicTag: { sv: 'Boss-problemlösning', en: 'Boss Word Problem' },
    prompt: {
      sv: `Du har ${budget} smaragder i bybutiken. Du köper ${items} facklor för ${unitPrice} smaragder styck, plus 1 sköld för ${shieldPrice} smaragder. Hur många smaragder har du kvar?`,
      en: `You have ${budget} emeralds at the village shop. You buy ${items} torches for ${unitPrice} emeralds each, plus 1 shield for ${shieldPrice} emeralds. How many emeralds do you have left?`,
    },
    hint: {
      sv: `Steg 1: Facklorna kostar ${items} × ${unitPrice} = ${items * unitPrice}. Steg 2: Lägg till skölden (${shieldPrice}). Steg 3: Dra bort summan från ${budget}!`,
      en: `Step 1: Torches cost ${items} × ${unitPrice} = ${items * unitPrice}. Step 2: Add the shield (${shieldPrice}). Step 3: Subtract the total from ${budget}!`,
    },
    explanation: {
      sv: `Totalt kostar allt ${items * unitPrice} + ${shieldPrice} = ${spent}. Kvar: ${budget} - ${spent} = ${ans} smaragder!`,
      en: `Total cost is ${items * unitPrice} + ${shieldPrice} = ${spent}. Left: ${budget} - ${spent} = ${ans} emeralds!`,
    },
    choices,
    correctId,
  };
}

/**
 * Generates a fresh 8-question Daily Mission:
 * - 5 core procedural questions (Equations, %, Loops, Remainders, Speed)
 * - 2 new Lgr22 topic questions (Negative Numbers, Median/Mode, Unit Conversion, Volume, Rounding)
 * - 1 multi-step Boss Word Problem
 */
export function generateDailyMission(level: 1 | 2 | 3): GeneratedQuestion[] {
  const corePool = shuffle([
    () => genEquation(level),
    () => genPercent(level),
    () => genCodeLoop(level),
    () => genStacks(),
    () => genSpeed(),
  ]);

  const newTopicPool = shuffle([
    () => genNegativeNumbers(level),
    () => genMedianOrMode(level),
    () => genUnitConversion(level),
    () => genVolume(level),
    () => genRounding(),
  ]);

  return [
    ...corePool.slice(0, 5).map((fn) => fn()),
    ...newTopicPool.slice(0, 2).map((fn) => fn()),
    genBossWordProblem(level),
  ];
}
