export type LearningLevel = 'beginner' | 'intermediate' | 'advanced';

export type ZeroComponentVisualKey =
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'switch'
  | 'fuse'
  | 'diode'
  | 'led'
  | 'transistor'
  | 'transformer'
  | 'dc-motor'
  | 'breadboard'
  | 'multimeter';

export interface ZeroComponentGuide {
  id: string;
  name: string;
  category: 'Electrical Component' | 'Electronic Component' | 'Machine & Lab Tool';
  visualKey: ZeroComponentVisualKey;
  oneLineSummary: string;
  howItWorks: string;
  whereItWorks: string[];
  firstYearUse: string;
  safetyTip: string;
}

export interface ZeroPracticeQuestion {
  question: string;
  hint: string;
  answer: string;
}

export interface ZeroQuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TechnicalTerm {
  term: string;
  meaning: string;
}

export interface ZeroModule {
  id: string;
  number: number;
  title: string;
  tagline: string;
  estimatedMinutes: number;
  demoKey:
    | 'intro-eee'
    | 'fundamentals'
    | 'v-i-r'
    | 'ac-dc'
    | 'electrical-components'
    | 'electronic-components'
    | 'circuit-fundamentals'
    | 'series-parallel'
    | 'ohms-law'
    | 'measurements'
    | 'instruments'
    | 'machines';
  simpleDefinition: string;
  easyEnglish: string;
  realLifeExample: string;
  howItWorks: string;
  practicalApplication: string;
  conceptBeforeFormula: {
    conceptFirst: string;
    formula?: string;
    symbolMeanings?: string[];
  };
  levels: {
    beginner: {
      heading: string;
      explanation: string;
      keyPoints: string[];
    };
    intermediate: {
      heading: string;
      explanation: string;
      workedExample: string;
      circuitTip: string;
    };
    advanced: {
      heading: string;
      explanation: string;
      engineeringInsights: string[];
      designCaution: string;
    };
  };
  termsExplained: TechnicalTerm[];
  componentIds: string[];
  practiceQuestions: [ZeroPracticeQuestion, ZeroPracticeQuestion, ZeroPracticeQuestion];
  quiz: [ZeroQuizQuestion, ZeroQuizQuestion, ZeroQuizQuestion];
}

export const FIRST_YEAR_COMPONENTS_GUIDE: ZeroComponentGuide[] = [
  {
    id: 'comp-resistor',
    name: 'Resistor',
    category: 'Electrical Component',
    visualKey: 'resistor',
    oneLineSummary: 'Slows down and limits the flow of electric current in a circuit.',
    howItWorks:
      'Inside the tan ceramic body is a thin resistive film or carbon track. Just like a narrow speed-breaker or partially closed water valve, it squeezes the flow of electrons so delicate parts do not get too much current.',
    whereItWorks: [
      'Inside phone chargers to drop voltage safely for indicator lights',
      'In TV remotes and keyboards to set safe signal currents',
      'In electric heaters (high-power wire resistors) to turn electricity into heat',
    ],
    firstYearUse:
      'You will use resistors in almost every 1st-year breadboard lab: protecting LEDs from burning out, verifying Ohm’s Law, and building voltage dividers.',
    safetyTip: 'Check the color bands (or measure with a multimeter) and never touch a hot resistor carrying heavy current.',
  },
  {
    id: 'comp-capacitor',
    name: 'Capacitor',
    category: 'Electrical Component',
    visualKey: 'capacitor',
    oneLineSummary: 'Stores electrical energy for a short time like a tiny rechargeable bucket.',
    howItWorks:
      'It has two metal plates separated by a thin insulating material. When connected to a battery, opposite charges build up on each plate. When the supply dips or disconnects, it releases that stored charge smoothly.',
    whereItWorks: [
      'Ceiling fan starter boxes (gives the motor a starting push)',
      'Camera flashes (releases a big burst of energy in a split second)',
      'Phone charger adapters (smooths bumpy rectified DC into steady power)',
    ],
    firstYearUse:
      'Used in 1st-year rectifier filter labs to remove ripple and in RC timer experiments where an LED slowly fades out.',
    safetyTip: 'Cylindrical electrolytic capacitors have + and − legs! Always match the white minus stripe to negative, or they can pop.',
  },
  {
    id: 'comp-inductor',
    name: 'Inductor (Copper Coil)',
    category: 'Electrical Component',
    visualKey: 'inductor',
    oneLineSummary: 'A coil of insulated copper wire that stores energy in a magnetic field.',
    howItWorks:
      'Whenever electric current passes through coiled wire, it creates a magnetic field around it. If the current suddenly tries to stop or jump, the magnetic field pushes back to keep current steady.',
    whereItWorks: [
      'Tube-light chokes and power supply filters',
      'Wireless phone charging pads (transfers energy magnetically)',
      'Speakers, electric bells, and induction cooktops',
    ],
    firstYearUse:
      'Helps 1st-year students see how magnetism and electricity are two sides of the same coin, and appears inside transformers and motors.',
    safetyTip: 'Never disconnect a large energized coil suddenly with bare hands—it creates a brief high-voltage spark.',
  },
  {
    id: 'comp-switch',
    name: 'Toggle / Knife Switch',
    category: 'Electrical Component',
    visualKey: 'switch',
    oneLineSummary: 'A mechanical gate that safely connects (ON) or breaks (OFF) a circuit path.',
    howItWorks:
      'Inside the switch, a movable brass lever either touches the stationary metal contact (closed bridge, electrons flow) or lifts away into air (open gap, flow stops instantly).',
    whereItWorks: [
      'Every room light and ceiling fan switchboard on your wall',
      'Doorbell push-buttons and power strip rocker switches',
      'Emergency stop buttons in college workshops',
    ],
    firstYearUse:
      'Used in Basic Electrical lab boards to turn circuits ON/OFF safely while taking readings without unplugging live wires.',
    safetyTip: 'Always keep switches OFF while wiring your breadboard or lab bench; switch ON only after checking connections.',
  },
  {
    id: 'comp-fuse',
    name: 'Glass Cartridge Fuse',
    category: 'Electrical Component',
    visualKey: 'fuse',
    oneLineSummary: 'A sacrificial safety wire that melts and breaks the circuit if current gets dangerously high.',
    howItWorks:
      'A very thin alloy wire sits inside a glass tube. Normal current passes easily. If a short circuit draws huge current, the thin wire heats up and melts in milliseconds, cutting power before wires catch fire.',
    whereItWorks: [
      'Car fuse boxes protecting headlights and music systems',
      '3-pin appliance plugs, inverters, and multimeter inputs',
      'Extension boards and home distribution boxes (alongside MCBs)',
    ],
    firstYearUse:
      'Explained in electrical safety labs and protects your multimeter’s ammeter port if a student accidentally wires it across a battery.',
    safetyTip: 'Never replace a blown fuse with thick copper wire—that defeats the safety shield and risks equipment damage.',
  },
  {
    id: 'comp-diode',
    name: 'PN Junction Diode (1N4007)',
    category: 'Electronic Component',
    visualKey: 'diode',
    oneLineSummary: 'A one-way street valve that lets electric current flow in only one direction.',
    howItWorks:
      'Made by joining P-type and N-type silicon inside a tiny black package. When + is connected to the Anode and − to the Cathode (silver ring), current flows easily after ~0.7 V. Flip it around, and it blocks current.',
    whereItWorks: [
      'Phone chargers and laptop adapters (turns wall AC into one-way DC)',
      'Solar panels (stops battery power from flowing backward at night)',
      'Battery-operated toys (protects circuits if batteries are inserted backward)',
    ],
    firstYearUse:
      'Core component in 1st-year Basic Electronics lab for V-I characteristic curves and half-wave / full-wave rectifier circuits.',
    safetyTip: 'Look for the silver stripe—that end is the Cathode (−). Backwards connection blocks current.',
  },
  {
    id: 'comp-led',
    name: 'LED (Light Emitting Diode)',
    category: 'Electronic Component',
    visualKey: 'led',
    oneLineSummary: 'A special one-way diode that glows brightly with colored light when current flows through it.',
    howItWorks:
      'Just like a regular diode, current flows only from the longer positive leg (Anode) to the shorter flat-side leg (Cathode). As electrons cross the tiny semiconductor chip inside the dome, they release energy as photons of light.',
    whereItWorks: [
      'LED bulbs and street lights',
      'Power-ON indicator dots on laptops, routers, and chargers',
      'Traffic signals, car tail-lights, and digital scoreboards',
    ],
    firstYearUse:
      'Every beginner’s favorite indicator! You will light LEDs on a breadboard using a 9 V battery and a 330 Ω or 470 Ω protective resistor.',
    safetyTip: 'Never connect an LED directly to a 9 V battery without a resistor—it will flash once and burn out permanently!',
  },
  {
    id: 'comp-transistor',
    name: 'NPN Transistor (BC547)',
    category: 'Electronic Component',
    visualKey: 'transistor',
    oneLineSummary: 'A tiny electronic switch and amplifier where a tiny finger-touch signal controls a larger current.',
    howItWorks:
      'It has three legs: Base (B), Collector (C), and Emitter (E). Think of the Base as a lightweight faucet handle. Sending a tiny trickle of current into the Base opens the main valve, letting a much bigger current flow from Collector to Emitter.',
    whereItWorks: [
      'Audio speakers and microphones (amplifying weak voice signals)',
      'Automatic street lights (turning lamps ON when a light sensor signals the Base)',
      'Inside computer processors (billions of tiny transistors acting as 1/0 switches)',
    ],
    firstYearUse:
      'Used in 1st-year electronics labs and beginner mini-projects like touch switches, dark-activated LED lamps, and water-level alarms.',
    safetyTip: 'Check the flat face of the D-shaped package to identify Collector, Base, and Emitter pins before powering ON.',
  },
  {
    id: 'comp-transformer',
    name: 'Step-Down Transformer',
    category: 'Machine & Lab Tool',
    visualKey: 'transformer',
    oneLineSummary: 'Changes high AC voltage into safer lower AC voltage (or vice versa) using magnetism—with no moving parts.',
    howItWorks:
      'Two separate copper coils (Primary and Secondary) wrap around one laminated iron core. Changing AC current in the first coil creates changing magnetism in the iron, which induces a scaled voltage in the second coil.',
    whereItWorks: [
      'Pole-mounted neighborhood transformers stepping 11,000 V down to 230 V',
      'Inside microwave ovens, stabilizers, and benchtop power supplies',
      'Older heavy mobile/laptop AC power bricks (stepping 230 V down to 12 V AC)',
    ],
    firstYearUse:
      'Powers your 12-0-12 V rectifier kits in Basic Electrical and Electronics labs so you safely work with low AC voltages.',
    safetyTip: 'Never touch the 230 V primary input terminals when plugged into mains—only handle the low-voltage secondary side.',
  },
  {
    id: 'comp-dc-motor',
    name: 'DC Motor',
    category: 'Machine & Lab Tool',
    visualKey: 'dc-motor',
    oneLineSummary: 'Turns DC battery electricity into spinning mechanical motion.',
    howItWorks:
      'Current enters a copper coil (armature) sitting between permanent North and South magnets. The magnetic push forces the coil to spin, while a copper ring (commutator) flips current direction every half-turn so rotation continues smoothly.',
    whereItWorks: [
      'Cordless drills, toy cars, and hair dryers',
      'Car power windows, windshield wipers, and cooling fans',
      'Robotic rover wheels in college tech fests',
    ],
    firstYearUse:
      'Demonstrates electromagnetism in 1st-year engineering workshops and drives beginner robotics mini-projects.',
    safetyTip: 'Keep fingers and loose wires away from the spinning shaft and avoid jamming the rotor (stalling draws high current).',
  },
  {
    id: 'comp-breadboard',
    name: 'Solderless Breadboard',
    category: 'Machine & Lab Tool',
    visualKey: 'breadboard',
    oneLineSummary: 'A reusable plastic plug-in board with hidden copper clips that lets you build circuits without soldering.',
    howItWorks:
      'Beneath the grid of pin holes are springy metal strips. Outer long rails run horizontally (+ and − power), while inner 5-hole groups connect vertically across the center gap so component legs touch cleanly.',
    whereItWorks: [
      'Every university electronics prototyping workbench worldwide',
      'Testing new Arduino and sensor ideas before designing a green PCB',
    ],
    firstYearUse:
      'Your #1 everyday workspace in 1st-year labs for building resistor networks, LED testers, diode circuits, and transistor switches.',
    safetyTip: 'Never jam thick power cords into breadboard holes, and keep the center trench clear for chips.',
  },
  {
    id: 'comp-multimeter',
    name: 'Digital Multimeter (DMM)',
    category: 'Machine & Lab Tool',
    visualKey: 'multimeter',
    oneLineSummary: 'A pocket diagnostic tool that measures Voltage, Current, Resistance, and wire breaks (Continuity).',
    howItWorks:
      'Turn the central dial to choose what to measure. An internal chip samples the electrical signal on the red and black probes and displays exact numbers on the LCD screen.',
    whereItWorks: [
      'Checking if a AA battery or car battery is still healthy',
      'Electricians troubleshooting house sockets and broken extension cords',
      'Engineers testing every resistor and solder joint on circuit boards',
    ],
    firstYearUse:
      'Used in nearly every lab experiment to read voltage drops, check resistor values, and verify diode direction.',
    safetyTip: 'Move the red probe back from the "10A" socket to "VΩmA" before measuring voltage, or you will short-circuit the battery!',
  },
];

