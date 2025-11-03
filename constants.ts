
import { Question, SubjectId } from './types';

export const QUESTIONS_PER_EXAM = 10;
export const TIME_PER_QUESTION_SECONDS = 90;

// FIX: Changed type from Omit<Question, 'difficulty'>[] to Question[] to match the data.
const allQuestions: Question[] = [
    {
      "id": "ENG-001", "subject": "English Language", "topic": "Grammar", "difficulty": "Easy", "question_text": "Choose the correctly punctuated sentence.",
      "options": { "A": "Its raining outside.", "B": "It's raining outside.", "C": "Its' raining outside.", "D": "Its raining, outside." }, "correct_option": "B", "explanation": "'It's' = it is."
    },
    {
      "id": "ENG-002", "subject": "English Language", "topic": "Vocabulary", "difficulty": "Medium", "question_text": "Which word is a synonym of 'abundant'?",
      "options": { "A": "Scarce", "B": "Plentiful", "C": "Meagre", "D": "Rare" }, "correct_option": "B", "explanation": "Plentiful = abundant."
    },
    {
      "id": "ENG-003", "subject": "English Language", "topic": "Grammar", "difficulty": "Easy", "question_text": "Choose the correct article: '__ hour ago'.",
      "options": { "A": "A", "B": "An", "C": "The", "D": "No article" }, "correct_option": "B", "explanation": "An hour (hour begins with vowel sound)."
    },
    {
      "id": "ENG-004", "subject": "English Language", "topic": "Comprehension", "difficulty": "Medium", "question_text": "Which sentence is in passive voice?",
      "options": { "A": "The teacher marked the scripts.", "B": "The scripts were marked by the teacher.", "C": "The teacher is marking the scripts.", "D": "The teacher will mark the scripts." }, "correct_option": "B", "explanation": "Subject receives the action."
    },
    {
      "id": "ENG-005", "subject": "English Language", "topic": "Spelling", "difficulty": "Easy", "question_text": "Choose the correctly spelled word.",
      "options": { "A": "Accomodate", "B": "Acomodate", "C": "Accommodate", "D": "Acommodate" }, "correct_option": "C", "explanation": "Accommodate has double c and m."
    },
    {
      "id": "ENG-006", "subject": "English Language", "topic": "Grammar", "difficulty": "Medium", "question_text": "Identify the conjunction: 'She smiled but did not speak.'",
      "options": { "A": "She", "B": "smiled", "C": "but", "D": "did" }, "correct_option": "C", "explanation": "'but' joins clauses."
    },
    {
      "id": "ENG-007", "subject": "English Language", "topic": "Grammar", "difficulty": "Medium", "question_text": "Pick the correct comparative form of 'good'.",
      "options": { "A": "Gooder", "B": "More good", "C": "Better", "D": "Best" }, "correct_option": "C", "explanation": "Comparative of good is better."
    },
    {
      "id": "ENG-008", "subject": "English Language", "topic": "Vocabulary", "difficulty": "Hard", "question_text": "What does 'ubiquitous' mean?",
      "options": { "A": "Rare", "B": "Everywhere", "C": "Hidden", "D": "Ancient" }, "correct_option": "B", "explanation": "Ubiquitous = present everywhere."
    },
    {
      "id": "ENG-009", "subject": "English Language", "topic": "Structure", "difficulty": "Medium", "question_text": "Identify the direct object: 'She wrote a letter.'",
      "options": { "A": "She", "B": "wrote", "C": "a letter", "D": "none" }, "correct_option": "C", "explanation": "Direct object receives action."
    },
    {
      "id": "ENG-010", "subject": "English Language", "topic": "Tense", "difficulty": "Easy", "question_text": "Which sentence is in future tense?",
      "options": { "A": "She walked home.", "B": "She is walking home.", "C": "She will walk home.", "D": "She had walked home." }, "correct_option": "C", "explanation": "'Will' indicates future."
    },
    {
      "id": "MTH-001", "subject": "Mathematics", "topic": "Algebra", "difficulty": "Easy", "question_text": "If f(x)=2x^2-3x+5, what is f(2)?",
      "options": { "A": "7", "B": "9", "C": "11", "D": "13" }, "correct_option": "C", "explanation": "2*4-6+5=11."
    },
    {
      "id": "MTH-002", "subject": "Mathematics", "topic": "Coordinates", "difficulty": "Medium", "question_text": "Gradient of line through (1,2) and (4,8) is:",
      "options": { "A": "2", "B": "3", "C": "6", "D": "1/2" }, "correct_option": "A", "explanation": "(8-2)/(4-1)=6/3=2."
    },
    {
      "id": "MTH-003", "subject": "Mathematics", "topic": "Algebra", "difficulty": "Easy", "question_text": "Solve 3x-7=2x+5 for x.",
      "options": { "A": "12", "B": "-12", "C": "2", "D": "-2" }, "correct_option": "A", "explanation": "3x - 2x = 5 + 7 => x = 12."
    },
    {
      "id": "MTH-004", "subject": "Mathematics", "topic": "Numbers", "difficulty": "Easy", "question_text": "What is sqrt(81)?",
      "options": { "A": "9", "B": "-9", "C": "0", "D": "8" }, "correct_option": "A", "explanation": "Square root of 81 is 9."
    },
    {
      "id": "MTH-005", "subject": "Mathematics", "topic": "Geometry", "difficulty": "Medium", "question_text": "Area of a 3-4-5 right triangle is:",
      "options": { "A": "6", "B": "7", "C": "5", "D": "12" }, "correct_option": "A", "explanation": "Area = (3*4)/2 = 6."
    },
    {
      "id": "MTH-006", "subject": "Mathematics", "topic": "Number Theory", "difficulty": "Easy", "question_text": "LCM of 12 and 15 is:",
      "options": { "A": "60", "B": "180", "C": "30", "D": "45" }, "correct_option": "A", "explanation": "Prime factors yield 60."
    },
    {
      "id": "MTH-007", "subject": "Mathematics", "topic": "Calculus", "difficulty": "Medium", "question_text": "Derivative of x^3 is:",
      "options": { "A": "3x^2", "B": "x^2", "C": "3x", "D": "x^3" }, "correct_option": "A", "explanation": "Power rule: 3x^2."
    },
    {
      "id": "MTH-008", "subject": "Mathematics", "topic": "Equations", "difficulty": "Easy", "question_text": "Solve |x| = 5.",
      "options": { "A": "x=5 only", "B": "x=-5 only", "C": "x=±5", "D": "No solution" }, "correct_option": "C", "explanation": "Absolute value yields ±5."
    },
    {
      "id": "MTH-009", "subject": "Mathematics", "topic": "Matrices", "difficulty": "Medium", "question_text": "Determinant of [[1,2],[3,4]] is:",
      "options": { "A": "-2", "B": "2", "C": "-5", "D": "5" }, "correct_option": "A", "explanation": "1*4-2*3 = -2."
    },
    {
      "id": "MTH-010", "subject": "Mathematics", "topic": "Probability", "difficulty": "Easy", "question_text": "If P=0.2, probability of not P is:",
      "options": { "A": "0.8", "B": "0.2", "C": "1.2", "D": "0" }, "correct_option": "A", "explanation": "1-0.2 = 0.8."
    },
    {
      "id": "PHY-001", "subject": "Physics", "topic": "Units", "difficulty": "Easy", "question_text": "SI unit of force is:",
      "options": { "A": "Newton", "B": "Joule", "C": "Pascal", "D": "Watt" }, "correct_option": "A", "explanation": "Force unit = Newton (N)."
    },
    {
      "id": "PHY-002", "subject": "Physics", "topic": "Waves", "difficulty": "Medium", "question_text": "Speed of light in vacuum approx.:",
      "options": { "A": "3 x 10^8 m/s", "B": "3 x 10^6 m/s", "C": "3 x 10^5 m/s", "D": "3 x 10^3 m/s" }, "correct_option": "A", "explanation": "Approximately 3x10^8 m/s."
    },
    {
      "id": "PHY-003", "subject": "Physics", "topic": "Electricity", "difficulty": "Easy", "question_text": "Ohm's law is V = ?",
      "options": { "A": "IR", "B": "I/R", "C": "I+R", "D": "I^2 R" }, "correct_option": "A", "explanation": "V = I * R."
    },
    {
      "id": "PHY-004", "subject": "Physics", "topic": "Waves", "difficulty": "Easy", "question_text": "Unit of frequency is:",
      "options": { "A": "Hz", "B": "N", "C": "J", "D": "s" }, "correct_option": "A", "explanation": "Hertz measures frequency."
    },
    {
      "id": "PHY-005", "subject": "Physics", "topic": "Materials", "difficulty": "Medium", "question_text": "What happens to resistance of most metals when temperature rises?",
      "options": { "A": "Decreases", "B": "Increases", "C": "Unchanged", "D": "Becomes zero" }, "correct_option": "B", "explanation": "Resistance usually increases with temperature."
    },
    {
      "id": "PHY-006", "subject": "Physics", "topic": "Mechanics", "difficulty": "Easy", "question_text": "Acceleration due to gravity near Earth's surface is approx.:",
      "options": { "A": "9.8 m/s^2", "B": "98 m/s^2", "C": "0.98 m/s^2", "D": "9.8 km/s^2" }, "correct_option": "A", "explanation": "Standard g = 9.8 m/s^2."
    },
    {
      "id": "PHY-007", "subject": "Physics", "topic": "Electricity", "difficulty": "Medium", "question_text": "Energy stored in capacitor is given by:",
      "options": { "A": "1/2 CV^2", "B": "CV^2", "C": "QV", "D": "1/2 QV" }, "correct_option": "A", "explanation": "Formula 0.5 * C * V^2."
    },
    {
      "id": "PHY-008", "subject": "Physics", "topic": "Electricity", "difficulty": "Easy", "question_text": "Unit of electric charge is:",
      "options": { "A": "Coulomb", "B": "Ohm", "C": "Volt", "D": "Tesla" }, "correct_option": "A", "explanation": "Charge unit = Coulomb (C)."
    },
    {
      "id": "PHY-009", "subject": "Physics", "topic": "Waves", "difficulty": "Medium", "question_text": "Sound travels fastest in which medium?",
      "options": { "A": "Gas", "B": "Liquid", "C": "Solid", "D": "Vacuum" }, "correct_option": "C", "explanation": "Sound travels fastest in solids."
    },
    {
      "id": "PHY-010", "subject": "Physics", "topic": "Devices", "difficulty": "Easy", "question_text": "Which converts chemical to electrical energy?",
      "options": { "A": "Battery", "B": "Motor", "C": "Transformer", "D": "Diode" }, "correct_option": "A", "explanation": "Battery produces electrical energy from chemistry."
    },
    {
      "id": "CHM-001", "subject": "Chemistry", "topic": "Atoms", "difficulty": "Easy", "question_text": "Atomic number equals number of:",
      "options": { "A": "Protons", "B": "Neutrons", "C": "Electrons only", "D": "Protons+neutrons" }, "correct_option": "A", "explanation": "Atomic number = protons."
    },
    {
      "id": "CHM-002", "subject": "Chemistry", "topic": "Acids/Bases", "difficulty": "Easy", "question_text": "pH of neutral water at 25°C is:",
      "options": { "A": "7", "B": "1", "C": "14", "D": "0" }, "correct_option": "A", "explanation": "Neutral pH = 7 at 25°C."
    },
    {
      "id": "CHM-003", "subject": "Chemistry", "topic": "Compounds", "difficulty": "Easy", "question_text": "Formula of sodium chloride is:",
      "options": { "A": "NaCl", "B": "Na2Cl", "C": "ClNa2", "D": "NaCl2" }, "correct_option": "A", "explanation": "Table salt = NaCl."
    },
    {
      "id": "CHM-004", "subject": "Chemistry", "topic": "Bonding", "difficulty": "Medium", "question_text": "Covalent bond involves:",
      "options": { "A": "Sharing electrons", "B": "Transfer of electrons", "C": "Attraction of ions", "D": "Nuclear fusion" }, "correct_option": "A", "explanation": "Covalent = sharing electrons."
    },
    {
      "id": "CHM-005", "subject": "Chemistry", "topic": "Reactions", "difficulty": "Easy", "question_text": "Gas evolved when acid reacts with carbonate:",
      "options": { "A": "CO2", "B": "O2", "C": "H2", "D": "N2" }, "correct_option": "A", "explanation": "Acid + carbonate -> CO2."
    },
    {
      "id": "CHM-006", "subject": "Chemistry", "topic": "Groups", "difficulty": "Easy", "question_text": "Which is an alkali metal?",
      "options": { "A": "Sodium", "B": "Calcium", "C": "Iron", "D": "Carbon" }, "correct_option": "A", "explanation": "Sodium is an alkali metal."
    },
    {
      "id": "CHM-007", "subject": "Chemistry", "topic": "Formulas", "difficulty": "Medium", "question_text": "Empirical formula gives:",
      "options": { "A": "Simplest ratio", "B": "Exact atoms", "C": "Molecular mass", "D": "Structural formula" }, "correct_option": "A", "explanation": "Empirical = simplest ratio."
    },
    {
      "id": "CHM-008", "subject": "Chemistry", "topic": "Kinetics", "difficulty": "Medium", "question_text": "A catalyst:",
      "options": { "A": "Speeds up reaction without being consumed", "B": "Gets consumed", "C": "Stops reaction", "D": "Changes product" }, "correct_option": "A", "explanation": "Catalyst speeds up reaction."
    },
    {
      "id": "CHM-009", "subject": "Chemistry", "topic": "Shapes", "difficulty": "Medium", "question_text": "Electron pair geometry of CH4 is:",
      "options": { "A": "Tetrahedral", "B": "Linear", "C": "Trigonal planar", "D": "Bent" }, "correct_option": "A", "explanation": "CH4 is tetrahedral."
    },
    {
      "id": "CHM-010", "subject": "Chemistry", "topic": "Redox", "difficulty": "Medium", "question_text": "Oxidation is:",
      "options": { "A": "Loss of electrons", "B": "Gain of electrons", "C": "Gain of protons", "D": "Nuclear decay" }, "correct_option": "A", "explanation": "Oxidation = loss of electrons."
    },
    {
      "id": "BIO-001", "subject": "Biology", "topic": "Cell", "difficulty": "Easy", "question_text": "Basic unit of life is:",
      "options": { "A": "Cell", "B": "Tissue", "C": "Organ", "D": "Molecule" }, "correct_option": "A", "explanation": "Cell is basic life unit."
    },
    {
      "id": "BIO-002", "subject": "Biology", "topic": "Photosynthesis", "difficulty": "Easy", "question_text": "Photosynthesis occurs mainly in:",
      "options": { "A": "Chloroplast", "B": "Mitochondria", "C": "Nucleus", "D": "Ribosome" }, "correct_option": "A", "explanation": "Chloroplast houses photosynthesis."
    },
    {
      "id": "BIO-003", "subject": "Biology", "topic": "Genetics", "difficulty": "Medium", "question_text": "DNA stands for:",
      "options": { "A": "Deoxyribonucleic acid", "B": "Deoxyribose nucleic acid", "C": "Dicarboxy nucleic acid", "D": "None" }, "correct_option": "A", "explanation": "DNA full form is Deoxyribonucleic acid."
    },
    {
      "id": "BIO-004", "subject": "Biology", "topic": "Immunology", "difficulty": "Medium", "question_text": "Human blood type with both A and B antigens is:",
      "options": { "A": "AB", "B": "O", "C": "A", "D": "B" }, "correct_option": "A", "explanation": "AB has both antigens."
    },
    {
      "id": "BIO-005", "subject": "Biology", "topic": "Systems", "difficulty": "Medium", "question_text": "Which organ filters blood?",
      "options": { "A": "Kidney", "B": "Liver", "C": "Heart", "D": "Lungs" }, "correct_option": "A", "explanation": "Kidney filters blood."
    },
    {
      "id": "BIO-006", "subject": "Biology", "topic": "Cell division", "difficulty": "Easy", "question_text": "Mitosis results in how many daughter cells?",
      "options": { "A": "2", "B": "4", "C": "3", "D": "1" }, "correct_option": "A", "explanation": "Mitosis yields 2 identical cells."
    },
    {
      "id": "BIO-007", "subject": "Biology", "topic": "Nutrition", "difficulty": "Easy", "question_text": "Which is not a macronutrient?",
      "options": { "A": "Vitamins", "B": "Carbohydrates", "C": "Proteins", "D": "Fats" }, "correct_option": "A", "explanation": "Vitamins are micronutrients."
    },
    {
      "id": "BIO-008", "subject": "Biology", "topic": "Plant physiology", "difficulty": "Medium", "question_text": "Process by which plants lose water vapour is:",
      "options": { "A": "Transpiration", "B": "Respiration", "C": "Photosynthesis", "D": "Excretion" }, "correct_option": "A", "explanation": "Transpiration = water loss via leaves."
    },
    {
      "id": "BIO-009", "subject": "Biology", "topic": "Enzymes", "difficulty": "Medium", "question_text": "Enzymes are:",
      "options": { "A": "Biological catalysts", "B": "Hormones", "C": "Vitamins", "D": "Antibodies" }, "correct_option": "A", "explanation": "Enzymes catalyze biochemical reactions."
    },
    {
      "id": "BIO-010", "subject": "Biology", "topic": "Excretion", "difficulty": "Medium", "question_text": "Functional unit of the kidney is:",
      "options": { "A": "Nephron", "B": "Alveolus", "C": "Neuron", "D": "Hepatocyte" }, "correct_option": "A", "explanation": "Nephron filters and forms urine."
    },
    {
      "id": "ECO-001", "subject": "Economics", "topic": "Basic concepts", "difficulty": "Easy", "question_text": "Economics studies:",
      "options": { "A": "Choice under scarcity", "B": "Only money printing", "C": "Weather patterns", "D": "Biology" }, "correct_option": "A", "explanation": "Economics studies choices under scarcity."
    },
    {
      "id": "ECO-002", "subject": "Economics", "topic": "Demand", "difficulty": "Medium", "question_text": "Law of demand states that, ceteris paribus, price and quantity demanded are:",
      "options": { "A": "Directly related", "B": "Inversely related", "C": "Unrelated", "D": "Equal" }, "correct_option": "B", "explanation": "Higher price => lower demand (c.p.)."
    },
    {
      "id": "ECO-003", "subject": "Economics", "topic": "Supply", "difficulty": "Medium", "question_text": "A supply curve typically slopes:",
      "options": { "A": "Upwards", "B": "Downwards", "C": "Vertical", "D": "Horizontal" }, "correct_option": "A", "explanation": "Supply increases with price."
    },
    {
      "id": "ECO-004", "subject": "Economics", "topic": "Markets", "difficulty": "Medium", "question_text": "Market equilibrium occurs where:",
      "options": { "A": "Demand equals supply", "B": "Only supply exists", "C": "Only demand exists", "D": "Prices are zero" }, "correct_option": "A", "explanation": "Equilibrium where Qd = Qs."
    },
    {
      "id": "ECO-005", "subject": "Economics", "topic": "Money", "difficulty": "Easy", "question_text": "Primary function of money includes:",
      "options": { "A": "Medium of exchange", "B": "Light source", "C": "Food", "D": "Clothing" }, "correct_option": "A", "explanation": "Money acts as medium of exchange."
    },
    {
      "id": "GEG-001", "subject": "Geography", "topic": "Physical geography", "difficulty": "Easy", "question_text": "The layer of air surrounding Earth is called:",
      "options": { "A": "Atmosphere", "B": "Hydrosphere", "C": "Lithosphere", "D": "Biosphere" }, "correct_option": "A", "explanation": "Atmosphere = layer of gases."
    },
    {
      "id": "GEG-002", "subject": "Geography", "topic": "Maps", "difficulty": "Medium", "question_text": "Scale 1:100,000 means 1 cm on map equals:",
      "options": { "A": "1 km", "B": "1000 m", "C": "1000 cm", "D": "100,000 cm" }, "correct_option": "D", "explanation": "1:100,000 -> 1 cm = 100,000 cm = 1 km, but D is the direct conversion."
    },
    {
      "id": "GEG-003", "subject": "Geography", "topic": "Weather", "difficulty": "Easy", "question_text": "Instrument to measure rainfall is:",
      "options": { "A": "Rain gauge", "B": "Barometer", "C": "Thermometer", "D": "Anemometer" }, "correct_option": "A", "explanation": "Rain gauge measures precipitation."
    },
    {
      "id": "GEG-004", "subject": "Geography", "topic": "Rivers", "difficulty": "Medium", "question_text": "Mouth of a river is where it:",
      "options": { "A": "Enters sea", "B": "Starts", "C": "Has waterfalls", "D": "Is dry" }, "correct_option": "A", "explanation": "Mouth flows into larger body."
    },
    {
      "id": "GEG-005", "subject": "Geography", "topic": "Rocks", "difficulty": "Medium", "question_text": "Igneous rock forms from:",
      "options": { "A": "Solidified magma", "B": "Sediments", "C": "Metamorphism", "D": "Biological remains" }, "correct_option": "A", "explanation": "Igneous from cooling magma."
    },
    {
      "id": "GOV-001", "subject": "Government", "topic": "Civics", "difficulty": "Easy", "question_text": "A constitution is:",
      "options": { "A": "Supreme law of a country", "B": "A tax", "C": "A trade agreement", "D": "A sport" }, "correct_option": "A", "explanation": "Constitution is supreme law."
    },
    {
      "id": "GOV-002", "subject": "Government", "topic": "Systems", "difficulty": "Medium", "question_text": "Separation of powers divides government into:",
      "options": { "A": "Legislative, Executive, Judicial", "B": "North, South, East", "C": "Wealth classes", "D": "Religions" }, "correct_option": "A", "explanation": "Three branches of government."
    },
    {
      "id": "GOV-003", "subject": "Government", "topic": "Elections", "difficulty": "Medium", "question_text": "Universal suffrage means:",
      "options": { "A": "All adults can vote", "B": "Only rich vote", "C": "Only men vote", "D": "No one votes" }, "correct_option": "A", "explanation": "Universal suffrage = all adult citizens vote."
    },
    {
      "id": "GOV-004", "subject": "Government", "topic": "Constitution", "difficulty": "Hard", "question_text": "Judicial review is power to:",
      "options": { "A": "Interpret constitutionality of laws", "B": "Pass laws", "C": "Collect taxes", "D": "Execute laws" }, "correct_option": "A", "explanation": "Courts can review laws' constitutionality."
    },
    {
      "id": "GOV-005", "subject": "Government", "topic": "Political parties", "difficulty": "Medium", "question_text": "A two-party system means:",
      "options": { "A": "Two dominant parties", "B": "Two candidates only", "C": "Two governments", "D": "No opposition" }, "correct_option": "A", "explanation": "Two major parties dominate politics."
    },
    {
      "id": "LIT-001", "subject": "Literature-in-English", "topic": "Poetry", "difficulty": "Medium", "question_text": "A stanza in poetry is:",
      "options": { "A": "A grouped set of lines", "B": "An author", "C": "A rhyme scheme only", "D": "A novel chapter" }, "correct_option": "A", "explanation": "Stanza = grouped lines in poem."
    },
    {
      "id": "LIT-002", "subject": "Literature-in-English", "topic": "Drama", "difficulty": "Medium", "question_text": "A soliloquy is:",
      "options": { "A": "Character speaking alone on stage", "B": "Song", "C": "Stage direction", "D": "Dialogue between two" }, "correct_option": "A", "explanation": "Soliloquy reveals inner thoughts."
    },
    {
      "id": "LIT-003", "subject": "Literature-in-English", "topic": "Prose", "difficulty": "Easy", "question_text": "Narrator who uses 'I' is called:",
      "options": { "A": "First-person narrator", "B": "Third-person", "C": "Omniscient", "D": "None" }, "correct_option": "A", "explanation": "'I' indicates first-person perspective."
    },
    {
      "id": "LIT-004", "subject": "Literature-in-English", "topic": "Poetry", "difficulty": "Hard", "question_text": "Metaphor compares by:",
      "options": { "A": "Directly equating two things", "B": "Using like or as", "C": "Listing items", "D": "Counting" }, "correct_option": "A", "explanation": "Metaphor is direct comparison."
    },
    {
      "id": "LIT-005", "subject": "Literature-in-English", "topic": "Drama", "difficulty": "Medium", "question_text": "Protagonist is:",
      "options": { "A": "Main character", "B": "Villain only", "C": "Audience member", "D": "Stagehand" }, "correct_option": "A", "explanation": "Protagonist = main character."
    },
    {
      "id": "COM-001", "subject": "Commerce", "topic": "Trade", "difficulty": "Easy", "question_text": "Commerce deals with:",
      "options": { "A": "Exchange of goods and services", "B": "Only agriculture", "C": "Only religion", "D": "Only education" }, "correct_option": "A", "explanation": "Commerce = trade activities."
    },
    {
      "id": "COM-002", "subject": "Commerce", "topic": "Business types", "difficulty": "Medium", "question_text": "Sole proprietorship is owned by:",
      "options": { "A": "One person", "B": "Two or more", "C": "Government", "D": "Public" }, "correct_option": "A", "explanation": "Single owner business."
    },
    {
      "id": "COM-003", "subject": "Commerce", "topic": "Banking", "difficulty": "Medium", "question_text": "A cheque is:",
      "options": { "A": "Order to bank to pay", "B": "Loan", "C": "Bond", "D": "Stock" }, "correct_option": "A", "explanation": "Cheque instructs payment."
    },
    {
      "id": "COM-004", "subject": "Commerce", "topic": "Transport", "difficulty": "Easy", "question_text": "Insurance protects against:",
      "options": { "A": "Risk/loss", "B": "Profit", "C": "Advertising", "D": "Marketing" }, "correct_option": "A", "explanation": "Insurance mitigates risk."
    },
    {
      "id": "COM-005", "subject": "Commerce", "topic": "Marketing", "difficulty": "Medium", "question_text": "Market segmentation divides customers by:",
      "options": { "A": "Characteristics/demographics", "B": "Same product", "C": "Single price", "D": "No choice" }, "correct_option": "A", "explanation": "Segmentation groups similar customers."
    },
    {
      "id": "ACC-001", "subject": "Accounting", "topic": "Principles", "difficulty": "Easy", "question_text": "Accounting records transactions in:",
      "options": { "A": "Financial terms", "B": "Stories", "C": "Maps", "D": "Weather" }, "correct_option": "A", "explanation": "Accounting uses monetary terms."
    },
    {
      "id": "ACC-002", "subject": "Accounting", "topic": "Equation", "difficulty": "Easy", "question_text": "Accounting equation: Assets = ?",
      "options": { "A": "Liabilities + Equity", "B": "Revenue + Expense", "C": "Cash only", "D": "Assets + Liabilities" }, "correct_option": "A", "explanation": "Assets = Liabilities + Owner's Equity."
    },
    {
      "id": "ACC-003", "subject": "Accounting", "topic": "Books", "difficulty": "Medium", "question_text": "Ledger contains:",
      "options": { "A": "Accounts", "B": "Customers only", "C": "Tax forms", "D": "Suppliers only" }, "correct_option": "A", "explanation": "Ledger holds all accounts."
    },
    {
      "id": "ACC-004", "subject": "Accounting", "topic": "Journals", "difficulty": "Medium", "question_text": "Double-entry bookkeeping requires:",
      "options": { "A": "Debit and credit entries", "B": "Only debit entries", "C": "No entries", "D": "Only totals" }, "correct_option": "A", "explanation": "Every transaction has debit and credit."
    },
    {
      "id": "ACC-005", "subject": "Accounting", "topic": "Financial statements", "difficulty": "Medium", "question_text": "Income statement shows:",
      "options": { "A": "Revenue and expenses", "B": "Assets only", "C": "Transactions list", "D": "Company policies" }, "correct_option": "A", "explanation": "It reports profit or loss."
    },
    {
      "id": "ICT-001", "subject": "Computer Studies / ICT", "topic": "Basics", "difficulty": "Easy", "question_text": "CPU stands for:",
      "options": { "A": "Central Processing Unit", "B": "Computer Power Unit", "C": "Central Printer Unit", "D": "Control Panel Unit" }, "correct_option": "A", "explanation": "CPU = Central Processing Unit."
    },
    {
      "id": "ICT-002", "subject": "Computer Studies / ICT", "topic": "Software", "difficulty": "Easy", "question_text": "OS means:",
      "options": { "A": "Operating System", "B": "Optical Sensor", "C": "Output Stream", "D": "Open Source" }, "correct_option": "A", "explanation": "OS = Operating System."
    },
    {
      "id": "ICT-003", "subject": "Computer Studies / ICT", "topic": "Internet", "difficulty": "Medium", "question_text": "HTTP is used for:",
      "options": { "A": "Web communication", "B": "Printing", "C": "Power supply", "D": "File compression" }, "correct_option": "A", "explanation": "HTTP is web protocol."
    },
    {
      "id": "ICT-004", "subject": "Computer Studies / ICT", "topic": "Hardware", "difficulty": "Medium", "question_text": "RAM is used for:",
      "options": { "A": "Temporary data storage", "B": "Permanent storage", "C": "Powering GPU", "D": "Cooling" }, "correct_option": "A", "explanation": "RAM stores data temporarily."
    },
    {
      "id": "ICT-005", "subject": "Computer Studies / ICT", "topic": "Networks", "difficulty": "Medium", "question_text": "LAN stands for:",
      "options": { "A": "Local Area Network", "B": "Large Area Network", "C": "Long Access Node", "D": "Local Access Number" }, "correct_option": "A", "explanation": "LAN = Local Area Network."
    }
  ];
  

const subjectNameMap: Record<string, SubjectId> = {
    "Mathematics": SubjectId.Mathematics,
    "English Language": SubjectId.English,
    "Physics": SubjectId.Physics,
    "Chemistry": SubjectId.Chemistry,
    "Biology": SubjectId.Biology,
    "Economics": SubjectId.Economics,
    "Geography": SubjectId.Geography,
    "Government": SubjectId.Government,
    "Literature-in-English": SubjectId.Literature,
    "Commerce": SubjectId.Commerce,
    "Accounting": SubjectId.Accounting,
    "Computer Studies / ICT": SubjectId.ICT,
  };
  
const groupedQuestions = allQuestions.reduce((acc, q) => {
    const subjectId = subjectNameMap[q.subject];
    if (subjectId) {
        if (!acc[subjectId]) {
            acc[subjectId] = [];
        }
        acc[subjectId].push(q as Question);
    }
    return acc;
}, {} as Record<string, Question[]>);


export const questionBank: Record<SubjectId, Question[]> = groupedQuestions;