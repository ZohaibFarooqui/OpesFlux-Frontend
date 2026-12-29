export type ToolFaq = { q: string; a: string };
export type ToolSection = { heading: string; body: string[] };

export type Tool = {
  slug: string;
  name: string;
  summary: string;
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  sections: ToolSection[];
  faqs: ToolFaq[];
  opesflux: string;
  related?: { label: string; href: string }[];
  updated: string;
};

export const TOOLS: Tool[] = [
  {
    slug: "vat-calculator",
    name: "VAT calculator",
    summary: "Add VAT to a price or take it off, at 20%, 5%, 0% or a rate you enter.",
    seo: {
      title: "Free VAT Calculator UK: Add or Remove VAT at 20%",
      description:
        "Add or remove VAT at 20%, 5% or any rate. Work back from a VAT-inclusive price, see the formula, or paste a list of prices to do them all at once.",
    },
    h1: "UK VAT calculator",
    intro:
      "Add VAT to a price, or work backwards from a price that already includes VAT. Quick answer: at 20%, multiply by 1.2 to add VAT and divide by 1.2 to remove it.",
    sections: [
      {
        heading: "How to work out VAT",
        body: [
          "To add VAT, multiply the net price by 1 plus the rate. At 20%, a £100 net price becomes £100 × 1.2 = £120.",
          "To remove VAT, divide the gross price by 1 plus the rate. At 20%, a £120 gross price is £120 ÷ 1.2 = £100 net, so the VAT is £20.",
        ],
      },
      {
        heading: "Reverse VAT: working backwards from a VAT-inclusive price",
        body: [
          "A reverse (or backwards) VAT calculation starts from the price the customer pays and finds the net price and the VAT inside it. Divide by 1.2 at the standard rate, or by 1.05 at the reduced rate.",
          "A shortcut for the VAT alone is the VAT fraction: one sixth of a gross price at 20%, and one twenty-first at 5%. £60 including VAT at 20% holds £10 of VAT; £105 at 5% holds £5.",
        ],
      },
      {
        heading: "Common amounts at 20%",
        body: [
          "Adding VAT: £10 becomes £12, £50 becomes £60, £100 becomes £120, £250 becomes £300 and £1,000 becomes £1,200.",
          "Removing VAT: £12 is £10 net, £60 is £50 net, £120 is £100 net, £300 is £250 net and £1,200 is £1,000 net.",
        ],
      },
      {
        heading: "Working out the VAT you pay HMRC",
        body: [
          "On the standard scheme, the VAT you pay is the VAT you charged on sales minus the VAT you paid on business purchases. If you charged £2,000 and paid £1,200, you owe £800 for the period.",
          "Special schemes such as the Flat Rate Scheme work differently, so check GOV.UK or your accountant if you use one.",
        ],
      },
      {
        heading: "Adding or removing VAT on a list of prices",
        body: [
          "Choose \"A list of prices\" in the calculator above and paste a column of prices, one per line. You get the net, VAT and gross for each line, the totals, and a CSV file to download.",
          "To do the same in your own spreadsheet, put the prices in column A, starting in cell A2, then type a formula in B2 and copy it down the column.",
          "At 20%: add VAT with =A2*1.2, remove VAT with =A2/1.2, and find the VAT inside a VAT-inclusive price with =A2-A2/1.2 (or =A2/6). At 5%, use 1.05 in place of 1.2, and =A2/21 for the VAT inside the price.",
          "Wrap the formula in =ROUND(…,2) to round each answer to the penny, for example =ROUND(A2*1.2,2).",
        ],
      },
      {
        heading: "Pricing with VAT: from cost price to shelf price",
        body: [
          "Set the price you need before VAT first, then add VAT on top. If an item costs you £6 and you want a 40% margin, the price before VAT is £6 ÷ 0.6 = £10, and the shelf price at 20% VAT is £12.",
          "Working the other way, if you want a shelf price of £12, the net price is £10, so the margin on a £6 cost is 40%. Work margins out on prices excluding VAT, because the VAT you collect isn't yours to keep. The profit margin calculator does this for you.",
        ],
      },
      {
        heading: "The most common VAT mistake",
        body: [
          "Taking 20% off a gross price does not remove the VAT. 20% of £120 is £24, which would leave £96, but the correct net price is £100.",
          "The VAT inside a gross price at 20% is one sixth of it, because £20 is one sixth of £120.",
        ],
      },
      {
        heading: "UK VAT rates",
        body: [
          "The UK has a standard rate of 20%, a reduced rate of 5% and a zero rate. Most goods and services are charged at 20%. The 5% rate covers some, such as home energy and children's car seats. The 0% rate covers most food and children's clothes. Some things, such as insurance, are exempt.",
          "You must register for VAT once your taxable turnover passes £90,000 in any 12 months.",
          "HMRC publishes the current rates and the goods and services each one covers on GOV.UK. Check there, or ask your accountant, if you are unsure about a product.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate 20% VAT on a price?",
        a: "Multiply the net price by 0.2 to get the VAT, or by 1.2 to get the price including VAT. For example, £50 net has £10 VAT and comes to £60.",
      },
      {
        q: "How do I take VAT off a price?",
        a: "Divide the gross price by 1.2 at the 20% rate, or by 1.05 at the 5% rate. The answer is the net price, and the difference is the VAT.",
      },
      {
        q: "How do I work out VAT backwards from a total?",
        a: "Divide the total by 1.2 at 20% to get the net price, then subtract it from the total to get the VAT. For £90 including VAT, the net price is £75 and the VAT is £15.",
      },
      {
        q: "What is the VAT fraction?",
        a: "It is the share of a VAT-inclusive price that is VAT: 1/6 at the 20% rate and 1/21 at the 5% rate. Multiply the gross price by the fraction to get the VAT directly.",
      },
      {
        q: "What is 20% VAT on £100?",
        a: "£20. A £100 net price comes to £120 including VAT. If £100 already includes VAT, the net price is £83.33 and the VAT is £16.67.",
      },
      {
        q: "Can I work out VAT on several prices at once?",
        a: "Yes. Choose \"A list of prices\" in the calculator, paste one price per line, and it works out the VAT on each one with totals. You can download the results as a CSV file. The prices stay in your browser.",
      },
      {
        q: "What is the difference between zero-rated and exempt?",
        a: "Both charge no VAT to the customer. Zero-rated sales are still taxable sales at 0%, while exempt sales are outside the VAT system, which can affect how much VAT a business can reclaim.",
      },
    ],
    opesflux: "OpesFlux works out VAT on every sale and invoice, and prepares your VAT return figures for your accountant.",
    related: [
      { label: "How many UK businesses are VAT registered", href: "/blog/uk-small-business-statistics" },
      { label: "Cash and carry EPOS with VAT per product", href: "/industries/cash-and-carry" },
      { label: "What accounting software does for VAT", href: "/blog/what-is-accounting-software-complete-guide-for-uk-businesses" },
    ],
    updated: "2026-12-29",
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit margin calculator",
    summary: "See margin and markup from cost and selling price, or find the price for a target margin.",
    seo: {
      title: "Profit Margin and Markup Calculator",
      description:
        "Free profit margin calculator for UK retailers and wholesalers. Get margin and markup from cost and price, or the price needed to hit a target margin.",
    },
    h1: "Profit margin and markup calculator",
    intro: "Enter what an item costs and what you sell it for, or set the margin you want and get the price to charge.",
    sections: [
      {
        heading: "Margin and markup are not the same",
        body: [
          "Margin is profit as a percentage of the selling price. Markup is profit as a percentage of the cost.",
          "An item that costs £60 and sells for £100 makes £40 profit. That is a 40% margin but a 66.7% markup.",
        ],
      },
      {
        heading: "The formulas",
        body: [
          "Margin % = (price − cost) ÷ price × 100.",
          "Markup % = (price − cost) ÷ cost × 100.",
          "Price for a target margin = cost ÷ (1 − margin ÷ 100). For a 40% margin on a £60 cost, that is £60 ÷ 0.6 = £100.",
        ],
      },
      {
        heading: "Leave VAT out of it",
        body: [
          "If you are VAT registered, use cost and selling price excluding VAT. The VAT you charge is not yours to keep, so including it makes your margin look better than it is.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does adding 40% to my cost not give a 40% margin?",
        a: "Adding 40% is a markup, worked out on the cost. A £60 item marked up by 40% sells for £84, and £24 profit on £84 is a margin of about 28.6%.",
      },
      {
        q: "Can a margin be more than 100%?",
        a: "No. Margin is a share of the selling price, so it can never reach 100% unless the item cost nothing. Markup has no upper limit.",
      },
      {
        q: "Should margin include delivery and other costs?",
        a: "This calculator gives the margin on whatever cost you enter. Add carriage or packaging per unit to the cost if you want them included.",
      },
    ],
    opesflux: "OpesFlux keeps your products, purchases and sales in one system, so costs and selling prices sit side by side.",
    related: [
      { label: "Cash and carry EPOS and stock", href: "/industries/cash-and-carry" },
      { label: "Stock control software for wholesalers", href: "/industries/wholesale" },
    ],
    updated: "2026-11-08",
  },
  {
    slug: "reorder-point-calculator",
    name: "Reorder point calculator",
    summary: "Work out the stock level at which to reorder, including a safety stock buffer.",
    seo: {
      title: "Reorder Point Calculator: Formula & Safety Stock",
      description:
        "Free reorder point calculator. Enter daily sales and supplier lead time to see when to reorder and how much safety stock to hold, with the formula shown.",
    },
    h1: "Reorder point and safety stock calculator",
    intro:
      "Find the stock level that should trigger your next order, so a line doesn't run out before the delivery arrives. Quick answer: reorder point = average daily sales × lead time in days + safety stock.",
    sections: [
      {
        heading: "The reorder point formula",
        body: [
          "The reorder point is the stock you will sell while waiting for a delivery, plus a buffer for when things go wrong.",
          "Reorder point = (average daily sales × average lead time) + safety stock.",
        ],
      },
      {
        heading: "How to calculate a reorder point, step by step",
        body: [
          "1. Work out average daily sales for the item: units sold over the last few weeks, divided by the number of trading days.",
          "2. Find the supplier's lead time: the days from placing an order to having the goods ready to sell. Note the average and the longest.",
          "3. Multiply average daily sales by the average lead time. That is the stock you expect to sell while you wait.",
          "4. Add safety stock to cover busy days and late deliveries. The total is your reorder point: when stock falls to that level, place the order.",
        ],
      },
      {
        heading: "How safety stock is worked out here",
        body: [
          "This tool uses a common rule of thumb: safety stock = (highest daily sales × longest lead time) − (average daily sales × average lead time).",
          "It covers your busiest days and slowest deliveries happening together, which makes it cautious. If stock is expensive to hold or goes out of date, you may choose to hold less.",
        ],
      },
      {
        heading: "An example",
        body: [
          "You sell an average of 10 units a day and delivery takes 5 days, so you sell 50 units while waiting. On your busiest days you sell 15, and your slowest delivery took 8 days, so the worst case is 120 units.",
          "Safety stock is 120 − 50 = 70 units, and the reorder point is 120 units.",
        ],
      },
      {
        heading: "Reorder point vs reorder quantity",
        body: [
          "The reorder point tells you when to order. The reorder quantity tells you how much. A simple way to set the quantity is to cover sales until the next order: average daily sales × the days between your orders.",
          "A classic formula is the economic order quantity (EOQ): the square root of (2 × annual demand × cost of placing one order ÷ yearly cost of holding one unit). At 3,650 units a year, £20 per order and £2 a year to hold each unit, that is √73,000, about 270 units per order.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a reorder point?",
        a: "It is the stock level at which you should place a new order, so the delivery arrives before you run out.",
      },
      {
        q: "What is the reorder point formula?",
        a: "Reorder point = average daily sales × average lead time in days + safety stock. At 10 units a day, a 5-day lead time and 70 units of safety stock, it is 120 units.",
      },
      {
        q: "What is the difference between reorder point and safety stock?",
        a: "Safety stock is the buffer you hold for busy days and late deliveries. The reorder point includes it: it is the expected sales during the lead time plus that buffer.",
      },
      {
        q: "How do I find my lead time?",
        a: "Count the days from placing an order to having the goods ready to sell, across your last few orders from that supplier. Use the average and the longest.",
      },
      {
        q: "How often should I recalculate it?",
        a: "Whenever sales or a supplier's delivery times change noticeably, and before seasonal peaks. A figure based on a quiet month will be too low for a busy one.",
      },
      {
        q: "How do I use a reorder point in stock software?",
        a: "Enter the figure from this calculator as the minimum or low-stock level for that product, then review it when sales or lead times change. Each product needs its own figure, because sales and suppliers differ.",
      },
    ],
    opesflux: "OpesFlux tracks stock per location and sends low-stock alerts, so you can see which lines need reordering.",
    related: [
      { label: "Stock control software for wholesalers", href: "/industries/wholesale" },
      { label: "ERP and stock software for small UK businesses compared", href: "/blog/best-erp-software" },
    ],
    updated: "2026-12-14",
  },
  {
    slug: "invoice-generator",
    name: "Invoice generator",
    summary: "Fill in a UK invoice with VAT and save it as a PDF, right in your browser.",
    seo: {
      title: "Free UK Invoice Generator with VAT",
      description:
        "Create a UK invoice with VAT in your browser and save it as a PDF. Free, with no sign-up, and what you type stays on your device.",
    },
    h1: "Free UK invoice generator",
    intro: "Fill in the details, check the preview, then print it or save it as a PDF. What you type stays in your browser and isn't sent to us.",
    sections: [
      {
        heading: "What a UK invoice must include",
        body: [
          "A basic invoice needs a unique invoice number, your business name, address and contact details, your customer's name and address, the date, a description of what you sold, the amount charged, and the total due.",
          "If you are VAT registered, a VAT invoice also needs your VAT registration number, the time of supply if it differs from the invoice date, the rate of VAT on each item, and the total VAT. GOV.UK lists the full requirements.",
        ],
      },
      {
        heading: "How to save your invoice as a PDF",
        body: [
          "Press Print or save as PDF, then choose Save as PDF as the destination in your browser's print window.",
          "Nothing is stored, so save your PDF before you close the page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this invoice generator really free?",
        a: "Yes. There is no sign-up and no limit on how many invoices you make.",
      },
      {
        q: "Do I need to show VAT if I am not VAT registered?",
        a: "No, and you must not charge VAT unless you are registered. Set the VAT rate on each line to 0% / No VAT and leave the VAT number blank.",
      },
      {
        q: "Do you keep the details I enter?",
        a: "No. The invoice is built in your browser and what you type isn't sent to our servers, so it is gone when you close the page.",
      },
    ],
    opesflux: "OpesFlux raises invoices from your sales orders, sends overdue reminders and shows who owes you what.",
    updated: "2026-11-08",
  },
];

export const TOOLS_BY_SLUG: Record<string, Tool> = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));
