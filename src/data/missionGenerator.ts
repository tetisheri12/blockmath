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
      sv: `Du fick 5 poäng i ett minispel: ${nums.join(', ')}. Vad är TYPVÄRDET (det tal som förekommer flest gånger)?`,
      en: `You got 5 scores in a mini-game: ${nums.join(', ')}. What is the MODE (the number that appears most often)?`,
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

// --- DECIMAL ARITHMETIC & ESTIMATION (Överslagsräkning) ---
function fmtDecSv(n: number): string {
  return String(Number(n.toFixed(4))).replace('.', ',');
}
function fmtDecEn(n: number): string {
  return String(Number(n.toFixed(4)));
}

function makeDecimalChoices(
  correct: number,
  wrongCandidates: number[]
): { choices: { id: string; label: BiText }[]; correctId: string } {
  const used = new Set<string>([fmtDecEn(correct)]);
  const vals: number[] = [correct];
  for (const w of wrongCandidates) {
    const rounded = Number(w.toFixed(4));
    if (rounded >= 0 && !used.has(fmtDecEn(rounded))) {
      used.add(fmtDecEn(rounded));
      vals.push(rounded);
    }
    if (vals.length >= 4) break;
  }
  while (vals.length < 4) {
    const alt = Number((correct + vals.length * 0.5).toFixed(4));
    if (!used.has(fmtDecEn(alt))) {
      used.add(fmtDecEn(alt));
      vals.push(alt);
    }
  }
  const shuffled = shuffle(vals);
  return {
    choices: shuffled.map((v) => ({
      id: `d-${fmtDecEn(v)}`,
      label: { sv: fmtDecSv(v), en: fmtDecEn(v) },
    })),
    correctId: `d-${fmtDecEn(correct)}`,
  };
}