export const LEARN_FROM_ZERO_MODULES: ZeroModule[] = [
  {
    id: 'zero-1-intro-eee',
    number: 1,
    title: 'Introduction to Electrical Engineering',
    tagline: 'See how electricity is made, carried to your socket, and turned into light, heat, and computing.',
    estimatedMinutes: 8,
    demoKey: 'intro-eee',
    simpleDefinition:
      'Electrical Engineering is the science of creating, delivering, and safely controlling electrical energy to do useful work—from lighting a room to powering an electric car.',
    easyEnglish:
      'Imagine waking up today: your alarm rang on a charged phone, a ceiling fan spun above you, and your kettle boiled water. Electrical Engineering is behind all of it. In B.Tech EEE, you learn two connected worlds: heavy power (generating and moving lots of energy for homes, trains, and factories) and smart electronics (using tiny signals inside chips, sensors, and chargers to control things accurately).',
    realLifeExample:
      'Every time you plug in a phone charger, two branches of EEE work together: huge power engineering brings 230 V electricity from a distant power plant to your wall socket, and tiny electronics inside the charger adapter shrink it safely to 5 V for your phone battery.',
    howItWorks:
      'Power stations spin giant generators to push electrical energy onto high-voltage transmission lines. Local transformers lower that voltage for neighborhoods and colleges. Inside buildings, switches, fuses, motors, and electronic circuit boards turn that energy into motion, light, cooling, or information.',
    practicalApplication:
      'Powering smart campuses, designing electric vehicle battery chargers, building home solar rooftop inverters, and automating factory assembly lines.',
    conceptBeforeFormula: {
      conceptFirst:
        'Before memorizing any equation, remember one golden rule: electrical energy is never created from nothing—it simply changes form (coal/sunlight/water → electricity → light, motion, or sound).',
      formula: 'Electrical Energy = Power × Time',
      symbolMeanings: [
        'Power (Watts) = how fast a device uses energy right now',
        'Time (Hours) = how long you leave it switched ON',
        'Energy (kWh / Units) = what appears on your monthly electricity bill',
      ],
    },
    levels: {
      beginner: {
        heading: 'Starting From Zero: What Will You Actually Do in EEE?',
        explanation:
          'You do not need to be a physics genius to start! First-year EEE teaches you how electricity behaves like water in pipes, how to read small parts on a board, and how to measure circuits safely with meters.',
        keyPoints: [
          'Electrical side deals with big energy: lights, fans, transformers, motors, and power lines.',
          'Electronics side deals with smart control: diodes, LEDs, transistors, sensors, and chargers.',
          'In 1st year, you master safe wiring, meters, basic parts, and simple DC/AC circuits.',
        ],
      },
      intermediate: {
        heading: 'Energy Flow & Simple Power-to-Bill Calculation',
        explanation:
          'As you progress, engineers track exact wattage and energy loss at every step from socket to load.',
        workedExample:
          'Example: Suppose a hostel room uses a 60 W ceiling fan for 10 hours and a 10 W LED bulb for 5 hours. Fan energy = 60 × 10 = 600 Wh. Bulb energy = 10 × 5 = 50 Wh. Total = 650 Wh = 0.65 kWh (0.65 electricity units).',
        circuitTip: 'Always check a device’s label (Volts and Watts) before plugging it into an adapter or inverter.',
      },
      advanced: {
        heading: 'The 4 Pillars of Modern B.Tech EEE Systems',
        explanation:
          'At system scale, Electrical & Electronics Engineering unifies Power Systems, Electrical Machines, Power Electronics, and Control/Embedded Systems.',
        engineeringInsights: [
          'Generation & Grid: High-voltage transmission cuts I²R cable losses before local distribution.',
          'Conversion Efficiency: Modern switched-mode adapters achieve >90% efficiency compared to <50% in older linear supplies.',
          'Grid Integration: Solar rooftops and EV chargers require bidirectional power electronics and real-time protection.',
        ],
        designCaution: 'Never treat mains voltage (230 V AC) casually—1st-year experiments stick to safe 5 V–24 V low-voltage benches.',
      },
    },
    termsExplained: [
      { term: 'Power Grid', meaning: 'The connected highway of power plants, poles, transformers, and cables that delivers electricity to buildings.' },
      { term: 'Load', meaning: 'Any device (bulb, fan, laptop charger, motor) that takes electrical energy and uses it.' },
      { term: 'Watt (W)', meaning: 'The unit showing how fast a device consumes or delivers energy.' },
      { term: 'Short Circuit', meaning: 'An accidental shortcut where electricity skips the load and rushes directly back, causing dangerous heat.' },
    ],
    componentIds: ['comp-switch', 'comp-fuse', 'comp-transformer'],
    practiceQuestions: [
      {
        question: 'Name two everyday objects in your bedroom that use electrical power vs. smart electronics.',
        hint: 'Think about something that spins/heats directly vs. something with a microchip or charger.',
        answer: 'Ceiling fan or iron (electrical power) and smartphone charger, laptop, or TV remote (smart electronics).',
      },
      {
        question: 'Why does electricity travel from power plants to your city at very high voltage before stepping down near your house?',
        hint: 'High voltage lets the same power travel with much less current, reducing cable heating.',
        answer: 'Higher voltage means lower current for the same power, which dramatically reduces wasted heat in long cables.',
      },
      {
        question: 'If a 100 W study lamp stays ON for 10 hours, how many units (kWh) of electricity did it use?',
        hint: 'Multiply Watts × Hours, then divide by 1,000 to get kilowatt-hours (kWh).',
        answer: '100 W × 10 h = 1,000 Wh = 1 kWh (1 unit on the electricity bill).',
      },
    ],
    quiz: [
      {
        id: 'z1-q1',
        question: 'What is the main difference between heavy electrical devices and electronic circuits?',
        options: [
          'Electrical handles big energy & machines; electronics controls tiny signals & chips',
          'Electrical only works in batteries; electronics only works in power plants',
          'Electronics cannot use resistors or wires',
          'There is no difference—every motor is a microchip',
        ],
        correctIndex: 0,
        explanation: 'Electrical engineering focuses on power generation, machines, and delivery, while electronics focuses on controlling low-power signals using diodes, transistors, and ICs.',
      },
      {
        id: 'z1-q2',
        question: 'What does a household electricity "Unit" (1 kWh) measure?',
        options: ['The speed of electrons', 'Total electrical energy used over time', 'Only battery voltage', 'Wire thickness'],
        correctIndex: 1,
        explanation: '1 Unit = 1 kilowatt-hour (1,000 Watts running for 1 hour), which measures total energy consumed.',
      },
      {
        id: 'z1-q3',
        question: 'Why do 1st-year engineering students practice on 5 V–12 V DC benches before touching 230 V equipment?',
        options: [
          'Low voltages do not give dangerous electric shocks while letting you learn real circuit rules',
          '230 V does not follow Ohm’s law',
          '5 V circuits use wireless electricity',
          'Meters only work below 15 V',
        ],
        correctIndex: 0,
        explanation: 'Low-voltage DC benches follow the exact same physics safely, protecting beginners from mains-voltage hazards.',
      },
    ],
  },

  {
    id: 'zero-2-fundamentals',
    number: 2,
    title: 'Electrical Fundamentals',
    tagline: 'Meet atoms, electrons, electric charge, and why copper conducts while plastic protects your fingers.',
    estimatedMinutes: 8,
    demoKey: 'fundamentals',
    simpleDefinition:
      'Electricity is the movement or buildup of tiny invisible particles called electrons that carry negative electric charge.',
    easyEnglish:
      'Everything around you—copper wires, plastic pens, even your desk—is made of tiny atoms. In the middle of an atom sit protons (+ charge), and buzzing around the outside are electrons (− charge). In metals like copper, the outermost electrons are loosely held and love to hop from atom to atom like passing buckets in a fire brigade. That hopping movement of electrons is electricity!',
    realLifeExample:
      'Look at any charger cable: shiny copper sits inside to let electrons hop freely from wall to phone, while flexible rubber/PVC wraps the outside so electrons cannot leak into your hand.',
    howItWorks:
      'When a battery pushes from behind, free electrons inside a copper wire drift steadily from atom to atom. Materials with millions of free electrons (copper, aluminum, silver) are Conductors. Materials holding their electrons tightly (rubber, glass, dry wood) are Insulators. Silicon sits in between—a Semiconductor whose conductivity we can switch ON and OFF.',
    practicalApplication:
      'Selecting copper wires for low heat loss, choosing rubber gloves for electrical safety, and crafting silicon microchips inside phones.',
    conceptBeforeFormula: {
      conceptFirst:
        'First picture charge as "crowds of electrons." Because one single electron has an impossibly tiny charge, engineers bundle roughly 6.24 billion billion electrons together and call that bundle 1 Coulomb of charge.',
      formula: 'Q = n × e',
      symbolMeanings: [
        'Q = Total Electric Charge (measured in Coulombs, C)',
        'n = Number of electrons moving',
        'e = Tiny charge of 1 electron (1.6 × 10⁻¹⁹ C)',
      ],
    },
    levels: {
      beginner: {
        heading: 'Zero-Knowledge Picture: Free vs. Locked Electrons',
        explanation:
          'Think of a crowded hallway. In copper (Conductor), students are free to walk when a bell rings. In plastic (Insulator), everyone is glued to their chairs—even if you push, nobody moves.',
        keyPoints: [
          'Opposite charges attract (+ pulls −); like charges repel.',
          'Conductors (copper, aluminum) carry electricity easily.',
          'Insulators (plastic, ceramic, dry air) block electricity to keep us safe.',
        ],
      },
      intermediate: {
        heading: 'Charge Bundles & Material Conductivity',
        explanation:
          'Current strength depends directly on how many Coulombs of charge pass a spot in a wire each second.',
        workedExample:
          'Example: If 6 Coulombs of electric charge flow past a point in a copper wire in 2 seconds, the flow rate is 6 C ÷ 2 s = 3 Coulombs per second (which equals 3 Amperes!).',
        circuitTip: 'Even though copper is great, aluminum is often used in overhead street poles because it is much lighter and cheaper.',
      },
      advanced: {
        heading: 'Electron Drift Velocity vs. Signal Propagation & Band Theory',
        explanation:
          'While an electrical signal travels down a cable near the speed of light (~2×10⁸ m/s) as an electric field wave, individual electrons drift slowly at fractions of a millimeter per second.',
        engineeringInsights: [
          'Energy Band Gap: Metals have overlapping valence/conduction bands; insulators have wide (>4 eV) band gaps; silicon has ~1.1 eV.',
          'Doping: Adding phosphorus or boron impurities tunes silicon into N-type or P-type semiconductors.',
          'Thermal Coefficient: Metals increase resistance as they warm up due to lattice vibrations scattering electrons.',
        ],
        designCaution: 'Insulation breaks down if voltage exceeds its dielectric strength (e.g., dry air arcs at ~3 kV/mm).',
      },
    },
    termsExplained: [
      { term: 'Electron', meaning: 'A tiny negatively charged particle orbiting an atom that moves to form electric current.' },
      { term: 'Electric Charge (Q)', meaning: 'A basic property of matter (+ or −), measured in Coulombs (C).' },
      { term: 'Conductor', meaning: 'A material like copper or aluminum that lets electrons move through it easily.' },
      { term: 'Insulator', meaning: 'A material like rubber or glass that blocks electron flow and protects you from shock.' },
      { term: 'Semiconductor', meaning: 'A smart material like silicon that acts sometimes like a conductor and sometimes like an insulator.' },
    ],
    componentIds: ['comp-resistor', 'comp-diode', 'comp-fuse'],
    practiceQuestions: [
      {
        question: 'Why are electrical screwdrivers made with a metal tip and a thick plastic handle?',
        hint: 'Think about which part touches the circuit and which part touches your hand.',
        answer: 'The metal tip conducts/turns screws solidly while the plastic handle acts as an insulator to protect your hand from shock.',
      },
      {
        question: 'Which material sits between conductors and insulators and makes computer chips possible?',
        hint: 'Silicon is the most famous example.',
        answer: 'A Semiconductor (such as silicon), because engineers can precisely control when it conducts.',
      },
      {
        question: 'If 10 Coulombs of charge pass through a wire in 5 seconds, how many Coulombs pass each second?',
        hint: 'Divide total charge by time.',
        answer: '10 ÷ 5 = 2 Coulombs per second (2 Amperes).',
      },
    ],
    quiz: [
      {
        id: 'z2-q1',
        question: 'Why is copper used inside almost all house and lab wires?',
        options: [
          'Copper has many loosely bound free electrons that move easily',
          'Copper is an insulator that stops electricity',
          'Copper creates its own battery voltage',
          'Plastic cannot carry color signals',
        ],
        correctIndex: 0,
        explanation: 'Metals like copper have abundant free electrons, making them excellent conductors with very low resistance.',
      },
      {
        id: 'z2-q2',
        question: 'Which material is the best insulator among the choices below?',
        options: ['Silver', 'Copper', 'PVC Plastic', 'Tap Water'],
        correctIndex: 2,
        explanation: 'PVC plastic tightly holds its electrons and safely coats copper wires so you don’t get shocked.',
      },
      {
        id: 'z2-q3',
        question: 'What is the unit of electric charge?',
        options: ['Watt', 'Coulomb', 'Ohm', 'Hertz'],
        correctIndex: 1,
        explanation: 'Electric charge Q is measured in Coulombs (C).',
      },
    ],
  },

  {
    id: 'zero-3-vir',
    number: 3,
    title: 'Voltage, Current and Resistance',
    tagline: 'Master the big three electrical ideas using a simple water-tank and pipe analogy.',
    estimatedMinutes: 10,
    demoKey: 'v-i-r',
    simpleDefinition:
      'Voltage is the electrical push, Current is the flow of electricity, and Resistance is whatever slows that flow down.',
    easyEnglish:
      'Picture an overhead water tank on your hostel roof connected by a pipe to a tap downstairs. How high the tank sits creates water PRESSURE—that is Voltage (measured in Volts, V). The actual stream of water pouring out of the pipe is FLOW—that is Current (measured in Amperes, A). If you squeeze the pipe narrower or put pebbles inside, it gets harder for water to flow—that opposition is Resistance (measured in Ohms, Ω).',
    realLifeExample:
      'A small 1.5 V AA battery has low push (like a short water bottle). A 12 V car battery pushes much harder (like a tall rooftop tank). A thin filament inside an old bulb resists that push so much that it glows white-hot and lights up your room!',
    howItWorks:
      'A battery creates an electrical pressure difference (Voltage) between its + and − terminals. Once you connect a closed path, that pressure pushes electrons around the loop (Current). Every wire and part in the path offers some Opposition (Resistance), which limits how big the current can get.',
    practicalApplication:
      'Choosing a 5 V vs. 12 V power adapter, picking resistor values so an LED glows brightly without burning, and sizing thick copper wires for high-current electric heaters.',
    conceptBeforeFormula: {
      conceptFirst:
        'Remember how the three work as a team: More push (Voltage) makes more flow (Current). More squeezing (Resistance) makes less flow (Current). Voltage and Current are not the same thing—Voltage pushes, Current moves!',
      formula: 'Current = Voltage ÷ Resistance   |   Power = Voltage × Current',
      symbolMeanings: [
        'V = Voltage (Volts, V) — electrical push',
        'I = Current (Amperes, A) — charge flowing per second',
        'R = Resistance (Ohms, Ω) — opposition to flow',
      ],
    },
    levels: {
      beginner: {
        heading: 'Never Confuse Volts and Amps Again',
        explanation:
          'Even if a 9 V battery is sitting on your table unplugged, it STILL has 9 Volts of push waiting inside—just like a full water tank with the tap closed has pressure, even though zero water (0 Amps of current) is flowing!',
        keyPoints: [
          'Voltage (V) exists between two points—even when a circuit is OFF.',
          'Current (I) ONLY flows when there is a complete closed path.',
          'Resistance (R) protects delicate LEDs and electronics from too much current.',
        ],
      },
      intermediate: {
        heading: 'Comparing Voltage, Current, and Heat Dissipation',
        explanation:
          'Higher resistance reduces current, while higher current through a resistance turns electrical energy into heat.',
        workedExample:
          'Example: Connect a 12 V battery to a 6 Ω heater coil. Current I = 12 V ÷ 6 Ω = 2 A. Power turned into heat P = 12 V × 2 A = 24 Watts. If you swap in a 12 Ω coil instead, current drops in half to 1 A!',
        circuitTip: 'In electronics labs, currents are tiny—usually in milliamperes (mA), where 1,000 mA = 1 A. An LED typically needs only 10 mA–20 mA!',
      },
      advanced: {
        heading: 'Potential Difference, Conventional vs. Electron Flow & Milliamps',
        explanation:
          'Voltage is strictly potential difference between two nodes (Va − Vb). By international convention, circuit arrows show Conventional Current flowing from + to −, even though negatively charged electrons physically drift from − to +.',
        engineeringInsights: [
          'Internal Resistance: Real batteries have small internal resistance (r), so terminal voltage sags slightly under heavy load (V = E − I·r).',
          'Joule Heating: Power dissipated in a resistor scales with the square of current (P = I²R)—doubling current quadruples heat!',
          'Safe Touch Limit: Above ~50 V DC or ~30 mA across the chest becomes hazardous to humans.',
        ],
        designCaution: 'A 0 Ω short across a battery causes huge current limited only by internal resistance, rapidly overheating wires.',
      },
    },
    termsExplained: [
      { term: 'Voltage (V)', meaning: 'Electrical pressure difference between two points that pushes charges to move (Unit: Volt, V).' },
      { term: 'Current (I)', meaning: 'How much electric charge flows past a point every second (Unit: Ampere, A).' },
      { term: 'Resistance (R)', meaning: 'How strongly a material or part opposes current flow (Unit: Ohm, Ω).' },
      { term: 'Milliampere (mA)', meaning: 'One-thousandth of an Ampere (1 A = 1,000 mA). Common in 1st-year LED circuits.' },
    ],
    componentIds: ['comp-resistor', 'comp-led', 'comp-multimeter'],
    practiceQuestions: [
      {
        question: 'If a 9 V battery is sitting disconnected on a wooden table, what is its Voltage and what is its Current?',
        hint: 'Voltage is stored pressure; current needs a closed loop to flow.',
        answer: 'Voltage = 9 V (pressure is ready), Current = 0 A (no closed circuit for charges to flow).',
      },
      {
        question: 'You have a 10 V supply. Should you use a 100 Ω resistor or a 1,000 Ω resistor if you want LESS current to flow?',
        hint: 'Resistance is like narrowing the water pipe.',
        answer: 'Use the 1,000 Ω resistor—higher resistance opposes the flow more and cuts current down.',
      },
      {
        question: 'Convert 20 mA (a typical LED current) into Amperes (A).',
        hint: 'Divide milliamperes by 1,000.',
        answer: '20 ÷ 1,000 = 0.02 A.',
      },
    ],
    quiz: [
      {
        id: 'z3-q1',
        question: 'In the water-tank analogy, what does Voltage represent?',
        options: ['The size of the pebbles blocking the pipe', 'The water pressure pushing from the tank height', 'The wet drops splashing outside', 'The plastic pipe color'],
        correctIndex: 1,
        explanation: 'Voltage is electrical pressure—just like water pressure from an elevated tank.',
      },
      {
        id: 'z3-q2',
        question: 'What happens to Current if Voltage stays the same and Resistance increases?',
        options: ['Current increases', 'Current decreases', 'Current turns into AC', 'Voltage disappears'],
        correctIndex: 1,
        explanation: 'Higher resistance squeezes the path harder, so less current can flow for the same voltage.',
      },
      {
        id: 'z3-q3',
        question: 'Which unit matches Resistance?',
        options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Coulomb (C)'],
        correctIndex: 2,
        explanation: 'Resistance is measured in Ohms (Ω).',
      },
    ],
  },

  {
    id: 'zero-4-ac-dc',
    number: 4,
    title: 'AC and DC Electricity',
    tagline: 'Understand why batteries give steady DC while house wall sockets deliver alternating AC.',
    estimatedMinutes: 8,
    demoKey: 'ac-dc',
    simpleDefinition:
      'DC (Direct Current) flows steadily in one single direction, while AC (Alternating Current) smoothly reverses direction back and forth many times every second.',
    easyEnglish:
      'Think of DC like a one-way bicycle race—everyone rides steadily forward from + to −. Batteries, solar panels, and USB ports give DC. Think of AC like a hand saw cutting wood—back and forth, back and forth! In India’s wall sockets, AC pushes and pulls back and forth 50 times every second (50 Hz).',
    realLifeExample:
      'Your laptop battery stores steady DC (around 11 V–15 V). Your classroom wall outlet provides 230 V AC at 50 Hz. That rectangular power brick on your laptop cord converts the wall’s AC into smooth DC so your laptop circuits can use it!',
    howItWorks:
      'A battery uses chemical reactions to keep one terminal always + and the other always −, producing steady flat DC. A power-plant generator spins a magnet past copper coils: as the magnet’s North and South poles sweep by, the electrical push reverses smoothly in a sine wave—creating AC.',
    practicalApplication:
      'AC travels long distances cheaply using transformers for cities and induction motors; DC powers every battery, LED, laptop, smartphone, and EV battery pack.',
    conceptBeforeFormula: {
      conceptFirst:
        'Frequency simply counts how many complete back-and-forth cycles AC makes in 1 second. In India and Europe, mains AC completes 50 cycles per second (50 Hz); in the US, it completes 60 cycles per second (60 Hz).',
      formula: 'f = 1 / T   |   V_peak = √2 × V_rms ≈ 1.414 × V_rms',
      symbolMeanings: [
        'f = Frequency in Hertz (cycles per second)',
        'T = Time for 1 complete cycle (20 ms for 50 Hz)',
        'V_rms = Effective AC value (e.g., 230 V on your socket)',
      ],
    },
    levels: {
      beginner: {
        heading: 'Battery One-Way Flow vs. Wall-Socket Back-and-Forth',
        explanation:
          'You cannot charge a battery directly with AC—charges would just wiggle in and out! First a rectifier diode changes AC into one-way DC.',
        keyPoints: [
          'DC symbol is a straight solid/dashed line (⎓); AC symbol is a wavy sine curve (~).',
          'DC has fixed + and − polarity; AC keeps swapping polarity 50 times a second.',
          'Both AC and DC can light bulbs and heat coils, but microchips demand DC.',
        ],
      },
      intermediate: {
        heading: 'Frequency, Time Period & Why "230 V AC" Actually Peaks at 325 V',
        explanation:
          'A 50 Hz AC wave takes T = 1/50 = 0.02 seconds (20 milliseconds) per cycle. And 230 V is its average heating equivalent (RMS)—the tip of the wave actually reaches 325 V!',
        workedExample:
          'Example: Check a multimeter on a 230 V AC socket: it reads 230 Vrms. Inside a power supply, the peak voltage is 230 × 1.414 = 325 V! That is why filter capacitors inside chargers are rated for 400 V DC, not 250 V.',
        circuitTip: 'When setting a digital multimeter, check carefully whether you picked V⎓ (DC Volts) or V~ (AC Volts).',
      },
      advanced: {
        heading: 'Why Grids Chose AC & Modern HVDC Revival',
        explanation:
          'Nikola Tesla and George Westinghouse proved AC wins for regional grids because passive iron-core transformers effortlessly step AC voltage up to hundreds of kilovolts and back down.',
        engineeringInsights: [
          'Transformer Law: Transformers rely on changing magnetic flux (dΦ/dt ≠ 0), so they only work on AC or pulsed DC—never flat steady DC.',
          'Skin Effect & Reactance: High-frequency AC crowds near conductor surfaces and interacts with line inductance/capacitance.',
          'Modern HVDC & Solar: Very long undersea cables and solar farms use high-power electronics for High-Voltage DC links to avoid reactive losses.',
        ],
        designCaution: 'Never plug DC-only lab components (like electrolytic caps or LEDs) straight into AC outlets.',
      },
    },
    termsExplained: [
      { term: 'DC (Direct Current)', meaning: 'Electricity flowing steadily in only one direction, like from a battery or USB port.' },
      { term: 'AC (Alternating Current)', meaning: 'Electricity that smoothly reverses its flow direction back and forth in cycles.' },
      { term: 'Frequency (Hz)', meaning: 'Number of complete back-and-forth AC waves every second (50 Hz in India).' },
      { term: 'Sine Wave', meaning: 'The smooth hill-and-valley wave shape produced by rotating AC generators.' },
    ],
    componentIds: ['comp-diode', 'comp-transformer', 'comp-multimeter'],
    practiceQuestions: [
      {
        question: 'Does a standard smartphone battery deliver AC or DC?',
        hint: 'Batteries have fixed + and − sides.',
        answer: 'DC (Direct Current), because chemical cells keep one terminal positive and the other negative.',
      },
      {
        question: 'In a 50 Hz AC socket, how many times does the wave complete a full cycle in 1 second?',
        hint: 'Hz literally means cycles per second.',
        answer: '50 complete cycles every second (taking 20 milliseconds per cycle).',
      },
      {
        question: 'Why does a laptop charger have a boxy adapter in the middle of the cord?',
        hint: 'Compare what comes out of the wall vs. what your laptop motherboard and battery need.',
        answer: 'It steps down 230 V AC from the wall and converts (rectifies + regulates) it into safe ~19 V DC for the laptop.',
      },
    ],
    quiz: [
      {
        id: 'z4-q1',
        question: 'Which symbol on a digital multimeter represents AC Voltage?',
        options: ['V with straight lines (V⎓)', 'V with a wavy line (V~)', 'Omega (Ω)', 'A triangle'],
        correctIndex: 1,
        explanation: 'The wavy sine symbol (~) stands for Alternating Current (AC).',
      },
      {
        id: 'z4-q2',
        question: 'Why do power grids step AC up to high voltage using transformers?',
        options: [
          'Transformers only work with changing AC fields and high voltage cuts transmission losses',
          'Transformers turn AC into batteries',
          'High voltage stops electrons from moving',
          'Copper only conducts AC',
        ],
        correctIndex: 0,
        explanation: 'Transformers require changing AC magnetic flux and let grids transmit huge power at low current, reducing cable heat.',
      },
      {
        id: 'z4-q3',
        question: 'What is India’s standard household mains AC frequency?',
        options: ['12 Hz', '50 Hz', '100 Hz', '230 Hz'],
        correctIndex: 1,
        explanation: 'Mains supply in India operates at 230 Vrms and 50 Hz frequency (230 is voltage, 50 Hz is frequency).',
      },
    ],
  },

  {
    id: 'zero-5-electrical-components',
    number: 5,
    title: 'Basic Electrical Components',
    tagline: 'Meet real resistors, capacitors, inductors, switches, and fuses—what they look like and where they work.',
    estimatedMinutes: 10,
    demoKey: 'electrical-components',
    simpleDefinition:
      'Basic electrical components are passive building blocks—resistors, capacitors, inductors, switches, and fuses—that limit, store, switch, or protect electrical energy without needing microchips.',
    easyEnglish:
      'Before building smart electronics, every engineer starts with five everyday workhorses. A Resistor slows current down like a speed bump. A Capacitor stores a quick sip of charge like a small bucket. An Inductor is a copper coil that resists sudden jumps using magnetism. A Switch opens or closes the path, and a Fuse melts on purpose to save your circuit during a short circuit.',
    realLifeExample:
      'Open an old ceiling fan regulator or extension board: you will immediately spot a big white/blue Capacitor (helping the fan spin), a Rocker Switch, and a Fuse protecting the wiring.',
    howItWorks:
      'Passive components react directly to current and voltage using simple physics: resistors turn excess push into gentle heat, capacitors hold electric charge across plates, inductors build magnetic fields in copper coils, and switches/fuses physically connect or break metal contacts.',
    practicalApplication:
      'Every circuit board, power adapter, ceiling fan, car dashboard, and 1st-year engineering lab kit relies on these five parts.',
    conceptBeforeFormula: {
      conceptFirst:
        'Resistors oppose current steadily right now; capacitors oppose sudden voltage changes by storing electric field energy; inductors oppose sudden current changes by storing magnetic field energy.',
      formula: 'Resistor: V = I×R   |   Capacitor: Q = C×V   |   Inductor: E = ½×L×I²',
      symbolMeanings: [
        'R = Resistance in Ohms (Ω)',
        'C = Capacitance in Farads (F, usually µF on lab benches)',
        'L = Inductance in Henries (H, usually mH)',
      ],
    },
    levels: {
      beginner: {
        heading: 'How to Spot Each Component on Your Lab Table',
        explanation:
          'You can identify these five parts at a glance by shape—no microscope needed!',
        keyPoints: [
          'Resistor: Peanut-shaped tan body with 4 colored rings.',
          'Capacitor: Little blue/black cylinder (electrolytic) or tiny orange disc (ceramic).',
          'Inductor: Visible loops of shiny copper wire wrapped around a dark core.',
          'Fuse: Clear glass tube with a hair-thin metal wire visible inside.',
        ],
      },
      intermediate: {
        heading: 'Reading 4-Band Resistor Color Codes & Capacitor Voltage Ratings',
        explanation:
          'On a standard 4-band resistor: Band 1 = first digit, Band 2 = second digit, Band 3 = number of zeros (multiplier), Band 4 (gold) = ±5% tolerance.',
        workedExample:
          'Example: Red (2) – Red (2) – Brown (×10¹ = one zero) – Gold (±5%) means 220 Ω! Orange (3) – Orange (3) – Red (×10² = two zeros) means 3,300 Ω (3.3 kΩ). For capacitors, a "470 µF 25V" label means never connect it above 25 V.',
        circuitTip: 'Remember "BB ROY of Great Britain had a Very Good Wife" for colors 0 to 9: Black(0), Brown(1), Red(2), Orange(3), Yellow(4), Green(5), Blue(6), Violet(7), Grey(8), White(9).',
      },
      advanced: {
        heading: 'Power Ratings, ESR & Inductive Kickback',
        explanation:
          'Real components have physical limits beyond their ideal schematic symbol.',
        engineeringInsights: [
          'Wattage Rating: Most 1st-year lab resistors are 0.25 W (quarter-watt). Exceeding 0.25 W smokes the resistor!',
          'Capacitor Polarity & Leakage: Electrolytics use a thin oxide dielectric that breaks down violently under reverse voltage.',
          'Inductive Kickback: Breaking current in an inductor rapidly forces V = L(di/dt) spikes, requiring flyback diodes in real designs.',
        ],
        designCaution: 'Always pick resistor power ratings at least 2× higher than calculated I²R dissipation.',
      },
    },
    termsExplained: [
      { term: 'Passive Component', meaning: 'A component (resistor, capacitor, inductor) that cannot amplify signals or inject extra power.' },
      { term: 'Tolerance', meaning: 'How close a real resistor is to its printed value (e.g., Gold band = within ±5%).' },
      { term: 'Microfarad (µF)', meaning: 'Practical lab unit for capacitors—one millionth of a Farad.' },
      { term: 'Blown Fuse', meaning: 'A fuse whose inner thin wire melted after protecting the circuit from excess current.' },
    ],
    componentIds: ['comp-resistor', 'comp-capacitor', 'comp-inductor', 'comp-switch', 'comp-fuse'],
    practiceQuestions: [
      {
        question: 'A resistor has bands Brown (1), Black (0), Red (×100), Gold (±5%). What is its resistance?',
        hint: 'Write digits 1 and 0 together (10), then add 2 zeros from Red.',
        answer: '1,000 Ω, which is commonly written as 1 kΩ (±5%).',
      },
      {
        question: 'Why does an electrolytic capacitor have a white stripe with minus (−) signs down one side?',
        hint: 'Unlike resistors, polarized capacitors care which leg connects to + and −.',
        answer: 'To mark the negative (Cathode) leg—connecting it backward damages the internal layer and can make the capacitor burst.',
      },
      {
        question: 'If a short circuit happens in an appliance, which component sacrifices itself first to prevent a wire fire?',
        hint: 'It has a deliberately thin wire inside glass or ceramic.',
        answer: 'The Fuse—its thin element melts immediately when current exceeds its safe ampere rating.',
      },
    ],
    quiz: [
      {
        id: 'z5-q1',
        question: 'Which component stores energy inside a magnetic field using coiled copper wire?',
        options: ['Resistor', 'Inductor', 'Glass Fuse', 'Ceramic Switch'],
        correctIndex: 1,
        explanation: 'An inductor builds a magnetic field whenever current flows through its coiled copper windings.',
      },
      {
        id: 'z5-q2',
        question: 'What is the resistance of a Red (2) – Violet (7) – Brown (×10) – Gold resistor?',
        options: ['27 Ω', '270 Ω', '2.7 kΩ', '27 kΩ'],
        correctIndex: 1,
        explanation: 'Digits 2 and 7 give 27, multiplied by 10 (Brown = 1 zero) equals 270 Ω.',
      },
      {
        id: 'z5-q3',
        question: 'Why should you NEVER bypass a blown fuse with a thick piece of copper wire?',
        options: [
          'Thick copper will not melt during a short circuit, risking fire and burnt equipment',
          'Copper makes AC turn into DC',
          'Fuses make bulbs brighter',
          'Copper is an insulator',
        ],
        correctIndex: 0,
        explanation: 'A fuse must be the weakest link that melts safely before heavy fault current overheats house or lab wiring.',
      },
    ],
  },

  {
    id: 'zero-6-electronic-components',
    number: 6,
    title: 'Basic Electronic Components',
    tagline: 'Discover semiconductors—Diodes, LEDs, and Transistors—that act like one-way valves and smart switches.',
    estimatedMinutes: 10,
    demoKey: 'electronic-components',
    simpleDefinition:
      'Basic electronic components are semiconductor parts—diodes, LEDs, and transistors—that actively steer, light up, or amplify electrical signals.',
    easyEnglish:
      'While resistors and wires let current pass either way, electronic parts are directional and smart! A Diode is a one-way traffic gate for electrons. An LED is a diode that glows with light when current passes forward. A Transistor is like a super-fast electric tap where a whisper of current on one pin turns a big stream ON or OFF thousands of times a second.',
    realLifeExample:
      'Inside a smartphone charger, 4 Diodes convert wall AC into one-way DC, a tiny green/blue LED lights up to tell you power is ON, and switching Transistors regulate the exact 5 V output.',
    howItWorks:
      'Inside silicon chips, engineers join P-type and N-type layers. In a Diode, forward voltage (~0.7 V) shrinks the middle barrier so current flows easily, while reverse voltage widens the barrier to block flow. In an NPN Transistor, putting >0.7 V on the Base opens the main Collector-to-Emitter channel.',
    practicalApplication:
      'Building AC-to-DC phone chargers, colorful LED indicators, automatic night lights, audio amplifiers, and the logic gates inside every computer.',
    conceptBeforeFormula: {
      conceptFirst:
        'Semiconductors do not start conducting at 0.0 V—they need a small "entry toll" (about 0.7 V for a silicon diode, or ~1.9 V–3.1 V for an LED). And for an NPN transistor, small Base current gets multiplied into big Collector current.',
      formula: 'I_LED = (V_supply − V_LED) / R   |   I_C = β × I_B',
      symbolMeanings: [
        'V_LED = Forward voltage needed for the LED to glow (~2 V)',
        'I_B = Tiny Base control current into a transistor',
        'β (Beta) = Transistor current gain (often 100× to 300×)',
      ],
    },
    levels: {
      beginner: {
        heading: 'How to Tell Forward vs. Backward on Diodes & LEDs',
        explanation:
          'Unlike resistors (which work either way), plugging an LED or diode in backward means nothing happens!',
        keyPoints: [
          'LED Long Leg = + (Anode); Short Leg near flat rim = − (Cathode).',
          '1N4007 Diode Silver Ring = − (Cathode). Current flows toward the silver ring.',
          'Always wire a 220 Ω–470 Ω resistor in series with an LED so it does not burn out.',
        ],
      },
      intermediate: {
        heading: 'Sizing an LED Resistor & Switching a Load with an NPN Transistor',
        explanation:
          'Subtract the LED’s ~2 V drop from your battery voltage, then use Ohm’s Law to set a safe ~15 mA glow current.',
        workedExample:
          'Example: Powering a Red LED (V_LED = 2 V) from a 9 V battery at 15 mA (0.015 A): Remaining voltage across resistor = 9 − 2 = 7 V. Needed resistor R = 7 V ÷ 0.015 A = 466 Ω → pick the standard 470 Ω resistor!',
        circuitTip: 'To drive a 100 mA motor from a microcontroller pin (max 10 mA), send 2 mA into a BC547 transistor Base—its β=100 gain easily switches the 100 mA motor!',
      },
      advanced: {
        heading: 'Saturation vs. Active Region, Zener Regulation & MOSFET Evolution',
        explanation:
          'Engineers operate BJTs in Cutoff (OFF), Active (linear amplifier), or Saturation (fully ON low-drop switch). Modern high-power circuits increasingly use voltage-driven MOSFETs.',
        engineeringInsights: [
          'Zener Diodes: Designed specifically to conduct backward safely at a precise breakdown voltage (e.g., 5.1 V) for voltage references.',
          'Transistor Saturation: When I_B exceeds I_C / β, V_CE drops to ~0.2 V, minimizing heat inside the transistor.',
          'IC Miniaturization: Integrated Circuits pack dozens to billions of transistors onto one silicon die.',
        ],
        designCaution: 'Exceeding an LED’s maximum ~25–30 mA forward current or ~5 V reverse voltage destroys the semiconductor junction.',
      },
    },
    termsExplained: [
      { term: 'Anode & Cathode', meaning: 'The positive (+) entry terminal (Anode) and negative (−) exit terminal (Cathode) of a diode or LED.' },
      { term: 'Forward Bias', meaning: 'Connecting + to Anode and − to Cathode so the diode switches ON and conducts.' },
      { term: 'Transistor Gain (β)', meaning: 'How many times bigger the main output current is compared to the tiny Base signal.' },
      { term: 'IC (Integrated Circuit)', meaning: 'A tiny black chip containing many connected transistors and resistors inside.' },
    ],
    componentIds: ['comp-diode', 'comp-led', 'comp-transistor'],
    practiceQuestions: [
      {
        question: 'You plug a brand-new LED into a 5 V breadboard with a 330 Ω resistor, and nothing happens. What is the first thing to check?',
        hint: 'LEDs only work in one direction.',
        answer: 'Check if the LED is plugged in backward—flip the longer (+) leg toward the positive supply side.',
      },
      {
        question: 'Why does a 1N4007 black diode have a silver ring printed on one end?',
        hint: 'How do technicians know which way the one-way valve points?',
        answer: 'It marks the Cathode (−) side, showing the direction current flows out.',
      },
      {
        question: 'If an NPN transistor has gain β = 100 and you feed 1 mA into its Base, up to how much Collector current can it allow?',
        hint: 'Multiply Base current by gain β.',
        answer: '100 × 1 mA = 100 mA.',
      },
    ],
    quiz: [
      {
        id: 'z6-q1',
        question: 'What happens if you connect an LED straight across a 9 V battery without a resistor?',
        options: [
          'Too much current rushes through and burns out the LED immediately',
          'It glows softly for 10 years',
          'The battery charges faster',
          'The LED turns into a transistor',
        ],
        correctIndex: 0,
        explanation: 'Above ~2 V, an LED acts almost like a short circuit—without a resistor to limit current, it overheats and burns out in a fraction of a second.',
      },
      {
        id: 'z6-q2',
        question: 'What are the three terminals of a standard BJT transistor?',
        options: ['Input, Output, Ground', 'Base, Collector, Emitter', 'Anode, Cathode, Gate', 'Live, Neutral, Earth'],
        correctIndex: 1,
        explanation: 'A Bipolar Junction Transistor (BJT) has Base (control), Collector (main input), and Emitter (common exit).',
      },
      {
        id: 'z6-q3',
        question: 'Which property makes a diode essential inside AC-to-DC chargers?',
        options: [
          'It blocks reverse half-cycles and passes current in one direction',
          'It multiplies voltage by 100',
          'It spins a cooling fan',
          'It stores energy like a large battery',
        ],
        correctIndex: 0,
        explanation: 'A diode acts as a one-way electrical check valve, turning alternating current into one-directional flow.',
      },
    ],
  },

  {
    id: 'zero-7-circuit-fundamentals',
    number: 7,
    title: 'Electrical Circuit Fundamentals',
    tagline: 'Learn what makes a valid closed loop—and spot Open Circuits vs. dangerous Short Circuits.',
    estimatedMinutes: 8,
    demoKey: 'circuit-fundamentals',
    simpleDefinition:
      'An electric circuit is a complete unbroken circular path that lets current leave a power source, do useful work in a load, and return safely.',
    easyEnglish:
      'Think of a circuit like a circular train track. The train (current) leaves the station (+ terminal), delivers passengers to a town (lights up a bulb), and returns home (− terminal). If you lift a bridge anywhere along the track (Open Circuit), the whole train stops immediately! If someone lays a shortcut track straight back to the station bypassing the town (Short Circuit), the train races out of control and overheats the track.',
    realLifeExample:
      'Turning your room switch OFF creates an intentional Open Circuit (gap in the wire) so the fan stops. If a damaged charger wire has bare copper touching inside, that accidental touch is a Short Circuit that trips your home MCB!',
    howItWorks:
      'Every working circuit needs four basic parts: (1) Energy Source (battery/supply), (2) Conductive Path (copper wires), (3) Load (lamp, resistor, motor), and (4) Control/Protection (switch + fuse). Removing any link opens the loop and drops current to zero everywhere in that path.',
    practicalApplication:
      'Troubleshooting why a lab breadboard circuit is dead (usually a loose wire = open circuit) and preventing battery fires by avoiding bare-wire shorts.',
    conceptBeforeFormula: {
      conceptFirst:
        'A circuit must be closed to work. Around any complete closed loop, all the voltage push given by the battery gets completely used up by the components before returning to the negative terminal.',
      formula: 'V_source = V_drop1 + V_drop2 + ...  (Kirchhoff’s Voltage Idea)',
      symbolMeanings: [
        'Node = Any junction point where two or more wire ends meet',
        'Branch = A single component path between two nodes',
        'Loop = Any closed circular path returning to where it started',
      ],
    },
    levels: {
      beginner: {
        heading: 'The 3 Circuit States: Closed, Open, and Short',
        explanation:
          'Whenever you test a circuit on a lab table, it is always in one of these three states.',
        keyPoints: [
          'Closed Circuit: Complete path, switch ON, bulb glows normally.',
          'Open Circuit: Broken wire or switch OFF—zero current flows, totally safe.',
          'Short Circuit: Accidental zero-resistance wire directly connecting + to −; huge dangerous current!',
        ],
      },
      intermediate: {
        heading: 'Nodes, Branches, Ground Reference (0 V) & Kirchhoff’s Loop Rule',
        explanation:
          'Engineers label one wire (usually battery −) as "Ground (0 V)" as a sea-level reference so every other node has an easy voltage height.',
        workedExample:
          'Example: In a 9 V closed loop with a resistor dropping 7 V and an LED, the LED gets 9 V − 7 V = 2 V. Notice how the total drops (7 V + 2 V) exactly balance the 9 V battery!',
        circuitTip: 'If a circuit doesn’t turn ON, 9 times out of 10 in 1st-year labs, one wire is plugged into the wrong breadboard row (an unintended Open Circuit).',
      },
      advanced: {
        heading: 'Kirchhoff’s Current Law (KCL) & Kirchhoff’s Voltage Law (KVL)',
        explanation:
          'KCL enforces conservation of charge at every node; KVL enforces conservation of energy around every closed mesh.',
        engineeringInsights: [
          'KCL: Total current entering any junction equals total current leaving it (charges never pile up inside a wire junction).',
          'KVL: Algebraic sum of all rises and drops around any closed loop equals zero (ΣV = 0).',
          'Earth vs. Signal Ground: Chassis/Earth ground protects humans from metal-case faults; signal ground is the 0 V circuit reference.',
        ],
        designCaution: 'Never leave floating inputs or ungrounded measurement loops on multi-supply lab setups.',
      },
    },
    termsExplained: [
      { term: 'Closed Circuit', meaning: 'A complete unbroken path from source + through the load back to source −.' },
      { term: 'Open Circuit', meaning: 'A broken or switched-off path where current cannot flow (I = 0 A).' },
      { term: 'Short Circuit', meaning: 'An unintended low-resistance path across + and − causing dangerous high current.' },
      { term: 'Ground (GND)', meaning: 'The common 0 Volt reference point in a circuit (usually connected to battery −).' },
    ],
    componentIds: ['comp-switch', 'comp-fuse', 'comp-breadboard'],
    practiceQuestions: [
      {
        question: 'If you snip one wire in a simple battery-and-bulb loop, is it an Open Circuit or a Short Circuit?',
        hint: 'Can electrons jump across empty air between the cut ends?',
        answer: 'An Open Circuit—the loop is broken, so current immediately drops to 0 A and the bulb goes out.',
      },
      {
        question: 'Why does connecting a bare copper jumper wire straight from + to − of a 9 V battery heat up the battery rapidly?',
        hint: 'There is no load resistor to slow the current down.',
        answer: 'It creates a Short Circuit with near-zero resistance, causing massive current to surge and overheat the wire and battery.',
      },
      {
        question: 'What are the 4 parts of every safe practical circuit?',
        hint: 'Power, wires, something that works, and something to turn it off safely.',
        answer: '1. Power Source, 2. Conducting Wires, 3. Load (bulb/motor), and 4. Switch/Fuse protection.',
      },
    ],
    quiz: [
      {
        id: 'z7-q1',
        question: 'In which condition is current equal to ZERO everywhere in a simple loop?',
        options: ['Closed Circuit', 'Open Circuit', 'Short Circuit', 'Series Lamp Circuit'],
        correctIndex: 1,
        explanation: 'An open break in the path stops all current flow completely.',
      },
      {
        id: 'z7-q2',
        question: 'What does a Fuse or MCB protect against?',
        options: ['Open circuits', 'Excessive current during a short circuit or overload', 'Low battery voltage', 'LED color changing'],
        correctIndex: 1,
        explanation: 'Fuses and MCBs cut power quickly when dangerous short-circuit or overload currents occur.',
      },
      {
        id: 'z7-q3',
        question: 'In a closed 12 V loop with two parts where Part A drops 8 V, how much voltage appears across Part B?',
        options: ['0 V', '4 V', '12 V', '20 V'],
        correctIndex: 1,
        explanation: 'Total voltage drops around the loop equal the 12 V supply, so Part B gets 12 − 8 = 4 V.',
      },
    ],
  },

  {
    id: 'zero-8-series-parallel',
    number: 8,
    title: 'Series and Parallel Circuits',
    tagline: 'See why unscrewing one old fairy light kills the whole string, while your house lights stay ON.',
    estimatedMinutes: 10,
    demoKey: 'series-parallel',
    simpleDefinition:
      'In a Series circuit, parts connect end-to-end along one single road; in a Parallel circuit, each part gets its own separate lane across the power supply.',
    easyEnglish:
      'Imagine a single-lane toll bridge (Series): every car must pass through Bridge 1 and then Bridge 2—if Bridge 1 closes, all traffic stops! Now imagine a two-lane highway side-by-side (Parallel): cars can go down Lane 1 or Lane 2 independently—even if Lane 1 closes for repair, Lane 2 keeps moving at full speed!',
    realLifeExample:
      'Cheap Diwali fairy lights wired in Series all turn OFF if one bulb burns out. Your bedroom ceiling fan, tube light, and phone charger socket are wired in Parallel so you can switch any one OFF without turning off the rest of the house!',
    howItWorks:
      'In Series, the same single current passes through every component, while the battery’s voltage splits up among them. Total resistance grows bigger (R_total = R1 + R2). In Parallel, every branch gets the full battery voltage, while the total current splits between branches. Giving electricity extra lanes actually makes total resistance smaller!',
    practicalApplication:
      'Home room wiring (always Parallel for appliances), Christmas light strings vs. parallel LED strips, and building battery packs (Series for higher voltage, Parallel for longer run time).',
    conceptBeforeFormula: {
      conceptFirst:
        'Series = SAME current, voltage SPLITS, resistances ADD up. Parallel = SAME voltage, current SPLITS, adding more paths makes flow EASIER (lower total resistance).',
      formula: 'Series: R_eq = R1 + R2   |   Parallel: 1/R_eq = 1/R1 + 1/R2',
      symbolMeanings: [
        'R_eq = Equivalent (combined) total resistance seen by the battery',
        'Series Rule: Total R is ALWAYS larger than the biggest resistor',
        'Parallel Rule: Total R is ALWAYS smaller than the smallest resistor',
      ],
    },
    levels: {
      beginner: {
        heading: 'Bulb Brightness Test: Series vs. Parallel',
        explanation:
          'Connect two identical bulbs to one battery. In Series, the battery has to push through BOTH bulbs in a row—so both glow dim! In Parallel, each bulb gets full battery push straight across it—so both glow bright!',
        keyPoints: [
          'Series failure: One broken wire breaks every device on that loop.',
          'Parallel independence: Unplugging one device leaves the others running normally.',
          'All home wall sockets are wired in Parallel across 230 V.',
        ],
      },
      intermediate: {
        heading: 'Calculating Equivalent Resistance & Voltage/Current Division',
        explanation:
          'Let’s compare combining two 10 Ω resistors in Series vs. Parallel on a 10 V battery.',
        workedExample:
          'Series: R_eq = 10 + 10 = 20 Ω → Current I = 10 V ÷ 20 Ω = 0.5 A through both (each gets 5 V). Parallel: 1/R_eq = 1/10 + 1/10 = 2/10 → R_eq = 5 Ω → Total current I = 10 V ÷ 5 Ω = 2 A (each resistor gets full 10 V and 1 A!).',
        circuitTip: 'Quick shortcut for TWO equal resistors in Parallel: total resistance is always exact HALF of one resistor (e.g., two 100 Ω in parallel = 50 Ω).',
      },
      advanced: {
        heading: 'Voltage Dividers, Current Sharing & Battery Pack Architecture',
        explanation:
          'EV battery packs use series-parallel arrays (like "14S4P": 14 cells in series to boost voltage to ~50 V, repeated across 4 parallel strings to multiply Amp-hour capacity).',
        engineeringInsights: [
          'Voltage Divider: Two series resistors split voltage cleanly (V_out = V_in × R2/(R1+R2)) for ADC sensor scaling.',
          'Current Divider: Current favors the lowest-resistance parallel branch.',
          'Parallel Loading Hazard: Plugging too many high-power heaters into one parallel extension cord adds branch currents until the wall breaker trips.',
        ],
        designCaution: 'Never wire batteries of different voltages directly in parallel—the higher-voltage cell dumps uncontrolled current into the lower one.',
      },
    },
    termsExplained: [
      { term: 'Series Connection', meaning: 'Connecting components end-to-end in one single loop so the same current flows through all.' },
      { term: 'Parallel Connection', meaning: 'Connecting components side-by-side across the same two points so each gets full voltage.' },
      { term: 'Equivalent Resistance', meaning: 'The single effective resistance value that replaces a combined group of resistors.' },
      { term: 'Voltage Divider', meaning: 'Two resistors in series used to tap off a smaller fraction of the input voltage.' },
    ],
    componentIds: ['comp-resistor', 'comp-led', 'comp-switch'],
    practiceQuestions: [
      {
        question: 'Are the electrical outlets in your kitchen and living room connected in Series or Parallel? Why?',
        hint: 'What happens to your fridge if you unplug the toaster?',
        answer: 'Parallel—so every appliance receives full 230 V and works independently when others are switched OFF.',
      },
      {
        question: 'You combine two 100 Ω resistors in Series, and then in Parallel. What is the total resistance each way?',
        hint: 'Add them for Series; halve equal resistors for Parallel.',
        answer: 'Series = 200 Ω; Parallel = 50 Ω.',
      },
      {
        question: 'In a Series circuit with two different bulbs, which electrical quantity is guaranteed to be identical in both bulbs?',
        hint: 'There is only one single path for charges to march along.',
        answer: 'Current—the exact same number of Amperes flows through every part in series.',
      },
    ],
    quiz: [
      {
        id: 'z8-q1',
        question: 'If Bulb 1 burns out in a 3-bulb SERIES circuit, what happens to Bulbs 2 and 3?',
        options: [
          'They go completely OFF because the single path is now open',
          'They shine twice as bright',
          'They stay unchanged',
          'The battery reverses polarity',
        ],
        correctIndex: 0,
        explanation: 'A burnt filament creates an open break in the single loop, stopping current through all three series bulbs.',
      },
      {
        id: 'z8-q2',
        question: 'What is the combined resistance of two 60 Ω resistors wired in PARALLEL?',
        options: ['120 Ω', '60 Ω', '30 Ω', '15 Ω'],
        correctIndex: 2,
        explanation: 'Two equal resistors in parallel cut resistance in half: 60 Ω ÷ 2 = 30 Ω.',
      },
      {
        id: 'z8-q3',
        question: 'Why do car headlights keep working even if one headlight bulb fails?',
        options: [
          'They are wired in Parallel',
          'They are wired in Series',
          'They use alternating current only',
          'They have zero resistance',
        ],
        correctIndex: 0,
        explanation: 'Parallel branches work independently—one open branch does not interrupt the other.',
      },
    ],
  },

  {
    id: 'zero-9-ohms-law',
    number: 9,
    title: "Ohm's Law",
    tagline: 'The #1 golden relationship in electrical engineering linking Voltage, Current, and Resistance.',
    estimatedMinutes: 10,
    demoKey: 'ohms-law',
    simpleDefinition:
      "Ohm's Law states that for a normal conductor at steady temperature, Current increases directly when you increase Voltage, and decreases when you increase Resistance.",
    easyEnglish:
      "Imagine pushing a wooden box across a floor. How hard you push is Voltage (V). How rough the floor is resists you—that is Resistance (R). How fast the box actually slides is Current (I). Push twice as hard on the same floor? It slides twice as fast! Make the floor twice as rough? It slows down to half speed! Georg Ohm wrote that exact everyday common sense into one tiny rule.",
    realLifeExample:
      'Picking the right resistor for a 5 V USB night-lamp: if you want 0.02 A (20 mA) to flow cleanly through a circuit, Ohm’s Law lets you calculate the exact resistor value in 5 seconds—no guesswork, no burnt parts!',
    howItWorks:
      'Hold any two numbers from {Voltage, Current, Resistance}, and Ohm’s triangle immediately reveals the missing third number. Every time you turn up the voltage knob on a lab DC supply across a resistor, the ammeter needle rises in a perfectly straight line.',
    practicalApplication:
      'Checking circuit safety before switching ON power, sizing current-limiting resistors, reading current-sense shunts inside power banks, and troubleshooting faulty heaters.',
    conceptBeforeFormula: {
      conceptFirst:
        'Concept first: Current is simply Push divided by Opposition. Only after you see that doubling Voltage doubles Current (and doubling Resistance halves Current) do we write the famous triangle V = I × R!',
      formula: 'V = I × R   |   I = V / R   |   R = V / I',
      symbolMeanings: [
        'V = Voltage across the resistor (Volts)',
        'I = Current flowing through it (Amperes — remember 1 mA = 0.001 A!)',
        'R = Resistance of that component (Ohms)',
      ],
    },
    levels: {
      beginner: {
        heading: 'Using the Ohm’s Law Cover-Up Triangle',
        explanation:
          'Write V on top, with I and R side-by-side at the bottom. Cover the one you want to find with your finger!',
        keyPoints: [
          'Cover V → see I × R (Multiply Current and Resistance).',
          'Cover I → see V / R (Divide Voltage by Resistance).',
          'Cover R → see V / I (Divide Voltage by Current).',
        ],
      },
      intermediate: {
        heading: '3 Real Benchtop Calculations Every 1st-Year Student Needs',
        explanation:
          'Practice converting milliamps (mA) into Amperes (A) before multiplying or dividing.',
        workedExample:
          'Case 1 (Find I): 12 V across 400 Ω → I = 12 / 400 = 0.03 A = 30 mA. Case 2 (Find V): 0.5 A flowing through a 20 Ω coil → V = 0.5 × 20 = 10 V. Case 3 (Find R): A 9 V battery drives 0.01 A (10 mA) → R = 9 / 0.01 = 900 Ω.',
        circuitTip: 'Watch out for units! V = 5 V and I = 10 mA? Convert 10 mA → 0.01 A first, OR use shortcut: Volts ÷ milliamps = kilohms (5 V ÷ 10 mA = 0.5 kΩ = 500 Ω)!',
      },
      advanced: {
        heading: 'Ohmic vs. Non-Ohmic Devices & Thermal Drift',
        explanation:
          'Ohm’s Law strictly defines linear ("ohmic") resistors whose V-I graph is a straight line at constant temperature.',
        engineeringInsights: [
          'Non-Ohmic Elements: Silicon diodes, LEDs, and transistors are non-linear—their I rises exponentially above threshold voltage.',
          'Tungsten Filament Heating: An incandescent bulb’s cold resistance is ~10× lower than its glowing white-hot resistance, causing a brief turn-on current surge.',
          'Combined Power Formulas: Substituting V=IR into P=VI produces P = I²R = V²/R.',
        ],
        designCaution: 'Applying Ohm’s Law directly to a diode without its 0.7 V forward drop produces wrong current predictions.',
      },
    },
    termsExplained: [
      { term: 'Directly Proportional', meaning: 'When one value doubles, the other value doubles along with it (e.g., Current and Voltage).' },
      { term: 'Inversely Proportional', meaning: 'When one value doubles, the other gets cut in half (e.g., Current and Resistance).' },
      { term: 'Ohmic Device', meaning: 'A component like a metal resistor whose V/I ratio stays constant.' },
      { term: 'Non-Ohmic Device', meaning: 'A component like a diode or LED whose V-I graph curves instead of forming a straight line.' },
    ],
    componentIds: ['comp-resistor', 'comp-multimeter', 'comp-breadboard'],
    practiceQuestions: [
      {
        question: 'A 10 V power supply is connected to a 500 Ω resistor. How much current flows?',
        hint: 'Use I = V / R.',
        answer: 'I = 10 V ÷ 500 Ω = 0.02 A (which equals 20 mA).',
      },
      {
        question: 'You measure 2 A flowing through a car fog-lamp on a 12 V battery. What is the lamp’s hot resistance?',
        hint: 'Cover R in the triangle: R = V / I.',
        answer: 'R = 12 V ÷ 2 A = 6 Ω.',
      },
      {
        question: 'If you accidentally drop Resistance from 100 Ω down to 10 Ω on the same 10 V supply, what happens to current?',
        hint: 'Resistance got 10× smaller.',
        answer: 'Current jumps 10× higher—from 0.1 A (100 mA) to 1.0 A (1,000 mA)!',
      },
    ],
    quiz: [
      {
        id: 'z9-q1',
        question: 'According to Ohm’s Law, what equals Current (I)?',
        options: ['V × R', 'V ÷ R', 'R ÷ V', 'V + R'],
        correctIndex: 1,
        explanation: 'Current is Voltage divided by Resistance: I = V / R.',
      },
      {
        id: 'z9-q2',
        question: 'If 0.25 A flows through a 40 Ω resistor, what voltage is across it?',
        options: ['10 V', '40 V', '160 V', '0.006 V'],
        correctIndex: 0,
        explanation: 'V = I × R = 0.25 A × 40 Ω = 10 V.',
      },
      {
        id: 'z9-q3',
        question: 'Which component does NOT follow a straight-line Ohm’s Law curve?',
        options: ['Carbon film resistor', 'Copper wire at room temp', 'PN Junction Diode', 'Precision metal-film resistor'],
        correctIndex: 2,
        explanation: 'A diode is non-ohmic: it blocks reverse flow and conducts sharply above ~0.7 V.',
      },
    ],
  },

  {
    id: 'zero-10-measurements',
    number: 10,
    title: 'Introduction to Electrical Measurements',
    tagline: 'Learn the golden wiring rule: Voltmeters measure ACROSS (parallel), Ammeters measure THROUGH (series).',
    estimatedMinutes: 9,
    demoKey: 'measurements',
    simpleDefinition:
      'Electrical measurement is how we observe invisible voltage, current, resistance, and power safely using meters without disturbing or shorting the circuit.',
    easyEnglish:
      'Think of measuring water again! To measure water PRESSURE across a pump, you touch two pressure probes to the inlet and outlet without cutting the pipe—that is a Voltmeter in Parallel. To count how many liters FLOW per second, all the water must pass straight THROUGH a spinning water-wheel meter—that is an Ammeter in Series!',
    realLifeExample:
      'When checking a AA battery, you touch the red probe to + and black probe to − (Parallel) to read 1.5 V. To measure how much current a toy motor drinks, you disconnect one motor wire and insert the Ammeter right in line (Series).',
    howItWorks:
      'Because a Voltmeter touches across two points, it is built with super-high internal resistance (millions of Ohms) so almost zero current sneaks through the meter. Because an Ammeter sits in line with the load, it is built with near-zero resistance so it never blocks the circuit current.',
    practicalApplication:
      'Diagnosing dead phone batteries, verifying lab power rails, checking motor overload currents, and reading home energy consumption.',
    conceptBeforeFormula: {
      conceptFirst:
        'Remember the single biggest rookie mistake in 1st-year labs: NEVER connect an Ammeter in parallel across a battery! Since an Ammeter looks like a bare wire (near 0 Ω), putting it straight across + and − creates an instant Short Circuit and blows the meter fuse.',
      formula: 'Ideal Voltmeter: R_v → ∞ (Parallel)   |   Ideal Ammeter: R_a → 0 Ω (Series)',
      symbolMeanings: [
        'Parallel = Probes touch across two terminals without breaking wires',
        'Series = Break one wire and place the meter inline as a bridge',
        'Resistance Measurement = ALWAYS power OFF the circuit first!',
      ],
    },
    levels: {
      beginner: {
        heading: '3 Golden Rules for Measuring Safely on Day 1',
        explanation:
          'Follow these three simple habits and you will never blow a multimeter fuse in college.',
        keyPoints: [
          'Voltage → Touch probes ACROSS the part (Parallel). Power ON.',
          'Current → Break the wire and put meter IN LINE (Series). Power ON.',
          'Resistance (Ω) → Turn power COMPLETELY OFF before touching probes!',
        ],
      },
      intermediate: {
        heading: 'Why Meter Placement & Shunts Matter',
        explanation:
          'An ammeter uses a tiny precision shunt resistor inside (e.g., 0.1 Ω) and reads the micro-voltage across it to calculate Amps.',
        workedExample:
          'Example: Suppose a student puts a voltmeter in SERIES with a 100 Ω bulb by mistake. Because the voltmeter has ~10,000,000 Ω resistance, current drops to near 0 A and the bulb refuses to light! Put the voltmeter back in PARALLEL across the bulb, and the bulb glows and reads full voltage.',
        circuitTip: 'If a digital voltmeter reads "-9.02 V" with a minus sign, nothing is broken—you just swapped the red and black probes!',
      },
      advanced: {
        heading: 'Meter Loading Error, Burden Voltage & Kelvin 4-Wire Sensing',
        explanation:
          'Real meters slightly affect sensitive high-impedance or micro-ohm measurements.',
        engineeringInsights: [
          'Voltmeter Loading: A 10 MΩ DMM reads accurate voltages across 10 kΩ dividers, but loads down 100 MΩ piezo sensors.',
          'Ammeter Burden: Shunt resistance + fuse drops a small voltage (V_burden = I × R_shunt) in low-voltage circuits.',
          '4-Wire Kelvin Method: Uses separate force and sense probes to ignore lead resistance when measuring milliohm battery shunts.',
        ],
        designCaution: 'Always inspect probe insulation and verify the red lead is in the VΩmA jack before measuring mains voltage.',
      },
    },
    termsExplained: [
      { term: 'Voltmeter', meaning: 'Instrument wired in parallel (across two points) to measure Voltage.' },
      { term: 'Ammeter', meaning: 'Instrument wired in series (inline) to measure Current.' },
      { term: 'Ohmmeter', meaning: 'Meter setting that measures Resistance—must only be used with power OFF.' },
      { term: 'Continuity Test', meaning: 'A fast beep test checking if two wire ends are connected with no break.' },
    ],
    componentIds: ['comp-multimeter', 'comp-fuse', 'comp-resistor'],
    practiceQuestions: [
      {
        question: 'You want to measure the voltage across a glowing LED on a breadboard. Should you unplug the LED leg or just touch the probes across its two legs?',
        hint: 'Voltage is always measured across (in parallel).',
        answer: 'Keep the circuit wired and gently touch the two probes across the LED’s two legs (in parallel).',
      },
      {
        question: 'Why must you turn OFF a battery or unplug a board before switching a multimeter to Resistance (Ω) mode?',
        hint: 'In Ω mode, the multimeter sends out its own tiny test voltage to measure ohms.',
        answer: 'External circuit voltage clashes with the meter’s internal test signal, giving false numbers or damaging the meter.',
      },
      {
        question: 'What happens if someone accidentally connects an Ammeter directly across a 12 V battery (+ to −)?',
        hint: 'Remember an ammeter has almost zero internal resistance.',
        answer: 'It causes a direct short circuit across the battery, instantly blowing the ammeter’s protective fuse!',
      },
    ],
    quiz: [
      {
        id: 'z10-q1',
        question: 'How should an Ammeter ALWAYS be connected in a circuit?',
        options: [
          'In Parallel across the battery',
          'In Series (inline) so circuit current flows through it',
          'With the power supply switched OFF',
          'Wrapped around the plastic insulation',
        ],
        correctIndex: 1,
        explanation: 'An ammeter must sit in series in the path so the same circuit current flows through its internal shunt.',
      },
      {
        id: 'z10-q2',
        question: 'If your digital voltmeter shows "-5.00 V", what does the minus sign mean?',
        options: [
          'The meter is broken',
          'The red and black test probes are touching opposite polarity (+ and − swapped)',
          'Resistance is negative',
          'It is measuring AC voltage',
        ],
        correctIndex: 1,
        explanation: 'Swapping red and black leads on a DC measurement simply adds a harmless minus sign showing reverse polarity.',
      },
      {
        id: 'z10-q3',
        question: 'Which property must an ideal Voltmeter have?',
        options: [
          'Very high (near-infinite) internal resistance so it steals almost no current',
          'Zero internal resistance',
          'A heating coil inside',
          'An AC-only diode',
        ],
        correctIndex: 0,
        explanation: 'High resistance lets a voltmeter measure voltage across two nodes without draining current from the circuit.',
      },
    ],
  },

  {
    id: 'zero-11-instruments',
    number: 11,
    title: 'Basic Electrical Laboratory Instruments',
    tagline: 'Get comfortable with the 4 tools on every college bench: Multimeter, DC Power Supply, Breadboard & Oscilloscope.',
    estimatedMinutes: 9,
    demoKey: 'instruments',
    simpleDefinition:
      'Laboratory instruments are your eyes and hands on the workbench—powering circuits safely, connecting components cleanly, and showing hidden electrical signals.',
    easyEnglish:
      'Walking into your 1st-year B.Tech lab can feel overwhelming with all those knobs and screens. Actually, there are just four friendly tools you will use again and again: (1) The Regulated DC Power Supply (an adjustable electronic battery with safety limits), (2) The Digital Multimeter (reads numbers for V, A, Ω, and continuity beeps), (3) The Breadboard (plug-and-play grid for building circuits), and (4) The Oscilloscope (a live TV screen that draws fast-moving waveforms over time!).',
    realLifeExample:
      'Think of a doctor’s clinic: a thermometer reads one number (like a Multimeter), while an ECG monitor draws your heartbeat wave over time (just like an Oscilloscope draws a 50 Hz AC wave!).',
    howItWorks:
      'On a DC Power Supply, you dial in your exact Voltage (like 5.0 V) and set a Current Limit so even if you make a wiring mistake, the machine caps current safely instead of smoking parts. Inside a Breadboard, hidden metal spring strips connect holes along outer horizontal power rails and inner 5-pin columns.',
    practicalApplication:
      'Prototyping mini-projects, verifying rectifier waveforms, testing sensor modules, and debugging broken connections with the continuity buzzer.',
    conceptBeforeFormula: {
      conceptFirst:
        'An Oscilloscope draws Voltage vertically (up/down) and Time horizontally (left-to-right). By counting grid squares ("divisions"), you immediately read signal height and cycle speed!',
      formula: 'Signal Voltage = Vertical Squares × Volts/Div   |   Cycle Time T = Horizontal Squares × Time/Div',
      symbolMeanings: [
        'Volts/Div = How many Volts one tall grid square represents',
        'Time/Div = How much time (ms or µs) one wide grid square represents',
        'Continuity Mode = Emits a loud beep whenever resistance is near 0 Ω',
      ],
    },
    levels: {
      beginner: {
        heading: 'Tour of Your 1st-Year Lab Bench (No Fear!)',
        explanation:
          'Know what each knob and strip does before your first lab practical exam.',
        keyPoints: [
          'Breadboard Power Rails (+ Red / − Blue): Run all the way left-to-right along the edges.',
          'Breadboard Middle Rows (a-b-c-d-e): Connected in 5-hole vertical columns; center trench separates top and bottom.',
          'DC Supply Current Knob: Acts as an electronic safety net—set it around 0.2 A–0.5 A for small breadboard labs.',
          'Multimeter Continuity Beep: Touch probes together → BEEP! Great for checking broken jumper wires.',
        ],
      },
      intermediate: {
        heading: 'Reading an Oscilloscope Grid & Function Generator Signals',
        explanation:
          'When working with AC or rectifier circuits, a Function Generator creates sine/square test waves and the Oscilloscope plots them.',
        workedExample:
          'Example: Suppose your Oscilloscope shows a sine wave stretching 4 squares from center-to-top while set to "2 V/div". Peak voltage = 4 × 2 V = 8 V peak! If one full wave spans 5 horizontal squares at "4 ms/div", Period T = 5 × 4 ms = 20 ms → Frequency f = 1/0.02 = 50 Hz!',
        circuitTip: 'Never plug both legs of an LED or resistor into the SAME 5-hole breadboard column—that shorts its two legs together on the hidden metal clip!',
      },
      advanced: {
        heading: 'Probe Attenuation (1× / 10×), Earth-Grounded Scopes & Triggering',
        explanation:
          'Oscilloscope BNC shield clips are usually tied to Mains Earth—meaning clipping the ground alligator onto a live non-isolated point can short-circuit!',
        engineeringInsights: [
          '10× Probe Mode: Increases probe input impedance from 1 MΩ to 10 MΩ and reduces probe capacitance, keeping fast edges sharp.',
          'Rising-Edge Trigger: Locks a repeating fast waveform still on the screen instead of letting it blur sideways.',
          'Current-Limited CC Mode: Bench supplies automatically switch from Constant Voltage (CV) to Constant Current (CC) when a fault pulls too many Amps.',
        ],
        designCaution: 'Only connect oscilloscope ground clips to true circuit 0 V ground—never across high-side live AC nodes.',
      },
    },
    termsExplained: [
      { term: 'DC Power Supply', meaning: 'Bench machine supplying adjustable, safe DC voltage with built-in current limiting.' },
      { term: 'Breadboard', meaning: 'Reusable hole-grid board with hidden metal strips for building circuits without solder.' },
      { term: 'Oscilloscope (CRO/DSO)', meaning: 'Screen instrument that plots how circuit voltage rises and falls over time.' },
      { term: 'Function Generator', meaning: 'Lab box that creates clean adjustable sine, square, and triangle test waves.' },
    ],
    componentIds: ['comp-breadboard', 'comp-multimeter', 'comp-switch'],
    practiceQuestions: [
      {
        question: 'If you place both legs of a 220 Ω resistor into the same 5-hole vertical column (say column 12 a and 12 e) on a breadboard, what happens?',
        hint: 'Remember how hidden metal strips run inside the middle section of a breadboard.',
        answer: 'Both legs are shorted together by the hidden metal clip underneath! Place legs across DIFFERENT columns (or across the center gap).',
      },
      {
        question: 'Which multimeter setting helps you find a broken jumper wire in 2 seconds using sound?',
        hint: 'It has a little sound-wave / diode icon.',
        answer: 'Continuity mode—a healthy wire beeps loudly; a broken wire stays silent.',
      },
      {
        question: 'Why does a Digital Storage Oscilloscope show things a Multimeter misses?',
        hint: 'Think about fast-changing waves like AC or rectifier ripples.',
        answer: 'A multimeter shows only one steady averaged number, while an oscilloscope draws the exact fast-changing wave shape in real time.',
      },
    ],
    quiz: [
      {
        id: 'z11-q1',
        question: 'How are the holes in the middle section (a–e) of a standard breadboard connected underneath?',
        options: [
          'In 5-hole vertical columns (a, b, c, d, e connected together)',
          'Every single hole on the whole board is shorted together',
          'Only diagonally',
          'They are not connected unless soldered',
        ],
        correctIndex: 0,
        explanation: 'Each 5-hole group (a through e) sits on one hidden spring clip, separated across the central IC trench.',
      },
      {
        id: 'z11-q2',
        question: 'Why is a Bench DC Power Supply safer than a big car battery for beginners?',
        options: [
          'You can set a low Current Limit so accidental wiring mistakes stop safely without fire',
          'It only outputs 0 Volts',
          'It creates AC only',
          'It never uses wires',
        ],
        correctIndex: 0,
        explanation: 'Built-in current limiting protects both students and small components if a breadboard wire shorts accidentally.',
      },
      {
        id: 'z11-q3',
        question: 'On an Oscilloscope screen, what does the vertical (Y) axis always show?',
        options: ['Time', 'Voltage', 'Resistance', 'Wire color'],
        correctIndex: 1,
        explanation: 'Oscilloscopes plot Voltage on the vertical axis versus Time on the horizontal axis.',
      },
    ],
  },

  {
    id: 'zero-12-machines',
    number: 12,
    title: 'Introduction to Electrical Machines',
    tagline: 'See how magnetism turns electricity into spinning motors, power-plant generators, and voltage-changing transformers.',
    estimatedMinutes: 10,
    demoKey: 'machines',
    simpleDefinition:
      'Electrical machines use invisible magnetic fields to turn electrical energy into spinning motion (Motors), spinning motion into electricity (Generators), or one AC voltage into another (Transformers).',
    easyEnglish:
      'Have you ever felt two magnets snap together or push fiercely apart? Every electric motor and generator works on that exact magnetic push-and-pull! When electricity flows through a copper coil, it turns that coil into an electromagnet. Place it inside another magnet, and it spins continuously (Motor). Flip it around—spin a copper coil near a magnet by hand, water, or wind, and electricity pops out of the wires (Generator)!',
    realLifeExample:
      'Your ceiling fan and washing machine use AC Induction Motors; electric scooters and toy cars use DC/BLDC Motors; hydropower dams spin giant Generators; and pole-mounted gray boxes outside your college are Transformers.',
    howItWorks:
      'Every rotating machine has two main parts: a stationary outer frame (Stator) and a spinning inner shaft (Rotor). Magnets and copper coils create invisible magnetic lines (flux). Pushing current creates force (Motor), rotating flux induces voltage (Generator), and pulsating AC flux in a shared iron core transfers power between coils (Transformer).',
    practicalApplication:
      'Powering electric trains and EVs, pumping water to hostel overhead tanks, driving factory conveyors, and stepping grid voltages safely for homes.',
    conceptBeforeFormula: {
      conceptFirst:
        'Three simple rules run all machines: (1) Current in a magnetic field feels a push (Motor), (2) Moving a coil across a magnetic field creates Voltage (Generator), and (3) Changing AC magnetism shared between two coils scales Voltage by turn count (Transformer).',
      formula: 'Transformer Ratio: V1 / V2 = N1 / N2   |   Motor Power: P = Torque × Speed',
      symbolMeanings: [
        'N1, N2 = Number of copper wire turns on Primary and Secondary coils',
        'Torque = Twisting force turning the motor shaft',
        'Back-EMF = Voltage naturally generated inside a spinning motor that limits running current',
      ],
    },
    levels: {
      beginner: {
        heading: 'The 3 Machine Families Made Simple',
        explanation:
          'Every electrical machine you will study in 2nd and 3rd year belongs to one of these three friendly groups.',
        keyPoints: [
          'Motor: Electricity IN → Spinning Motion OUT (fans, EVs, water pumps).',
          'Generator: Spinning Motion IN → Electricity OUT (wind turbines, diesel backup sets).',
          'Transformer: AC Voltage IN → Higher or Lower AC Voltage OUT (no moving parts!).',
        ],
      },
      intermediate: {
        heading: 'Transformer Turns Ratio & Why Motors Pull Extra Current at Startup',
        explanation:
          'Count the coil turns to predict transformer output, and see why lights briefly dim when a heavy water pump kicks ON.',
        workedExample:
          'Transformer Example: Primary has 1,000 turns plugged into 230 V AC. Secondary has 100 turns (10× fewer). Output voltage V2 = 230 V ÷ 10 = 23 V AC! Motor Startup: At 0 RPM, a motor generates zero opposing Back-EMF, so startup current briefly spikes 4–6× higher until it reaches normal speed.',
        circuitTip: 'Transformers ONLY work on AC—plugging a 12 V DC battery into a transformer will NOT transfer steady output and overheats the coil!',
      },
      advanced: {
        heading: 'Faraday’s Law, Lorentz Force, Slip & Machine Efficiency',
        explanation:
          'Electromechanical energy conversion obeys Faraday’s induction law and Lorentz force (F = B·I·L), achieving 85%–98% efficiency in industrial ratings.',
        engineeringInsights: [
          'Laminated Iron Cores: Thin insulated steel sheets stack together to block swirling Eddy Currents and keep cores cool.',
          'AC Induction Rotor: Uses a rotating stator field to induce rotor currents wirelessly—no carbon brushes needed!',
          'Copper vs. Iron Losses: I²R winding heat depends on load current; hysteresis/eddy core loss depends on voltage and frequency.',
        ],
        designCaution: 'Never disconnect a loaded transformer or stall a DC motor shaft—both risk severe insulation overheating.',
      },
    },
    termsExplained: [
      { term: 'Stator & Rotor', meaning: 'Stator is the stationary outer shell of a motor/generator; Rotor is the spinning inner shaft.' },
      { term: 'Electromagnet', meaning: 'A copper coil that acts like a magnet only while electric current flows through it.' },
      { term: 'Transformer', meaning: 'A static iron-and-copper machine that steps AC voltage up or down using magnetic coupling.' },
      { term: 'Back-EMF', meaning: 'Self-generated opposing voltage inside a spinning motor that naturally keeps running current safe.' },
    ],
    componentIds: ['comp-transformer', 'comp-dc-motor', 'comp-inductor'],
    practiceQuestions: [
      {
        question: 'In one sentence each, what goes IN and what comes OUT of a Motor vs. a Generator?',
        hint: 'They are exact opposites!',
        answer: 'Motor: Electricity goes IN, spinning motion comes OUT. Generator: Spinning motion goes IN, electricity comes OUT.',
      },
      {
        question: 'A transformer has 200 turns on its input coil (20 V AC) and 100 turns on its output coil. What voltage comes out?',
        hint: 'Output has half as many turns as input.',
        answer: '10 V AC (half the turns gives half the voltage).',
      },
      {
        question: 'Why does a transformer NOT work with a steady DC battery?',
        hint: 'What kind of magnetic field does a transformer need to induce voltage in the second coil?',
        answer: 'A steady DC battery creates a motionless magnetic field; transformers require a continuously changing AC magnetic field.',
      },
    ],
    quiz: [
      {
        id: 'z12-q1',
        question: 'Which electrical machine has NO spinning or moving parts?',
        options: ['DC Motor', 'Induction Motor', 'Transformer', 'Wind Generator'],
        correctIndex: 2,
        explanation: 'A transformer transfers energy purely through changing magnetic fields inside a stationary laminated iron core.',
      },
      {
        id: 'z12-q2',
        question: 'What are the two main physical parts of any rotating motor or generator?',
        options: [
          'Anode and Cathode',
          'Stator (stationary) and Rotor (spinning)',
          'Base and Collector',
          'Fuse and Breadboard',
        ],
        correctIndex: 1,
        explanation: 'The stationary outer magnetic frame is the Stator and the rotating shaft/winding inside is the Rotor.',
      },
      {
        id: 'z12-q3',
        question: 'Why does a motor draw extra high current for a split second right when you turn it ON?',
        options: [
          'At standstill, there is no spinning Back-EMF yet to oppose the supply voltage',
          'The plastic fan blades attract electrons',
          'Copper turns into an insulator at 0 RPM',
          'Transformers turn DC into AC',
        ],
        correctIndex: 0,
        explanation: 'As the rotor speeds up, generated Back-EMF rises and naturally lowers the running current.',
      },
    ],
  },
];
