// Prompt bank for Gaelion.
// Each prompt has tiers 1-4:
//   1 = Frosh (common, 10 pts)   2 = Upper Year (30 pts)
//   3 = Alumni (60 pts)          4 = One in a Gael (deep cut, 100 pts)
// Each answer is "Canonical name|alias|alias". Matching ignores case, accents,
// punctuation, small typos, and words like "the", "hall", "street", "library".
// cat: "queens" prompts fill 4 of the 7 daily slots, "other" fill the other 3.

export const PROMPTS = [
  // ---------------- Queen's & Kingston ----------------
  {
    id: 'residence', cat: 'queens', q: "Name a Queen's residence",
    tiers: {
      1: ['Victoria Hall|vic|vic hall', 'Leonard Hall|leonard', 'Gordon-Brockington House|gordon brockington|gord brock|gordbrock|brockington'],
      2: ['Jean Royce Hall|jean royce|royce', 'Brant House|brant', 'Smith House', 'Watts Hall|watts', 'Chown Hall|chown'],
      3: ['Morris Hall|morris', 'McNeill House|mcneill|mcneil', 'Waldron Tower|waldron', 'Adelaide Hall|adelaide', 'Leggett Hall|leggett'],
      4: ['Ban Righ Hall|ban righ|banrigh'],
    },
  },
  {
    id: 'building', cat: 'queens', q: "Name a building on Queen's main campus",
    tiers: {
      1: ['Stauffer Library|stauffer|stauf', 'Grant Hall|grant', 'ARC|athletics and recreation centre|the arc', 'JDUC|john deutsch university centre|john deutsch', 'Mitchell Hall|mitchell'],
      2: ['Beamish-Munro Hall|ilc|integrated learning centre|beamish munro|bmh', 'Dupuis Hall|dupuis', 'Goodes Hall|goodes', 'Kingston Hall', 'Douglas Library|douglas|dougie', 'Jeffery Hall|jeffery|jeffrey', 'Mackintosh-Corry Hall|mac corry|mackintosh corry|maccorry'],
      3: ['Walter Light Hall|walter light|wlh', 'Goodwin Hall|goodwin', 'Ellis Hall|ellis', 'Nicol Hall|nicol', 'Miller Hall|miller', 'Botterell Hall|botterell', 'Stirling Hall|stirling', 'Chernoff Hall|chernoff', 'Biosciences Complex|biosci|biosciences|bio sci', 'Humphrey Hall|humphrey', 'Ontario Hall', 'Watson Hall|watson', 'Dunning Hall|dunning', 'Robert Sutherland Hall|robert sutherland|sutherland', 'McLaughlin Hall|mclaughlin', 'Jackson Hall|jackson', 'Fleming Hall|fleming', 'Richardson Hall', 'Gordon Hall', 'Theological Hall|theo hall|theological', 'Etherington Hall|etherington', 'Agnes Etherington Art Centre|agnes|the agnes'],
      4: ['Summerhill', 'Carruthers Hall|carruthers', 'Abramsky Hall|abramsky', 'Kathleen Ryan Hall|kathleen ryan', 'Harrison-LeCaine Hall|harrison lecaine', 'Craine Building|craine', 'Macdonald Hall|law building|queens law building'],
    },
  },
  {
    id: 'ghetto-street', cat: 'queens', q: 'Name a street in the student ghetto (University District)',
    tiers: {
      1: ['University Avenue|university|uni ave', 'Aberdeen Street|aberdeen|aberdeen st', 'Earl Street|earl', 'Johnson Street|johnson', 'Princess Street|princess'],
      2: ['Union Street|union', 'Division Street|division', 'Alfred Street|alfred', 'Albert Street|albert', 'Brock Street|brock', 'Barrie Street|barrie'],
      3: ['Collingwood Street|collingwood', 'Frontenac Street|frontenac', 'Victoria Street|victoria', 'William Street|william', 'Stuart Street|stuart', 'Clergy Street|clergy'],
      4: [],
    },
  },
  {
    id: 'tradition', cat: 'queens', q: "Name a Queen's tradition, icon or piece of campus slang",
    tiers: {
      1: ['Oil Thigh|the oil thigh|oil thigh song', 'Grease Pole|greasepole|the grease pole', 'Homecoming|hoco', 'Frosh Week|frosh|orientation week|orientation', 'Tams|tam'],
      2: ['Purple dye|purple|purpling|dyeing purple', 'Engineering jackets|jacket|jackets|eng jacket|leather jacket', 'Golden Words', 'FRECs|frec', 'Aberdeen street party|aberdeen party', 'The Ghetto|ghetto', 'Gaels|golden gaels'],
      3: ['Clark Hall Pub|clark|clark hall', 'The Tea Room|tea room', "Queen's Bands|bands|band|queens band", 'Boo Hoo the Bear|boo hoo|boohoo', 'Science Formal|sci formal', 'Tricolour|tricolor|tri colour'],
      4: ['Cha Gheill|cha gheil|chagheill', 'Fake Homecoming|fake hoco|fauxcoming'],
    },
  },
  {
    id: 'kingston-landmark', cat: 'queens', q: 'Name a Kingston landmark',
    tiers: {
      1: ['Fort Henry', 'Kingston City Hall|city hall', 'Wolfe Island Ferry|ferry|wolfe island', 'Market Square|springer market square|the market', 'Kingston Penitentiary|kingston pen|the pen'],
      2: ['Bellevue House|bellevue', 'Breakwater Park|breakwater', 'Murney Tower|murney', "Leon's Centre|leons centre|k rock centre|krock centre|krock", 'Royal Military College|rmc', 'Confederation Park|confed park', 'Lake Ontario Park', 'Thousand Islands|1000 islands'],
      3: ['Shoal Tower', 'Fort Frontenac', 'Grand Theatre|the grand', 'Kingston Mills|kingston mills locks', 'Pump House|pumphouse|pump house steam museum', 'Rideau Canal|rideau', 'Portsmouth Olympic Harbour|olympic harbour|portsmouth harbour', 'Gord Downie Pier|downie pier'],
      4: ['Fort Frederick', 'Lemoine Point', 'Martello Alley'],
    },
  },
  {
    id: 'gaels-sport', cat: 'queens', q: 'Name a Golden Gaels sport (varsity or club)',
    tiers: {
      1: ['Football', 'Hockey|ice hockey', 'Basketball', 'Rowing|crew', 'Volleyball'],
      2: ['Soccer', 'Rugby', 'Cross Country|xc', 'Track and Field|track', 'Swimming|swim'],
      3: ['Wrestling', 'Fencing', 'Field Hockey', 'Nordic Skiing|cross country skiing|nordic', 'Squash', 'Curling', 'Figure Skating', 'Sailing', 'Golf', 'Badminton'],
      4: ['Water Polo', 'Ultimate|ultimate frisbee', 'Triathlon', 'Lacrosse', 'Synchronized Swimming|artistic swimming|synchro'],
    },
  },
  {
    id: 'faculty', cat: 'queens', q: "Name a Queen's faculty or school",
    tiers: {
      1: ['Smith Engineering|engineering|faculty of engineering and applied science|applied science|engineering and applied science', 'Arts and Science|artsci|arts sci|faculty of arts and science', 'Smith School of Business|commerce|comm|business|smith'],
      2: ['Nursing|school of nursing', 'Health Sciences|medicine|school of medicine|meds|health sci', 'Law|faculty of law|queens law', 'Education|faculty of education|con ed|concurrent education'],
      3: ['School of Computing|computing|computer science|cs', 'Kinesiology|school of kinesiology and health studies|kin|skhs', 'Policy Studies|school of policy studies', 'Graduate Studies|school of graduate studies|grad studies'],
      4: ['Rehabilitation Therapy|rehab therapy|school of rehabilitation therapy', 'Environmental Studies|school of environmental studies|enviro', 'Urban and Regional Planning|surp|planning', 'Dan School of Drama and Music|dan school|drama|music', 'School of Religion|religion', 'Bader College|herstmonceux|the castle|bisc|bader international study centre'],
    },
  },
  {
    id: 'eng-discipline', cat: 'queens', q: "Name a Queen's engineering discipline",
    tiers: {
      1: ['Electrical|electrical engineering|ee|elec', 'Mechanical|mech|mechanical engineering', 'Civil|civ|civil engineering', 'Chemical|chem|chemical engineering', 'Computer|comp eng|computer engineering|cmpe'],
      2: ['Mining|mining engineering|mine', 'Engineering Physics|eng phys|enph|engphys', 'Mathematics and Engineering|apple math|math and engineering|mthe|applied math'],
      3: ['Geological|geological engineering|geo|geol', 'Mechatronics and Robotics|mechatronics|mren|robotics', 'Biomedical|biomedical engineering|biomed'],
      4: ['Engineering Chemistry|eng chem'],
    },
  },
  {
    id: 'student-org', cat: 'queens', q: "Name a Queen's student society, service or publication",
    tiers: {
      1: ['AMS|alma mater society', 'EngSoc|engineering society|eng soc', "Queen's Journal|the journal|journal"],
      2: ['Golden Words', 'ASUS|arts and science undergraduate society', 'ComSoc|commerce society', "Queen's Bands|bands|band", 'CFRC|cfrc radio', 'Walkhome|walk home', 'Tricolour Outlet'],
      3: ['SGPS|society of graduate and professional students', "Queen's Players|players", 'QUIC|queens university international centre', 'Common Ground|common ground coffeehouse', 'Clark Hall Pub|clark', 'Tea Room|the tea room'],
      4: ['Peer Support Centre|psc', 'AMS Food Bank|food bank', 'Studio Q', 'Student Constables|ams student constables|constables', "Queen's Space Engineering Team|qset", "Queen's Formula SAE|qfsae|formula sae"],
    },
  },
  {
    id: 'principal', cat: 'queens', q: "Name a Queen's principal (past or present)",
    tiers: {
      1: ['Patrick Deane|deane'],
      2: ['Daniel Woolf|woolf'],
      3: ['Karen Hitchcock|hitchcock', 'Bill Leggett|william leggett|leggett', 'George Monro Grant|george grant|grant'],
      4: ['Ronald Watts|watts', 'John Deutsch|deutsch', 'W. A. Mackintosh|william mackintosh|mackintosh', 'Robert Wallace|wallace', 'Daniel Gordon|daniel miner gordon|gordon', 'Tom Williams|williams', 'David Smith|david c smith'],
    },
  },
  {
    id: 'near-kingston', cat: 'queens', q: 'Name a town, village or neighbourhood within an hour of Kingston',
    tiers: {
      1: ['Gananoque|gan', 'Napanee', 'Wolfe Island', 'Belleville'],
      2: ['Amherstview', 'Bath', 'Brockville', 'Portsmouth Village|portsmouth', 'Barriefield', 'Sydenham', 'Odessa', 'Williamsville'],
      3: ['Harrowsmith', 'Elginburg', "Seeley's Bay|seeleys bay", 'Inverary', 'Glenburnie', 'Picton', 'Prince Edward County|pec|the county', 'Howe Island', 'Westport', 'Westbrook'],
      4: ['Battersea', 'Verona', 'Collins Bay|collinsbay', 'Cataraqui', 'Joyceville', 'Yarker', 'Deseronto', 'Rockport', 'Ivy Lea', 'Lansdowne', 'Garden Island'],
    },
  },
  {
    id: 'study-spot', cat: 'queens', q: 'Name a place on or near campus to study',
    tiers: {
      1: ['Stauffer Library|stauffer|stauf', 'Douglas Library|douglas|dougie', 'Beamish-Munro Hall|ilc|integrated learning centre|beamish munro', 'JDUC|john deutsch'],
      2: ['Mackintosh-Corry Hall|mac corry|mackintosh corry', 'Goodes Hall|goodes', 'Mitchell Hall|mitchell', 'Botterell Hall|botterell', 'Biosciences Complex|biosci|biosciences'],
      3: ['Lederman Law Library|law library|lederman', 'Bracken Health Sciences Library|bracken|health sciences library', 'Walter Light Hall|walter light|wlh', 'Common Ground|common ground coffeehouse', 'Tea Room|the tea room'],
      4: ['W. D. Jordan Rare Books|wd jordan|jordan|rare books', 'Education Library|ed library', 'Isabel Bader Centre|the isabel|isabel', 'Kingston Frontenac Public Library|kfpl|public library|central library', 'My room|your room|room|bedroom|res room'],
    },
  },
  {
    id: 'athletic-venue', cat: 'queens', q: "Name a Queen's / Kingston athletic venue",
    tiers: {
      1: ['Richardson Stadium|richardson|richardson memorial stadium', 'ARC|athletics and recreation centre'],
      2: ['Nixon Field|nixon', 'Tindall Field|tindall', "Leon's Centre|leons centre|k rock centre|krock"],
      3: ['Jock Harty Arena|jock harty|the jock', 'West Campus Fields|west campus'],
      4: ['Kingston Rowing Club|krc', 'Kingston Memorial Centre|memorial centre|the memorial centre'],
    },
  },

  // ---------------- General ----------------
  {
    id: 'province', cat: 'other', q: 'Name a Canadian province or territory',
    tiers: {
      1: ['Ontario', 'Quebec', 'British Columbia|bc', 'Alberta'],
      2: ['Nova Scotia', 'Manitoba', 'Saskatchewan|sask', 'New Brunswick'],
      3: ['Newfoundland and Labrador|newfoundland|nl', 'Prince Edward Island|pei', 'Yukon'],
      4: ['Nunavut', 'Northwest Territories|nwt'],
    },
  },
  {
    id: 'ontario-uni', cat: 'other', q: 'Name an Ontario university',
    tiers: {
      1: ["Queen's University|queens", 'University of Toronto|uoft|u of t|toronto', 'Western University|western|uwo', 'University of Waterloo|waterloo|uw', 'McMaster University|mcmaster|mac'],
      2: ['University of Ottawa|uottawa|ottawa', 'York University|york', 'Toronto Metropolitan University|tmu|ryerson|toronto met', 'Carleton University|carleton', 'University of Guelph|guelph', 'Wilfrid Laurier University|laurier|wlu'],
      3: ['Brock University|brock', 'Trent University|trent', 'Ontario Tech University|ontario tech|uoit', 'University of Windsor|windsor', 'Lakehead University|lakehead', 'Royal Military College|rmc'],
      4: ['Laurentian University|laurentian', 'Nipissing University|nipissing', 'Algoma University|algoma', 'OCAD University|ocad|ocadu', 'Redeemer University|redeemer', 'Universite de Hearst|hearst'],
    },
  },
  {
    id: 'si-unit', cat: 'other', q: 'Name an SI base unit',
    tiers: {
      1: ['Metre|meter', 'Kilogram|kg', 'Second'],
      2: ['Ampere|amp', 'Kelvin'],
      3: ['Mole|mol'],
      4: ['Candela|cd'],
    },
  },
  {
    id: 'resistor-colour', cat: 'other', q: 'Name a colour in the resistor colour code',
    tiers: {
      1: ['Red', 'Black', 'Brown', 'Blue', 'Green'],
      2: ['Orange', 'Yellow', 'Gold'],
      3: ['Violet|purple', 'Grey|gray', 'White'],
      4: ['Silver'],
    },
  },
  {
    id: 'logic-gate', cat: 'other', q: 'Name a logic gate',
    tiers: {
      1: ['AND', 'OR', 'NOT|inverter'],
      2: ['NAND', 'NOR', 'XOR|exclusive or'],
      3: ['XNOR|exclusive nor', 'Buffer'],
      4: ['Tri-state buffer|tristate|tri state'],
    },
  },
  {
    id: 'component', cat: 'other', q: 'Name an electronic component',
    tiers: {
      1: ['Resistor', 'Capacitor|cap', 'Transistor', 'Diode', 'LED|light emitting diode'],
      2: ['Inductor', 'Op amp|operational amplifier|opamp', 'Transformer', 'Battery', 'Switch', 'Potentiometer|pot'],
      3: ['MOSFET', 'Relay', 'Fuse', 'Thermistor', 'Crystal oscillator|crystal|quartz crystal', 'Zener diode|zener', 'Photoresistor|ldr'],
      4: ['Varistor|mov', 'Thyristor|scr', 'Triac', 'Memristor', 'Varactor|varicap', 'Optocoupler|optoisolator', 'Ferrite bead'],
    },
  },
  {
    id: 'prog-lang', cat: 'other', q: 'Name a programming language',
    tiers: {
      1: ['Python', 'Java', 'C', 'JavaScript|js', 'C++|cpp'],
      2: ['C#|c sharp', 'MATLAB', 'SQL', 'Rust', 'Go|golang', 'TypeScript|ts', 'HTML'],
      3: ['Swift', 'Kotlin', 'R', 'Ruby', 'PHP', 'Assembly|asm', 'VHDL', 'Verilog', 'Scala', 'Bash'],
      4: ['Haskell', 'Fortran', 'COBOL', 'Lisp', 'Prolog', 'Julia', 'Erlang', 'OCaml', 'Lua', 'Perl', 'Zig', 'Elixir'],
    },
  },
  {
    id: 'canadian-city', cat: 'other', q: 'Name a Canadian city',
    tiers: {
      1: ['Toronto', 'Montreal', 'Vancouver', 'Ottawa', 'Calgary'],
      2: ['Edmonton', 'Winnipeg', 'Quebec City', 'Halifax', 'Kingston', 'Hamilton', 'Victoria'],
      3: ['Saskatoon', 'Regina', 'London', 'Kitchener', 'Waterloo', 'Windsor', "St. John's", 'Mississauga', 'Brampton', 'Gatineau', 'Kelowna', 'Sudbury', 'Thunder Bay', 'Moncton', 'Fredericton', 'Charlottetown', 'Guelph', 'Oshawa', 'Barrie', 'Belleville'],
      4: ['Whitehorse', 'Yellowknife', 'Iqaluit', 'Saint John', 'Sherbrooke', 'Trois-Rivieres', 'Nanaimo', 'Kamloops', 'Lethbridge', 'Red Deer', 'Prince George', 'Brandon', 'Timmins', 'Sault Ste. Marie|soo|the soo', 'Peterborough', 'Cornwall', 'Brockville', 'Moose Jaw', 'Corner Brook', 'Medicine Hat'],
    },
  },
  {
    id: 'greek-letter', cat: 'other', q: 'Name a Greek letter',
    tiers: {
      1: ['Pi', 'Alpha', 'Beta', 'Delta', 'Omega', 'Theta', 'Lambda'],
      2: ['Sigma', 'Mu', 'Gamma', 'Epsilon', 'Phi', 'Tau', 'Rho'],
      3: ['Psi', 'Zeta', 'Eta', 'Kappa', 'Chi', 'Xi', 'Nu'],
      4: ['Upsilon', 'Iota', 'Omicron'],
    },
  },
  {
    id: 'moon', cat: 'other', q: 'Name a moon in our solar system',
    tiers: {
      1: ['The Moon|moon|luna'],
      2: ['Europa', 'Titan', 'Io', 'Ganymede', 'Phobos', 'Deimos'],
      3: ['Callisto', 'Enceladus', 'Triton', 'Charon'],
      4: ['Miranda', 'Oberon', 'Titania', 'Mimas', 'Hyperion', 'Iapetus', 'Rhea', 'Dione', 'Tethys', 'Ariel', 'Umbriel', 'Nereid', 'Amalthea', 'Proteus'],
    },
  },
  {
    id: 'nhl-team', cat: 'other', q: 'Name an NHL team',
    tiers: {
      1: ['Maple Leafs|leafs|toronto maple leafs|toronto', 'Canadiens|habs|montreal canadiens|montreal', 'Bruins|boston', 'Oilers|edmonton', 'Senators|sens|ottawa'],
      2: ['Canucks|vancouver', 'Flames|calgary', 'Jets|winnipeg', 'Rangers', 'Penguins|pens|pittsburgh', 'Blackhawks|hawks|chicago', 'Red Wings|wings|detroit', 'Lightning|bolts|tampa bay|tampa', 'Avalanche|avs|colorado', 'Golden Knights|vegas'],
      3: ['Capitals|caps|washington', 'Flyers|philadelphia', 'Islanders|isles', 'Devils|new jersey', 'Sabres|buffalo', 'Panthers|florida', 'Stars|dallas', 'Wild|minnesota', 'Blues|st louis', 'Predators|preds|nashville', 'Kings|los angeles', 'Ducks|anaheim', 'Sharks|san jose', 'Hurricanes|canes|carolina'],
      4: ['Kraken|seattle', 'Blue Jackets|columbus', 'Mammoth|utah mammoth|utah'],
    },
  },
  {
    id: 'element', cat: 'other', q: 'Name a chemical element',
    tiers: {
      1: ['Hydrogen', 'Oxygen', 'Carbon', 'Helium', 'Gold', 'Iron', 'Nitrogen'],
      2: ['Sodium', 'Silver', 'Copper', 'Calcium', 'Lithium', 'Uranium', 'Neon', 'Aluminum|aluminium', 'Chlorine', 'Silicon', 'Lead', 'Potassium', 'Mercury', 'Zinc', 'Platinum', 'Magnesium', 'Sulfur|sulphur', 'Titanium'],
      3: ['Argon', 'Fluorine', 'Phosphorus', 'Nickel', 'Tin', 'Cobalt', 'Plutonium', 'Radon', 'Boron', 'Iodine', 'Tungsten', 'Chromium', 'Krypton', 'Xenon', 'Manganese', 'Beryllium', 'Bromine', 'Cesium|caesium', 'Radium', 'Arsenic', 'Gallium', 'Germanium'],
      4: ['Molybdenum', 'Vanadium', 'Scandium', 'Yttrium', 'Zirconium', 'Niobium', 'Technetium', 'Ruthenium', 'Rhodium', 'Palladium', 'Cadmium', 'Indium', 'Antimony', 'Tellurium', 'Barium', 'Lanthanum', 'Cerium', 'Neodymium', 'Europium', 'Gadolinium', 'Hafnium', 'Tantalum', 'Rhenium', 'Osmium', 'Iridium', 'Thallium', 'Bismuth', 'Polonium', 'Astatine', 'Francium', 'Actinium', 'Thorium', 'Neptunium', 'Americium', 'Curium', 'Einsteinium', 'Nobelium', 'Oganesson', 'Tennessine', 'Moscovium', 'Nihonium', 'Rubidium', 'Strontium', 'Selenium', 'Promethium', 'Samarium', 'Terbium', 'Dysprosium', 'Holmium', 'Erbium', 'Thulium', 'Ytterbium', 'Lutetium', 'Protactinium', 'Berkelium', 'Californium', 'Fermium', 'Mendelevium', 'Lawrencium', 'Rutherfordium', 'Dubnium', 'Seaborgium', 'Bohrium', 'Hassium', 'Meitnerium', 'Darmstadtium', 'Roentgenium', 'Copernicium', 'Flerovium', 'Livermorium'],
    },
  },
  {
    id: 'rowing', cat: 'other', q: 'Name a rowing term or piece of rowing gear',
    tiers: {
      1: ['Oar', 'Boat|shell', 'Catch', 'Stroke', 'Coxswain|cox'],
      2: ['Erg|ergometer', 'Rigger', 'Seat|slide', 'Blade', 'Finish|release', 'Drive', 'Recovery', 'Port', 'Starboard', 'Bow', 'Stern'],
      3: ['Oarlock|gate', 'Footstretcher|foot stretcher|footplate', 'Feather', 'Square', 'Sculls|sculling', 'Sweep', 'Split', 'Rate|stroke rate', 'Head race', 'Regatta'],
      4: ['Crab|catch a crab', 'Puddle', 'Backstay', 'Swivel', 'Button|collar', 'Power ten|power 10', 'Weigh enough|way enough', 'Let it run', 'Hands on', 'Ratio'],
    },
  },
  {
    id: 'timmies', cat: 'other', q: "Name something you can order at Tim Hortons",
    tiers: {
      1: ['Double Double|double double coffee', 'Timbits|timbit', 'Iced Capp|ice capp|iced cap', 'Coffee'],
      2: ['Boston Cream', 'Honey Dip|honey dipped|honey glazed', 'Apple Fritter|fritter', 'Bagel', 'Hash Brown|hashbrown', 'Breakfast Sandwich|breakfast sammy', 'Hot Chocolate', 'French Vanilla'],
      3: ['Chocolate Dip|chocolate dipped', 'Maple Dip|maple dipped', 'Sour Cream Glazed', 'Old Fashioned Plain|old fashioned', 'Muffin', 'Chili', 'Steeped Tea|tea', 'Wrap', 'Croissant'],
      4: ['Dutchie', 'Walnut Crunch', 'Chocolate Glazed', 'Triple Triple', 'Four by Four|4x4', 'Cookie', 'Soup', 'Grilled Cheese'],
    },
  },
];