function genDecimalArithmetic(): GeneratedQuestion {
  const mode = pick(['add', 'sub', 'mul', 'div'] as const);
  if (mode === 'add') {
    const a = randInt(2, 7) + randInt(1, 8) / 10; // 1 decimal
    const b = randInt(1, 5) + pick([15, 25, 35, 45, 65, 75]) / 100; // 2 decimals
    const ans = Number((a + b).toFixed(2));
    const { choices, correctId } = makeDecimalChoices(ans, [
      ans - 0.36,
      ans + 0.1,
      ans + 1,
      ans - 0.1,
    ]);
    return {
      id: `dec-add-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Decimaltal (+)', en: 'Decimal Addition' },
      prompt: {
        sv: `Räkna ut ${fmtDecSv(a)} + ${fmtDecSv(b)}. (Tips: skriv med lika många decimaler!)`,
        en: `Calculate ${fmtDecEn(a)} + ${fmtDecEn(b)}. (Tip: line up the decimal points!)`,
      },
      hint: {
        sv: `Skriv ${fmtDecSv(a)} som ${fmtDecSv(a)}0 och addera tiondelar och hundradelar var för sig.`,
        en: `Write ${fmtDecEn(a)} as ${fmtDecEn(a)}0 and add tenths and hundredths carefully.`,
      },
      explanation: {
        sv: `${fmtDecSv(a)}0 + ${fmtDecSv(b)} = ${fmtDecSv(ans)}!`,
        en: `${fmtDecEn(a)}0 + ${fmtDecEn(b)} = ${fmtDecEn(ans)}!`,
      },
      choices,
      correctId,
    };
  }
  if (mode === 'sub') {
    const a = randInt(4, 9) + pick([2, 3, 4, 5, 6]) / 10;
    const b = randInt(1, 3) + pick([25, 35, 45, 75]) / 100;
    const ans = Number((a - b).toFixed(2));
    const { choices, correctId } = makeDecimalChoices(ans, [
      ans + 0.1,
      ans + 1,
      ans - 0.1,
      ans + 0.5,
    ]);
    return {
      id: `dec-sub-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Decimaltal (−)', en: 'Decimal Subtraction' },
      prompt: {
        sv: `Räkna ut ${fmtDecSv(a)} − ${fmtDecSv(b)}.`,
        en: `Calculate ${fmtDecEn(a)} − ${fmtDecEn(b)}.`,
      },
      hint: {
        sv: `Skriv ${fmtDecSv(a)} som ${fmtDecSv(a)}0 innan du subtraherar ${fmtDecSv(b)}.`,
        en: `Write ${fmtDecEn(a)} as ${fmtDecEn(a)}0 before subtracting ${fmtDecEn(b)}.`,
      },
      explanation: {
        sv: `${fmtDecSv(a)}0 − ${fmtDecSv(b)} = ${fmtDecSv(ans)}!`,
        en: `${fmtDecEn(a)}0 − ${fmtDecEn(b)} = ${fmtDecEn(ans)}!`,
      },
      choices,
      correctId,
    };
  }
  if (mode === 'mul') {
    const tenths = pick([12, 14, 15, 23, 24, 32, 35]);
    const a = tenths / 10;
    const k = randInt(2, 4);
    const ans = Number((a * k).toFixed(1));
    const { choices, correctId } = makeDecimalChoices(ans, [
      ans - 1,
      ans + 1,
      ans + 0.4,
      ans - 0.2,
    ]);
    return {
      id: `dec-mul-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Decimaltal (×)', en: 'Decimal Multiplication' },
      prompt: {
        sv: `Räkna ut ${fmtDecSv(a)} × ${k}.`,
        en: `Calculate ${fmtDecEn(a)} × ${k}.`,
      },
      hint: {
        sv: `Räkna ${tenths} × ${k} = ${tenths * k} och sätt tillbaka 1 decimal!`,
        en: `Calculate ${tenths} × ${k} = ${tenths * k}, then put 1 decimal place back!`,
      },
      explanation: {
        sv: `${fmtDecSv(a)} × ${k} = ${fmtDecSv(ans)}!`,
        en: `${fmtDecEn(a)} × ${k} = ${fmtDecEn(ans)}!`,
      },
      choices,
      correctId,
    };
  }
  // divide decimal
  const k = pick([2, 3, 4, 5]);
  const resTenths = randInt(11, 24);
  const a = Number(((resTenths * k) / 10).toFixed(1));
  const ans = Number((resTenths / 10).toFixed(1));
  const { choices, correctId } = makeDecimalChoices(ans, [
    ans + 0.2,
    ans - 0.2,
    ans + 1,
    ans + 0.5,
  ]);
  return {
    id: `dec-div-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Decimaltal (÷)', en: 'Decimal Division' },
    prompt: {
      sv: `Räkna ut ${fmtDecSv(a)} ÷ ${k}.`,
      en: `Calculate ${fmtDecEn(a)} ÷ ${k}.`,
    },
    hint: {
      sv: `Dela ${Math.round(a * 10)} med ${k} och sätt tillbaka 1 decimal!`,
      en: `Divide ${Math.round(a * 10)} by ${k}, then put 1 decimal place back!`,
    },
    explanation: {
      sv: `${fmtDecSv(a)} ÷ ${k} = ${fmtDecSv(ans)}!`,
      en: `${fmtDecEn(a)} ÷ ${k} = ${fmtDecEn(ans)}!`,
    },
    choices,
    correctId,
  };
}

function genEstimation(): GeneratedQuestion {
  const isMul = Math.random() > 0.5;
  if (isMul) {
    const whole = randInt(4, 9);
    const dec = Number((whole - 0.1).toFixed(1));
    const k = randInt(3, 8);
    const ans = whole * k;
    const { choices, correctId } = makeNumericChoices(ans, [
      k,
      -k,
      10,
      -10,
      whole,
    ]);
    return {
      id: `est-m-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Överslagsräkning', en: 'Estimation' },
      prompt: {
        sv: `Gör en ÖVERSLAGSRÄKNING: ungefär hur mycket är ${fmtDecSv(dec)} × ${k}?`,
        en: `ESTIMATE: roughly how much is ${fmtDecEn(dec)} × ${k}?`,
      },
      hint: {
        sv: `Avrunda ${fmtDecSv(dec)} till ${whole} och räkna ${whole} × ${k}!`,
        en: `Round ${fmtDecEn(dec)} to ${whole} and calculate ${whole} × ${k}!`,
      },
      explanation: {
        sv: `${fmtDecSv(dec)} ≈ ${whole}, så ${fmtDecSv(dec)} × ${k} ≈ ${ans}!`,
        en: `${fmtDecEn(dec)} ≈ ${whole}, so ${fmtDecEn(dec)} × ${k} ≈ ${ans}!`,
      },
      choices,
      correctId,
    };
  }
  const aBase = pick([20, 30, 40, 50]);
  const bBase = pick([10, 20, 30, 40]);
  const a = Number((aBase - 0.2).toFixed(1));
  const b = Number((bBase + 0.3).toFixed(1));
  const ans = aBase + bBase;
  const { choices, correctId } = makeNumericChoices(ans, [10, -10, 20, -20]);
  return {
    id: `est-a-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Överslagsräkning', en: 'Estimation' },
    prompt: {
      sv: `Gör en ÖVERSLAGSRÄKNING: ungefär vad är ${fmtDecSv(a)} + ${fmtDecSv(b)}?`,
      en: `ESTIMATE: roughly what is ${fmtDecEn(a)} + ${fmtDecEn(b)}?`,
    },
    hint: {
      sv: `Avrunda till närmaste tiotal: ${aBase} + ${bBase}!`,
      en: `Round to the nearest ten: ${aBase} + ${bBase}!`,
    },
    explanation: {
      sv: `${fmtDecSv(a)} + ${fmtDecSv(b)} ≈ ${aBase} + ${bBase} = ${ans}!`,
      en: `${fmtDecEn(a)} + ${fmtDecEn(b)} ≈ ${aBase} + ${bBase} = ${ans}!`,
    },
    choices,
    correctId,
  };
}

// --- WRITTEN METHODS & POWERS OF 10 (10 / 100 / 1000) ---
function genWrittenMethods(): GeneratedQuestion {
  const mode = pick(['col-add', 'col-sub', 'col-mul', 'short-div', 'pow10'] as const);

  if (mode === 'col-add') {
    const a = randInt(245, 589);
    const b = randInt(167, 388);
    const ans = a + b;
    const { choices, correctId } = makeNumericChoices(ans, [10, -10, 100, -100]);
    return {
      id: `wm-add-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Uppställning (+)', en: 'Column Addition' },
      prompt: {
        sv: `Räkna med uppställning: ${a} + ${b} = ?`,
        en: `Use column addition: ${a} + ${b} = ?`,
      },
      hint: {
        sv: `Addera ental, tiotal och hundratal för sig — glöm inte minnessiffran!`,
        en: `Add ones, tens, and hundreds — don't forget to carry!`,
      },
      explanation: {
        sv: `${a} + ${b} = ${ans}!`,
        en: `${a} + ${b} = ${ans}!`,
      },
      choices,
      correctId,
    };
  }

  if (mode === 'col-sub') {
    const a = randInt(502, 809);
    const b = randInt(165, 389);
    const ans = a - b;
    const { choices, correctId } = makeNumericChoices(ans, [10, -10, 100, -100]);
    return {
      id: `wm-sub-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Uppställning (−)', en: 'Column Subtraction' },
      prompt: {
        sv: `Räkna med uppställning: ${a} − ${b} = ?`,
        en: `Use column subtraction: ${a} − ${b} = ?`,
      },
      hint: {
        sv: `Växla från tiotal/hundratal när den övre siffran är mindre än den undre.`,
        en: `Borrow from tens/hundreds whenever the top digit is smaller.`,
      },
      explanation: {
        sv: `${a} − ${b} = ${ans}! (Koll: ${ans} + ${b} = ${a})`,
        en: `${a} − ${b} = ${ans}! (Check: ${ans} + ${b} = ${a})`,
      },
      choices,
      correctId,
    };
  }

  if (mode === 'col-mul') {
    const a = randInt(24, 68);
    const b = randInt(4, 8);
    const ans = a * b;
    const { choices, correctId } = makeNumericChoices(ans, [b, -b, 10, -10, 20]);
    return {
      id: `wm-mul-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Uppställning (×)', en: 'Column Multiplication' },
      prompt: {
        sv: `Räkna med uppställning: ${a} × ${b} = ?`,
        en: `Use column multiplication: ${a} × ${b} = ?`,
      },
      hint: {
        sv: `Dela upp: (${Math.floor(a / 10) * 10} × ${b}) + (${a % 10} × ${b})!`,
        en: `Split it: (${Math.floor(a / 10) * 10} × ${b}) + (${a % 10} × ${b})!`,
      },
      explanation: {
        sv: `${a} × ${b} = ${ans}!`,
        en: `${a} × ${b} = ${ans}!`,
      },
      choices,
      correctId,
    };
  }

  if (mode === 'short-div') {
    const d = pick([3, 4, 5, 6]);
    const q = randInt(22, 68);
    const dividend = d * q;
    const { choices, correctId } = makeNumericChoices(q, [1, -1, 10, -10, 2]);
    return {
      id: `wm-div-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Kort division', en: 'Short Division' },
      prompt: {
        sv: `Använd kort division: ${dividend} ÷ ${d} = ?`,
        en: `Use short division: ${dividend} ÷ ${d} = ?`,
      },
      hint: {
        sv: `Börja från vänster med hundratal/tiotal och för över eventuell rest till nästa siffra!`,
        en: `Start from the left digit and carry any remainder to the next digit!`,
      },
      explanation: {
        sv: `${dividend} ÷ ${d} = ${q}! (Koll: ${q} × ${d} = ${dividend})`,
        en: `${dividend} ÷ ${d} = ${q}! (Check: ${q} × ${d} = ${dividend})`,
      },
      choices,
      correctId,
    };
  }

  // × / ÷ by 10, 100, 1000
  const isTimes = Math.random() > 0.5;
  const pow = pick([10, 100, 1000]);
  if (isTimes) {
    const base = pick([2.4, 3.7, 4.5, 0.65, 1.25]);
    const ans = Number((base * pow).toFixed(2));
    const { choices, correctId } = makeDecimalChoices(ans, [
      ans / 10,
      ans * 10,
      ans / 100,
    ]);
    return {
      id: `pow-m-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: '× 10 / 100 / 1000', en: '× 10 / 100 / 1000' },
      prompt: {
        sv: `Räkna ut ${fmtDecSv(base)} × ${pow}.`,
        en: `Calculate ${fmtDecEn(base)} × ${pow}.`,
      },
      hint: {
        sv: `Flytta decimaltecknet lika många steg åt höger som antalet nollor i ${pow}!`,
        en: `Shift the decimal point right by the number of zeros in ${pow}!`,
      },
      explanation: {
        sv: `${fmtDecSv(base)} × ${pow} = ${fmtDecSv(ans)}!`,
        en: `${fmtDecEn(base)} × ${pow} = ${fmtDecEn(ans)}!`,
      },
      choices,
      correctId,
    };
  }
  const base = pick([45, 350, 720, 84, 1250]);
  const ans = Number((base / pow).toFixed(3));
  const { choices, correctId } = makeDecimalChoices(ans, [
    ans * 10,
    ans / 10,
    ans * 100,
  ]);
  return {
    id: `pow-d-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: '÷ 10 / 100 / 1000', en: '÷ 10 / 100 / 1000' },
    prompt: {
      sv: `Räkna ut ${base} ÷ ${pow}.`,
      en: `Calculate ${base} ÷ ${pow}.`,
    },
    hint: {
      sv: `Flytta decimaltecknet lika många steg åt vänster som antalet nollor i ${pow}!`,
      en: `Shift the decimal point left by the number of zeros in ${pow}!`,
    },
    explanation: {
      sv: `${base} ÷ ${pow} = ${fmtDecSv(ans)}!`,
      en: `${base} ÷ ${pow} = ${fmtDecEn(ans)}!`,
    },
    choices,
    correctId,
  };
}

// --- TIME CALCULATIONS (Elapsed time & clock addition) ---
function fmtClock(totalMins: number): string {
  const h = Math.floor(totalMins / 60) % 24;
  const m = totalMins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function genTimeCalculation(): GeneratedQuestion {
  const isElapsed = Math.random() > 0.5;
  if (isElapsed) {
    const startH = randInt(8, 15);
    const startM = pick([35, 40, 45, 50]);
    const durMins = pick([45, 55, 75, 85, 95, 105]);
    const startTotal = startH * 60 + startM;
    const endTotal = startTotal + durMins;
    const { choices, correctId } = makeNumericChoices(
      durMins,
      [10, -10, 15, -15, 20],
      { sv: 'min', en: 'min' }
    );
    return {
      id: `time-el-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Tidsberäkning', en: 'Time Calculation' },
      prompt: {
        sv: `Gruvtåget avgår kl ${fmtClock(startTotal)} och kommer fram kl ${fmtClock(endTotal)}. Hur många MINUTER tar resan?`,
        en: `The minecart leaves at ${fmtClock(startTotal)} and arrives at ${fmtClock(endTotal)}. How many MINUTES is the trip?`,
      },
      hint: {
        sv: `Hoppa först till hel timme (${60 - startM} min), räkna sedan resten fram till ${fmtClock(endTotal)}!`,
        en: `Jump to the next whole hour first (${60 - startM} min), then count the rest up to ${fmtClock(endTotal)}!`,
      },
      explanation: {
        sv: `Från ${fmtClock(startTotal)} till ${fmtClock(endTotal)} är exakt ${durMins} minuter!`,
        en: `From ${fmtClock(startTotal)} to ${fmtClock(endTotal)} is exactly ${durMins} minutes!`,
      },
      choices,
      correctId,
    };
  }

  const startH = randInt(9, 17);
  const startM = pick([25, 35, 40, 45, 50]);
  const addM = pick([25, 30, 35, 45, 50]);
  const startTotal = startH * 60 + startM;
  const endTotal = startTotal + addM;
  const ansStr = fmtClock(endTotal);
  const wrongs = [
    fmtClock(endTotal + 10),
    fmtClock(endTotal - 10),
    fmtClock(endTotal + 60),
  ];
  const all = shuffle([ansStr, ...wrongs]);
  return {
    id: `time-add-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Tidsberäkning', en: 'Time Calculation' },
    prompt: {
      sv: `Klockan är ${fmtClock(startTotal)}. Vad är klockan om ${addM} minuter?`,
      en: `It is ${fmtClock(startTotal)}. What time will it be in ${addM} minutes?`,
    },
    hint: {
      sv: `Lägg först till ${60 - startM} min för att nå hel timme (${fmtClock((startH + 1) * 60)}), lägg sedan till resten!`,
      en: `Add ${60 - startM} min first to reach the whole hour (${fmtClock((startH + 1) * 60)}), then add the rest!`,
    },
    explanation: {
      sv: `${fmtClock(startTotal)} + ${addM} min = ${ansStr}!`,
      en: `${fmtClock(startTotal)} + ${addM} min = ${ansStr}!`,
    },
    choices: all.map((t) => ({ id: `t-${t}`, label: { sv: t, en: t } })),
    correctId: `t-${ansStr}`,
  };
}

// --- LINE & PIE CHARTS ---
function genLineAndPieCharts(): GeneratedQuestion {
  const isPie = Math.random() > 0.5;
  if (isPie) {
    const total = pick([40, 60, 80, 100, 120]);
    const pct = pick([10, 25, 50]);
    const ans = Math.round((total * pct) / 100);
    const { choices, correctId } = makeNumericChoices(ans, [5, -5, 10, -10, 4]);
    return {
      id: `pie-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Cirkeldiagram', en: 'Pie Chart' },
      prompt: {
        sv: `Ett cirkeldiagram visar totalt ${total} föremål. En sektor motsvarar ${pct}%. Hur många föremål är det?`,
        en: `A pie chart shows ${total} items in total. One slice is ${pct}%. How many items is that?`,
      },
      hint: {
        sv:
          pct === 50
            ? `50% är hälften — dela ${total} med 2!`
            : pct === 25
            ? `25% är en fjärdedel — dela ${total} med 4!`
            : `10% är en tiondel — dela ${total} med 10!`,
        en:
          pct === 50
            ? `50% is half — divide ${total} by 2!`
            : pct === 25
            ? `25% is a quarter — divide ${total} by 4!`
            : `10% is a tenth — divide ${total} by 10!`,
      },
      explanation: {
        sv: `${pct}% av ${total} = ${ans}!`,
        en: `${pct}% of ${total} = ${ans}!`,
      },
      choices,
      correctId,
    };
  }

  // Line chart change across days
  const mon = randInt(6, 14);
  const tue = mon + randInt(3, 8);
  const wed = tue + randInt(4, 10);
  const thu = wed - randInt(2, 6);
  const diff = wed - mon;
  const { choices, correctId } = makeNumericChoices(diff, [2, -2, 4, -4, 6]);
  return {
    id: `line-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Linjediagram', en: 'Line Chart' },
    prompt: {
      sv: `Ett linjediagram visar smaragder per dag: Mån ${mon}, Tis ${tue}, Ons ${wed}, Tor ${thu}. Med hur mycket ökade antalet från Måndag till Onsdag?`,
      en: `A line chart shows emeralds per day: Mon ${mon}, Tue ${tue}, Wed ${wed}, Thu ${thu}. By how much did it increase from Monday to Wednesday?`,
    },
    hint: {
      sv: `Ta värdet på Onsdag (${wed}) minus värdet på Måndag (${mon})!`,
      en: `Subtract Monday’s value (${mon}) from Wednesday’s value (${wed})!`,
    },
    explanation: {
      sv: `${wed} − ${mon} = ${diff} smaragder i ökning!`,
      en: `${wed} − ${mon} = ${diff} emeralds increase!`,
    },
    choices,
    correctId,
  };
}

// --- MODE (TYPVÄRDE) ---
function genModeOnly(): GeneratedQuestion {
  const modeVal = randInt(3, 12);
  const others = [modeVal - 2, modeVal - 1, modeVal + 1, modeVal + 3].filter(
    (v) => v > 0
  );
  const list = shuffle([
    modeVal,
    modeVal,
    modeVal,
    others[0],
    others[1],
    others[2],
    others[0],
  ]);
  const { choices, correctId } = makeNumericChoices(modeVal, [
    1,
    -1,
    2,
    -2,
    3,
  ]);
  return {
    id: `mode-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Typvärde (Mode)', en: 'Mode (Typvärde)' },
    prompt: {
      sv: `Här är 7 poäng från ett minispel: [${list.join(', ')}]. Vad är TYPVÄRDET (det vanligaste talet)?`,
      en: `Here are 7 scores from a mini-game: [${list.join(', ')}]. What is the MODE (most frequent number)?`,
    },
    hint: {
      sv: `Räkna vilket tal som förekommer FLEST gånger i listan!`,
      en: `Count which number appears the MOST times in the list!`,
    },
    explanation: {
      sv: `Talet ${modeVal} förekommer 3 gånger — flest av alla — så typvärdet är ${modeVal}!`,
      en: `The number ${modeVal} appears 3 times — more than any other — so the mode is ${modeVal}!`,
    },
    choices,
    correctId,
  };
}

