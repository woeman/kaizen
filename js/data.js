// Kaizen: all the writing and numbers live here.
// Every company, person and figure is made up for the game.
'use strict';

// Your products are your creatures. Each one has a type that suits one kind of market.
const PRODUCTS = {
  crane: { name: 'Crane Cover', kind: 'Cancer cover', type: 'health', move: 'Early detection', colour: '#c8373b' },
  turtle: { name: 'Turtle Care', kind: 'Nursing care', type: 'age', move: 'Steady hands', colour: '#3f7d5a' },
  koi: { name: 'Koi Annuity', kind: 'Yen annuity', type: 'rates', move: 'Rate leap', colour: '#e0782f' },
};

// Market moods (the "type" a district rewards).
const MOODS = {
  health: { label: 'Worried about health', short: 'Health worries', icon: 'pulse' },
  age: { label: 'An ageing town', short: 'Ageing town', icon: 'cane' },
  rates: { label: 'Interest rates rising', short: 'Rates rising', icon: 'arrow' },
};

// A jargon line: t = what they say, real = whether there is a real point in it.
// Real lines: fx is what happens if you wave it away (hit, shield or heal).
const DISTRICTS = [
  {
    id: 'shibuya', name: 'Shibuya', jp: '渋谷', mood: 'health', share: 3, pace: 3400, flurry: 2,
    palette: { sky1: '#203a63', sky2: '#e9b58e', ground: '#2c3f58', accent: '#d6463e' },
    foe: {
      name: 'Ren Aoki', title: 'Associate', firm: 'Nami Strategy', mon: 'wave',
      hair: 'bun', suit: '#2b3a55', tie: '#e0a43a', prop: 'pointer', skin: '#f1d3b3',
      face: 70, hello: 'Let me socialise a thought.', bye: "Let's circle back in Q3.",
      waffle: [
        "Let's ideate at the intersection.",
        'Gen Z wants authentic synergy.',
        "We're pivoting to vibes.",
        'Our deck has a deck.',
        "Let's boil the ocean. Gently.",
        'Think phygital.',
        'We ladder up to the why.',
        'Disruption is our love language.',
      ],
      real: [
        { t: 'Our app quotes in 30 seconds.', fx: 'hit', n: 14 },
        { t: 'Their employer already covers them.', fx: 'hit', n: 12 },
        { t: 'First month free for new grads.', fx: 'hit', n: 14 },
        { t: 'We bought the big screen on the crossing.', fx: 'hit', n: 16 },
      ],
    },
  },
  {
    id: 'sugamo', name: 'Sugamo', jp: '巣鴨', mood: 'age', share: 5, pace: 3200, flurry: 2,
    palette: { sky1: '#5a3d5c', sky2: '#f2c79a', ground: '#6b4a3a', accent: '#b83a3a' },
    foe: {
      name: 'Haruka Endō', title: 'Manager', firm: 'Kurogane Life', mon: 'diamond',
      hair: 'bob', suit: '#3a3340', tie: '#7fb2a8', prop: 'fan', skin: '#f3d6ba',
      face: 90, hello: 'We centre the silver journey.', bye: "Let's take this offline.",
      waffle: [
        'Longevity is a mindset.',
        "Let's age-proof the paradigm.",
        'Grandma is a key persona.',
        "We're unlocking legacy value.",
        'Holistic wellness, end to end.',
        "Let's sunset the sunset years.",
        'Our north star is a lantern.',
      ],
      real: [
        { t: 'Our agent visits her every New Year.', fx: 'heal', n: 16, tag: 'Agent loyalty' },
        { t: 'Her late husband bought our policy.', fx: 'shield', n: 0, tag: 'Family ties' },
        { t: 'We pay claims in three days.', fx: 'hit', n: 16 },
        { t: 'Our agents bring tea and the forms.', fx: 'heal', n: 14, tag: 'Agent loyalty' },
      ],
    },
  },
  {
    id: 'shinagawa', name: 'Shinagawa', jp: '品川', mood: 'rates', share: 7, pace: 3000, flurry: 2,
    palette: { sky1: '#1f4a5a', sky2: '#d9d0a8', ground: '#27414a', accent: '#c94f2e' },
    foe: {
      name: 'Daisuke Kuroda', title: 'Partner', firm: 'Sanbō Advisory', mon: 'three',
      hair: 'topknot', suit: '#22303a', tie: '#c8373b', prop: 'case', skin: '#eccaa8',
      face: 115, hello: 'Rates are a narrative.', bye: 'I will revert. Eventually.',
      waffle: [
        "Let's de-risk the risk.",
        'Our yield is purpose-driven.',
        "We're long on alignment.",
        "Let's monetise the white space.",
        'Basis points are a journey.',
        'Liquidity is a state of mind.',
        'We hedge our hedges.',
      ],
      real: [
        { t: "Our bank won't lend to your clients.", fx: 'shield', n: 0, tag: 'Keiretsu shield' },
        { t: 'We guarantee 1.2% for ten years.', fx: 'hit', n: 18 },
        { t: 'We bundle annuities with home loans.', fx: 'hit', n: 18 },
        { t: 'Your yen hedge costs you 2%.', fx: 'hit', n: 20 },
      ],
    },
  },
  {
    id: 'tokyo', name: 'Marunouchi', jp: '東京', mood: 'all', share: 10, pace: 2800, flurry: 3, boss: true,
    palette: { sky1: '#2a1f3d', sky2: '#e8a77a', ground: '#3b2a2a', accent: '#d4a23c' },
    foe: {
      name: 'Kenzō Gōda', title: 'Senior Executive Advisor', firm: 'Kurogane Holdings', mon: 'crown',
      hair: 'grey', suit: '#1b1b24', tie: '#d4a23c', prop: 'katana', skin: '#ecc9a6',
      face: 160, hello: 'Consensus is my core competency.', bye: 'The committee will… consider you.',
      waffle: [
        "Let's take this offline. Forever.",
        "We'll form a committee on committees.",
        'Our vision is to have a vision.',
        "Let's put a pin in your company.",
        'We value bold, cautious change.',
        'Let us synergise the synergies.',
        'The roadmap is a circle.',
        'We are agile, after approval.',
      ],
      real: [
        { t: 'The whole group has agreed. Quietly.', fx: 'shield', n: 0, tag: 'Nemawashi' },
        { t: 'Every agent in Japan knows my name.', fx: 'hit', n: 24 },
        { t: 'We already rang the regulator.', fx: 'hit', n: 22 },
        { t: 'Our golf club owns your landlord.', fx: 'hit', n: 20 },
        { t: 'Three banks will sell only our policies.', fx: 'heal', n: 20, tag: 'Keiretsu' },
      ],
    },
  },
];

