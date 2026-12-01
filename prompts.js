// Prompt bank for Gaelion. Queen's-only, and every prompt is a closed set
// checked against an official list, so any correct answer is accepted.
//
// Tiers (hand-set until crowd rarity takes over):
//   1 = Frosh (10)  2 = Upper Year (30)  3 = Alumni (60)  4 = One in a Gael (100)
// Each answer is "Canonical name|alias|alias". Matching ignores case, accents,
// punctuation, plurals, small typos, and filler words (the, hall, house, library...).
//
// Sources (checked Dec 2026):
//   residences     queensu.ca/residences/buildings
//   principals     queensu.ca/encyclopedia/p/principals
//   chancellors    queensu.ca/encyclopedia/c/chancellors
//   eng programs   smithengineering.queensu.ca/programs/undergraduate
//   faculties      queensu.ca faculty list + University Secretariat list of "Schools"
//   artsci depts   queensu.ca/artsci/departments
//   sports         Queen's Gaels varsity teams + varsity clubs (Wikipedia / gogaelsgo.com)
//   libraries      library.queensu.ca
//   AMS services   myams.org student-run services
//   societies      AMS member faculty societies
//   buildings      queensu.ca/facilities building directory + residences

const PROMPTS = [
  {
    id: 'residence', q: "Name a Queen's residence building",
    tiers: {
      1: ['Victoria Hall|vic|vic hall', 'Leonard Hall|leonard', 'Gordon-Brockington House|gordon brockington|gord brock|gordbrock|brockington', 'Jean Royce Hall|jean royce|royce|jean royce phase 1|jean royce phase 2'],
      2: ['Brant House|brant', 'David C. Smith House|smith house|smith|david smith', 'Chown Hall|chown', 'Watts Hall|watts', 'Leggett Hall|leggett', 'Waldron Tower|waldron'],
      3: ['Morris Hall|morris', 'McNeill House|mcneill|mcneil', 'Adelaide Hall|adelaide', 'Ban Righ Hall|ban righ|banrigh', 'Harkness Hall|harkness', 'John Deutsch University Centre|jduc|john deutsch|jduc residence'],
      4: ['Endaayaan-Tkanonsote|endaayaan|tkanonsote|endaayaan tkanonsote|e t'],
    },
  },
  {
    id: 'principal', q: "Name a Queen's principal (past or present)",
    tiers: {
      1: ['Patrick Deane|deane'],
      2: ['Daniel Woolf|woolf|daniel r woolf', 'George Monro Grant|george grant|grant'],
      3: ['William Leggett|bill leggett|leggett|william c leggett', 'Karen Hitchcock|hitchcock', 'Daniel Miner Gordon|daniel gordon|gordon', 'John Deutsch|john james deutsch|deutsch', 'Ronald Watts|ronald lampman watts|ron watts|watts', 'David C. Smith|david chadwick smith|david smith|smith', 'William Mackintosh|w a mackintosh|mackintosh', 'James Corry|james alexander corry|alex corry|corry'],
      4: ['Thomas Liddell|liddell', 'John Machar|machar', 'James George', 'John Cook|cook', 'William Leitch|leitch', 'William Snodgrass|snodgrass', 'Robert Bruce Taylor|robert taylor|taylor', 'William Hamilton Fyfe|fyfe|william fyfe', 'Robert Charles Wallace|robert wallace|wallace', 'Thomas Williams|tom williams|thomas r williams|williams'],
    },
  },
  {
    id: 'chancellor', q: "Name a Queen's chancellor (past or present)",
    tiers: {
      1: ['Shelagh Rogers|rogers', 'Murray Sinclair|sinclair'],
      2: ['Sandford Fleming|sir sandford fleming|fleming', 'Peter Lougheed|lougheed', 'David Dodge|dodge', 'Jim Leech|james leech|leech'],
      3: ['Robert Borden|sir robert borden|borden', 'Charles Baillie|baillie', 'Agnes Benidickson|benidickson', 'Roland Michener|michener', 'James Richardson|james armstrong richardson|richardson', 'Charles Dunning|dunning', 'John Stirling|stirling', 'James Douglas|douglas'],
      4: ['John Cook|cook', 'Edward Beatty|sir edward beatty|beatty'],
    },
  },
  {
    id: 'eng-program', q: 'Name a Smith Engineering undergraduate program',
    tiers: {
      1: ['Electrical Engineering|electrical|elec|ee', 'Mechanical Engineering|mechanical|mech', 'Civil Engineering|civil|civ', 'Chemical Engineering|chemical|chem|chee', 'Computer Engineering|computer|comp eng|cmpe|ce'],
      2: ['Mining Engineering|mining|mine', 'Engineering Physics|eng phys|engphys|enph', 'Mathematics and Engineering|apple math|math and engineering|mthe|applied math|math eng', 'Mechatronics and Robotics Engineering|mechatronics|robotics|mren|mre'],
      3: ['Geological Engineering|geological|geo|geol|geo eng'],
      4: ['Engineering Chemistry|eng chem|engchem'],
    },
  },
  {
    id: 'faculty', q: "Name a Queen's faculty or school",
    tiers: {
      1: ['Smith Engineering|engineering|faculty of engineering and applied science|engineering and applied science|applied science|smith eng', 'Arts and Science|artsci|arts sci|faculty of arts and science', 'Smith School of Business|smith business|commerce|comm|business'],
      2: ['Faculty of Health Sciences|health sciences|queens health sciences|qhs|health sci', 'Faculty of Law|law|queens law|law school', 'Faculty of Education|education|con ed|concurrent education', 'School of Medicine|medicine|meds|med school', 'School of Nursing|nursing', 'School of Computing|computing|computer science|cs'],
      3: ['School of Kinesiology and Health Studies|kinesiology|kin|skhs', 'School of Policy Studies|policy studies|policy', 'School of Graduate Studies and Postdoctoral Affairs|graduate studies|grad studies|school of graduate studies|sgspa|sgs', 'School of Rehabilitation Therapy|rehabilitation therapy|rehab therapy|rehab', 'School of Environmental Studies|environmental studies|enviro'],
      4: ['School of Urban and Regional Planning|urban and regional planning|surp|planning', 'Dan School of Drama and Music|dan school|drama and music|drama|music', 'School of Religion|religion', 'Bader College|herstmonceux|the castle|bisc|bader international study centre'],
    },
  },
  {
    id: 'artsci-dept', q: 'Name an Arts and Science department or school',
    tiers: {
      1: ['Psychology|psych', 'Biology|bio', 'Economics|econ', 'Political Studies|pols|poli sci|political science|politics', 'English and Creative Writing|english|creative writing', 'History', 'Chemistry|chem', 'Computing|school of computing|computer science|comp sci|cs'],
      2: ['Physics, Engineering Physics and Astronomy|physics|astronomy|engineering physics', 'Mathematics and Statistics|math|maths|mathematics|statistics|stats', 'Philosophy|phil', 'Sociology|soc', 'Drama and Music|dan school|drama|music|dan school of drama and music', 'Environmental Studies|enviro|school of environmental studies', 'Kinesiology and Health Studies|kinesiology|kin', 'Geography and Planning|geography|geog|planning', 'Global Development Studies|development studies|gds|global development', 'Film and Media|film|media|film studies', 'Fine Art|bfa|fine arts|visual art'],
      3: ['Art History and Art Conservation|art history|art conservation', 'Classics and Archaeology|classics|archaeology', 'French Studies|french', 'Gender Studies|gender', 'Geological Sciences and Geological Engineering|geological sciences|geology|geol', 'Languages, Literatures and Cultures|languages|llcu|languages literatures and cultures', 'Religion|religious studies|school of religion', 'Policy Studies|school of policy studies|policy', 'Life Sciences|life sci|lisc', 'Biochemistry|biochem'],
      4: ['Employment Relations Studies|employment relations', 'Industrial Relations Centre|irc|industrial relations', 'Jewish Studies'],
    },
  },
  {
    id: 'gaels-sport', q: 'Name a Gaels varsity team or varsity club sport',
    tiers: {
      1: ['Football', 'Hockey|ice hockey', 'Basketball', 'Rowing|crew', 'Volleyball', 'Soccer', 'Rugby'],
      2: ['Cross Country|xc', 'Track and Field|track', 'Swimming|swim', 'Curling', 'Lacrosse', 'Field Hockey', 'Tennis', 'Golf'],
      3: ['Fencing', 'Wrestling', 'Squash', 'Sailing', 'Nordic Skiing|nordic|cross country skiing', 'Water Polo', 'Ultimate Frisbee|ultimate', 'Figure Skating', 'Baseball', 'Triathlon', 'Cycling'],
      4: ['Artistic Swimming|synchronized swimming|synchro', 'Fastpitch Softball|softball|fastpitch'],
    },
  },
  {
    id: 'library', q: "Name a Queen's University Library location",
    tiers: {
      1: ['Stauffer Library|stauffer|joseph s stauffer|stauf', 'Douglas Library|douglas|dougie'],
      2: ['Bracken Health Sciences Library|bracken|health sciences library', 'Lederman Law Library|lederman|law library'],
      3: ['Education Library|ed library', "Queen's University Archives|archives|queens archives"],
      4: ['W.D. Jordan Rare Books and Special Collections|wd jordan|jordan|rare books|special collections|jordan special collections', 'Watson Hall LINQ|linq|watson hall|watson'],
    },
  },
  {
    id: 'ams-service', q: 'Name an AMS student-run service',
    tiers: {
      1: ['Common Ground|cogro|common ground coffeehouse|cg', 'Walkhome|walk home', "Queen's Pub|qp|queens pub|the pub", "Queen's Journal|the journal|journal", 'Peer Support Centre|psc|peer support'],
      2: ['The Brew|brew', 'Tricolour Outlet|tricolour|tricolor outlet', 'Student Constables|stucons|stu cons|queens stucons|constables', 'AMS Food Bank|food bank|foodbank', 'Housing Resource Centre|hrc|housing resource'],
      3: ['Society 58|society58', 'AMS Media Centre|media centre|media center', 'PEACH Market|peach', 'Student Life Centre|slc', 'Collective Closet'],
      4: ['BIPOC Talk|bipoc', 'Queers 4 Peers|queers for peers|q4p', 'International Affairs Office|iao', 'Academic Affairs Centre|aac'],
    },
  },
  {
    id: 'faculty-society', q: 'Name an AMS member faculty society',
    tiers: {
      1: ['Engineering Society|engsoc|eng soc', 'Arts and Science Undergraduate Society|asus', 'Commerce Society|comsoc|com soc'],
      2: ['Nursing Science Society|nss|nursing society', 'Aesculapian Society|aesculapian|aes|meds society', 'Concurrent Education Students Association|cesa|con ed society|concurrent education society', 'Computing Students Association|compsa|computing society'],
      3: ['Health Sciences Society|hss|health sci society', 'Physical and Health Education Society|kinesiology society|kin society|pheksa|phe society|phe'],
      4: ['MBA Society|mba'],
    },
  },
  {
    id: 'building', q: "Name a Queen's University building",
    tiers: {
      1: ['Stauffer Library|stauffer|joseph s stauffer library|stauf', 'Grant Hall|grant', 'Athletics and Recreation Centre|arc|queens centre', 'John Deutsch University Centre|jduc|john deutsch', 'Mitchell Hall|mitchell', 'Beamish-Munro Hall|ilc|integrated learning centre|beamish munro|bmh', 'Goodes Hall|goodes', 'Victoria Hall|vic|vic hall'],
      2: ['Dupuis Hall|dupuis', 'Kingston Hall', 'Douglas Library|douglas|dougie', 'Jeffery Hall|jeffery|jeffrey', 'Mackintosh-Corry Hall|mac corry|mackintosh corry|maccorry', 'Walter Light Hall|walter light|wlh', 'Biosciences Complex|biosci|biosciences|bio sci|earl hall', 'Botterell Hall|botterell', 'Stirling Hall|stirling', 'Chernoff Hall|chernoff|chernoff auditorium', 'Clark Hall|clark', 'Richardson Stadium|richardson memorial stadium|dick stadium', 'Ontario Hall', 'Duncan McArthur Hall|duncan mcarthur|mcarthur', 'Isabel Bader Centre for the Performing Arts|isabel bader centre|the isabel|isabel', 'Agnes Etherington Art Centre|agnes|the agnes', 'Humphrey Hall|humphrey', 'Ellis Hall|ellis', 'Goodwin Hall|goodwin', 'Nicol Hall|nicol', 'Theological Hall|theo hall|theological', 'The Law Building|law building|macdonald hall', 'Leonard Hall|leonard', 'Gordon-Brockington House|gordon brockington|gord brock', 'Jean Royce Hall|jean royce'],
      3: ['Summerhill', 'Miller Hall|miller', 'McLaughlin Hall|mclaughlin', 'Robert Sutherland Hall|robert sutherland|sutherland', 'Richardson Hall', 'Jackson Hall|jackson', 'Gordon Hall', 'Fleming Hall|fleming|jemmett wing|stewart pollock wing', 'Etherington Hall|etherington', 'Dunning Hall|dunning', 'Carruthers Hall|carruthers', 'Craine Building|craine', 'Kathleen Ryan Hall|kathleen ryan', 'Harrison-LeCaine Hall|harrison lecaine|harrison le caine', 'Abramsky Hall|abramsky', 'John Watson Hall|watson hall|watson', 'New Medical Building|new med', 'Old Medical Building|old med', 'Donald Gordon Centre|donald gordon', 'The University Club|university club|uclub', 'The Grad Club|grad club', 'Four Directions Indigenous Student Centre|four directions|4d', 'Yellow House', 'Brant House|brant', 'David C. Smith House|smith house', 'Chown Hall|chown', 'Watts Hall|watts', 'Leggett Hall|leggett', 'Waldron Tower|waldron', 'Morris Hall|morris', 'McNeill House|mcneill', 'Adelaide Hall|adelaide', 'Ban Righ Hall|ban righ|ban righ centre', 'Harkness Hall|harkness', 'Haynes Hall|haynes'],
      4: ['Richardson Lab|richardson laboratory', 'MacGillivray-Brown Hall|macgillivray brown', 'Louise D. Acton Building|acton building|louise d acton', 'LaSalle Building|lasalle', 'Grey House', 'Geneva House', 'Coastal Engineering Lab|coastal engineering laboratory|coastal lab', 'Cataraqui Building|cataraqui', 'Sinclair Cancer Research Institute|cancer research institute', 'Bruce Wing', 'Ann Baillie Building|ann baillie', 'Art Centre Extension', 'Macklem House|macklem', 'Rideau Building', 'GIDRU Wing|gidru', 'Palliative Medicine Building', 'Environmental Health and Safety Building', 'Endaayaan-Tkanonsote|endaayaan|tkanonsote'],
    },
  },
];