// --- LENGTH & WEIGHT UNITS (mm, cm, dm, m, km & g, hg, kg, ton) ---
function genLengthAndWeightUnits(): GeneratedQuestion {
  const kind = pick(['m-to-dm', 'dm-to-cm', 'kg-to-hg', 'hg-to-g', 'ton-to-kg'] as const);
  if (kind === 'm-to-dm') {
    const m = pick([1.5, 2.4, 3.5, 4.2, 6]);
    const ans = Math.round(m * 10);
    const { choices, correctId } = makeNumericChoices(ans, [10, -10, ans * 9, 5], { sv: 'dm', en: 'dm' });
    return {
      id: `len-mdm-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Längdenheter', en: 'Length Units' },
      prompt: {
        sv: `Hur många decimeter (dm) är ${fmtDecSv(m)} meter (m)?`,
        en: `How many decimeters (dm) is ${fmtDecEn(m)} meters (m)?`,
      },
      hint: { sv: '1 m = 10 dm!', en: '1 m = 10 dm!' },
      explanation: { sv: `${fmtDecSv(m)} m × 10 = ${ans} dm!`, en: `${fmtDecEn(m)} m × 10 = ${ans} dm!` },
      choices,
      correctId,
    };
  }
  if (kind === 'dm-to-cm') {
    const dm = randInt(3, 14);
    const ans = dm * 10;
    const { choices, correctId } = makeNumericChoices(ans, [10, -10, 50, -20], { sv: 'cm', en: 'cm' });
    return {
      id: `len-dcm-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Längdenheter', en: 'Length Units' },
      prompt: {
        sv: `Hur många centimeter (cm) är ${dm} decimeter (dm)?`,
        en: `How many centimeters (cm) is ${dm} decimeters (dm)?`,
      },
      hint: { sv: '1 dm = 10 cm!', en: '1 dm = 10 cm!' },
      explanation: { sv: `${dm} dm × 10 = ${ans} cm!`, en: `${dm} dm × 10 = ${ans} cm!` },
      choices,
      correctId,
    };
  }
  if (kind === 'kg-to-hg') {
    const kg = pick([1.5, 2.5, 3, 4.5, 7]);
    const ans = Math.round(kg * 10);
    const { choices, correctId } = makeNumericChoices(ans, [10, -10, 5, -5], { sv: 'hg', en: 'hg' });
    return {
      id: `wt-kghg-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Viktenheter', en: 'Weight Units' },
      prompt: {
        sv: `Hur många hektogram (hg) är ${fmtDecSv(kg)} kg?`,
        en: `How many hectograms (hg) is ${fmtDecEn(kg)} kg?`,
      },
      hint: { sv: '1 kg = 10 hg!', en: '1 kg = 10 hg!' },
      explanation: { sv: `${fmtDecSv(kg)} kg × 10 = ${ans} hg!`, en: `${fmtDecEn(kg)} kg × 10 = ${ans} hg!` },
      choices,
      correctId,
    };
  }
  if (kind === 'hg-to-g') {
    const hg = randInt(2, 9);
    const ans = hg * 100;
    const { choices, correctId } = makeNumericChoices(ans, [100, -100, 50, 200], { sv: 'g', en: 'g' });
    return {
      id: `wt-hgg-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Viktenheter', en: 'Weight Units' },
      prompt: {
        sv: `Hur många gram (g) är ${hg} hektogram (hg)?`,
        en: `How many grams (g) is ${hg} hectograms (hg)?`,
      },
      hint: { sv: '1 hg = 100 g!', en: '1 hg = 100 g!' },
      explanation: { sv: `${hg} hg × 100 = ${ans} g!`, en: `${hg} hg × 100 = ${ans} g!` },
      choices,
      correctId,
    };
  }
  const ton = pick([1.5, 2, 2.5, 3.5, 4]);
  const ans = Math.round(ton * 1000);
  const { choices, correctId } = makeNumericChoices(ans, [500, -500, 1000, 200], { sv: 'kg', en: 'kg' });
  return {
    id: `wt-tkg-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Viktenheter', en: 'Weight Units' },
    prompt: {
      sv: `En stenlast väger ${fmtDecSv(ton)} ton. Hur många kilogram (kg) är det?`,
      en: `A stone cart weighs ${fmtDecEn(ton)} metric tons. How many kilograms (kg) is that?`,
    },
    hint: { sv: '1 ton = 1000 kg!', en: '1 metric ton = 1000 kg!' },
    explanation: { sv: `${fmtDecSv(ton)} ton × 1000 = ${ans} kg!`, en: `${fmtDecEn(ton)} ton × 1000 = ${ans} kg!` },
    choices,
    correctId,
  };
}

// --- MODERN CODING: FIND THE BUG / PRECISE SPEC / DOES CODE MATCH TASK? ---
function genCodeReviewOrBug(): GeneratedQuestion {
  const mode = pick(['off-by-one', 'edge-case', 'vague-spec'] as const);

  if (mode === 'off-by-one') {
    const target = randInt(4, 8);
    const choices = shuffle([
      {
        id: 'fix-le',
        label: {
          sv: `Ändra i < ${target} till i <= ${target}`,
          en: `Change i < ${target} to i <= ${target}`,
        },
      },
      {
        id: 'wrong-1',
        label: {
          sv: `Ändra i = 1 till i = 2`,
          en: `Change i = 1 to i = 2`,
        },
      },
      {
        id: 'wrong-2',
        label: {
          sv: `Ta bort i++ ur loopen`,
          en: `Remove i++ from the loop`,
        },
      },
      {
        id: 'wrong-3',
        label: {
          sv: `Koden bygger redan ${target} block`,
          en: `The code already builds ${target} blocks`,
        },
      },
    ]);
    return {
      id: `bug-obo-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Hitta buggen', en: 'Find the Bug' },
      prompt: {
        sv: `Uppgift: placera ${target} facklor. Koden kör: for (i = 1; i < ${target}; i++) placeTorch(); — men bara ${target - 1} facklor sätts ut! Hur fixar du buggen?`,
        en: `Task: place ${target} torches. Code runs: for (i = 1; i < ${target}; i++) placeTorch(); — but only ${target - 1} torches are placed! How do you fix the bug?`,
      },
      hint: {
        sv: `När i når ${target} blir i < ${target} falskt. Använd <= istället för <!`,
        en: `When i reaches ${target}, i < ${target} is false. Use <= instead of <!`,
      },
      explanation: {
        sv: `Med i <= ${target} körs loopen för 1, 2, ..., ${target} — exakt ${target} gånger!`,
        en: `With i <= ${target}, the loop runs for 1, 2, ..., ${target} — exactly ${target} times!`,
      },
      choices,
      correctId: 'fix-le',
    };
  }

  if (mode === 'edge-case') {
    const limit = pick([10, 15, 20, 50]);
    const choices = shuffle([
      {
        id: 'fails-exact',
        label: {
          sv: `Nej — den missar när poängen är exakt ${limit} (borde vara >= ${limit})`,
          en: `No — it fails when score is exactly ${limit} (should be >= ${limit})`,
        },
      },
      {
        id: 'works',
        label: {
          sv: `Ja, den stämmer för alla poäng`,
          en: `Yes, it matches for every score`,
        },
      },
      {
        id: 'fails-high',
        label: {
          sv: `Nej — den missar poäng över ${limit + 10}`,
          en: `No — it fails for scores above ${limit + 10}`,
        },
      },
      {
        id: 'fails-zero',
        label: {
          sv: `Nej — den ger pris till 0 poäng`,
          en: `No — it gives a prize at 0 points`,
        },
      },
    ]);
    return {
      id: `review-edge-${Date.now()}-${Math.random()}`,
      category: 'new-topic',
      topicTag: { sv: 'Kodgranskning', en: 'Code Review' },
      prompt: {
        sv: `Uppgift: "Öppna porten om spelaren har ${limit} ELLER FLER poäng." Koden säger: if (points > ${limit}) openGate(); — gör koden vad uppgiften säger?`,
        en: `Task: "Open the gate if the player has ${limit} OR MORE points." The code says: if (points > ${limit}) openGate(); — does it match the task?`,
      },
      hint: {
        sv: `Testa gränsfallet: vad händer om points = ${limit}?`,
        en: `Test the edge case: what happens when points = ${limit}?`,
      },
      explanation: {
        sv: `Vid exakt ${limit} poäng är ${limit} > ${limit} falskt! Rätt kod är points >= ${limit}.`,
        en: `At exactly ${limit} points, ${limit} > ${limit} is false! The right condition is points >= ${limit}.`,
      },
      choices,
      correctId: 'fails-exact',
    };
  }

  // vague-spec
  const choices = shuffle([
    {
      id: 'precise',
      label: {
        sv: 'Placera 1 fackla var 4:e block längs norra väggen, 2 block över golvet.',
        en: 'Place 1 torch every 4 blocks along the north wall, 2 blocks above the floor.',
      },
    },
    {
      id: 'vague-a',
      label: {
        sv: 'Sätt facklor så att det blir lagom ljust.',
        en: 'Put torches so it looks bright enough.',
      },
    },
    {
      id: 'vague-b',
      label: {
        sv: 'Placera några facklor nära väggen snabbt.',
        en: 'Place a few torches near the wall quickly.',
      },
    },
    {
      id: 'vague-c',
      label: {
        sv: 'Gör rummet fint med ljus.',
        en: 'Make the room nice with lights.',
      },
    },
  ]);
  return {
    id: `spec-${Date.now()}-${Math.random()}`,
    category: 'new-topic',
    topicTag: { sv: 'Exakt instruktion', en: 'Precise Spec' },
    prompt: {
      sv: `Du sa "gör rummet ljust" och boten satte 40 facklor mitt på golvet! Vilken instruktion beskriver uppgiften EXAKT?`,
      en: `You told the bot "make the room bright" and it put 40 torches in the middle of the floor! Which instruction describes the task PRECISELY?`,
    },
    hint: {
      sv: 'En exakt specifikation anger antal, avstånd, vilken vägg och exakt höjd!',
      en: 'A precise spec names exact count, spacing, which wall, and exact height!',
    },
    explanation: {
      sv: 'Tydliga mått (var 4:e block, norra väggen, 2 block upp) gör att boten inte behöver gissa!',
      en: 'Exact numbers (every 4 blocks, north wall, 2 blocks high) leave zero room for the bot to guess wrong!',
    },
    choices,
    correctId: 'precise',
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
    () => genDecimalArithmetic(),
    () => genEstimation(),
    () => genWrittenMethods(),
    () => genTimeCalculation(),
    () => genLineAndPieCharts(),
    () => genModeOnly(),
    () => genLengthAndWeightUnits(),
    () => genCodeReviewOrBug(),
  ]);

  return [
    ...corePool.slice(0, 5).map((fn) => fn()),
    ...newTopicPool.slice(0, 2).map((fn) => fn()),
    genBossWordProblem(level),
  ];
}
