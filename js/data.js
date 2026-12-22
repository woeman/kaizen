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
    id: 'ueno', name: 'Ueno', jp: '上野', mood: 'age', share: 8, pace: 2960, flurry: 2,
    palette: { sky1: '#3d4a38', sky2: '#e6c89a', ground: '#4a4034', accent: '#b85a32' },
    foe: {
      name: 'Chiyo Mabuchi', title: 'Process Manager', firm: 'Sumida Lane Partners', mon: 'wave',
      hair: 'bun', suit: '#3a3f4a', tie: '#c4a46a', prop: 'fan', skin: '#f0d0b4',
      face: 120, hello: "Let's park a process thought.", bye: "I'll send the minutes. Later.",
      waffle: [
        "Let's age the process, not the plan.",
        'Seniority is a journey map.',
        'We workshopped the workshop.',
        'Our KPI is a softer KPI.',
        "Let's socialise the minutes first.",
        'Change management needs more change.',
        'The cadence is the strategy.',
        'We boiled it down to a framework.',
        'Stakeholders asked for more slides.',
        "Let's reopen the closed action.",
        'Our roadmap has a side quest.',
        "We're aligned on staying aligned.",
      ],
      real: [
        { t: 'Our office sits next to the clinic.', fx: 'hit', n: 16 },
        { t: 'We already hold her care policy.', fx: 'shield', n: 0, tag: 'In force' },
        { t: 'Claims are paid within two days.', fx: 'hit', n: 17 },
        { t: 'Her daughter is our tied agent.', fx: 'heal', n: 15, tag: 'Tied agent' },
        { t: 'We cut the care premium by 9%.', fx: 'hit', n: 18 },
        { t: 'The ward clerk sends us referrals.', fx: 'hit', n: 16 },
      ],
    },
  },
  {
    id: 'ikebukuro', name: 'Ikebukuro', jp: '池袋', mood: 'health', share: 8, pace: 2920, flurry: 2,
    palette: { sky1: '#2a3f62', sky2: '#efc09a', ground: '#2e3c52', accent: '#d24b3c' },
    foe: {
      name: 'Ryo Takamine', title: 'Associate', firm: 'North Loop Advisory', mon: 'three',
      hair: 'topknot', suit: '#24344e', tie: '#e0a43a', prop: 'pointer', skin: '#ecc9a6',
      face: 128, hello: 'Let me stand up a quick thought.', bye: "I'll action the action items.",
      waffle: [
        "Let's stand up a tiger team.",
        'The funnel wants a narrative.',
        "We're operationalising empathy.",
        "Let's double-click the why.",
        'Our OKRs have their own OKRs.',
        "I'll take that as a parking lot.",
        "Let's pressure-test the vibe.",
        'The north star needs a north star.',
        "We're leaning into being lean.",
        "Let's unpack the unpack.",
        'Our swimlane crossed a swimlane.',
        "I'll circle the parking lot.",
      ],
      real: [
        { t: 'Our clinic app books the same day.', fx: 'hit', n: 17 },
        { t: 'New hires get cover on day one.', fx: 'hit', n: 16 },
        { t: 'Hospital cash pays in 24 hours.', fx: 'hit', n: 18 },
        { t: 'The station kiosk sells only us.', fx: 'shield', n: 0, tag: 'Tied kiosk' },
        { t: 'Our premium is ¥1,200 a month.', fx: 'hit', n: 19 },
        { t: 'HR already enrolled the whole floor.', fx: 'heal', n: 16, tag: 'Group scheme' },
      ],
    },
  },
  {
    id: 'akihabara', name: 'Akihabara', jp: '秋葉原', mood: 'health', share: 9, pace: 2880, flurry: 2,
    palette: { sky1: '#1e3558', sky2: '#d7c48a', ground: '#24344a', accent: '#3f8f7a' },
    foe: {
      name: 'Mei Kisaragi', title: 'Senior Associate', firm: 'Trace Metric', mon: 'diamond',
      hair: 'bob', suit: '#2c3348', tie: '#7fb2a8', prop: 'pointer', skin: '#f3d6ba',
      face: 136, hello: 'The dashboard has a feeling.', bye: "I'll ping the readout. Maybe.",
      waffle: [
        'The dashboard is the customer.',
        "Let's A/B test the A/B test.",
        'Our latency story is emotional.',
        "We're shipping the roadmap.",
        "Let's instrument the feelings.",
        'The backlog is a lifestyle.',
        'Our sprint had its own sprint.',
        "Let's version the vision.",
        'The data asked us for more data.',
        "We're beta-testing the beta.",
        'The API needs a clearer why.',
        "Let's deprecate the old why.",
      ],
      real: [
        { t: 'Checkout quotes in twelve seconds.', fx: 'hit', n: 18 },
        { t: 'We undercut your premium by ¥900.', fx: 'hit', n: 20 },
        { t: 'Payroll already deducts our premium.', fx: 'shield', n: 0, tag: 'Payroll lock' },
        { t: 'Our rejected-claim rate is 2%.', fx: 'hit', n: 17 },
        { t: 'Their phone plan includes our cover.', fx: 'hit', n: 19 },
        { t: 'Unused months are refunded in cash.', fx: 'heal', n: 15, tag: 'Cash refund' },
      ],
    },
  },
  {
    id: 'ebisu', name: 'Ebisu', jp: '恵比寿', mood: 'rates', share: 9, pace: 2840, flurry: 3,
    palette: { sky1: '#2c3a48', sky2: '#e2c4a0', ground: '#314048', accent: '#c46a3a' },
    foe: {
      name: 'Toma Shiraishi', title: 'Partner', firm: 'Garden Gate Capital', mon: 'three',
      hair: 'topknot', suit: '#1f2c36', tie: '#c8373b', prop: 'case', skin: '#e8c4a4',
      face: 144, hello: "Let's socialise the commercials.", bye: 'The close can wait. I cannot.',
      waffle: [
        'The term sheet wants alignment.',
        "We're long duration on the vibe.",
        "Let's mark the narrative to market.",
        'Our spread is culturally tight.',
        "I'll take the economics offline.",
        'The covenant is a conversation.',
        "We're harvesting relationship yield.",
        "Let's waterfall the feelings.",
        'Our IRR already includes goodwill.',
        'The close still needs a pre-close.',
        "We're pricing in the workshop.",
        'Duration is a feeling, mostly.',
      ],
      real: [
        { t: 'We lock 1.4% for eight years.', fx: 'hit', n: 20 },
        { t: 'Your hedge drag is 180 bps.', fx: 'hit', n: 21 },
        { t: 'Our desk will not novate your hedge.', fx: 'shield', n: 0, tag: 'Desk freeze' },
        { t: 'We wrap the annuity inside a loan.', fx: 'hit', n: 20 },
        { t: 'Our surrender values beat yours.', fx: 'hit', n: 19 },
        { t: 'The trustee already picked our fund.', fx: 'heal', n: 17, tag: 'Mandate' },
      ],
    },
  },
  {
    id: 'shinjuku', name: 'Shinjuku', jp: '新宿', mood: 'health', share: 10, pace: 2820, flurry: 3,
    palette: { sky1: '#243056', sky2: '#f0b888', ground: '#2a3148', accent: '#d6463e' },
    foe: {
      name: 'Aya Morishita', title: 'Director', firm: 'West Mouth Partners', mon: 'wave',
      hair: 'bob', suit: '#2a3044', tie: '#d4a23c', prop: 'fan', skin: '#f1d3b3',
      face: 150, hello: "We're in back-to-backs already.", bye: "I'll follow up on the follow-up.",
      waffle: [
        "Let's take the pre-meet offline.",
        'Back-to-backs about back-to-backs.',
        'The deck is still finding itself.',
        "Let's land the plane. Softly.",
        "I'll ping you after the last ping.",
        'Our bandwidth is a mindset.',
        "Let's not boil it. Let's simmer.",
        'The ask is still being asked.',
        "We're directionally committed.",
        "Let's park it in the other park.",
        'The room agreed to keep talking.',
        'Alignment is pencilled for Friday.',
      ],
      real: [
        { t: 'Our premium comes off the payslip.', fx: 'hit', n: 20 },
        { t: 'We settle cancer claims in a week.', fx: 'hit', n: 21 },
        { t: 'The tower clinic refers patients here.', fx: 'heal', n: 17, tag: 'Clinic tie' },
        { t: 'You cannot quote inside our lobby.', fx: 'shield', n: 0, tag: 'Site ban' },
        { t: 'We waived the waiting period.', fx: 'hit', n: 20 },
        { t: 'Group rates beat your list price.', fx: 'hit', n: 22 },
      ],
    },
  },
  {
    id: 'roppongi', name: 'Roppongi', jp: '六本木', mood: 'rates', share: 10, pace: 2780, flurry: 3,
    palette: { sky1: '#2a2240', sky2: '#e8a878', ground: '#322838', accent: '#d4a23c' },
    foe: {
      name: 'Jun Kanda', title: 'Principal', firm: 'Hill Street Advisory', mon: 'diamond',
      hair: 'bun', suit: '#221c2c', tie: '#e0a43a', prop: 'case', skin: '#efc9a8',
      face: 156, hello: "Let's keep the options optional.", bye: 'Soft commits only. As always.',
      waffle: [
        "Let's keep our options optional.",
        'Dry powder is a mindset.',
        "We're long the relationship.",
        "Let's mark the vibe to market.",
        'Our thesis already has a thesis.',
        "I'll socialise the term sheet.",
        'The close is a journey, not a date.',
        "We're pricing in another coffee.",
        "Let's waterfall the workshop.",
        'Our alpha is mostly cultural.',
        'The IC would like another IC.',
        "We're harvesting the soft commits.",
      ],
      real: [
        { t: 'We guarantee 1.6% for five years.', fx: 'hit', n: 22 },
        { t: 'Your yen funding costs 90 bps.', fx: 'hit', n: 21 },
        { t: 'Our bank will not quote your book.', fx: 'shield', n: 0, tag: 'No line' },
        { t: 'We credit interest weekly, not yearly.', fx: 'hit', n: 20 },
        { t: 'Early exit fees on our plan are zero.', fx: 'hit', n: 22 },
        { t: 'Two private banks sell only us.', fx: 'heal', n: 18, tag: 'Tied banks' },
      ],
    },
  },
  {
    id: 'tokyo', name: 'Marunouchi', jp: '東京', mood: 'all', share: 12, pace: 2700, flurry: 3, boss: true,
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
