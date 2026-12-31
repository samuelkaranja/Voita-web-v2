// Wording taken from "Voita FAQs.pdf".
export interface Faq {
  q: string;
  a: string;
  list?: string[];
}

export const FAQS: Faq[] = [
  {
    q: "What is Voita?",
    a: "Voita is a digital platform that makes car ownership easier. It provides road intelligence, connects motorists to trusted mechanics and garages, offers insurance access and provides expert assistance through Voita Scouts.",
  },
  {
    q: "How does Voita work?",
    a: "Simply join Voita to access road updates, automotive services, insurance, driver communities, expert advice and vehicle maintenance reminders.",
  },
  {
    q: "Who can use Voita?",
    a: "Anyone who owns, drives, wants to buy or is interested in cars can use Voita.",
  },
  {
    q: "Can Voita help me find trusted mechanics and garages?",
    a: "Yes. Voita connects you to mechanics and garages across the country, wherever you are. Verified service providers have a verification badge on their profiles.",
  },
  {
    q: "Can Voita help me understand car repair costs?",
    a: "Yes. Voita Scouts can review repair quotations, advise on recommended fixes, provide second opinions or conduct garage visits on your behalf.",
  },
  {
    q: "Can I get car insurance through Voita?",
    a: "Yes. Voita provides access to insurance solutions and Scouts who can help you follow up on insurance claims.",
  },
  {
    q: "Can Voita help me follow up on an insurance claim?",
    a: "Yes. You can engage a Voita Scout to assist with following up on your claim and navigating the claims process.",
  },
  {
    q: "Can I get information about road conditions?",
    a: "Yes. Voita provides detailed road intelligence, including:",
    list: [
      "Potholes, bumps and road conditions.",
      "Speed cameras and speed limits.",
      "Clean washrooms and good restaurants along your route.",
      "Mechanics and garages along your journey.",
    ],
  },
  {
    q: "Can I ask questions about my car on Voita?",
    a: "Yes. You can ask questions in Community Rooms (groups) or request a check-up and specialist advice directly from a Voita Scout.",
  },
  {
    q: "Can I interact with other drivers on Voita?",
    a: "Yes. Join Community Rooms to connect with other motorists, share experiences, ask questions and exchange recommendations.",
  },
  {
    q: "Can Voita remind me about important things related to my car?",
    a: "Yes. Voita records important vehicle information and provides reminders, including insurance renewal dates, your next scheduled service, the engine oil used, recommended tyre pressure and tyre specifications.",
  },
  {
    q: "Can Voita help me when buying a car?",
    a: "Absolutely! Voita Scouts can guide you through the car-buying process, help evaluate potential vehicles and advise on suitable options based on your needs and budget.",
  },
  {
    q: "Can I find other automotive service providers on Voita?",
    a: "Yes. Voita connects you to mechanics, garages and other automotive service providers across the country.",
  },
  {
    q: "How does Voita help me find reliable service providers?",
    a: "Voita features verified mechanics and garages, identified by verification badges, helping you make more informed choices.",
  },
  {
    q: "What are the charges for using Voita?",
    a: "Voita costs KES 310 per month or KES 3,200 per year. Choose the annual subscription and save KES 520 compared to paying monthly for 12 months.",
  },
  {
    q: "Why should I use Voita?",
    a: "Voita brings together road intelligence, trusted automotive services, insurance, expert assistance and driver communities to make car ownership easier.",
  },
];
