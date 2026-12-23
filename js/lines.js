// Rival lines. Each spoken line is under 45 characters.
'use strict';
(function (root) {
  const LINES = {
  "aoki": {
    "waffle": [
      "Slide two is still a mood.",
      "The appendix ate the point.",
      "Deck title: synergy, unbound.",
      "I colour-coded the uncertainty.",
      "The chart has feelings, no figures.",
      "Slide nine asks a question.",
      "We workshopped the workshop slide.",
      "The font is doing the strategy.",
      "The number hid in a footnote.",
      "This slide is a placeholder.",
      "The storyboard has no customer.",
      "I will send the pre-read. Later.",
      "The icon is the insight.",
      "Let us park the actual ask."
    ],
    "real": [
      {
        "t": "Our app quotes in 30 seconds.",
        "fx": "hit",
        "n": 14,
        "why": "A faster quote can close the sale before you follow up."
      },
      {
        "t": "Their employer already covers them.",
        "fx": "hit",
        "n": 12,
        "why": "Group cover bought at work leaves little room for a second policy."
      },
      {
        "t": "First month free for new grads.",
        "fx": "hit",
        "n": 14,
        "why": "A free first month cuts the cost of switching insurer."
      },
      {
        "t": "Campus clinics only stock our forms.",
        "fx": "hit",
        "n": 15,
        "why": "If clinics only hold their forms, buyers never see your product."
      },
      {
        "t": "Unused premium is refunded on cancel.",
        "fx": "heal",
        "n": 12,
        "why": "A cooling-off refund lowers the risk of trying their policy.",
        "tag": "Cooling off"
      },
      {
        "t": "The crossing screen runs our advert.",
        "fx": "hit",
        "n": 16,
        "why": "Paid ads on a busy crossing keep their brand in front of buyers."
      }
    ],
    "shade": [
      {
        "t": "Vibes, but quotes take 30 seconds.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 14,
        "why": "The joke hid a real quote time. Speed still wins the sale."
      },
      {
        "t": "Our lapse rate is forty percent.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 20,
        "figure": "under 8%",
        "why": "A sticky book is a real threat. Forty percent is not their lapse rate."
      },
      {
        "t": "Campus idea noted. No desk.",
        "real": false,
        "shade": "consider",
        "why": "A polite consider is a no. No campus desk is coming."
      },
      {
        "t": "Clinic forms sit only with us.",
        "shade": "district",
        "realIn": [
          "shibuya"
        ],
        "fx": "hit",
        "n": 15,
        "why": "In Shibuya those clinic forms steer buyers. Elsewhere the line is empty."
      },
      {
        "t": "That can wait until Q3. It will.",
        "real": false,
        "shade": "consider",
        "why": "Parking until Q3 means the idea will not be done."
      }
    ],
    "silence": [
      {
        "t": "He stops. The slide stays up.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 11,
        "why": "He stopped selling and waited. The silence was the close."
      }
    ]
  },
  "umeki": {
    "waffle": [
      "Yes, and the brief can wait.",
      "I agree with the last speaker.",
      "Yes to the vibe and the venue.",
      "That works. Also the opposite.",
      "I love both decks equally.",
      "Yes, circle back, and yes.",
      "Whatever the room wants: yes.",
      "I second the unfinished thought.",
      "Yes is my whole position today.",
      "Agreed, pending the agreement.",
      "I can align with that later.",
      "Yes, and let us not decide.",
      "The yes is still warming up.",
      "I support the pause, gladly."
    ],
    "real": [
      {
        "t": "Walk-in cover starts today.",
        "fx": "hit",
        "n": 14,
        "why": "Cover that starts today beats a policy with a waiting period."
      },
      {
        "t": "Our premium is 980 yen a month.",
        "fx": "hit",
        "n": 15,
        "why": "A stated monthly premium is a price the buyer can compare."
      },
      {
        "t": "HR enrolled the salon staff here.",
        "fx": "heal",
        "n": 12,
        "why": "Group enrolment signs staff up before you can pitch.",
        "tag": "Group scheme"
      },
      {
        "t": "We pay for a second opinion.",
        "fx": "hit",
        "n": 14,
        "why": "A paid second opinion is a benefit a worried buyer can compare."
      },
      {
        "t": "The side-street kiosk sells only us.",
        "fx": "shield",
        "n": 0,
        "why": "An exclusive kiosk means buyers can purchase only their policy there.",
        "tag": "Tied kiosk"
      }
    ],
    "shade": [
      {
        "t": "Yes, and asthma is covered here.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 15,
        "why": "The yes was noise. Covering asthma is a real reason to switch."
      },
      {
        "t": "Our reject rate is sixty percent.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "about 4%",
        "why": "A low reject rate would matter. Sixty percent is not their rate."
      },
      {
        "t": "Joint stall. Lovely. Not this year.",
        "real": false,
        "shade": "consider",
        "why": "Consider, from her, is agreement with no stall."
      },
      {
        "t": "Same-day cover starts this morning.",
        "shade": "district",
        "realIn": [
          "harajuku",
          "shibuya"
        ],
        "fx": "hit",
        "n": 14,
        "why": "Same-day start is real where buyers walk in. It is waffle on a desk tour."
      },
      {
        "t": "Yes. Looking is not doing.",
        "real": false,
        "shade": "consider",
        "why": "Looking at it is how she says no without saying no."
      }
    ],
    "silence": [
      {
        "t": "She nods and says nothing.",
        "real": true,
        "shade": "silence",
        "fx": "heal",
        "n": 10,
        "tag": "Assent",
        "why": "Her silence was a yes. The nod closed the stall."
      }
    ]
  },
  "date": {
    "waffle": [
      "The minutes can hold the roof.",
      "I prefer not to raise this.",
      "A quiet note, if I may.",
      "The survey is still drying.",
      "We can leave the gutters.",
      "No need to discuss the tiles.",
      "The file is thinner than last year.",
      "I brought one page. It is blank.",
      "Let the building speak. It will not.",
      "I am not here to sell weather.",
      "The street already knows us.",
      "Perhaps later. Or not.",
      "Estimate stands. I will not echo it.",
      "Softly: the estimate can wait."
    ],
    "real": [
      {
        "t": "Fire cover does not pay quake loss.",
        "fx": "hit",
        "n": 16,
        "why": "A home fire policy excludes earthquake. Quake needs its own contract."
      },
      {
        "t": "Rebuild cost is written at 28 million.",
        "fx": "hit",
        "n": 15,
        "why": "A stated rebuild sum is the figure a buildings claim is measured against."
      },
      {
        "t": "Contents are a separate contract.",
        "fx": "hit",
        "n": 14,
        "why": "Buildings cover does not pay for furniture and goods inside."
      },
      {
        "t": "Our surveyor visits within two days.",
        "fx": "heal",
        "n": 12,
        "why": "A fast survey gets a repair started while damage is still clear.",
        "tag": "Survey"
      },
      {
        "t": "The landlord already placed our cover.",
        "fx": "shield",
        "n": 0,
        "why": "Cover placed by the landlord leaves the tenant little to buy.",
        "tag": "Placed"
      }
    ],
    "shade": [
      {
        "t": "Quietly: quake is not in the fire form.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "He barely raised it. Fire cover still excludes earthquake."
      },
      {
        "t": "Rebuild cost is ninety million yen.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "28 million",
        "why": "Rebuild cost matters. Ninety million is not the figure on this street."
      },
      {
        "t": "Roof claim received. Decision later.",
        "real": false,
        "shade": "consider",
        "why": "Considering a roof claim is how a slow payer says not yet, and not soon."
      },
      {
        "t": "The river floods these ground floors.",
        "shade": "district",
        "realIn": [
          "meguro",
          "tsukiji",
          "toyosu"
        ],
        "fx": "hit",
        "n": 16,
        "why": "Flood risk is real by the river. On a dry inland stop the line is theatre."
      },
      {
        "t": "Tiles are under advice. They stay.",
        "real": false,
        "shade": "consider",
        "why": "Under advice means the tiles will not be decided today."
      }
    ],
    "silence": [
      {
        "t": "He waits. No one fills it.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "He left the price unsaid. The buyer heard a yes to wait."
      }
    ]
  },
  "shiraishi": {
    "waffle": [
      "The coupon is a feeling today.",
      "Duration wants a softer landing.",
      "I marked the narrative to lunch.",
      "The term sheet is still a rumour.",
      "Goodwill is doing the yield's job.",
      "Let us waterfall the small talk.",
      "The close can sit until Friday.",
      "Our spread is a private joke.",
      "Treasury asked for a thinner smile.",
      "The desk prefers not to print.",
      "Hedge cost stays off the slide.",
      "Relationship yield, again.",
      "The covenant is having a rest.",
      "Soft paper, hard chair."
    ],
    "real": [
      {
        "t": "We pay the annuity every month.",
        "fx": "hit",
        "n": 18,
        "why": "Monthly annuity payments help a retiree cover bills as they fall due."
      },
      {
        "t": "Your hedge drag is 180 basis points.",
        "fx": "hit",
        "n": 19,
        "why": "Hedge drag is the cost of currency cover and cuts the net yield."
      },
      {
        "t": "Surrender values here beat yours.",
        "fx": "hit",
        "n": 17,
        "why": "A higher surrender value lets the buyer exit for more cash."
      },
      {
        "t": "The trustee already picked our fund.",
        "fx": "heal",
        "n": 15,
        "why": "A trustee mandate sends pension money to their fund, not yours.",
        "tag": "Mandate"
      },
      {
        "t": "Our desk will not novate your hedge.",
        "fx": "shield",
        "n": 0,
        "why": "If they will not novate, you cannot move the hedge to another party.",
        "tag": "Desk freeze"
      }
    ],
    "shade": [
      {
        "t": "Mood aside, the coupon pays monthly.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 18,
        "why": "The mood talk hid a monthly coupon. Retirees notice the calendar."
      },
      {
        "t": "Hedge drag is nine hundred points.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 20,
        "figure": "180 bp",
        "why": "Hedge cost is real. Nine hundred basis points is not the drag."
      },
      {
        "t": "Novation is noted. Desk stays shut.",
        "real": false,
        "shade": "consider",
        "why": "Consider is a no. The desk will not novate."
      },
      {
        "t": "This coupon only pays in Ebisu.",
        "shade": "district",
        "realIn": [
          "ebisu"
        ],
        "fx": "hit",
        "n": 16,
        "why": "The local coupon is a real offer in Ebisu. Repeated elsewhere it is a boast."
      },
      {
        "t": "Surrender review. After the quarter.",
        "real": false,
        "shade": "consider",
        "why": "Later is not a surrender value."
      }
    ],
    "silence": [
      {
        "t": "He closes the folder. Silence.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "Desk shut",
        "why": "Closing the folder was the refusal. The hedge stays put."
      }
    ]
  },
  "kuroda": {
    "waffle": [
      "Rates are a narrative, still.",
      "I will revert after the weather.",
      "The curve asked for a story.",
      "Basis points moved. I did not.",
      "Liquidity is whoever is selling.",
      "White space is not a product.",
      "Alignment before arithmetic.",
      "The footnote wants a sequel.",
      "I monetised nothing today.",
      "Long on patience, short on print.",
      "The review is open. Leave it.",
      "Currency cover can wait a week.",
      "I brought the briefcase. Not the rate.",
      "Eventually is a schedule."
    ],
    "real": [
      {
        "t": "We guarantee 1.2 percent for ten years.",
        "fx": "hit",
        "n": 18,
        "why": "A locked interest rate is a clear offer against a floating annuity."
      },
      {
        "t": "Annuities are bundled with home loans.",
        "fx": "hit",
        "n": 17,
        "why": "Tying an annuity to a mortgage puts their product in the loan sale."
      },
      {
        "t": "No surrender charge after year three.",
        "fx": "hit",
        "n": 16,
        "why": "A lower surrender charge makes it cheaper to leave later."
      },
      {
        "t": "Our lapse rate is under 3 percent.",
        "fx": "heal",
        "n": 14,
        "why": "A low lapse rate means few customers leave for a rival.",
        "tag": "Sticky book"
      },
      {
        "t": "Our bank will not lend to your clients.",
        "fx": "shield",
        "n": 0,
        "why": "A bank that refuses credit can block a sale tied to that loan.",
        "tag": "Credit freeze"
      }
    ],
    "shade": [
      {
        "t": "Narrative, yet 1.2 percent is locked.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 18,
        "why": "The narrative hid a locked rate. A guarantee is a real offer."
      },
      {
        "t": "We guarantee nine percent for ten years.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 20,
        "figure": "1.2%",
        "why": "A guarantee matters. Nine percent for ten years is not the offer."
      },
      {
        "t": "Loan bundle filed under later.",
        "real": false,
        "shade": "consider",
        "why": "He will not bundle your loan. Consider is the refusal."
      },
      {
        "t": "Home loans here carry our annuity.",
        "shade": "district",
        "realIn": [
          "shinagawa",
          "ebisu"
        ],
        "fx": "hit",
        "n": 17,
        "why": "The loan tie is real at the mortgage desks. It is waffle in a clinic queue."
      },
      {
        "t": "Guarantee noted. Revert date blank.",
        "real": false,
        "shade": "consider",
        "why": "Reverting on a guarantee means the guarantee is not on the table."
      }
    ],
    "silence": [
      {
        "t": "He says nothing. The rate stands.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "Silence left the guaranteed rate in the room. That was the offer."
      }
    ]
  },
  "saeki": {
    "waffle": [
      "This item needs a minute.",
      "The minute needs a second minute.",
      "Please initial the attendance.",
      "I cannot table an unnumbered page.",
      "The action log has no owner.",
      "We reopened the closed minute.",
      "Process is the product today.",
      "A verbal offer is not an offer.",
      "The stamp is in the other drawer.",
      "Let us minute the coffee break.",
      "The agenda slipped one line.",
      "I require the form in duplicate.",
      "Nothing moves without a reference.",
      "The reference is still in draft."
    ],
    "real": [
      {
        "t": "No written quote, no binding cover.",
        "fx": "hit",
        "n": 16,
        "why": "Cover is not bound by a conversation. The written quote is the offer."
      },
      {
        "t": "Our complaints close inside ten days.",
        "fx": "hit",
        "n": 15,
        "why": "A stated complaint time is a service buyers and the regulator can check."
      },
      {
        "t": "The broker panel lists only our forms.",
        "fx": "shield",
        "n": 0,
        "why": "If the panel lists only their forms, other products never reach the buyer.",
        "tag": "Panel"
      },
      {
        "t": "We log every declined claim.",
        "fx": "heal",
        "n": 12,
        "why": "A decline log shows the firm can explain a refusal.",
        "tag": "Decline log"
      },
      {
        "t": "Cooling-off is fourteen days here.",
        "fx": "hit",
        "n": 14,
        "why": "A cooling-off period lets a buyer cancel and recover premium."
      }
    ],
    "shade": [
      {
        "t": "For the minute: cover needs a writing.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The process talk hid the rule. No writing, no bound cover."
      },
      {
        "t": "Complaints close in ninety days.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "ten days",
        "why": "Complaint speed matters. Ninety days is not their close time."
      },
      {
        "t": "Oral binder. Not without paper.",
        "real": false,
        "shade": "consider",
        "why": "An oral binder will not be considered. The process is the no."
      },
      {
        "t": "Tamachi files need the branch stamp.",
        "shade": "district",
        "realIn": [
          "tamachi"
        ],
        "fx": "hit",
        "n": 14,
        "why": "The branch stamp is a real gate in Tamachi. Elsewhere it is ceremony."
      },
      {
        "t": "Committee has your form. No stamp.",
        "real": false,
        "shade": "consider",
        "why": "A committee that will consider a form has not accepted it."
      }
    ],
    "silence": [
      {
        "t": "She does not minute a yes.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "No minute of refusal is how this desk accepts a paper."
      }
    ]
  },
  "endo": {
    "waffle": [
      "Yes, the silver years can wait.",
      "I agree the brochure is enough.",
      "Let us hug the segment, then pause.",
      "Yes to tea, and to no decision.",
      "I second a softer care map.",
      "The journey can rest at the shop.",
      "Yes, longevity is a feeling.",
      "I will nod through the appendix.",
      "Agreed: the deck needs a lantern.",
      "Yes, after the New Year visit.",
      "I support whatever the family said.",
      "The yes can sit with the forms.",
      "Let us not rush a kind no.",
      "I agree, and I will still visit."
    ],
    "real": [
      {
        "t": "Our agent visits her every New Year.",
        "fx": "heal",
        "n": 14,
        "why": "Regular agent visits keep an older client loyal at renewal.",
        "tag": "Agent loyalty"
      },
      {
        "t": "Her late husband bought our policy.",
        "fx": "shield",
        "n": 0,
        "why": "A policy already in the family is hard to replace.",
        "tag": "Family ties"
      },
      {
        "t": "We pay nursing claims in three days.",
        "fx": "hit",
        "n": 16,
        "why": "Faster claim payment is a service edge buyers can compare."
      },
      {
        "t": "Home nursing is covered from day one.",
        "fx": "hit",
        "n": 16,
        "why": "Cover that starts at once beats a policy with a waiting period."
      },
      {
        "t": "The day centre already uses our plan.",
        "fx": "hit",
        "n": 15,
        "why": "A care centre already on their plan steers families toward them."
      }
    ],
    "shade": [
      {
        "t": "Yes, and claims pay in three days.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The yes was habit. Three-day payment is a real service edge."
      },
      {
        "t": "We pay every claim in one hour.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "three days",
        "why": "Fast payment matters. One hour is not their nursing claim time."
      },
      {
        "t": "Agent stays. Thank you for asking.",
        "real": false,
        "shade": "consider",
        "why": "They will not change her agent. Consider keeps the visit in place."
      },
      {
        "t": "New Year visits happen on this street.",
        "shade": "district",
        "realIn": [
          "sugamo",
          "yanaka",
          "komagome"
        ],
        "fx": "heal",
        "n": 12,
        "tag": "Visit",
        "why": "The visit is real on these older streets. It is a slogan in a trading room."
      },
      {
        "t": "Grade stays as certified. Kindly.",
        "real": false,
        "shade": "consider",
        "why": "A care grade is certified. Considering it is not a new grade."
      }
    ],
    "silence": [
      {
        "t": "She smiles and does not refuse.",
        "real": true,
        "shade": "silence",
        "fx": "heal",
        "n": 11,
        "tag": "Kept client",
        "why": "She did not argue. The client stays with the visiting agent."
      }
    ]
  },
  "komaga": {
    "waffle": [
      "The care grade needs a covering note.",
      "Please attach the previous grade.",
      "I cannot discuss an unfiled plan.",
      "The night rota is a spreadsheet.",
      "Day care sits in appendix C.",
      "We deferred the home assessment.",
      "The stamp is dated next Tuesday.",
      "A family meeting is not a filing.",
      "Let us recode the same request.",
      "The checklist grew a column.",
      "Paper trail stays. No waiver.",
      "Pending means pending.",
      "The rota was signed in pencil.",
      "Bring the grade, not the story."
    ],
    "real": [
      {
        "t": "Payment starts at care grade two.",
        "fx": "hit",
        "n": 16,
        "why": "Nursing cover pays from a certified grade, not from a diagnosis alone."
      },
      {
        "t": "Night nursing is not in the day plan.",
        "fx": "hit",
        "n": 15,
        "why": "Day-care cover does not pay overnight nursing."
      },
      {
        "t": "The assessment slot is six weeks out.",
        "fx": "hit",
        "n": 14,
        "why": "A long wait for assessment delays the start of care payments."
      },
      {
        "t": "We already hold the certified grade.",
        "fx": "shield",
        "n": 0,
        "why": "The insurer that holds the grade file is hard to displace.",
        "tag": "Grade file"
      },
      {
        "t": "Respite nights are capped at twelve.",
        "fx": "hit",
        "n": 14,
        "why": "A cap on respite nights limits what the family can claim."
      }
    ],
    "shade": [
      {
        "t": "Paper first: grade two starts pay.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The paper talk hid the trigger. Pay starts at care grade two."
      },
      {
        "t": "Assessment waits eleven months.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "six weeks",
        "why": "A wait is real. Eleven months is not the assessment delay."
      },
      {
        "t": "Grade waiver. Not on this file.",
        "real": false,
        "shade": "consider",
        "why": "The grade will not be waived. Consider is the closed door."
      },
      {
        "t": "Komagome night rota is fully booked.",
        "shade": "district",
        "realIn": [
          "komagome",
          "ueno"
        ],
        "fx": "hit",
        "n": 14,
        "why": "A full night rota is real where those beds are. It is waffle elsewhere."
      },
      {
        "t": "Home visit sits in the tray.",
        "real": false,
        "shade": "consider",
        "why": "A visit that is only considered will not happen this month."
      }
    ],
    "silence": [
      {
        "t": "She files the grade and waits.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "On file",
        "why": "Filing without a word kept the grade on their desk."
      }
    ]
  },
  "mabuchi": {
    "waffle": [
      "A process note, for the record.",
      "The record needs one more reader.",
      "I reopened the closed action.",
      "Seniority still sets the seating.",
      "The KPI was rewritten on Friday.",
      "Stakeholders asked for more slides.",
      "The cadence is the strategy.",
      "We reduced the plan to a framework.",
      "Please copy the minute to Legal.",
      "The change slipped a quarter.",
      "I cannot action an oral request.",
      "The roadmap collected a side quest.",
      "Let us agree to reopen agreement.",
      "The framework has a framework."
    ],
    "real": [
      {
        "t": "Our office sits next to the clinic.",
        "fx": "hit",
        "n": 15,
        "why": "A desk beside the clinic meets patients before they shop around."
      },
      {
        "t": "We already hold her care policy.",
        "fx": "shield",
        "n": 0,
        "why": "An in-force policy is hard to displace once premiums are paid.",
        "tag": "In force"
      },
      {
        "t": "Our care plan has no excess.",
        "fx": "hit",
        "n": 16,
        "why": "A zero excess means the client pays nothing when a care claim is made."
      },
      {
        "t": "Her daughter is our tied agent.",
        "fx": "heal",
        "n": 14,
        "why": "A tied agent sells one insurer, so family advice points to them.",
        "tag": "Tied agent"
      },
      {
        "t": "The ward clerk sends us referrals.",
        "fx": "hit",
        "n": 15,
        "why": "Ward referrals send new buyers to their desk, not yours."
      }
    ],
    "shade": [
      {
        "t": "For the record, the excess is zero.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The record hid the offer. A zero excess is a real care term."
      },
      {
        "t": "Care premium fell by forty percent.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "9%",
        "why": "A price cut can be real. Forty percent is not the cut."
      },
      {
        "t": "Clinic desk remains by the ward.",
        "real": false,
        "shade": "consider",
        "why": "The clinic desk will not move. Consider is the minute of a no."
      },
      {
        "t": "Ueno ward clerks refer to our desk.",
        "shade": "district",
        "realIn": [
          "ueno"
        ],
        "fx": "hit",
        "n": 15,
        "why": "Those ward referrals are real at Ueno. The line is empty in a rates meeting."
      },
      {
        "t": "Referral pact is with Legal. Idle.",
        "real": false,
        "shade": "consider",
        "why": "Legal considering a pact is not a pact."
      }
    ],
    "silence": [
      {
        "t": "She writes nothing. The desk stays.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "In force",
        "why": "No new minute meant the in-force policy was left alone."
      }
    ]
  },
  "yanaka": {
    "waffle": [
      "I speak slowly. The hill is steep.",
      "No deck today. The kettle is on.",
      "I do not do synergy on this slope.",
      "The lane knows who paid.",
      "I can wait. The widow cannot.",
      "Please do not pitch the temple.",
      "I brought no slide.",
      "Quiet street, quiet terms.",
      "I am not a consultant.",
      "Leave the buzzwords at the station.",
      "The shopkeepers already chose.",
      "I will hear you out. Once.",
      "No laser. No fan.",
      "Come back if the claim was fair."
    ],
    "real": [
      {
        "t": "You paid the claim we could not place.",
        "fx": "heal",
        "n": 10,
        "why": "A fair payment on a refused claim is remembered on this street.",
        "tag": "Fair pay"
      },
      {
        "t": "Her policy still excludes the annex.",
        "fx": "hit",
        "n": 14,
        "why": "An annex left off the schedule is not covered by the main house form."
      },
      {
        "t": "I place cover only after a visit.",
        "fx": "hit",
        "n": 13,
        "why": "A visit before sale catches facts a phone quote misses."
      },
      {
        "t": "The temple fair needs event cover.",
        "fx": "hit",
        "n": 14,
        "why": "A fair can be cancelled by weather. Ticket hope is not insurance."
      },
      {
        "t": "Loose clauses stay off my desk.",
        "fx": "shield",
        "n": 0,
        "why": "A careful agent refuses wording that will not pay.",
        "tag": "Tight form"
      }
    ],
    "shade": [
      {
        "t": "The kettle's on. The annex is excluded.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 14,
        "why": "The kindness hid the exclusion. The annex is not on the schedule."
      },
      {
        "t": "Every house here is underinsured twice.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "a few",
        "why": "Underinsurance exists. Twice over, on every house, is not true."
      },
      {
        "t": "Quicker quote. Not how I place.",
        "real": false,
        "shade": "consider",
        "why": "He will not quote quicker. The visit stays."
      },
      {
        "t": "Yanaka lanes still buy after a visit.",
        "shade": "district",
        "realIn": [
          "yanaka"
        ],
        "fx": "hit",
        "n": 13,
        "why": "On this lane a visit is how cover is placed. It is not the rule in Roppongi."
      },
      {
        "t": "Nebraska form. I have not read it.",
        "real": false,
        "shade": "consider",
        "why": "He will not place a form he has not read. Consider is no."
      }
    ],
    "silence": [
      {
        "t": "He pours tea and waits.",
        "real": true,
        "shade": "silence",
        "fx": "heal",
        "n": 10,
        "tag": "Trusted",
        "why": "The wait was acceptance. He will introduce you if you stay honest."
      }
    ]
  },
  "asaku": {
    "waffle": [
      "Slide: lanterns, then feelings.",
      "The fair has a brand purpose.",
      "Rain is a narrative opportunity.",
      "I put the crowd on slide four.",
      "The stall map is still conceptual.",
      "Let us rebrand the weather.",
      "The night market wants a manifesto.",
      "I sold the vibe, not the stall.",
      "Slide seven is a drum.",
      "The sponsor asked for more gold.",
      "We can postpone the typhoon.",
      "The deck smells of ink. Good.",
      "I need a bigger lantern icon.",
      "Cancellation is a mood, surely."
    ],
    "real": [
      {
        "t": "Named-storm cancel pays. Poor sales do not.",
        "fx": "hit",
        "n": 16,
        "why": "Event cover pays for a named peril, not for weak ticket sales."
      },
      {
        "t": "The grove hire needs its own cover.",
        "fx": "hit",
        "n": 14,
        "why": "A hired grove is not covered by a stallholder's home policy."
      },
      {
        "t": "Wind tore the east stalls last year.",
        "fx": "hit",
        "n": 15,
        "why": "Past wind loss is a real reason to buy storm cover before a fair."
      },
      {
        "t": "We insure the promoter, not the stalls.",
        "fx": "shield",
        "n": 0,
        "why": "Promoter cover does not automatically cover each stall.",
        "tag": "Promoter only"
      },
      {
        "t": "The fair licence requires liability.",
        "fx": "hit",
        "n": 15,
        "why": "A public fair often cannot open without liability cover."
      }
    ],
    "shade": [
      {
        "t": "Pretty slide: poor sales never pay.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The slide was flashy. The rule is real: poor sales are not a claim."
      },
      {
        "t": "Last year wind took ninety stalls.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "the east row",
        "why": "Wind loss happened. Ninety stalls is not the count."
      },
      {
        "t": "Rain stays weather, not a peril.",
        "real": false,
        "shade": "consider",
        "why": "Rain will not be added by consideration. The named peril stays named."
      },
      {
        "t": "Asakusa fair licence needs liability.",
        "shade": "district",
        "realIn": [
          "asakusa"
        ],
        "fx": "hit",
        "n": 15,
        "why": "The licence rule is real for this fair. It is waffle in a pension meeting."
      },
      {
        "t": "Sponsors smiled. Cover unsigned.",
        "real": false,
        "shade": "consider",
        "why": "Sponsors considering cover have not bought it."
      }
    ],
    "silence": [
      {
        "t": "He clicks next. No words.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "The next slide was a photo of last year's torn stalls. That was the pitch."
      }
    ]
  },
  "nippo": {
    "waffle": [
      "Yes, both plans can be true.",
      "I agree with the care grade.",
      "Yes, and also with the delay.",
      "Whatever Legal prefers, yes.",
      "I can bless two prices at once.",
      "Yes to the family and the form.",
      "The yes covers the waiting list.",
      "I second a slower assessment.",
      "Agreed, if the minute agrees.",
      "Yes is easier than a grade.",
      "I will align with the last yes.",
      "Both rotas sound excellent.",
      "Yes, pending a further yes.",
      "I support the pause completely."
    ],
    "real": [
      {
        "t": "Care payments need a certified grade.",
        "fx": "hit",
        "n": 17,
        "why": "Nursing benefits start from the certified care grade."
      },
      {
        "t": "Our waiting list for beds is real.",
        "fx": "hit",
        "n": 16,
        "why": "A bed shortage means a care policy must say where care happens."
      },
      {
        "t": "We pay the nursing home direct.",
        "fx": "hit",
        "n": 15,
        "why": "Direct payment to the home keeps cash with the carer, not lost in the post."
      },
      {
        "t": "Family riders are already attached.",
        "fx": "shield",
        "n": 0,
        "why": "A rider already on the policy is hard to unwind at renewal.",
        "tag": "Rider"
      },
      {
        "t": "Day care and night care are separate.",
        "fx": "hit",
        "n": 16,
        "why": "Buying one does not create the other. The contracts are different."
      }
    ],
    "shade": [
      {
        "t": "Yes, and night care is separate.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The yes hid the split. Day cover does not pay the night."
      },
      {
        "t": "Our bed wait is four years.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "several weeks",
        "why": "A wait is real. Four years is not the local bed wait."
      },
      {
        "t": "Day and night stay two contracts.",
        "real": false,
        "shade": "consider",
        "why": "The cares will not be merged. Consider keeps two contracts."
      },
      {
        "t": "Nippori homes are paid direct.",
        "shade": "district",
        "realIn": [
          "nippori",
          "ueno",
          "sugamo"
        ],
        "fx": "hit",
        "n": 15,
        "why": "Direct payment is real at these homes. It is waffle on a cyber desk."
      },
      {
        "t": "Board saw the grade. No change.",
        "real": false,
        "shade": "consider",
        "why": "A board that will consider a grade has not certified one."
      }
    ],
    "silence": [
      {
        "t": "He agrees by saying nothing.",
        "real": true,
        "shade": "silence",
        "fx": "heal",
        "n": 12,
        "tag": "Board yes",
        "why": "His silence was consent. The board will not reopen the rider."
      }
    ]
  },
  "takamine": {
    "waffle": [
      "Slide one: tiger team, no owner.",
      "The funnel wants a cleaner story.",
      "Empathy is now operational.",
      "Double-click the brief, please.",
      "The OKR missed the real target.",
      "Parking lot, as a lifestyle.",
      "Pressure-test the vibe again.",
      "The target reset last Monday.",
      "Lean, but leaning on two teams.",
      "Open only the first slide.",
      "Two owners, one task.",
      "Hold that item until Thursday.",
      "Stand-up notes, no decision.",
      "The slide says align."
    ],
    "real": [
      {
        "t": "Clinic app books the same day.",
        "fx": "hit",
        "n": 16,
        "why": "Same-day booking makes their health service easier to use."
      },
      {
        "t": "New hires get cover on day one.",
        "fx": "hit",
        "n": 15,
        "why": "Cover from the first day of work closes a gap you might sell into."
      },
      {
        "t": "Pre-existing asthma is covered.",
        "fx": "hit",
        "n": 16,
        "why": "Covering a pre-existing condition removes a common reason to stay bare."
      },
      {
        "t": "The station kiosk sells only us.",
        "fx": "shield",
        "n": 0,
        "why": "An exclusive kiosk means commuters can buy only their policy there.",
        "tag": "Tied kiosk"
      },
      {
        "t": "HR enrolled the whole floor.",
        "fx": "heal",
        "n": 14,
        "why": "Group enrolment through HR signs staff up before you can pitch.",
        "tag": "Group scheme"
      }
    ],
    "shade": [
      {
        "t": "Slide five: asthma is covered.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The slide deck hid a real term. Asthma cover changes the sale."
      },
      {
        "t": "Premium here is forty yen a month.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "1,200 yen",
        "why": "Price matters. Forty yen a month is not the premium."
      },
      {
        "t": "Day-one cover. Slide skipped it.",
        "real": false,
        "shade": "consider",
        "why": "Day-one cover is not being offered. Consider is the stall."
      },
      {
        "t": "Ikebukuro kiosk sells only us.",
        "shade": "district",
        "realIn": [
          "ikebukuro"
        ],
        "fx": "shield",
        "n": 0,
        "tag": "Kiosk",
        "why": "That kiosk is real in Ikebukuro. The boast fails in another ward."
      },
      {
        "t": "Day-one cover parked. Expired.",
        "real": false,
        "shade": "consider",
        "why": "Parking day-one cover means it is not on offer."
      }
    ],
    "silence": [
      {
        "t": "He advances the slide. Silence.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "The silent slide showed the kiosk contract. That was the threat."
      }
    ]
  },
  "kisaragi": {
    "waffle": [
      "The dashboard is the customer.",
      "The A/B test returned a maybe.",
      "Latency is an emotional metric.",
      "We are shipping the roadmap.",
      "Instrument the drop-off, please.",
      "The backlog is a lifestyle.",
      "The sprint closed with open tickets.",
      "Version the vision again.",
      "The extract missed last Tuesday.",
      "The beta is still marked internal.",
      "The API needs a narrower brief.",
      "Deprecate the old brief.",
      "Slide: trust, but pixelated.",
      "The readout is a feeling."
    ],
    "real": [
      {
        "t": "Checkout quotes in twelve seconds.",
        "fx": "hit",
        "n": 17,
        "why": "A quote at checkout catches the buyer before they shop around."
      },
      {
        "t": "We undercut your premium by 900 yen.",
        "fx": "hit",
        "n": 18,
        "why": "A lower premium on similar cover is a straight price advantage."
      },
      {
        "t": "Payroll already deducts our premium.",
        "fx": "shield",
        "n": 0,
        "why": "Premiums taken from pay stay in force unless the worker opts out.",
        "tag": "Payroll lock"
      },
      {
        "t": "Rejected claims run at 2 percent.",
        "fx": "hit",
        "n": 16,
        "why": "A low rejection rate tells buyers claims are likely to be paid."
      },
      {
        "t": "Unused months refund in cash.",
        "fx": "heal",
        "n": 13,
        "why": "A cash refund of unused premium makes their policy easier to try.",
        "tag": "Cash refund"
      }
    ],
    "shade": [
      {
        "t": "Cute chart: rejects sit at 2 percent.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The chart was cute. A 2 percent reject rate is a real claim on trust."
      },
      {
        "t": "We undercut you by ninety thousand.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "900 yen",
        "why": "A price gap is real. Ninety thousand yen is not the gap."
      },
      {
        "t": "API ticket opened. Stays internal.",
        "real": false,
        "shade": "consider",
        "why": "The API will not open. Consider is a ticket that will not close."
      },
      {
        "t": "Akihabara payroll deducts our cover.",
        "shade": "district",
        "realIn": [
          "akihabara",
          "ikebukuro"
        ],
        "fx": "shield",
        "n": 0,
        "tag": "Payroll",
        "why": "Payroll deduction is real at those employers. It is waffle at a market stall."
      },
      {
        "t": "Faster quote is in the backlog.",
        "real": false,
        "shade": "consider",
        "why": "Considering a faster quote is not a twelve-second quote."
      }
    ],
    "silence": [
      {
        "t": "The dashboard refreshes. She waits.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "She let the reject rate sit on screen. The number was the argument."
      }
    ]
  },
  "kanda": {
    "waffle": [
      "The shop shut. I will not shout.",
      "Lost profit is a quiet number.",
      "I left the ledger on the desk.",
      "No slide. The till is enough.",
      "Indemnity is months, not mood.",
      "The fire needs no theatre.",
      "The books are open. Softly.",
      "Wages do not wait for a slogan.",
      "I prefer the gross profit line.",
      "Please read the indemnity period.",
      "The street is open again. Slowly.",
      "I brought last year's accounts.",
      "No need to raise a voice.",
      "The loss is already counted."
    ],
    "real": [
      {
        "t": "Interruption pays lost gross profit.",
        "fx": "hit",
        "n": 17,
        "why": "Business interruption pays lost gross profit after insured damage, not every closed day."
      },
      {
        "t": "The indemnity period is twelve months.",
        "fx": "hit",
        "n": 16,
        "why": "Payment stops when the indemnity period ends, even if trade is still thin."
      },
      {
        "t": "Liability pays the customer, not you.",
        "fx": "hit",
        "n": 15,
        "why": "Public liability covers injury to others. It does not replace lost profit."
      },
      {
        "t": "Key person cover is owned by the firm.",
        "fx": "hit",
        "n": 15,
        "why": "A key person policy pays the company, not the named person's family."
      },
      {
        "t": "We already hold the shop's liability.",
        "fx": "shield",
        "n": 0,
        "why": "An in-force liability policy leaves little room for a second placing.",
        "tag": "In force"
      }
    ],
    "shade": [
      {
        "t": "Quietly: indemnity stops at month twelve.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "He barely said it. Month twelve ends the interruption payment."
      },
      {
        "t": "The indemnity period is nine years.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "12 months",
        "why": "The period matters. Nine years is not the indemnity period."
      },
      {
        "t": "Indemnity stays twelve months.",
        "real": false,
        "shade": "consider",
        "why": "The indemnity will not lengthen by consideration."
      },
      {
        "t": "Kanda shops need interruption cover.",
        "shade": "district",
        "realIn": [
          "kanda",
          "nihonbashi"
        ],
        "fx": "hit",
        "n": 15,
        "why": "Closed shops make interruption real here. It is waffle on a travel desk."
      },
      {
        "t": "Accounts noted the period. Unchanged.",
        "real": false,
        "shade": "consider",
        "why": "Accounts considering a period have not agreed one."
      }
    ],
    "silence": [
      {
        "t": "He turns the ledger around.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 13,
        "why": "The open ledger showed the lost gross profit. He did not need to speak."
      }
    ]
  },
  "ryo": {
    "waffle": [
      "Voice stays down. The crack is enough.",
      "The grade is on the sheet.",
      "Fire words do not move earth.",
      "Please look at the crack, not me.",
      "I survey. I do not slogan.",
      "The plaster tells the truth.",
      "No deck. The door frame stuck.",
      "I can wait while you reread.",
      "Quake talk belongs on paper.",
      "I measured. I will not persuade.",
      "The street settled. The form did not.",
      "Softly: read the exclusion.",
      "I am not selling weather.",
      "The grade stands until resurvey."
    ],
    "real": [
      {
        "t": "Fire cover excludes earthquake damage.",
        "fx": "hit",
        "n": 18,
        "why": "Earthquake is written on its own policy. A fire form does not pay the tremor."
      },
      {
        "t": "Quake payment follows a damage grade.",
        "fx": "hit",
        "n": 16,
        "why": "Earthquake cover often pays a share set by the damage grade, not the full rebuild."
      },
      {
        "t": "Fire after a quake is still quake.",
        "fx": "hit",
        "n": 17,
        "why": "If the tremor causes the fire, the loss sits with earthquake cover."
      },
      {
        "t": "We already hold the quake schedule.",
        "fx": "shield",
        "n": 0,
        "why": "The insurer holding the quake schedule is first in line after a tremor.",
        "tag": "Schedule"
      },
      {
        "t": "A survey sets the grade, not a photo.",
        "fx": "hit",
        "n": 15,
        "why": "The damage grade comes from survey, not from a snapshot."
      }
    ],
    "shade": [
      {
        "t": "Softly: fire after quake is quake.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 17,
        "why": "The quiet line is the rule. Fire caused by tremor is an earthquake loss."
      },
      {
        "t": "Quake always pays the full rebuild.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "a graded share",
        "why": "Quake cover is real. Full rebuild on every grade is not how it pays."
      },
      {
        "t": "Quake stays off the fire form.",
        "real": false,
        "shade": "consider",
        "why": "Quake will not be tucked into the fire form. Consider is a no."
      },
      {
        "t": "Ryogoku cracks match grade three.",
        "shade": "district",
        "realIn": [
          "ryogoku"
        ],
        "fx": "hit",
        "n": 16,
        "why": "That grade is real on this street after the tremor. It is not a fact in Shibuya."
      },
      {
        "t": "Bureau has the grade. It stands.",
        "real": false,
        "shade": "consider",
        "why": "Considering a grade does not change the survey."
      }
    ],
    "silence": [
      {
        "t": "He points at the crack. Nothing else.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 14,
        "why": "The crack was the evidence. He did not need a louder sentence."
      }
    ]
  },
  "tsuki": {
    "waffle": [
      "Water line, then we can talk.",
      "I file tide tables, not visions.",
      "The wharf does not do synergy.",
      "Please mark the high-water note.",
      "Flood is not a wind rider.",
      "I need the sill height.",
      "The stall sat below the mark.",
      "Process: photo, line, then claim.",
      "Depth is measured. I do not guess.",
      "Bring the lease, not the mood.",
      "The drain is a fact.",
      "Minutes first. Water second.",
      "I stamp wet paper carefully.",
      "No cover talk without the line."
    ],
    "real": [
      {
        "t": "Flood pays only above the water line.",
        "fx": "hit",
        "n": 16,
        "why": "Flood cover is measured against the stated water line."
      },
      {
        "t": "Wind without water is a different form.",
        "fx": "hit",
        "n": 15,
        "why": "Typhoon wind and flood are often separate contracts."
      },
      {
        "t": "The wharf lease requires flood cover.",
        "fx": "hit",
        "n": 15,
        "why": "A lease can require flood cover before the stall may trade."
      },
      {
        "t": "We hold the tide records for claims.",
        "fx": "shield",
        "n": 0,
        "why": "The broker with the tide record controls the flood evidence.",
        "tag": "Tide file"
      },
      {
        "t": "Silt cleanup is capped on this form.",
        "fx": "hit",
        "n": 14,
        "why": "A silt cap limits what a flood claim pays for cleanup."
      }
    ],
    "shade": [
      {
        "t": "Tide note: wind alone is not flood.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 15,
        "why": "The tide note hid the split. Wind without water is not a flood claim."
      },
      {
        "t": "The water line is nine metres.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "the sill mark",
        "why": "The line matters. Nine metres is not the wharf mark."
      },
      {
        "t": "Flood is not wind. File closed.",
        "real": false,
        "shade": "consider",
        "why": "Flood will not be treated as wind. Consider refuses the rewrite."
      },
      {
        "t": "Tsukiji leases demand flood cover.",
        "shade": "district",
        "realIn": [
          "tsukiji",
          "toyosu"
        ],
        "fx": "hit",
        "n": 15,
        "why": "The lease rule is real on the water. It is waffle inland."
      },
      {
        "t": "Water line noted. Claim unmoved.",
        "real": false,
        "shade": "consider",
        "why": "Considering a water line does not accept the claim."
      }
    ],
    "silence": [
      {
        "t": "She sets the tide book down.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "The tide book was the proof. She let it sit."
      }
    ]
  },
  "toyo": {
    "waffle": [
      "Wind first. Then a prettier slide.",
      "The model has a favourite colour.",
      "I charted the feeling of rain.",
      "Catastrophe, but make it a deck.",
      "Slide: surge, unspecified.",
      "The bay wants a narrative arc.",
      "I will not name the return period.",
      "Please enjoy the spiral icon.",
      "The loss run is still rendering.",
      "We modelled empathy into the gust.",
      "Appendix: storm, maybe.",
      "The map is decorative today.",
      "I briefed the cloud.",
      "Hold for the animated front."
    ],
    "real": [
      {
        "t": "Typhoon wind and flood are split.",
        "fx": "hit",
        "n": 17,
        "why": "Wind damage and flood from one storm can fall on two contracts."
      },
      {
        "t": "Named storm excess applies per event.",
        "fx": "hit",
        "n": 16,
        "why": "A catastrophe excess is taken once per storm, not once per roof tile."
      },
      {
        "t": "We model gusts, not goodwill.",
        "fx": "hit",
        "n": 15,
        "why": "A wind model prices gusts. A slogan does not."
      },
      {
        "t": "Reinsurance sits above the excess.",
        "fx": "heal",
        "n": 13,
        "why": "Catastrophe reinsurance pays above the excess, so a storm does not empty the reserve.",
        "tag": "Cat cover"
      },
      {
        "t": "Bay leases already name our form.",
        "fx": "shield",
        "n": 0,
        "why": "If leases name their form, rival wind cover never reaches the tenant.",
        "tag": "Named form"
      }
    ],
    "shade": [
      {
        "t": "Nice spiral: excess is per storm.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The spiral was decoration. Excess per storm is the real term."
      },
      {
        "t": "The return period is three weeks.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "years, not weeks",
        "why": "Return periods are real. Three weeks is not a typhoon return period."
      },
      {
        "t": "Wind and flood remain two forms.",
        "real": false,
        "shade": "consider",
        "why": "Wind and flood will not be merged by consideration."
      },
      {
        "t": "Toyosu leases already name our form.",
        "shade": "district",
        "realIn": [
          "toyosu",
          "tsukiji"
        ],
        "fx": "shield",
        "n": 0,
        "tag": "Named form",
        "why": "Named forms are real on the bay. They are waffle in a clinic ward."
      },
      {
        "t": "Model committee. Form not adopted.",
        "real": false,
        "shade": "consider",
        "why": "A model committee considering a form has not adopted it."
      }
    ],
    "silence": [
      {
        "t": "The slide holds on the surge.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 13,
        "why": "She left the surge map up and said nothing. The map was the threat."
      }
    ]
  },
  "morishita": {
    "waffle": [
      "Yes. Completely. And also later.",
      "I agree with your objection.",
      "Yes, the waiting period can stay.",
      "Whatever Legal said, I agree.",
      "I can hold both prices. Yes.",
      "Yes, circle back, I agree.",
      "The yes is already in the diary.",
      "I second the unfinished clause.",
      "Agreed, before I have read it.",
      "Yes is faster than a quote.",
      "I align with the room's last word.",
      "Both lobbies sound perfect.",
      "Yes, pending another yes.",
      "I support the delay warmly."
    ],
    "real": [
      {
        "t": "Income cover starts after 90 days.",
        "fx": "hit",
        "n": 17,
        "why": "Income protection replaces salary after the deferred period."
      },
      {
        "t": "We pay for a second medical opinion.",
        "fx": "hit",
        "n": 16,
        "why": "A paid second opinion is a benefit a worried buyer can compare."
      },
      {
        "t": "The tower clinic refers patients here.",
        "fx": "heal",
        "n": 14,
        "why": "Clinic referrals send patients to one insurer before they compare quotes.",
        "tag": "Clinic tie"
      },
      {
        "t": "You cannot quote inside our lobby.",
        "fx": "shield",
        "n": 0,
        "why": "If you cannot quote on site, their staff never hear your offer.",
        "tag": "Site ban"
      },
      {
        "t": "Group rates beat your list price.",
        "fx": "hit",
        "n": 17,
        "why": "A group rate below your list price undercuts an individual sale."
      }
    ],
    "shade": [
      {
        "t": "Yes, and income starts after 90 days.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 17,
        "why": "The yes was automatic. The 90-day wait is the real term."
      },
      {
        "t": "Group rates are half your price.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "a little under list",
        "why": "Group rates can undercut. Half price is not the gap."
      },
      {
        "t": "Lobby stays shut. Thank you.",
        "real": false,
        "shade": "consider",
        "why": "The lobby stays closed. Consider is agreement with no access."
      },
      {
        "t": "Shinjuku lobbies ban outside quotes.",
        "shade": "district",
        "realIn": [
          "shinjuku"
        ],
        "fx": "shield",
        "n": 0,
        "tag": "Site ban",
        "why": "The lobby ban is real in that tower. It is waffle on an open street."
      },
      {
        "t": "Yes. Quote not invited in.",
        "real": false,
        "shade": "consider",
        "why": "Her yes plus consider is still no access and no sale."
      }
    ],
    "silence": [
      {
        "t": "She nods. The lobby stays shut.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "Site ban",
        "why": "The nod agreed with you and changed nothing. The ban held."
      }
    ]
  },
  "jkanda": {
    "waffle": [
      "Soft commits only. As always.",
      "The option set is still expanding.",
      "Dry powder waits on a memo.",
      "The relationship stays on hold.",
      "The thesis needs a second reading.",
      "The term sheet is still unsigned.",
      "Signing moved out by a week.",
      "We are pricing in another coffee.",
      "The fee stack grew by one more.",
      "Alpha, but mostly cultural.",
      "The IC asked for a thinner pack.",
      "Soft commits need a second look.",
      "This stays off today's sheet.",
      "Optional is a complete sentence."
    ],
    "real": [
      {
        "t": "Our fund holds more cash than yours.",
        "fx": "hit",
        "n": 16,
        "why": "More cash lets a fund meet withdrawals without selling assets cheaply."
      },
      {
        "t": "Your yen funding costs 90 basis points.",
        "fx": "hit",
        "n": 16,
        "why": "Higher yen funding costs cut the return left after financing the book."
      },
      {
        "t": "Our bank will not quote your book.",
        "fx": "shield",
        "n": 0,
        "why": "If their bank will not quote, you lose a funding or hedge line.",
        "tag": "No line"
      },
      {
        "t": "We credit interest weekly, not yearly.",
        "fx": "hit",
        "n": 15,
        "why": "Weekly crediting pays interest sooner than a yearly credit."
      },
      {
        "t": "Early exit fees on our plan are zero.",
        "fx": "hit",
        "n": 16,
        "why": "No exit fee makes their savings plan easier to buy and to leave."
      }
    ],
    "shade": [
      {
        "t": "Softly: exit fees here are zero.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The soft tone hid a hard term. Zero exit fee is easy to compare."
      },
      {
        "t": "We credit interest every hour.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "weekly",
        "why": "Faster crediting matters. Hourly credit is not the plan."
      },
      {
        "t": "Book noted. No quote coming.",
        "real": false,
        "shade": "consider",
        "why": "The bank will not quote. Consider is the soft no."
      },
      {
        "t": "Roppongi desks credit weekly.",
        "shade": "district",
        "realIn": [
          "roppongi",
          "nihonbashi"
        ],
        "fx": "hit",
        "n": 15,
        "why": "Weekly credit is real on those desks. It is waffle in a care ward."
      },
      {
        "t": "IC saw zero fee. Fee unchanged.",
        "real": false,
        "shade": "consider",
        "why": "An IC considering a fee has not set it to zero."
      }
    ],
    "silence": [
      {
        "t": "He leaves the term sheet blank.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "The blank sheet was the soft commit. Nothing was promised."
      }
    ]
  },
  "aka": {
    "waffle": [
      "Liability first. Then the minute.",
      "I need the incident in writing.",
      "Defence costs sit in clause four.",
      "Please do not admit fault today.",
      "The opinion is still in draft.",
      "I cannot bless an oral waiver.",
      "Third party means someone else.",
      "Your lost profit is another form.",
      "File the notice. Then call me.",
      "The excess applies to defence too.",
      "Corridor talk is not an opinion.",
      "Counsel prefers a numbered page.",
      "The reservation of rights stands.",
      "Bring the contract, not the mood."
    ],
    "real": [
      {
        "t": "Liability pays injury to others.",
        "fx": "hit",
        "n": 16,
        "why": "Public liability covers harm to other people, not the firm's own losses."
      },
      {
        "t": "Defence costs can sit inside the limit.",
        "fx": "hit",
        "n": 15,
        "why": "If defence costs sit inside the limit, a long case shrinks what is left to pay."
      },
      {
        "t": "Notice of incident must be prompt.",
        "fx": "hit",
        "n": 14,
        "why": "Late notice can put a liability claim in trouble."
      },
      {
        "t": "We already reserved rights on this file.",
        "fx": "shield",
        "n": 0,
        "why": "A reservation of rights means the insurer has not accepted the claim.",
        "tag": "Reserved"
      },
      {
        "t": "Admission of fault can void the defence.",
        "fx": "hit",
        "n": 15,
        "why": "Admitting fault without consent can breach the liability conditions."
      }
    ],
    "shade": [
      {
        "t": "Draft note: defence sits in the limit.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 15,
        "why": "The draft hid the bite. Defence inside the limit reduces the payout."
      },
      {
        "t": "Notice can wait eleven months.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "prompt notice",
        "why": "Notice matters. Eleven months is not prompt."
      },
      {
        "t": "Notice stands. Waiver declined.",
        "real": false,
        "shade": "consider",
        "why": "Notice will not be waived. Consider is the reservation again."
      },
      {
        "t": "Akasaka files need prompt notice.",
        "shade": "district",
        "realIn": [
          "akasaka",
          "kanda"
        ],
        "fx": "hit",
        "n": 14,
        "why": "Prompt notice is real on these liability files. It is waffle on a savings pitch."
      },
      {
        "t": "Chambers has the waiver. No.",
        "real": false,
        "shade": "consider",
        "why": "Considering a waiver is not a waiver."
      }
    ],
    "silence": [
      {
        "t": "She closes the opinion. No speech.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "Reserved",
        "why": "Closing the opinion kept rights reserved. The claim is not accepted."
      }
    ]
  },
  "tora": {
    "waffle": [
      "Slide: controls, then a cloud.",
      "The log has a narrative gap.",
      "I mapped the breach to a feeling.",
      "Restore cost is still a vibe.",
      "Please enjoy the lock icon.",
      "The incident ticket is conceptual.",
      "We modelled the ransom as culture.",
      "Slide four is a blinking cursor.",
      "The playbook wants a redesign.",
      "I cannot show the raw log.",
      "Cyber, but make it a journey.",
      "The backup story is emotional.",
      "Hold for the red dashboard.",
      "I briefed the firewall's mood."
    ],
    "real": [
      {
        "t": "No basic controls, no cyber cover.",
        "fx": "hit",
        "n": 16,
        "why": "Cyber cover often requires basic controls. Missing them can void the claim."
      },
      {
        "t": "Response costs pay while systems are down.",
        "fx": "hit",
        "n": 15,
        "why": "Incident response cover pays the cost of getting systems back."
      },
      {
        "t": "A ransom is not a restoration plan.",
        "fx": "hit",
        "n": 15,
        "why": "Paying a ransom does not restore data and is not the point of the cover."
      },
      {
        "t": "We hold the only clean backup.",
        "fx": "shield",
        "n": 0,
        "why": "Whoever holds the clean backup controls the recovery.",
        "tag": "Backup"
      },
      {
        "t": "Late notice can spoil a cyber claim.",
        "fx": "hit",
        "n": 14,
        "why": "Cyber policies usually require prompt notice of an incident."
      }
    ],
    "shade": [
      {
        "t": "Lock icon: no controls, no cover.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The icon was cute. Missing controls can void cyber cover."
      },
      {
        "t": "Backups restore in four seconds.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 16,
        "figure": "hours, if clean",
        "why": "Restore time matters. Four seconds is not a real restore."
      },
      {
        "t": "Controls stay. Waiver declined.",
        "real": false,
        "shade": "consider",
        "why": "Controls will not be waived. Consider is a no."
      },
      {
        "t": "Toranomon logs show no offline backup.",
        "shade": "district",
        "realIn": [
          "toranomon",
          "akihabara"
        ],
        "fx": "hit",
        "n": 15,
        "why": "The missing backup is real on these systems. It is waffle at a fair."
      },
      {
        "t": "Security logged it. Still no.",
        "real": false,
        "shade": "consider",
        "why": "Considering a waiver of controls is not cover."
      }
    ],
    "silence": [
      {
        "t": "The cursor blinks. He waits.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 12,
        "why": "He left the failed backup on screen. The blink was the point."
      }
    ]
  },
  "nihon": {
    "waffle": [
      "Yield after the hedge. Softly.",
      "I do not shout a coupon.",
      "The bridge holds if the numbers do.",
      "Please read the net, not the gross.",
      "I left the hedge cost unsaid.",
      "Treasury prefers a quiet sheet.",
      "No laser. The curve is enough.",
      "A basis point needs no costume.",
      "The funding line can wait.",
      "Read the surrender, then speak.",
      "I brought one page of yields.",
      "Soft voice, hard duration.",
      "The desk is open. I am not loud.",
      "Numbers first. Manners with them."
    ],
    "real": [
      {
        "t": "Net yield is what remains after hedge cost.",
        "fx": "hit",
        "n": 16,
        "why": "Hedge cost comes off the gross yield. The buyer lives on the net."
      },
      {
        "t": "A surrender charge cuts early exit cash.",
        "fx": "hit",
        "n": 15,
        "why": "Leaving early can return less than the premiums paid."
      },
      {
        "t": "Weekly credit beats a yearly credit.",
        "fx": "hit",
        "n": 14,
        "why": "Interest credited sooner is worth more than the same rate paid later."
      },
      {
        "t": "Our duration is matched to the yen book.",
        "fx": "heal",
        "n": 12,
        "why": "Matched duration means rate moves hurt the book less.",
        "tag": "Matched"
      },
      {
        "t": "The bridge bank will not fund you.",
        "fx": "shield",
        "n": 0,
        "why": "Without that funding line, a yen product is harder to hold.",
        "tag": "No line"
      }
    ],
    "shade": [
      {
        "t": "Quiet page: net yield, after hedge.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 16,
        "why": "The quiet page is the real comparison. Gross yield hides the hedge."
      },
      {
        "t": "Hedge cost here is forty percent.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "under 2%",
        "why": "Hedge cost is real. Forty percent is not the cost."
      },
      {
        "t": "Funding line remains closed.",
        "real": false,
        "shade": "consider",
        "why": "The bridge bank will not fund you. Consider is the closed line."
      },
      {
        "t": "Nihonbashi quotes are always net.",
        "shade": "district",
        "realIn": [
          "nihonbashi",
          "roppongi",
          "ebisu"
        ],
        "fx": "hit",
        "n": 15,
        "why": "Net quotes are the custom on these desks. Gross talk is waffle there, and noise elsewhere."
      },
      {
        "t": "Zero hedge cost. Not on offer.",
        "real": false,
        "shade": "consider",
        "why": "A zero hedge cost will not appear because someone considered it."
      }
    ],
    "silence": [
      {
        "t": "He slides the net yield across.",
        "real": true,
        "shade": "silence",
        "fx": "hit",
        "n": 13,
        "why": "The net figure, offered without a speech, was the whole pitch."
      }
    ]
  },
  "goda": {
    "waffle": [
      "Consensus is still in draft.",
      "The committee wants a smaller room.",
      "The vision statement is blank.",
      "Put a pin in the company.",
      "Bold, and also cautious.",
      "Synergy is back on the agenda.",
      "The roadmap is a circle.",
      "Agile, after approval.",
      "Minute the silence, please.",
      "The parent firm wants a short memo.",
      "Governance added a subcommittee.",
      "This item leaves the room today.",
      "I will not raise my voice.",
      "The holding company has a feeling."
    ],
    "real": [
      {
        "t": "The whole group has agreed. Quietly.",
        "fx": "shield",
        "n": 0,
        "why": "A quiet group agreement can lock distribution before any public tender.",
        "tag": "Nemawashi"
      },
      {
        "t": "Every agent in the book knows my name.",
        "fx": "hit",
        "n": 18,
        "why": "A known name across the agency force wins introductions you do not get."
      },
      {
        "t": "We already rang the regulator.",
        "fx": "hit",
        "n": 16,
        "why": "Early contact with the regulator can slow a licence or a product approval."
      },
      {
        "t": "Three banks will sell only our policies.",
        "fx": "heal",
        "n": 15,
        "why": "Exclusive bank deals close those branches to any rival policy.",
        "tag": "Tied banks"
      },
      {
        "t": "Our solvency ratio is twice yours.",
        "fx": "hit",
        "n": 17,
        "why": "A higher solvency ratio means more capital standing behind each claim."
      }
    ],
    "shade": [
      {
        "t": "Quietly: solvency here is twice yours.",
        "real": true,
        "shade": "buried",
        "fx": "hit",
        "n": 17,
        "why": "He barely spoke. Twice the solvency is real capital behind claims."
      },
      {
        "t": "Our solvency ratio is forty times yours.",
        "real": true,
        "shade": "wrongnum",
        "fx": "hit",
        "n": 18,
        "figure": "twice",
        "why": "Solvency matters. Forty times is not the ratio."
      },
      {
        "t": "You are on the list. Not in.",
        "real": false,
        "shade": "consider",
        "why": "A committee that will consider you has not admitted you."
      },
      {
        "t": "Marunouchi banks sell only our forms.",
        "shade": "district",
        "realIn": [
          "tokyo",
          "nihonbashi"
        ],
        "fx": "heal",
        "n": 14,
        "tag": "Tied banks",
        "why": "Those bank ties are real in the money wards. They are waffle at a fair."
      },
      {
        "t": "Licence request heard. Not backed.",
        "real": false,
        "shade": "consider",
        "why": "He will not sponsor the licence. Consider is the quiet no."
      }
    ],
    "silence": [
      {
        "t": "He does not speak. The banks wait.",
        "real": true,
        "shade": "silence",
        "fx": "shield",
        "n": 0,
        "tag": "Tied banks",
        "why": "His silence kept the bank deal in place. No one else filled the gap."
      }
    ]
  }
};
  root.KDATA = root.KDATA || {};
  root.KDATA.LINES = LINES;
  if (typeof module !== 'undefined' && module.exports) module.exports = LINES;
})(typeof globalThis !== 'undefined' ? globalThis : this);
