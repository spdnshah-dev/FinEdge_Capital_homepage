/**
 * Site-wide content and links. Everything here is fictional training data.
 * Edit this file to change nav links, product figures or FAQ copy.
 */

export const site = {
  name: "FinEdge Capital",
  tagline: "Simple loans, honest terms.",
  disclaimer:
    "FinEdge Capital is a fictional company created for training. All names, figures and policies are invented and are not real financial offers.",
  grievance: {
    officer: "Grievance Redressal Officer",
    email: "grievance@finedge.example",
    phone: "1800 000 0000",
    hours: "Mon to Sat, 9:30 am to 6:30 pm",
  },
};

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Personal Loan", href: "/personal-loan" },
  { label: "Two-Wheeler Loan", href: "/two-wheeler-loan" },
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "Pay EMI", href: "/pay-emi" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const myLoanLink: NavLink = { label: "My Loan", href: "/my-loan" };

/** Pages that exist only as "coming soon" placeholders for now. */
export const placeholderPages: Record<string, { title: string; blurb: string }> = {
  "personal-loan": {
    title: "Personal Loan",
    blurb: "Full details, eligibility and documents for our personal loan.",
  },
  "two-wheeler-loan": {
    title: "Two-Wheeler Loan",
    blurb: "Everything you need to finance your next scooter or motorcycle.",
  },
  "emi-calculator": {
    title: "EMI Calculator",
    blurb: "Work out your monthly instalment before you apply.",
  },
  "pay-emi": {
    title: "Pay EMI",
    blurb: "Pay your instalment online in a few steps.",
  },
  faqs: {
    title: "FAQs",
    blurb: "Answers to the questions borrowers ask us most.",
  },
  contact: {
    title: "Contact us",
    blurb: "Phone, email and branch details for our support team.",
  },
  "my-loan": {
    title: "My Loan",
    blurb: "See your dues, payment history and loan statement in one place.",
  },
};

export type Product = {
  id: string;
  name: string;
  summary: string;
  href: string;
  minAmount: number;
  maxAmount: number;
  minTenureMonths: number;
  maxTenureMonths: number;
  rateFrom: number;
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "personal",
    name: "Personal Loan",
    summary:
      "For a wedding, a medical bill, home repairs or paying off costly card debt.",
    href: "/personal-loan",
    minAmount: 50000,
    maxAmount: 500000,
    minTenureMonths: 12,
    maxTenureMonths: 48,
    rateFrom: 11.5,
    highlights: [
      "No collateral needed",
      "Fixed EMI for the full tenure",
      "Part-prepay after 6 EMIs",
    ],
  },
  {
    id: "two-wheeler",
    name: "Two-Wheeler Loan",
    summary:
      "Ride home on a new scooter or motorcycle with a small down payment.",
    href: "/two-wheeler-loan",
    minAmount: 40000,
    maxAmount: 150000,
    minTenureMonths: 12,
    maxTenureMonths: 36,
    rateFrom: 9.5,
    highlights: [
      "Up to 90% of on-road price",
      "Tie-ups with local dealers",
      "Approval in as little as a day",
    ],
  },
];

export type Faq = { question: string; answer: string };

export const faqTeaser: Faq[] = [
  {
    question: "How do I check how much I still owe?",
    answer:
      "Open My Loan and sign in with your registered mobile number. You will see your outstanding amount, next EMI date and full payment history.",
  },
  {
    question: "What happens if I miss an EMI?",
    answer:
      "Pay as soon as you can to keep charges low. A late payment fee applies after the due date, and it is listed upfront in your loan agreement. If you are facing a difficult month, contact us before the due date and we will talk through your options.",
  },
  {
    question: "Can I close my loan early?",
    answer:
      "Yes. You can foreclose your loan after paying 6 EMIs. Ask us for a foreclosure statement and you will see the exact amount, including any charges, before you pay.",
  },
  {
    question: "Which documents do I need to apply?",
    answer:
      "Usually a PAN card, an address proof such as Aadhaar, and your last three months of bank statements or salary slips. We will tell you if anything else is needed.",
  },
];
