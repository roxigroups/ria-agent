export const ROXY_GROUP_URL = "https://www.roxygroup.in";
export const BRAND = {
    name: "RIA",
    full: "RIA \u2013 Roxy Intelligent AI",
    headline: "The AI intelligence suite for business growth",
    tagline: "One AI platform. Seven business intelligences.",
    verbs: "Automate. Engage. Collect. Order. Distribute. Operate. Grow.",
    closing: "Intelligence that moves business forward.",
};

export const CONTACTS = {
    phone: "+91 8106668552",
    tel: "tel:+918106668552",
    map: "https://share.google/pWqoM8VfZLwqWPitp",
    partnerships: "info.ria@roxygroup.in",
    careers: "gyan.ria@roxygroup.in",
    business: "varsha.ria@roxygroup.in",
};

export const SOCIAL_LINKS = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/roxy-distributors-llp",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/riaaiagent_roxy?stkn=MXJvZzh1cGF2NzVmcQ==",
    },
    { name: "Facebook", url: "https://www.facebook.com/share/1DogaWjBD1/" },
    { name: "X", url: "https://x.com/riaaiagent" },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@RIA-AIDistributionIntelligence/featured",
    },
];

export const NAV_ITEMS = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Agents", href: "/agents" },
    { label: "Industries", href: "/industries" },
    { label: "Platform", href: "/platform" },
    { label: "Solutions", href: "/solutions" },
    { label: "Integrations", href: "/integrations" },
    { label: "Global", href: "/global" },
    { label: "Partners", href: "/partners" },
    { label: "Resources", href: "/resources" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export const WORKFLOW_STEPS = [
    {
      title: "Connect business data",
      text: "Begin with Excel or CSV files. Connect an ERP, CRM or other system after a technical review.",
    },
    {
      title: "Understand requirements",
      text: "We agree on the workflow, the customers involved, the languages and what success means.",
    },
    {
      title: "Configure the intelligence",
      text: "Scripts, rules, limits, approvals and roles are set for your business.",
    },
    {
      title: "Engage customers",
      text: "RIA speaks with customers, members, parents or retailers within the approved rules.",
    },
    {
      title: "Execute workflows",
      text: "Each result starts the next approved step: a callback, a task, an order or an escalation.",
    },
    {
      title: "Generate insights",
      text: "Reports show outcomes, pending work and changes that need attention.",
    },
];

export const CAPABILITIES = [
    {
      title: "AI voice agents",
      text: "Hold a two-way phone conversation, handle interruptions and end with a clear outcome.",
    },
    {
      title: "Multilingual communication",
      text: "Telugu, Hindi and English at launch. More languages are configured by region.",
    },
    {
      title: "ERP and Excel integration",
      text: "Excel and CSV import is standard. Marg, Tally and Busy exports can be used for collections.",
      note: "Live ERP connections are assessed per customer",
    },
    {
      title: "API integration",
      text: "Connects RIA with CRM, ERP and other business systems.",
      note: "Assessed per customer",
    },
    {
      title: "Workflow automation",
      text: "Triggers, conditions and actions carry routine work to the next step.",
    },
    {
      title: "Business intelligence",
      text: "Dashboards and reports built around collections, orders, branches, admissions and more.",
    },
    {
      title: "Real-time analytics",
      text: "Call and campaign results appear as work is completed. Data from other systems is as fresh as its last update.",
    },
    {
      title: "Human approval controls",
      text: "Campaigns, exceptions and sensitive actions can wait for a person.",
    },
    {
      title: "Scalable architecture",
      text: "Add users, branches, campaigns and products as your use grows.",
    },
    {
      title: "Security and auditability",
      text: "Role-based access, separated accounts and a history of important actions.",
    },
];

export const TRUST_PRACTICES = [
    {
      title: "Data security",
      text: "Connections use HTTPS. Credentials stay on the server and are not placed in the browser.",
    },
    {
      title: "Access control",
      text: "People see the branches, records and actions their role allows.",
    },
    {
      title: "Human oversight",
      text: "Disputes, hardship, exceptions and decisions go to a named person.",
    },
    {
      title: "Auditability",
      text: "Calls, outcomes, approvals and changes can be reviewed later.",
    },
    {
      title: "Responsible AI",
      text: "RIA says it is an AI assistant, uses approved information and stops when asked not to call.",
    },
    {
      title: "Deployment choices",
      text: "Cloud software is the standard model. Dedicated and private options are discussed for larger needs.",
    },
    {
      title: "Data protection",
      text: "Purpose, consent, recording and retention are agreed for your business and country before launch.",
    },
];

export const INDUSTRIES = [
    {
      id: "distribution",
      title: "Distribution",
      scene: "warehouse",
      text: "Distributors live between suppliers and hundreds of retailers. Orders, stock, credit and collections all move by phone.",
      needs: [
        "Capture repeat orders accurately",
        "Follow up on every due invoice",
        "See retailer and brand performance",
      ],
      products: [
        "ordering-intelligence",
        "collection-intelligence",
        "distribution-intelligence",
      ],
    },
    {
      id: "retail-wholesale",
      title: "Wholesale and dealer networks",
      scene: "shop",
      text: "Wholesalers and dealers take many small, repeated orders and payments from the shops they supply.",
      needs: [
        "Take repeat orders from shops by phone",
        "Follow up dues from shops on credit",
        "Bring back shops that stopped ordering",
      ],
      products: [
        "ordering-intelligence",
        "collection-intelligence",
        "distribution-intelligence",
      ],
    },
    {
      id: "financial-services",
      title: "Financial services",
      scene: "ledger",
      text: "Insurance agencies, finance businesses and service providers need prompt contact and careful wording.",
      needs: [
        "Qualify new enquiries",
        "Organise callbacks and renewals",
        "Keep repayment follow-up respectful",
      ],
      products: [
        "marketing-intelligence",
        "collection-intelligence",
        "banking-intelligence",
      ],
    },
    {
      id: "chitfund",
      title: "Chitfund operations",
      scene: "circle",
      text: "Registered chit companies repeat the same cycle each month: instalments, auctions, prizes and documents.",
      needs: [
        "Remind members on time",
        "Track promises and exceptions",
        "Compare groups and branches",
      ],
      products: ["chitfund-intelligence", "marketing-intelligence"],
    },
    {
      id: "education",
      title: "Education",
      scene: "school",
      text: "Schools and colleges balance admissions, fees, attendance and parents with a small office team.",
      needs: [
        "Follow up every admission enquiry",
        "Remind families about fees",
        "Reach parents early",
      ],
      products: ["institutional-intelligence", "marketing-intelligence"],
    },
    {
      id: "banking",
      title: "Banking",
      scene: "bank",
      text: "Banks need help with routine communication, but only inside clear limits that their control teams accept.",
      needs: [
        "Handle routine service topics",
        "Start repayment contact earlier",
        "Keep a reviewable record",
      ],
      products: ["banking-intelligence"],
    },
    {
      id: "small-medium",
      title: "Small and medium businesses",
      scene: "workshop",
      text: "A small team cannot answer every call, chase every payment and follow every lead at the same time.",
      needs: [
        "Start with one problem and an Excel file",
        "Avoid a large software project",
        "Add products only when needed",
      ],
      products: [
        "collection-intelligence",
        "marketing-intelligence",
        "ordering-intelligence",
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise organisations",
      scene: "towers",
      text: "Larger organisations need consistent work across teams, regions and existing systems.",
      needs: [
        "Set roles and approval levels",
        "Connect existing systems",
        "Report across branches",
      ],
      products: [
        "distribution-intelligence",
        "institutional-intelligence",
        "banking-intelligence",
      ],
    },
];

export const SOLUTIONS = [
    {
      title: "Respond to every enquiry",
      text: "Contact new leads, qualify their need and book the next conversation.",
      products: ["marketing-intelligence", "institutional-intelligence"],
    },
    {
      title: "Collect what is due",
      text: "Remind, record a dated promise, find the dispute and check the result.",
      products: ["collection-intelligence", "chitfund-intelligence"],
    },
    {
      title: "Take orders without retyping",
      text: "Turn a phone conversation into a confirmed order and picklist.",
      products: ["ordering-intelligence"],
    },
    {
      title: "Understand the network",
      text: "A planned product to show what is changing across distributors, retailers, brands and areas.",
      products: ["distribution-intelligence"],
    },
    {
      title: "Support members and families",
      text: "Keep chit members, students and parents informed at the right time.",
      products: ["chitfund-intelligence", "institutional-intelligence"],
    },
    {
      title: "Handle service with control",
      text: "Automate approved topics and send the rest to trained people.",
      products: ["banking-intelligence"],
    },
];

export const INTEGRATIONS = [
    {
      name: "Excel and CSV",
      status: "Standard",
      text: "Templates and row checks for leads, invoices, receipts, orders, members and students.",
    },
    {
      name: "Accounting software",
      status: "Standard",
      text: "Collection reports exported from Marg, Tally and Busy can be imported as files.",
    },
    {
      name: "ERP",
      status: "Assessed per customer",
      text: "Stock, orders, credit status, instalments or fees, depending on the product and your ERP.",
    },
    {
      name: "CRM",
      status: "Assessed per customer",
      text: "Lead details, conversation results, owners and next actions.",
    },
    {
      name: "Business databases",
      status: "Assessed per customer",
      text: "Read-only or limited access through a reviewed method.",
    },
    {
      name: "Telephony",
      status: "Assessed per customer",
      text: "Calling numbers, routing and recording rules for your country and provider.",
    },
    {
      name: "Messaging",
      status: "Assessed per customer",
      text: "Approved business messaging accounts, templates and customer consent.",
    },
    {
      name: "APIs and webhooks",
      status: "Assessed per customer",
      text: "Signed events and repeat-safe updates between RIA and your systems.",
    },
];

export const GLOBAL_MARKETS = [
    {
      name: "India",
      languages: "Telugu, Hindi, English",
      currency: "Indian rupee (INR)",
      law: "Digital Personal Data Protection Act, 2023",
      base: !0,
    },
    {
      name: "UAE",
      languages: "Arabic, English",
      currency: "Dirham (AED)",
      law: "Federal Decree-Law No. 45 of 2021",
    },
    {
      name: "Kenya",
      languages: "Swahili, English",
      currency: "Shilling (KES)",
      law: "Data Protection Act, 2019",
    },
    {
      name: "Nigeria",
      languages: "English and regional languages",
      currency: "Naira (NGN)",
      law: "Nigeria Data Protection Act, 2023",
    },
    {
      name: "Indonesia",
      languages: "Indonesian",
      currency: "Rupiah (IDR)",
      law: "Personal Data Protection Law No. 27 of 2022",
    },
    {
      name: "Philippines",
      languages: "Filipino, English",
      currency: "Peso (PHP)",
      law: "Data Privacy Act of 2012",
    },
    {
      name: "Bangladesh",
      languages: "Bengali, English",
      currency: "Taka (BDT)",
      law: "To be confirmed with local counsel",
    },
    {
      name: "Vietnam",
      languages: "Vietnamese",
      currency: "Dong (VND)",
      law: "To be confirmed with local counsel",
    },
    {
      name: "South Africa",
      languages: "English and regional languages",
      currency: "Rand (ZAR)",
      law: "Protection of Personal Information Act, 2013",
    },
];

export const GUIDES = [
    {
      slug: "prepare-your-data",
      summary:
        "How to prepare customer lists, phone numbers, dates and receipts before starting an AI calling workflow.",
      title: "Prepare your data before you start",
      intro:
        "Good data makes the first week easier. You do not need a perfect database. You need a clear list, correct phone numbers and one person who can answer questions about it.",
      sections: [
        {
          h: "Start with one list",
          p: "Choose one purpose, such as overdue invoices or new enquiries. Keep one row per invoice or person. Do not combine several invoices in one cell.",
        },
        {
          h: "Check the phone numbers",
          p: "Include the country code, remove old numbers and separate two numbers that share a cell. A wrong number wastes calls and can expose private information.",
        },
        {
          h: "Use one date format",
          p: "Choose one format and use it on every row. The date 04/05 can mean two different days.",
        },
        {
          h: "Include recent payments",
          p: "For collections, add the latest receipt report. It is the simplest way to avoid calling someone who has already paid.",
        },
        {
          h: "Mark people who should not be called",
          p: "Add customers who opted out, have a legal dispute or are handled personally by management.",
        },
        {
          h: "Name a data owner",
          p: "Choose one person who can correct records and decide what to do with exceptions.",
        },
      ],
    },
    {
      slug: "promise-to-pay",
      summary:
        "Why a promise to pay is not a payment, and how to record, check and report payment commitments honestly.",
      title: "What a promise to pay really tells you",
      intro:
        "A promise to pay is useful because it gives you a date. It is not money in the bank. Keeping those two ideas separate makes collection reports more honest.",
      sections: [
        {
          h: "A useful promise has three parts",
          p: "Record the amount, the calendar date and the person who agreed. \u201CSoon\u201D is not a promise. Ask for a day, then read it back.",
        },
        {
          h: "Promises need a check date",
          p: "On the promised day, compare the commitment with your receipts. The check matters as much as the call.",
        },
        {
          h: "A missed promise is information",
          p: "One missed date may be a bank delay. Three in a row need a different conversation, usually with a person.",
        },
        {
          h: "Disputes are not broken promises",
          p: "If goods were short or the price was wrong, fix the issue first. More reminders will not solve it.",
        },
        {
          h: "Report three figures",
          p: "Show total promised, due so far, and confirmed as received. Adding them together hides the truth.",
        },
      ],
    },
    {
      slug: "before-ai-calls",
      summary:
        "Six questions about disclosure, data, calling hours and human handover to ask any AI calling provider.",
      title: "Questions to ask before AI calls your customers",
      intro:
        "A phone call represents your business. Ask any AI provider these questions, including us.",
      sections: [
        {
          h: "Does it say it is an AI?",
          p: "Customers should know who is speaking, which business it represents and whether the call is recorded.",
        },
        {
          h: "Where do its answers come from?",
          p: "Ask to see the approved information. Find out what happens when the AI does not know.",
        },
        {
          h: "Who controls the numbers?",
          p: "Balances, prices and payment status should come from your records, not from the language model.",
        },
        {
          h: "When can it call?",
          p: "Check the hours, retry limits, local calling rules and the opt-out process.",
        },
        {
          h: "What reaches a person?",
          p: "Complaints, hardship, disputes and legal matters need a named person and a response time.",
        },
        {
          h: "Can you review the result?",
          p: "You should be able to see the outcome, the reason and the next action for each call.",
        },
      ],
    },
];

export const GLOSSARY = [
    [
      "AI voice agent",
      "Software that can hold a spoken conversation and complete a defined task.",
    ],
    [
      "Escalation",
      "Passing a case to a person who has the authority to handle it.",
    ],
    ["Handover", "Moving a conversation from RIA to a person, with a summary."],
    [
      "Outcome code",
      "A fixed label for a call result, such as \u201Ccall back\u201D or \u201Cdispute\u201D.",
    ],
    ["Picklist", "The list warehouse staff use to collect goods for an order."],
    [
      "Prized member",
      "A chit fund member who has won the prize amount in an auction.",
    ],
    [
      "Promise to pay (PTP)",
      "A customer\u2019s commitment to pay an amount on a date.",
    ],
    [
      "Reconciliation",
      "Comparing invoices with payments to find the true balance.",
    ],
    ["SKU", "The unique stock code for a product and pack size."],
    ["Workflow", "A set of steps that happen in order when an event occurs."],
  ];
