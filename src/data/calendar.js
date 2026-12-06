// The 2027 school calendar. The downloadable PDF is built from the same dates.
export const CALENDAR = {
  "terms": [
    {
      "name": "Term 1",
      "start": "Mon 1 March 2027",
      "end": "Fri 28 May 2027",
      "weeks": 13,
      "note": "one extra week covers the Sallah and Easter holidays"
    },
    {
      "name": "Term 2",
      "start": "Mon 7 June 2027",
      "end": "Fri 27 August 2027",
      "weeks": 12
    },
    {
      "name": "Term 3",
      "start": "Mon 13 September 2027",
      "end": "Fri 3 December 2027",
      "weeks": 12
    }
  ],
  "key": [
    [
      "Mon 4 Jan",
      "Enrolment opens for 2027"
    ],
    [
      "Sun 31 Jan",
      "Early-bird deadline for Term 1 (10% off with a 50% deposit)"
    ],
    [
      "Sat 27 Feb",
      "Term 1 orientation: uniforms, kit, rules, meet your chef"
    ],
    [
      "Mon 1 Mar",
      "Term 1 begins: African and Continental Cuisine"
    ],
    [
      "Sat 6 Mar",
      "Bar & Mixology intake 1 begins (Saturdays)"
    ],
    [
      "Mon 5 Apr",
      "AI Essentials intake 1 begins"
    ],
    [
      "Thu 27 May",
      "Term 1 graduation cook-off"
    ],
    [
      "Fri 28 May",
      "Term 1 graduation · AI Essentials intake 1 ends"
    ],
    [
      "Sat 29 May",
      "Bar & Mixology intake 1 graduates"
    ],
    [
      "31 May – 4 Jun",
      "Break"
    ],
    [
      "Sat 5 Jun",
      "Term 2 orientation"
    ],
    [
      "Mon 7 Jun",
      "Term 2 begins · Pastry & Baking, Software Development and AI Essentials intake 2 start"
    ],
    [
      "Sat 19 Jun",
      "First Saturday masterclass · Bar & Mixology intake 2 begins"
    ],
    [
      "Fri 30 Jul",
      "AI Essentials intake 2 ends"
    ],
    [
      "Thu 26 Aug",
      "Term 2 graduation cook-off and bake sale"
    ],
    [
      "Fri 27 Aug",
      "Term 2 graduation"
    ],
    [
      "30 Aug – 10 Sep",
      "Break (Software Development continues in Term 3)"
    ],
    [
      "Sat 4 Sep",
      "Bar & Mixology intake 2 graduates"
    ],
    [
      "Sat 11 Sep",
      "Term 3 orientation"
    ],
    [
      "Mon 13 Sep",
      "Term 3 begins · Culinary Technologist first intake · AI Essentials intake 3"
    ],
    [
      "Sat 18 Sep",
      "Bar & Mixology intake 3 begins"
    ],
    [
      "Fri 5 Nov",
      "AI Essentials intake 3 ends"
    ],
    [
      "Thu 2 Dec",
      "Term 3 graduation cook-off and bake sale"
    ],
    [
      "Fri 3 Dec",
      "Term 3 graduation · Software Development demo day"
    ],
    [
      "Sat 4 Dec",
      "Bar & Mixology intake 3 graduates"
    ],
    [
      "4 Dec – early Jan",
      "Christmas break"
    ]
  ],
  "holidays": [
    [
      "Wed 10 – Thu 11 Mar",
      "Eid al-Fitr (expected)"
    ],
    [
      "Fri 26 Mar",
      "Good Friday"
    ],
    [
      "Mon 29 Mar",
      "Easter Monday"
    ],
    [
      "Sat 1 May",
      "Workers’ Day (no Saturday classes)"
    ],
    [
      "Mon 3 May",
      "Workers’ Day (observed)"
    ],
    [
      "Mon 17 – Tue 18 May",
      "Eid al-Adha (expected)"
    ],
    [
      "Sat 12 Jun",
      "Democracy Day (no Saturday classes)"
    ],
    [
      "Mon 14 Jun",
      "Democracy Day (observed)"
    ],
    [
      "Mon 16 Aug",
      "Eid al-Mawlid (expected, observed)"
    ],
    [
      "Fri 1 Oct",
      "Independence Day"
    ]
  ],
  "week": {
    "cols": [
      "Time",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat"
    ],
    "kitchen": [
      [
        "9:00–12:30",
        "African Cuisine",
        "African Cuisine",
        "African Cuisine",
        "African Cuisine",
        "Make-up day (holiday weeks only)",
        "Masterclass or short course (from 19 Jun)"
      ],
      [
        "1:30–5:00",
        "Continental Cuisine",
        "Continental Cuisine",
        "Continental Cuisine",
        "Continental Cuisine",
        "Make-up day (holiday weeks only)",
        "Bar & Mixology (1:30–5:30)"
      ],
      [
        "5:30–8:30",
        "Pastry & Baking",
        "Pastry & Baking",
        "Pastry & Baking",
        "Pastry & Baking",
        "Make-up day (holiday weeks only)",
        "—"
      ]
    ],
    "hub": [
      [
        "9:00–12:30",
        "Software Development",
        "Software Development",
        "Software Development",
        "Software Development",
        "African Cuisine theory",
        "Culinary Technologist lab (weeks 13–24)"
      ],
      [
        "1:30–4:30",
        "AI Essentials (day)",
        "Culinary Technologist lab",
        "AI Essentials (day)",
        "Culinary Technologist lab",
        "Continental Cuisine theory",
        "—"
      ],
      [
        "5:30–8:00",
        "Graphic Design (2028)",
        "AI Essentials (evening)",
        "Graphic Design (2028)",
        "AI Essentials (evening)",
        "—",
        "—"
      ]
    ]
  },
  "rules": [
    "Public holidays: no classes. In a week with a holiday, Friday becomes a make-up day for the lost class at its usual time, and that week’s theory is taught in the daily briefings.",
    "Islamic holiday dates are estimates. The Federal Government confirms them nearer the time, and the academy will text every student if a date moves.",
    "Fees: pay 50% to hold your place and the balance on your first day. Early birds who pay the deposit 4 weeks before their start date get 10% off.",
    "Each culinary course is complete in one term. African (mornings) and Continental (afternoons) can be taken in the same term as a full-day programme, or in different terms."
  ]
}

export const CALENDAR_PDF = '/downloads/yilnan-academy-school-calendar-2027.pdf'
