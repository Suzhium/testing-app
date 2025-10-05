import allCountries from "@/lib/all-countries";

export const dates = [
  {
    day: "Wed",
    date: 7,
  },
  {
    day: "Thu",
    date: 8,
  },
  {
    day: "Fri",
    date: 9,
  },
  {
    day: "Sat",
    date: 10,
  },
  {
    day: "Sun",
    date: 11,
  },
  {
    day: "Mon",
    date: 12,
  },
  {
    day: "Tue",
    date: 13,
  },
  {
    day: "Wed",
    date: 14,
  },
  {
    day: "Thu",
    date: 15,
  },
  {
    day: "Fri",
    date: 16,
  },
  {
    day: "Sat",
    date: 17,
  },
  {
    day: "Sun",
    date: 18,
  },
  {
    day: "Mon",
    date: 19,
  },
  {
    day: "Tue",
    date: 20,
  },
];

export const focusOptions = [
  {
    value: "Egg Freezing",
    label: "Egg Freezing",
  },
  {
    value: "In-Vitro Fertilisation",
    label: "In-Vitro Fertilisation",
  },
  {
    value: "Menopause",
    label: "Menopause",
  },
  {
    value: "Others",
    label: "Others",
  },
];

export const times = ["9:00am", "10:00am", "11:00am", "12:00pm", "1:00pm", "2:00pm", "3:00pm", "4:00pm", "5:00pm", "6:00pm"];

export const suggestedQuestions: {
  [key: string]: string[];
} = {
  "Egg Freezing": [
    "What factors do I need to consider when choosing a country or clinic for egg freezing?",
    "How can I prepare myself for egg freezing? Do I need to go for blood tests or screenings?",
    "Can I undergo egg freezing if I have PCOS?",
  ],
  "In-Vitro Fertilisation": [
    "What factors do I need to consider when choosing a country or clinic for IVF?",
    "How can I prepare myself for IVF? Do I need to go for blood tests or screenings?",
    "Can I select the gender of my child?",
  ],
  Menopause: [
    "What are some symptoms of peri-menopause / menopause?",
    "How can I manage my menopausal symptoms?",
    "Is hormone replacement therapy right for me?",
  ],
  "General Enquiries": [],
};

export const genderOptions = [
  {
    value: "Male",
    label: "Male",
  },
  {
    value: "Female",
    label: "Female",
  },
  {
    value: "Prefer not to say",
    label: "Prefer not to say",
  },
];

export const relationshipOptions = [
  {
    value: "Single",
    label: "Single",
  },
  {
    value: "In a relationship",
    label: "In a relationship",
  },
  {
    value: "Married",
    label: "Married",
  },
  {
    value: "Divorced",
    label: "Divorced",
  },
  {
    value: "Prefer not to say",
    label: "Prefer not to say",
  },
];

export const treatmentDatePlanOptions = [
  {
    value: "As soon as possible",
    label: "As soon as possible",
  },
  {
    value: "3-6 months",
    label: "3-6 months",
  },
  {
    value: "6-12 months",
    label: "6-12 months",
  },
  {
    value: "1-2 years",
    label: "1-2 years",
  },
  {
    value: "2-3 years",
    label: "2-3 years",
  },
  {
    value: "3-4 years",
    label: "3-4 years",
  },
  {
    value: "I am still not sure",
    label: "I am still not sure",
  },
];

export const treatmentLocationOptions = [
  ...(allCountries as { name: string; code: string }[]).map((country) => ({ value: country.name, label: country.name })),
  {
    value: "Others",
    label: "Others",
  },
];

export const limitedTreatmentLocationOptions = [
  {
    value: "Singapore",
    label: "Singapore",
  },
  {
    value: "Malaysia",
    label: "Malaysia",
  },
  {
    value: "Thailand",
    label: "Thailand",
  },
  {
    value: "Vietnam",
    label: "Vietnam",
  },
  {
    value: "Philippines",
    label: "Philippines",
  },
  {
    value: "Hong Kong",
    label: "Hong Kong",
  },
  {
    value: "Taiwan",
    label: "Taiwan",
  },
  {
    value: "South Korea",
    label: "South Korea",
  },
  {
    value: "China",
    label: "China",
  },
  {
    value: "Others",
    label: "Others",
  },
];