// Your cards. dmg is to their Face. cost is your own credibility.
const CARDS = {
  pitch: { name: '', icon: 'creature', dmg: 18, note: 'product' },
  undercut: { name: 'Undercut', icon: 'yen', dmg: 14 },
  bundle: { name: 'Bank bundle', icon: 'bank', dmg: 22 },
  regulator: { name: 'Regulator onside', icon: 'scroll', dmg: 10, breaks: true },
  plain: { name: 'Plain English', icon: 'mouth', dmg: 6, heal: 14 },
  // Buzzwords: cheap shots that cost you credibility, but three in a row is bingo.
  circle: { name: 'Circle back', icon: 'buzz', dmg: 10, cost: 5, buzz: true },
  needle: { name: 'Move the needle', icon: 'buzz', dmg: 10, cost: 5, buzz: true },
  best: { name: 'Best-in-class', icon: 'buzz', dmg: 10, cost: 5, buzz: true },
  fruit: { name: 'Low-hanging fruit', icon: 'buzz', dmg: 10, cost: 5, buzz: true },
  base: { name: 'Touch base', icon: 'buzz', dmg: 10, cost: 5, buzz: true },
  // Partner cards (Tanaka-san).
  golf: { name: "Tanaka's golf day", icon: 'golf', dmg: 30, partner: true },
  ties: { name: 'Old school ties', icon: 'ties', dmg: 20, breaks: true, partner: true },
  // Going alone: earned with each licence stamp.
  licence: { name: 'Own licence', icon: 'stamp', dmg: 26, solo: true },
};

const BASE_DECK = ['pitch', 'pitch', 'undercut', 'bundle', 'regulator', 'plain', 'circle', 'needle', 'best', 'fruit', 'base'];

const PARTNER = { name: 'Tanaka-san', cut: 0.3 };
