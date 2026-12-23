// Kaizen writing and numbers. Every company, person and figure is made up.
'use strict';
(function (root) {
  const MOODS = {
    health: { label: 'Worried about health', short: 'Health worries', icon: 'pulse' },
    age: { label: 'An ageing town', short: 'Ageing town', icon: 'cane' },
    rates: { label: 'Interest rates rising', short: 'Rates rising', icon: 'arrow' },
    home: { label: 'Homes need cover', short: 'Home cover', icon: 'bank' },
    quake: { label: 'The ground feels uneasy', short: 'Quake worry', icon: 'shield' },
    storm: { label: 'Typhoon season', short: 'Typhoon', icon: 'arrow' },
    travel: { label: 'People are travelling', short: 'Travel', icon: 'play' },
    trade: { label: 'Firms want liability cover', short: 'Business', icon: 'bank' },
    cyber: { label: 'Systems keep failing', short: 'Cyber', icon: 'buzz' },
    odd: { label: 'An odd risk', short: 'Odd risk', icon: 'stamp' },
  };

  // type matches a district mood. only is the one thing this creature alone can do.
  const PRODUCTS = {
    crane: { name: 'Crane Cover', kind: 'Cancer cover', type: 'health', family: 'health', colour: '#c8373b',
      moves: ['Early detection', 'Second reading'], only: 'wait', note: 'Pays a lump sum on diagnosis, after the waiting period.',
      grown: 'Crane Watch', final: {
        payer: { name: 'Swift Crane', move: 'Same-week pay', only: 'fast', note: 'Diagnosis claims pay quickly.' },
        fortress: { name: 'Ward Crane', move: 'Wide exclusion wall', only: 'wall', note: 'Harder to shake, slower to pay.' },
      } },
    heron: { name: 'Heron Medical', kind: 'Hospital cash', type: 'health', family: 'health', colour: '#4a6d8c',
      moves: ['Bedside cash', 'Night tariff'], only: 'cash', note: 'Pays a daily cash amount, not the hospital bill.',
      grown: 'Heron Ward', final: {
        payer: { name: 'Quick Heron', move: 'Cash at discharge', only: 'fast', note: 'Daily cash lands fast.' },
        fortress: { name: 'Still Heron', move: 'Long stay hold', only: 'wall', note: 'Holds credibility through a long fight.' },
      } },
    swallow: { name: 'Swallow Clinic', kind: 'Outpatient cover', type: 'health', family: 'health', colour: '#3f6f8c',
      moves: ['Same-day visit', 'Clinic list'], only: 'clinic', note: 'Pays clinic visits. It does not replace hospital cash.',
      grown: 'Swallow Round', final: {
        payer: { name: 'Fleet Swallow', move: 'Visit paid today', only: 'fast', note: 'Clinic claims clear the same day.' },
        fortress: { name: 'Nest Swallow', move: 'Panel lock', only: 'wall', note: 'A clinic panel blunts rival referrals.' },
      } },
    warbler: { name: 'Warbler Income', kind: 'Income protection', type: 'health', family: 'health', colour: '#c46a3a',
      moves: ['Sick-pay bridge', 'Deferred start'], only: 'income', note: 'Replaces salary after the deferred period, not from day one.',
      grown: 'Warbler Keep', final: {
        payer: { name: 'Open Warbler', move: 'Bridge paid weekly', only: 'fast', note: 'Weekly income keeps a household steady.' },
        fortress: { name: 'Closed Warbler', move: 'Long deferral', only: 'wall', note: 'A long wait cuts claims and sales.' },
      } },
    turtle: { name: 'Turtle Care', kind: 'Nursing care', type: 'age', family: 'age', colour: '#3f7d5a',
      moves: ['Steady hands', 'Care grade'], only: 'grade', note: 'Pays when a care grade is certified, not on a birthday.',
      grown: 'Turtle House', final: {
        payer: { name: 'Kind Turtle', move: 'Grade paid fast', only: 'fast', note: 'Certified care claims pay quickly.' },
        fortress: { name: 'Shell Turtle', move: 'Grade held firm', only: 'wall', note: 'Refuses claims below the certified grade.' },
      } },
    tanuki: { name: 'Tanuki Pension', kind: 'Workplace pension', type: 'age', family: 'age', colour: '#6b5344',
      moves: ['Long service', 'Vested share'], only: 'vest', note: 'A workplace pension. Leaving early can cut the vested amount.',
      grown: 'Tanuki Fund', final: {
        payer: { name: 'Open Tanuki', move: 'Transfer paid out', only: 'fast', note: 'Leavers can move the pot without a long wait.' },
        fortress: { name: 'Den Tanuki', move: 'Vesting wall', only: 'wall', note: 'The pot stays put. Rival healing is cut.' },
      } },
    deer: { name: 'Deer Day', kind: 'Day-care cover', type: 'age', family: 'age', colour: '#8a6a3a',
      moves: ['Day rate', 'Centre list'], only: 'day', note: 'Pays day-centre fees. Overnight nursing is a different policy.',
      grown: 'Deer Circuit', final: {
        payer: { name: 'Path Deer', move: 'Fee paid weekly', only: 'fast', note: 'Day fees reimburse quickly.' },
        fortress: { name: 'Grove Deer', move: 'Centre tie', only: 'wall', note: 'A tied centre keeps families from shopping.' },
      } },
    owl: { name: 'Owl Night', kind: 'Night nursing', type: 'age', family: 'age', colour: '#3a3f55',
      moves: ['Night watch', 'Call bell'], only: 'night', note: 'Night nursing only. Day visits need Deer Day or Turtle Care.',
      grown: 'Owl Round', final: {
        payer: { name: 'Lantern Owl', move: 'Night paid fast', only: 'fast', note: 'Night claims clear before morning.' },
        fortress: { name: 'Eaves Owl', move: 'Quiet hold', only: 'wall', note: 'A calm defence when the rival never raises a voice.' },
      } },
    koi: { name: 'Koi Annuity', kind: 'Yen annuity', type: 'rates', family: 'save', colour: '#e0782f',
      moves: ['Rate leap', 'Life income'], only: 'life', note: 'Pays income for life. Cashing out early can cost a surrender charge.',
      grown: 'Koi Stream', final: {
        payer: { name: 'Leap Koi', move: 'Monthly income', only: 'fast', note: 'Income arrives monthly.' },
        fortress: { name: 'Deep Koi', move: 'Surrender wall', only: 'wall', note: 'A high surrender charge keeps the book, and annoys leavers.' },
      } },
    fox: { name: 'Fox Endowment', kind: 'Savings policy', type: 'rates', family: 'save', colour: '#c46a3a',
      moves: ['Maturity credit', 'Mid-term value'], only: 'mature', note: 'Savings plus life cover. Early surrender pays less than premiums paid.',
      grown: 'Fox Term', final: {
        payer: { name: 'Market Fox', move: 'Value paid out', only: 'fast', note: 'Surrender values are paid without a fuss.' },
        fortress: { name: 'Earth Fox', move: 'Term held', only: 'wall', note: 'The first missed threat deals half damage.' },
      } },
    tai: { name: 'Sea Bream Bond', kind: 'Savings bond', type: 'rates', family: 'save', colour: '#b85a32',
      moves: ['Coupon day', 'Held to term'], only: 'coupon', note: 'A bond pays a coupon. It is not life cover.',
      grown: 'Bream Book', final: {
        payer: { name: 'Bright Bream', move: 'Coupon paid on time', only: 'fast', note: 'Coupons land on the due day.' },
        fortress: { name: 'Deep Bream', move: 'Term lock', only: 'wall', note: 'Early exit is costly, and the yield looks safer.' },
      } },
    ayu: { name: 'Sweetfish Deposit', kind: 'Short deposit', type: 'rates', family: 'save', colour: '#4a7d6a',
      moves: ['Short roll', 'Break fee'], only: 'roll', note: 'A short deposit. Breaking it early costs a fee.',
      grown: 'Ayu Roll', final: {
        payer: { name: 'River Ayu', move: 'Break paid fair', only: 'fast', note: 'A fair break fee, paid quickly.' },
        fortress: { name: 'Weir Ayu', move: 'Roll locked', only: 'wall', note: 'The deposit stays to term.' },
      } },
    hare: { name: 'Hare House', kind: 'Home buildings', type: 'home', family: 'home', colour: '#8a5a3a',
      moves: ['Wall and roof', 'Rebuild cost'], only: 'rebuild', note: 'Buildings cover. Fire is in. Earthquake is not.',
      grown: 'Hare Plot', final: {
        payer: { name: 'Mending Hare', move: 'Repair paid fast', only: 'fast', note: 'Fire and storm repairs pay quickly.' },
        fortress: { name: 'Burrow Hare', move: 'Sum insured wall', only: 'wall', note: 'Underinsurance is refused, which is harsh and correct.' },
      } },
    sparrow: { name: 'Sparrow Nest', kind: 'Home contents', type: 'home', family: 'home', colour: '#6a5a48',
      moves: ['Contents list', 'New for old'], only: 'contents', note: 'Contents only. The building needs Hare House.',
      grown: 'Sparrow Loft', final: {
        payer: { name: 'Open Sparrow', move: 'List paid fast', only: 'fast', note: 'A contents list pays without a long query.' },
        fortress: { name: 'Eaves Sparrow', move: 'Proof held', only: 'wall', note: 'No receipt, no payment.' },
      } },
    hearth: { name: 'Hearth Cat', kind: 'Fire cover', type: 'home', family: 'home', colour: '#a34a32',
      moves: ['Hearth watch', 'Smoke clause'], only: 'fire', note: 'Fire and smoke. Quake fire after a tremor is still a quake loss.',
      grown: 'Hearth Watch', final: {
        payer: { name: 'Warm Cat', move: 'Fire paid fast', only: 'fast', note: 'Fire claims pay while the house is still wet.' },
        fortress: { name: 'Stone Cat', move: 'Arson hold', only: 'wall', note: 'Suspicious fires wait for the report.' },
      } },
    namazu: { name: 'Namazu Quake', kind: 'Earthquake cover', type: 'quake', family: 'quake', colour: '#3d5c4a',
      moves: ['Tremor note', 'Half rebuild'], only: 'quake', note: 'Earthquake is a separate policy. Payment is often a share of rebuild cost.',
      grown: 'Namazu Bed', final: {
        payer: { name: 'Stir Namazu', move: 'Share paid fast', only: 'fast', note: 'The quake share pays without a second survey.' },
        fortress: { name: 'Deep Namazu', move: 'Grade wall', only: 'wall', note: 'Pays by damage grade, and argues the grade.' },
      } },
    tatsu: { name: 'Storm Dragon', kind: 'Typhoon wind', type: 'storm', family: 'storm', colour: '#2a5590',
      moves: ['Windward', 'Gust clause'], only: 'wind', note: 'Wind damage. Flood from the same storm may need Kappa Flood.',
      grown: 'Storm Coil', final: {
        payer: { name: 'Gale Dragon', move: 'Wind paid fast', only: 'fast', note: 'Wind claims pay before the next front.' },
        fortress: { name: 'Eye Dragon', move: 'Gust wall', only: 'wall', note: 'Only named-storm gusts count.' },
      } },
    gull: { name: 'Gull Travel', kind: 'Travel cover', type: 'travel', family: 'travel', colour: '#4a6d8c',
      moves: ['Clinic abroad', 'Missed flight'], only: 'abroad', note: 'Medical costs abroad, and some missed connections. Not a holiday refund for a change of mind.',
      grown: 'Gull Route', final: {
        payer: { name: 'Open Gull', move: 'Clinic paid abroad', only: 'fast', note: 'Overseas clinic bills pay quickly.' },
        fortress: { name: 'Cliff Gull', move: 'Exclusion hold', only: 'wall', note: 'Known conditions stay excluded.' },
      } },
    ox: { name: 'Ox Liability', kind: 'Public liability', type: 'trade', family: 'trade', colour: '#5a4638',
      moves: ['Third party', 'Defence cost'], only: 'liable', note: 'Pays injury to others. It does not pay the firm\'s own lost profit.',
      grown: 'Ox Yard', final: {
        payer: { name: 'Fair Ox', move: 'Claim paid fair', only: 'fast', note: 'Clear liability pays without a theatre.' },
        fortress: { name: 'Gate Ox', move: 'Defence first', only: 'wall', note: 'Defends first, pays only if liable.' },
      } },
    horse: { name: 'Horse Halt', kind: 'Business interruption', type: 'trade', family: 'trade', colour: '#6b4a32',
      moves: ['Lost gross', 'Indemnity months'], only: 'halt', note: 'Pays lost gross profit after insured damage, for a set indemnity period.',
      grown: 'Horse Yard', final: {
        payer: { name: 'Road Horse', move: 'Interim payment', only: 'fast', note: 'An interim payment keeps wages moving.' },
        fortress: { name: 'Stall Horse', move: 'Period wall', only: 'wall', note: 'Nothing pays past the indemnity period.' },
      } },
    firefly: { name: 'Firefly Cyber', kind: 'Cyber incident', type: 'cyber', family: 'cyber', colour: '#d4a23c',
      moves: ['Breach light', 'Restore cost'], only: 'cyber', note: 'Pays response and restoration. It does not pay a ransom as a strategy.',
      grown: 'Firefly Net', final: {
        payer: { name: 'Signal Fly', move: 'Respond tonight', only: 'fast', note: 'Incident costs pay while the system is still down.' },
        fortress: { name: 'Dark Fly', move: 'Control wall', only: 'wall', note: 'No basic controls, no cover.' },
      } },
    kappa: { name: 'Kappa Flood', kind: 'Flood cover', type: 'storm', family: 'storm', colour: '#2f6a62',
      moves: ['Water line', 'Silt clause'], only: 'flood', note: 'Flood and inundation. Wind without water is Storm Dragon.',
      grown: 'Kappa Bank', final: {
        payer: { name: 'River Kappa', move: 'Water paid fast', only: 'fast', note: 'Flood claims pay once the line is proven.' },
        fortress: { name: 'Stone Kappa', move: 'Line wall', only: 'wall', note: 'Pays only above the stated water line.' },
      } },
    baku: { name: 'Baku Key', kind: 'Key person', type: 'trade', family: 'trade', colour: '#3a3450',
      moves: ['Named life', 'Buy-out fund'], only: 'key', note: 'Pays the firm if a named person dies or falls critically ill. The firm owns it.',
      grown: 'Baku Watch', final: {
        payer: { name: 'Open Baku', move: 'Fund paid fast', only: 'fast', note: 'The firm receives the sum quickly.' },
        fortress: { name: 'Sealed Baku', move: 'Named only', only: 'wall', note: 'Only the named person is covered.' },
      } },
    moth: { name: 'Moon Moth', kind: 'Event cancel', type: 'odd', family: 'odd', colour: '#6a5080',
      moves: ['Washed out', 'Named peril'], only: 'event', note: 'Pays if a named peril cancels the event. Poor ticket sales do not count.',
      grown: 'Moth Night', final: {
        payer: { name: 'Lamp Moth', move: 'Cancel paid fast', only: 'fast', note: 'A washed-out night pays quickly.' },
        fortress: { name: 'Cocoon Moth', move: 'Peril wall', only: 'wall', note: 'Only the named peril pays.' },
      } },
    tanuki_odd: null,
  };
  delete PRODUCTS.tanuki_odd;

  const EVENTS = ['typhoon', 'flu', 'quake', 'rates', 'clause'];

  const CARDS = {
    pitch: { name: '', icon: 'creature', dmg: 18, note: 'product' },
    undercut: { name: 'Undercut', icon: 'yen', dmg: 14 },
    bundle: { name: 'Bank bundle', icon: 'bank', dmg: 22 },
    regulator: { name: 'Regulator onside', icon: 'scroll', dmg: 10, breaks: true },
    plain: { name: 'Plain English', icon: 'mouth', dmg: 10, heal: 6 },
    circle: { name: 'Circle back', icon: 'buzz', dmg: 12, cost: 5, buzz: true, stall: true },
    needle: { name: 'Move the needle', icon: 'buzz', dmg: 18, cost: 6, buzz: true },
    best: { name: 'Best-in-class', icon: 'buzz', dmg: 14, cost: 5, buzz: true, highFace: 20 },
    fruit: { name: 'Low-hanging fruit', icon: 'buzz', dmg: 14, cost: 4, buzz: true, lowFace: 20 },
    base: { name: 'Touch base', icon: 'buzz', dmg: 10, cost: 3, buzz: true, heal: 8 },
    lossratio: { name: 'Loss ratio', icon: 'yen', dmg: 8, comeback: true },
    fastclaim: { name: 'Fast claims', icon: 'scroll', dmg: 11, heal: 5 },
    actuary: { name: 'Actuarial note', icon: 'scroll', dmg: 9, breaks: true },
    branch: { name: 'Branch visit', icon: 'mouth', dmg: 10, afterBlock: 8 },
    reinsure: { name: 'Reinsurance', icon: 'shield', dmg: 8, breaks: true, shieldHit: 22 },
    onepager: { name: 'One-pager', icon: 'mouth', dmg: 8, heal: 6 },
    deepdive: { name: 'Deep dive', icon: 'buzz', dmg: 14, cost: 5, buzz: true, copy: true },
    synergy: { name: 'Synergy', icon: 'buzz', dmg: 12, cost: 5, buzz: true, doubleReal: true },
    bandwidth: { name: 'Bandwidth', icon: 'buzz', dmg: 12, cost: 4, buzz: true, soften: true },
    takeaway: { name: 'Key takeaway', icon: 'buzz', dmg: 16, cost: 4, buzz: true, comboBoost: 6 },
    spend: { name: 'Saved point', icon: 'stamp', dmg: 20, spend: true },
    golf: { name: "Tanaka's golf day", icon: 'golf', dmg: 22, partner: true },
    ties: { name: 'Old school ties', icon: 'ties', dmg: 20, breaks: true, partner: true },
    licence: { name: 'Own licence', icon: 'stamp', dmg: 26, solo: true },
  };

  const BASE_DECK = ['pitch', 'pitch', 'undercut', 'bundle', 'regulator', 'plain', 'circle', 'needle', 'best', 'fruit', 'base', 'lossratio', 'fastclaim', 'actuary', 'branch', 'reinsure', 'onepager', 'deepdive', 'synergy', 'bandwidth', 'takeaway'];
  const PARTNER = { name: 'Tanaka-san', cut: 0.3 };

  const BUZZ = {
    'Circle back': 'We will not answer this now, and maybe not later.',
    'Move the needle': 'Please treat a small change as a victory.',
    'Best-in-class': 'We have not shown a comparison.',
    'Low-hanging fruit': 'We want the easy win, not the hard one.',
    'Touch base': 'This meeting exists so another meeting can exist.',
    'Deep dive': 'We will look busy inside the same three facts.',
    'Synergy': 'Two weak plans have been stapled together.',
    'Bandwidth': 'The work will not be done, and the calendar is the excuse.',
    'Key takeaway': 'Please remember the slogan, not the number.',
  };

  function foe(spec) { return spec; }

  const DISTRICTS = [
    { id: 'shibuya', name: 'Shibuya', jp: '渋谷', chapter: 1, mood: 'health', share: 2.6, pace: 5200, flurry: 2, unlocks: ['swallow'],
      palette: { sky1: '#203a63', sky2: '#e9b58e', ground: '#2c3f58', accent: '#d6463e' },
      foe: foe({ id: 'aoki', name: 'Ren Aoki', title: 'Associate', firm: 'Nami Strategy', mon: 'wave', hair: 'bun', suit: '#2b3a55', tie: '#e0a43a', prop: 'pointer', skin: '#f1d3b3', face: 78, style: 'slides', hello: 'Slide one is the feeling.', bye: 'I will send the deck. Later.' }) },
    { id: 'harajuku', name: 'Harajuku', jp: '原宿', chapter: 1, side: true, mood: 'health', share: 1.7, pace: 5000, flurry: 2, unlocks: ['warbler'],
      palette: { sky1: '#3a2a55', sky2: '#f0c2a0', ground: '#3a3048', accent: '#d6463e' },
      foe: foe({ id: 'umeki', name: 'Saki Umeki', title: 'Associate', firm: 'Lane Eight', mon: 'diamond', hair: 'bob', suit: '#3a3348', tie: '#e0a43a', prop: 'fan', skin: '#f3d6ba', face: 74, style: 'agree', hello: 'Yes. And yes again.', bye: 'We agreed. I think.' }) },
    { id: 'meguro', name: 'Meguro', jp: '目黒', chapter: 1, mood: 'home', share: 2.6, pace: 5000, flurry: 2, unlocks: ['hare'],
      palette: { sky1: '#2a3f48', sky2: '#e2c8a0', ground: '#314048', accent: '#3f7d5a' },
      foe: foe({ id: 'date', name: 'Hiroshi Date', title: 'Manager', firm: 'River Ledger', mon: 'three', hair: 'topknot', suit: '#24343a', tie: '#c8373b', prop: 'case', skin: '#eccaa8', face: 88, style: 'quiet', hello: 'The roof is the question.', bye: 'Noted. Quietly.' }) },
    { id: 'ebisu', name: 'Ebisu', jp: '恵比寿', chapter: 1, mood: 'rates', share: 3.4, pace: 4900, flurry: 2, unlocks: ['tai'],
      palette: { sky1: '#2c3a48', sky2: '#e2c4a0', ground: '#314048', accent: '#c46a3a' },
      foe: foe({ id: 'shiraishi', name: 'Toma Shiraishi', title: 'Partner', firm: 'Garden Gate Capital', mon: 'three', hair: 'topknot', suit: '#1f2c36', tie: '#c8373b', prop: 'case', skin: '#e8c4a4', face: 96, style: 'quiet', hello: 'The coupon is the point.', bye: 'The desk is closed.' }) },
    { id: 'shinagawa', name: 'Shinagawa', jp: '品川', chapter: 1, mood: 'rates', share: 3.4, pace: 4800, flurry: 2, unlocks: ['ayu'],
      palette: { sky1: '#1f4a5a', sky2: '#d9d0a8', ground: '#27414a', accent: '#c94f2e' },
      foe: foe({ id: 'kuroda', name: 'Daisuke Kuroda', title: 'Partner', firm: 'Sanbō Advisory', mon: 'three', hair: 'topknot', suit: '#22303a', tie: '#c8373b', prop: 'case', skin: '#eccaa8', face: 104, style: 'quiet', hello: 'Show me the rate.', bye: 'I will revert. Eventually.' }) },
    { id: 'tamachi', name: 'Tamachi', jp: '田町', chapter: 1, mood: 'home', share: 4.3, pace: 4700, flurry: 2, boss: true, unlocks: ['sparrow', 'hearth'],
      palette: { sky1: '#243044', sky2: '#e0b890', ground: '#2c3844', accent: '#d4a23c' },
      phases: [{ above: 1, flurry: 2, pace: 4700 }, { above: 0.55, flurry: 2, pace: 4200, rule: 'process' }, { above: 0, flurry: 3, pace: 3800, rule: 'silence' }],
      foe: foe({ id: 'saeki', name: 'Mika Saeki', title: 'Process Lead', firm: 'Gate Minutes', mon: 'wave', hair: 'bob', suit: '#2c3340', tie: '#7fb2a8', prop: 'fan', skin: '#f1d3b3', face: 120, style: 'process', hello: 'This needs a minute.', bye: 'The minute is closed.' }) },

    { id: 'sugamo', name: 'Sugamo', jp: '巣鴨', chapter: 2, mood: 'age', share: 3.4, pace: 4700, flurry: 2, unlocks: ['deer'],
      palette: { sky1: '#5a3d5c', sky2: '#f2c79a', ground: '#6b4a3a', accent: '#b83a3a' },
      foe: foe({ id: 'endo', name: 'Haruka Endō', title: 'Manager', firm: 'Kurogane Life', mon: 'diamond', hair: 'bob', suit: '#3a3340', tie: '#7fb2a8', prop: 'fan', skin: '#f3d6ba', face: 100, style: 'agree', hello: 'Tell me who is waiting.', bye: 'I will visit them anyway.' }) },
    { id: 'komagome', name: 'Komagome', jp: '駒込', chapter: 2, mood: 'age', share: 3.4, pace: 4600, flurry: 2, unlocks: ['owl'],
      palette: { sky1: '#3d4a38', sky2: '#e6c89a', ground: '#4a4034', accent: '#b85a32' },
      foe: foe({ id: 'komaga', name: 'Nao Komiya', title: 'Manager', firm: 'North Garden', mon: 'diamond', hair: 'bun', suit: '#34382f', tie: '#c4a46a', prop: 'fan', skin: '#f0d0b4', face: 108, style: 'process', hello: 'The care grade first.', bye: 'File it under later.' }) },
    { id: 'ueno', name: 'Ueno', jp: '上野', chapter: 2, mood: 'age', share: 4.3, pace: 4550, flurry: 2, unlocks: ['moth'],
      palette: { sky1: '#3d4a38', sky2: '#e6c89a', ground: '#4a4034', accent: '#b85a32' },
      foe: foe({ id: 'mabuchi', name: 'Chiyo Mabuchi', title: 'Process Manager', firm: 'Sumida Lane Partners', mon: 'wave', hair: 'bun', suit: '#3a3f4a', tie: '#c4a46a', prop: 'fan', skin: '#f0d0b4', face: 116, style: 'process', hello: 'A process note, for the record.', bye: 'The minutes will say we met.' }) },
    { id: 'yanaka', name: 'Yanaka', jp: '谷中', chapter: 2, side: true, needFlag: 'fairClaim', mood: 'age', share: 2.6, pace: 4550, flurry: 2,
      palette: { sky1: '#4a4038', sky2: '#efd0a4', ground: '#4a4034', accent: '#b85a32' },
      foe: foe({ id: 'yanaka', name: 'Iku Yanagi', title: 'Local agent', firm: 'Yanaka Desk', mon: 'wave', hair: 'grey', suit: '#4a4038', tie: '#d4a23c', prop: 'case', skin: '#ecc9a6', face: 96, style: 'quiet', hello: 'You paid the widow.', bye: 'Then we can talk.' }) },
    { id: 'asakusa', name: 'Asakusa', jp: '浅草', chapter: 2, mood: 'odd', share: 4.3, pace: 4500, flurry: 3, unlocks: [],
      palette: { sky1: '#5a2a32', sky2: '#f0b888', ground: '#4a3030', accent: '#d4a23c' },
      foe: foe({ id: 'asaku', name: 'Ben Asari', title: 'Promoter', firm: 'Lantern Row', mon: 'crown', hair: 'topknot', suit: '#3a2430', tie: '#d4a23c', prop: 'fan', skin: '#e8c4a4', face: 122, style: 'slides', hello: 'The fair is the slide.', bye: 'Rain is not a mood.' }) },
    { id: 'nippori', name: 'Nippori', jp: '日暮里', chapter: 2, mood: 'age', share: 5.2, pace: 4400, flurry: 3, boss: true, unlocks: ['gull'],
      palette: { sky1: '#2a3348', sky2: '#e8b888', ground: '#323848', accent: '#c8373b' },
      phases: [{ above: 1, flurry: 2, pace: 4400 }, { above: 0.5, flurry: 3, pace: 4000, rule: 'consider' }, { above: 0, flurry: 3, pace: 3600, rule: 'agree' }],
      foe: foe({ id: 'nippo', name: 'Sei Nippo', title: 'Director', firm: 'Cloth Market Life', mon: 'crown', hair: 'grey', suit: '#242838', tie: '#d4a23c', prop: 'fan', skin: '#ecc9a6', face: 140, style: 'agree', hello: 'Yes, we can do both.', bye: 'We considered you.' }) },

    { id: 'ikebukuro', name: 'Ikebukuro', jp: '池袋', chapter: 3, mood: 'health', share: 4.3, pace: 4400, flurry: 3, unlocks: ['ox', 'firefly'],
      palette: { sky1: '#2a3f62', sky2: '#efc09a', ground: '#2e3c52', accent: '#d24b3c' },
      foe: foe({ id: 'takamine', name: 'Ryo Takamine', title: 'Associate', firm: 'North Loop Advisory', mon: 'three', hair: 'topknot', suit: '#24344e', tie: '#e0a43a', prop: 'pointer', skin: '#ecc9a6', face: 124, style: 'slides', hello: 'Tiger team, one slide.', bye: 'Action list. Tomorrow.' }) },
    { id: 'akihabara', name: 'Akihabara', jp: '秋葉原', chapter: 3, mood: 'cyber', share: 4.3, pace: 4300, flurry: 3, unlocks: [],
      palette: { sky1: '#1e3558', sky2: '#d7c48a', ground: '#24344a', accent: '#3f8f7a' },
      foe: foe({ id: 'kisaragi', name: 'Mei Kisaragi', title: 'Senior Associate', firm: 'Trace Metric', mon: 'diamond', hair: 'bob', suit: '#2c3348', tie: '#7fb2a8', prop: 'pointer', skin: '#f3d6ba', face: 132, style: 'slides', hello: 'The dashboard has a feeling.', bye: 'Readout pending.' }) },
    { id: 'kanda', name: 'Kanda', jp: '神田', chapter: 3, mood: 'trade', share: 4.3, pace: 4300, flurry: 3, unlocks: ['horse', 'baku', 'namazu', 'kappa'],
      palette: { sky1: '#2c3848', sky2: '#e0c49a', ground: '#303844', accent: '#c46a3a' },
      foe: foe({ id: 'kanda', name: 'Sho Kanda', title: 'Partner', firm: 'Book Street', mon: 'three', hair: 'topknot', suit: '#2a3038', tie: '#c8373b', prop: 'case', skin: '#e8c4a4', face: 136, style: 'quiet', hello: 'The shop was shut.', bye: 'Indemnity is a number.' }) },
    { id: 'ryogoku', name: 'Ryogoku', jp: '両国', chapter: 3, mood: 'quake', share: 4.3, pace: 4250, flurry: 3, unlocks: [],
      palette: { sky1: '#2a3038', sky2: '#d8c4a0', ground: '#343028', accent: '#3f7d5a' },
      foe: foe({ id: 'ryo', name: 'Gaku Ryō', title: 'Surveyor', firm: 'East Bank', mon: 'wave', hair: 'bun', suit: '#2c3028', tie: '#c4a46a', prop: 'case', skin: '#ecc9a6', face: 138, style: 'quiet', hello: 'Fire cover is not quake.', bye: 'The grade stands.' }) },
    { id: 'tsukiji', name: 'Tsukiji', jp: '築地', chapter: 3, side: true, mood: 'storm', share: 2.6, pace: 4250, flurry: 3, unlocks: ['tatsu'],
      palette: { sky1: '#1f3c4a', sky2: '#d8c8a0', ground: '#243840', accent: '#2f6a62' },
      foe: foe({ id: 'tsuki', name: 'Ume Tsukiji', title: 'Broker', firm: 'Wharf Cover', mon: 'wave', hair: 'bob', suit: '#243840', tie: '#7fb2a8', prop: 'fan', skin: '#f1d3b3', face: 120, style: 'process', hello: 'Water line, please.', bye: 'The tide does not wait.' }) },
    { id: 'toyosu', name: 'Toyosu', jp: '豊洲', chapter: 3, mood: 'storm', share: 5.2, pace: 4100, flurry: 3, boss: true, unlocks: [],
      palette: { sky1: '#1a3048', sky2: '#c8b090', ground: '#243040', accent: '#2a5590' },
      phases: [{ above: 1, flurry: 2, pace: 4200 }, { above: 0.55, flurry: 3, pace: 3600, rule: 'storm' }, { above: 0, flurry: 3, pace: 3200, rule: 'flood' }],
      foe: foe({ id: 'toyo', name: 'Ran Toyosu', title: 'Catastrophe Lead', firm: 'Bay Model', mon: 'crown', hair: 'bob', suit: '#1e3040', tie: '#d4a23c', prop: 'pointer', skin: '#f1d3b3', face: 156, style: 'slides', hello: 'Wind first. Water second.', bye: 'The model held.' }) },

    { id: 'shinjuku', name: 'Shinjuku', jp: '新宿', chapter: 4, mood: 'health', share: 5.2, pace: 4100, flurry: 3,
      palette: { sky1: '#243056', sky2: '#f0b888', ground: '#2a3148', accent: '#d6463e' },
      foe: foe({ id: 'morishita', name: 'Aya Morishita', title: 'Director', firm: 'West Mouth Partners', mon: 'wave', hair: 'bob', suit: '#2a3044', tie: '#d4a23c', prop: 'fan', skin: '#f1d3b3', face: 148, style: 'agree', hello: 'Yes. Completely. Go on.', bye: 'We are aligned. Nowhere.' }) },
    { id: 'roppongi', name: 'Roppongi', jp: '六本木', chapter: 4, mood: 'rates', share: 5.2, pace: 4050, flurry: 3,
      palette: { sky1: '#2a2240', sky2: '#e8a878', ground: '#322838', accent: '#d4a23c' },
      foe: foe({ id: 'jkanda', name: 'Jun Kanda', title: 'Principal', firm: 'Hill Street Advisory', mon: 'diamond', hair: 'bun', suit: '#221c2c', tie: '#e0a43a', prop: 'case', skin: '#efc9a8', face: 154, style: 'quiet', hello: 'Soft commits only.', bye: 'Optional, as always.' }) },
    { id: 'akasaka', name: 'Akasaka', jp: '赤坂', chapter: 4, mood: 'trade', share: 5.2, pace: 4000, flurry: 3,
      palette: { sky1: '#3a2430', sky2: '#e8b090', ground: '#3a2c30', accent: '#c8373b' },
      foe: foe({ id: 'aka', name: 'Mirei Akane', title: 'Counsel', firm: 'Red Hill', mon: 'diamond', hair: 'bob', suit: '#342830', tie: '#d4a23c', prop: 'fan', skin: '#f3d6ba', face: 158, style: 'process', hello: 'Liability first.', bye: 'The opinion is filed.' }) },
    { id: 'toranomon', name: 'Toranomon', jp: '虎ノ門', chapter: 4, mood: 'cyber', share: 5.2, pace: 3950, flurry: 3,
      palette: { sky1: '#1e2838', sky2: '#d0c0a0', ground: '#242c38', accent: '#d4a23c' },
      foe: foe({ id: 'tora', name: 'Kai Torano', title: 'Risk', firm: 'Tiger Gate', mon: 'three', hair: 'topknot', suit: '#1e2830', tie: '#e0a43a', prop: 'pointer', skin: '#ecc9a6', face: 162, style: 'slides', hello: 'Controls, then cover.', bye: 'The log ends here.' }) },
    { id: 'nihonbashi', name: 'Nihonbashi', jp: '日本橋', chapter: 4, mood: 'rates', share: 6, pace: 3900, flurry: 3,
      palette: { sky1: '#2a2438', sky2: '#e0b888', ground: '#322c34', accent: '#d4a23c' },
      foe: foe({ id: 'nihon', name: 'Fumi Nihon', title: 'Treasurer', firm: 'Bridge Desk', mon: 'wave', hair: 'grey', suit: '#2a2430', tie: '#c8373b', prop: 'case', skin: '#e8c4a4', face: 168, style: 'quiet', hello: 'Yield after the hedge.', bye: 'The bridge holds.' }) },
    { id: 'tokyo', name: 'Marunouchi', jp: '東京', chapter: 4, mood: 'all', share: 7, pace: 3800, flurry: 3, boss: true,
      palette: { sky1: '#2a1f3d', sky2: '#e8a77a', ground: '#3b2a2a', accent: '#d4a23c' },
      phases: [{ above: 1, flurry: 2, pace: 4000, rule: 'quiet' }, { above: 0.6, flurry: 3, pace: 3500, rule: 'consider' }, { above: 0, flurry: 3, pace: 3200, rule: 'silence' }],
      foe: foe({ id: 'goda', name: 'Kenzō Gōda', title: 'Senior Executive Advisor', firm: 'Kurogane Holdings', mon: 'crown', hair: 'grey', suit: '#1b1b24', tie: '#d4a23c', prop: 'katana', skin: '#ecc9a6', face: 188, style: 'quiet', hello: 'Speak. I will not.', bye: 'The committee will consider you.' }) },
  ];

  const api = { MOODS, PRODUCTS, EVENTS, CARDS, BASE_DECK, PARTNER, BUZZ, DISTRICTS, LINES: {} };
  root.KDATA = api;
  root.DISTRICTS = DISTRICTS;
  root.PRODUCTS = PRODUCTS;
  root.MOODS = MOODS;
  root.CARDS = CARDS;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
