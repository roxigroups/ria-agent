export const PRODUCT_READINESS = {
  "marketing-intelligence": {
    customers: [
      {
        who: "Insurance agencies and brokers",
        why: "Many leads, with advisors who should spend their time advising.",
      },
      {
        who: "Education and training providers",
        why: "Course enquiries arrive in short, busy seasons.",
      },
      {
        who: "Dealers and manufacturers",
        why: "Campaigns need a call, not only an advertisement.",
      },
      {
        who: "Service and property businesses",
        why: "A slow reply often means a lost customer.",
      },
    ],
    features: {
      "Lead generation support": [
        "available",
        "Lead name, number, source and permission to contact",
        "m-leads",
      ],
      "Lead qualification": [
        "configured",
        "Your questions and what counts as qualified",
      ],
      "Inbound enquiry handling": [
        "available",
        "Approved company information and a calling number",
        "m-inbound",
      ],
      "Outbound engagement": [
        "available",
        "Call list, calling hours and retry limits",
        "m-outbound",
      ],
      "Campaign execution": [
        "configured",
        "Audience, script, language and campaign dates",
      ],
      "Customer communication": [
        "available",
        "Approved wording for each language",
        "m-conversations",
      ],
      "Follow-up automation": [
        "available",
        "Callback rules and the customer\u2019s preferred time",
        "m-followups",
      ],
      "Lead management": [
        "configured",
        "Branches, advisors and allocation rules",
      ],
      "Sales conversion workflow": [
        "configured",
        "A named advisor and handover rules",
      ],
      "Marketing performance analytics": [
        "available",
        "Campaign source and lead outcomes",
        "m-reports",
      ],
    },
    controls: [
      {
        decision: "Company information RIA may use",
        owner: "Marketing manager",
        ria: "Uses only the published version",
      },
      {
        decision: "Campaign launch",
        owner: "Campaign manager",
        ria: "Waits for approval",
      },
      {
        decision: "Price, discount or advice",
        owner: "Sales advisor",
        ria: "Hands the conversation over",
      },
      {
        decision: "Request not to be called",
        owner: "The customer",
        ria: "Records it and stops",
      },
    ],
    reports: [
      {
        name: "Daily lead engagement summary",
        shows: "Leads received, contacted and reached",
      },
      {
        name: "Active follow-up pipeline",
        shows: "Callbacks and pending actions",
      },
      {
        name: "Qualified lead and handover report",
        shows: "Who was passed to which advisor",
      },
      {
        name: "Uncontacted and retry queue",
        shows: "Leads nobody has reached yet",
      },
      {
        name: "Campaign performance and audit trail",
        shows: "Response by campaign, with history",
      },
    ],
    implementation: [
      {
        title: "Business assessment",
        text: "Review lead sources, volumes, systems and current costs.",
      },
      {
        title: "Configuration",
        text: "Set languages, scripts, questions and handover rules.",
      },
      {
        title: "Controlled launch",
        text: "Begin with one campaign, branch or lead group.",
      },
      {
        title: "Performance review",
        text: "Check contact, qualification and handover results.",
      },
      {
        title: "Expansion",
        text: "Add teams or campaigns after both sides agree.",
      },
    ],
    youBring: [
      "A lead file",
      "Approved product or company information",
      "Qualification questions",
      "A contact for handovers",
    ],
    screenNote:
      "These screens carry the product\u2019s earlier name, RIA Business Intelligence Agent. Companies and figures are demonstration data.",
    screens: [
      {
        id: "m-overview",
        title: "Business overview",
        caption:
          "Calls, connected conversations and qualified enquiries for the selected period. Managers use it to see whether marketing response is rising or falling.",
      },
      {
        id: "m-leads",
        title: "Leads and enquiries",
        caption:
          "Each enquiry shows its source, requirement and stage. Confirmed sales stay \u201Cnot verified\u201D until your own records confirm them.",
      },
      {
        id: "m-conversations",
        title: "Conversations",
        caption:
          "Every call with its direction, language and status. Staff can open one to read what was asked and answered.",
      },
      {
        id: "m-inbound",
        title: "Inbound calls",
        caption:
          "Incoming calls with waiting time, enquiry type and result, including missed calls that need a reply.",
      },
      {
        id: "m-outbound",
        title: "Outbound campaigns",
        caption:
          "Campaigns with attempts, connected calls and qualified leads. New campaigns start here.",
      },
      {
        id: "m-followups",
        title: "Follow-ups",
        caption:
          "Callbacks with a reason, time and person. Overdue items are marked so they are not forgotten.",
      },
      {
        id: "m-knowledge",
        title: "Knowledge intelligence",
        caption:
          "Questions RIA could not fully answer, grouped by topic. It shows which company information is missing.",
      },
      {
        id: "m-story",
        title: "Company story",
        caption:
          "The approved information RIA is allowed to use on a call. It is read-only here, and changes go through approval.",
      },
      {
        id: "m-reports",
        title: "Reports and analytics",
        caption: "Standard reports with period comparison and export.",
      },
    ],
  },
  "collection-intelligence": {
    customers: [
      {
        who: "Distributors and wholesalers",
        why: "Hundreds of retailers buy on credit and pay on different days.",
      },
      {
        who: "Spare parts, FMCG and electrical trade",
        why: "Many small invoices, with frequent returns and claims.",
      },
      {
        who: "Pharmaceutical and building materials",
        why: "Different terms for shops, institutions and projects.",
      },
      {
        who: "Multi-branch finance teams",
        why: "Head office needs one view of overdue amounts.",
      },
    ],
    features: {
      "Customer and account identification": [
        "available",
        "Business name and phone number",
      ],
      "Outstanding receivables management": [
        "available",
        "Outstanding report and receipts",
        "c-collections",
      ],
      "Payment reminders": ["available", "Invoice number, amount and due date"],
      "Outbound collection calling": [
        "available",
        "Verified numbers, calling hours and language",
        "c-agents",
      ],
      "Promise-to-pay identification": [
        "available",
        "The customer\u2019s answer, confirmed on the call",
      ],
      "PTP tracking": ["available", "Promised amount and date", "c-promises"],
      "Follow-up scheduling": [
        "available",
        "Retry gap, daily limit and callback time",
      ],
      "Payment commitment monitoring": [
        "configured",
        "Receipts updated on or after the promised date",
      ],
      "Dispute identification": [
        "available",
        "Dispute types and the team that owns each one",
      ],
      "Escalation workflow": [
        "configured",
        "Named people and escalation rules",
        "c-automations",
      ],
      "Ageing and priority": [
        "configured",
        "Due dates, balances and your priority rules",
        "c-retailers",
      ],
      "Credit exposure alerts": [
        "configured",
        "Credit limits and payment history",
      ],
      "Payment verification and reconciliation": [
        "configured",
        "An approved receipt source, such as bank or ERP records",
      ],
      "Field visit planning": [
        "configured",
        "Executives, territories and account allocation",
      ],
      "Collection reporting": [
        "available",
        "Call outcomes and receipts",
        "c-reports",
      ],
      "Collection performance analytics": [
        "available",
        "Ageing, outcomes and branch",
        "c-command",
      ],
    },
    controls: [
      {
        decision: "Which balance may be mentioned",
        owner: "Accounts records",
        ria: "Stops if records conflict",
      },
      {
        decision: "Closing an invoice",
        owner: "Finance, after verification",
        ria: "Never treats a promise as payment",
      },
      {
        decision: "Dispute or claim",
        owner: "Dispute desk",
        ria: "Pauses reminders on that invoice",
      },
      {
        decision: "Credit limit or next supply",
        owner: "Credit manager",
        ria: "Shows the evidence only",
      },
    ],
    reports: [
      { name: "Ageing report", shows: "Overdue amount by number of days" },
      {
        name: "Promise register",
        shows: "Open, kept, part-paid and missed promises",
      },
      { name: "Call outcome report", shows: "What customers said, by result" },
      { name: "Dispute report", shows: "Reason, owner and age of each case" },
      {
        name: "Branch performance",
        shows: "Outstanding, overdue and collected by branch",
      },
    ],
    implementation: [
      {
        title: "Business assessment",
        text: "Map branches, credit terms and current follow-up.",
      },
      {
        title: "Data and configuration",
        text: "Import invoices and contacts, then check balances against your ERP.",
      },
      {
        title: "Controlled pilot",
        text: "Call a limited set of accounts. Staff review calls and promises.",
      },
      {
        title: "Measure",
        text: "Compare with your starting figures and decide whether to expand.",
      },
      { title: "Rollout", text: "Add branches and roles in stages." },
    ],
    youBring: [
      "One pilot branch",
      "An ageing export",
      "Verified contact numbers",
      "A finance owner and a collections owner",
    ],
    screenNote:
      "Interface design with sample data. Names, amounts and results are examples, and screens may differ in your account.",
    screens: [
      {
        id: "c-command",
        title: "Command centre",
        caption:
          "The day\u2019s priorities, promises due and recovery plan. Managers use it to decide which accounts come first.",
      },
      {
        id: "c-collections",
        title: "Collections worklist",
        caption:
          "Open accounts with amount, age and suggested next action. Each row leads to the customer\u2019s history.",
      },
      {
        id: "c-agents",
        title: "AI collection agents",
        caption:
          "Calls in progress and their results, so a supervisor can see what is happening now.",
      },
      {
        id: "c-promises",
        title: "Promise-to-pay tracking",
        caption:
          "Each commitment with its date, source and follow-up. A promise stays open until a receipt is verified.",
      },
      {
        id: "c-retailers",
        title: "Retailer records",
        caption:
          "Customers with payment behaviour and risk view, useful before a call or visit.",
      },
      {
        id: "c-import",
        title: "Data import",
        caption:
          "Templates for customers, invoices, receipts and promises. Rows are checked before they are used.",
      },
      {
        id: "c-automations",
        title: "Automation rules",
        caption:
          "What happens after an invoice becomes overdue or a promise is missed.",
      },
      {
        id: "c-reports",
        title: "Reports",
        caption:
          "Collection, ageing, agent and promise reports for accounts and management.",
      },
      {
        id: "c-settings",
        title: "Settings and governance",
        caption: "Roles, permissions and approval levels.",
      },
    ],
  },
  "ordering-intelligence": {
    customers: [
      {
        who: "FMCG distributors",
        why: "Frequent repeat orders and active trade schemes.",
      },
      {
        who: "Auto parts distributors",
        why: "Fitment and part numbers must be right.",
      },
      {
        who: "Electrical and hardware suppliers",
        why: "Ratings, sizes and finishes change the item.",
      },
      {
        who: "Pharmaceutical distributors",
        why: "Batch, expiry and licence checks matter.",
      },
    ],
    features: {
      "Retailer communication": [
        "available",
        "Retailer master, phone number and language",
      ],
      "Inbound order capture": [
        "available",
        "A calling number and product master",
        "o-eng-monitor",
      ],
      "Outbound order follow-up": [
        "available",
        "Order schedule, consent and calling hours",
        "o-opp-due",
      ],
      "Product identification": [
        "available",
        "Product names, brands, packs and local terms",
      ],
      "SKU matching": ["available", "SKU codes and customer aliases"],
      "Product catalogue understanding": [
        "configured",
        "Pack, unit, tax rate and industry fields",
      ],
      "Quantity and price confirmation": [
        "available",
        "Pack conversions and effective price lists",
      ],
      "Order validation": [
        "available",
        "Stock, price, scheme and credit status",
        "o-om-exc",
      ],
      "Order confirmation": [
        "available",
        "A clear yes from the retailer",
        "o-om-all",
      ],
      "Order processing and picklists": [
        "available",
        "Warehouse and dispatch rules",
        "o-fu-reg",
      ],
      "ERP integration": [
        "assessed",
        "ERP version, access method and field mapping",
        "o-ad-int",
      ],
      "Order reporting": [
        "available",
        "Orders, calls, stock and fulfilment records",
        "o-rep-lib",
      ],
    },
    controls: [
      {
        decision: "Credit hold or release",
        owner: "Authorised distributor user",
        ria: "Reads the status and holds the order",
      },
      {
        decision: "Missing price or unclear scheme",
        owner: "Order desk",
        ria: "Does not quote; sends it to the exception queue",
      },
      {
        decision: "Change to a retailer\u2019s order schedule",
        owner: "Sales manager",
        ria: "Suggests and waits for approval",
      },
      {
        decision: "Campaign start",
        owner: "Campaign owner",
        ria: "Checks consent and calling rules first",
      },
    ],
    reports: [
      { name: "Ordering", shows: "Daily orders, channel and confirmation" },
      {
        name: "Schedules and retailers",
        shows: "Due, overdue and missed orders",
      },
      {
        name: "AI calls and campaigns",
        shows: "Attempts, connections and language",
      },
      {
        name: "Stock, schemes and credit",
        shows: "Shortage, stale stock and held orders",
      },
      {
        name: "Fulfilment and ERP control",
        shows: "Picks, backorders and posting failures",
      },
    ],
    implementation: [
      {
        title: "Assess order flow",
        text: "Review channels, products, warehouses and cut-off times.",
      },
      {
        title: "Prepare masters",
        text: "Import products, retailers, price lists and stock.",
      },
      {
        title: "Test matching",
        text: "Check local product names with your order desk.",
      },
      {
        title: "Pilot",
        text: "Start with one warehouse and a group of retailers.",
      },
      {
        title: "Connect and expand",
        text: "Add ERP posting after assessment, then more areas.",
      },
    ],
    youBring: [
      "Product and price files",
      "Retailer list with consent",
      "A daily stock file",
      "An order desk owner",
    ],
    screenNote:
      "Screens from the RIA Ordering Intelligence interface with demonstration data. Calls and ERP replies are simulated in this version.",
    screens: [
      {
        id: "o-cc-dash",
        title: "Command centre",
        caption:
          "Expected, received and confirmed orders for the day, with exceptions and stock freshness. The sales manager starts here.",
      },
      {
        id: "o-opp-due",
        title: "Due today",
        caption:
          "Retailers expected to order, with the reason, usual products and credit status. A due retailer does not create an order by itself.",
      },
      {
        id: "o-eng-monitor",
        title: "AI call monitor",
        caption:
          "Today\u2019s calls, results and queue. Calls that fail a compliance check are blocked with a reason.",
      },
      {
        id: "o-eng-camp",
        title: "Campaign management",
        caption: "Ordering campaigns with connected calls and orders captured.",
      },
      {
        id: "o-om-all",
        title: "All orders",
        caption:
          "Orders from every channel in one list, with confirmation and ERP status kept separate.",
      },
      {
        id: "o-om-exc",
        title: "Exception queue",
        caption:
          "Orders that could not continue, each with a reason, owner and next action.",
      },
      {
        id: "o-om-credit",
        title: "Credit holds",
        caption:
          "Credit status as supplied by the ERP. Only an authorised person can release a hold.",
      },
      {
        id: "o-st-avail",
        title: "Stock availability",
        caption:
          "Available, promised and remaining quantity by warehouse, with the age of the information.",
      },
      {
        id: "o-st-upload",
        title: "Stock upload",
        caption:
          "A guided file upload. A failed import leaves the previous stock in place.",
      },
      {
        id: "o-fu-reg",
        title: "Picklist register",
        caption:
          "One picklist for each eligible order, with picked, short and pending lines.",
      },
      {
        id: "o-eng-comp",
        title: "Calling compliance",
        caption:
          "Consent, calling hours, limits and AI disclosure. A campaign cannot start without these settings.",
      },
      {
        id: "o-rep-lib",
        title: "Report library",
        caption: "52 reports in seven groups, with filters and export.",
      },
      {
        id: "o-ad-int",
        title: "Integrations",
        caption:
          "The actual status of each connection. Unavailable systems are shown as unavailable.",
      },
    ],
  },
  "distribution-intelligence": {
    notice: {
      title: "Planned product scope",
      text: "Our product presentation describes this scope as planned and delivered in stages. We confirm in writing what is ready for your business before any agreement.",
    },
    cardNote: "Planned scope, delivered in stages",
    customers: [
      {
        who: "Multi-branch distributors",
        why: "Branches report separately and are hard to compare.",
      },
      {
        who: "Brands and principals",
        why: "They need to see where products reach and where they do not.",
      },
      {
        who: "Automobile, FMCG and pharmaceutical networks",
        why: "Many retailers, products and territories.",
      },
      {
        who: "Electrical and building materials networks",
        why: "Dealers, projects and regular trade need different views.",
      },
    ],
    features: {
      "Executive command centre": [
        "planned",
        "Sales, territory and target data",
        "d-command",
      ],
      "Distributor intelligence": [
        "planned",
        "Distributor, branch and territory lists",
      ],
      "Retailer intelligence (Retailer 360)": [
        "planned",
        "Retailer master, purchases and contact history",
        "d-retailer360",
      ],
      "Brand intelligence": [
        "planned",
        "Product and brand master, with sales lines",
      ],
      "Sales intelligence": ["planned", "Sales history and targets"],
      "Distribution network visibility": [
        "planned",
        "Territories, beats and salesperson allocation",
      ],
      "Retailer engagement": [
        "planned",
        "Last order date and contact permission",
      ],
      "Distributor performance": ["planned", "Measures agreed with leadership"],
      "Inventory intelligence": [
        "assessed",
        "Reliable stock data from your ERP or warehouse system",
      ],
      "Business performance insights": [
        "planned",
        "Enough history to show a normal pattern",
      ],
      "Management reporting": [
        "planned",
        "Roles and the areas each person may see",
      ],
      "Distribution workflow automation": [
        "planned",
        "Conditions, owners and approval rules",
      ],
    },
    controls: [
      {
        decision: "Contacting an inactive retailer",
        owner: "Sales manager",
        ria: "Prepares the task and waits",
      },
      {
        decision: "Targets and performance measures",
        owner: "Leadership",
        ria: "Uses the approved definition",
      },
      {
        decision: "Sharing figures with a brand",
        owner: "Distributor",
        ria: "Keeps access by role",
      },
      {
        decision: "Orders and credit",
        owner: "Ordering Intelligence, ERP and staff",
        ria: "Does not take orders in this product",
      },
    ],
    reports: [
      { name: "Network overview", shows: "Sales, active retailers and gaps" },
      { name: "Territory against target", shows: "Result and change by area" },
      {
        name: "Retailer activity",
        shows: "New, active, quiet and lost retailers",
      },
      { name: "Brand movement", shows: "Reach and sales by brand and area" },
      {
        name: "Distributor comparison",
        shows: "The same measures for each branch or distributor",
      },
    ],
    implementation: [
      {
        title: "Foundation",
        text: "Agree company, branch, user and data structure.",
      },
      {
        title: "Data review",
        text: "Check sales, retailer and product files for gaps.",
      },
      {
        title: "First views",
        text: "Build the agreed reports for one branch or territory.",
      },
      {
        title: "Unified intelligence",
        text: "Add Retailer 360 and the command centre when ready.",
      },
      {
        title: "Wider rollout",
        text: "Extend to other branches and industry settings.",
      },
    ],
    youBring: [
      "Sales history",
      "Retailer and territory list",
      "Product and brand list",
      "A leadership owner for definitions",
    ],
    screenNote:
      "Illustrative product concepts from the official presentation. They are not screenshots of working software, and the figures are invented examples.",
    screens: [
      {
        id: "d-command",
        title: "Executive command centre concept",
        caption:
          "How company, branch and territory results could appear together, with suggestions for managers to review.",
      },
      {
        id: "d-retailer360",
        title: "Retailer 360 concept",
        caption:
          "The information planned for one retailer profile, from purchases to risk and growth opportunities.",
      },
      {
        id: "d-milestones",
        title: "Delivery milestones",
        caption:
          "The planned order of delivery. Dates are agreed for each engagement.",
      },
    ],
  },
  "chitfund-intelligence": {
    customers: [
      {
        who: "Registered chit fund companies",
        why: "The same instalment cycle repeats for thousands of members.",
      },
      {
        who: "Multi-branch chit companies",
        why: "Head office needs daily facts from each branch.",
      },
      {
        who: "Field collection teams",
        why: "Visits and receipts must agree with office records.",
      },
      {
        who: "Member service teams",
        why: "Queries, documents and callbacks need an owner.",
      },
    ],
    features: {
      "Chit operations": [
        "available",
        "Group, branch and instalment records",
        "h-dashboard",
      ],
      "Member management": [
        "available",
        "Subscriber details and contact preference",
        "h-subscribers",
      ],
      "Member communication": [
        "available",
        "Approved scripts, language and member list",
      ],
      "Monthly payment collection": [
        "available",
        "Dues, ageing and contact history",
        "h-collections",
      ],
      "Payment reminders": [
        "available",
        "Instalment date and current payment status",
      ],
      "Payment status monitoring": [
        "assessed",
        "A payment source authorised by the company",
        "h-payments",
      ],
      "Member follow-up and promises": [
        "configured",
        "Promised date and an updated payment source",
        "h-ptp",
      ],
      "Field collection support": [
        "configured",
        "Agents, portfolios and receipt rules",
        "h-field",
      ],
      "Prized member and surety checklist": [
        "assessed",
        "Prize status from the ERP and your document list",
        "h-prized",
      ],
      "Operational reporting": [
        "available",
        "Collection, campaign and branch records",
        "h-reports",
      ],
      "Collection performance": [
        "available",
        "Daily confirmed collections",
        "h-bdash",
      ],
      "Workflow automation": [
        "configured",
        "Triggers, conditions and approval levels",
        "h-ac",
      ],
    },
    controls: [
      {
        decision: "Marking an instalment paid",
        owner: "Authorised payment source",
        ria: "Shows the status; cannot change it",
      },
      {
        decision: "Prize, surety and payout",
        owner: "Company staff and ERP",
        ria: "Follows the checklist only",
      },
      {
        decision: "Large or branch campaign",
        owner: "A second approver",
        ria: "Waits before calling",
      },
      {
        decision: "Member dispute or hardship",
        owner: "Branch or support staff",
        ria: "Creates a case with a target date",
      },
    ],
    reports: [
      {
        name: "Daily collection summary",
        shows: "Due, confirmed and pending by branch",
      },
      { name: "Overdue ageing", shows: "Unpaid instalments by number of days" },
      { name: "Promise report", shows: "Kept, broken and due promises" },
      { name: "Campaign report", shows: "Calls, responses and follow-up" },
      {
        name: "Branch and staff performance",
        shows: "Work completed and cases pending",
      },
    ],
    implementation: [
      {
        title: "Discovery",
        text: "Understand groups, branches, workload and current cost.",
      },
      {
        title: "Data and integration",
        text: "Map member, group and payment data. Validate it.",
      },
      {
        title: "Configuration",
        text: "Set languages, retry rules, approvals and reports.",
      },
      {
        title: "Pilot",
        text: "Begin with one branch or group and correct issues.",
      },
      { title: "Rollout", text: "Train staff and add branches in stages." },
    ],
    youBring: [
      "Member and group file",
      "Instalment and payment status",
      "Approved scripts",
      "A branch owner for the pilot",
    ],
    screenNote:
      "Screens from RIA Chit Fund Intelligence with demonstration data for an invented company. Calls and ERP events are simulated in this version.",
    screens: [
      {
        id: "h-dashboard",
        title: "Management dashboard",
        caption:
          "Confirmed collections, overdue instalments, promises and disputes for all branches. Only the authorised source counts as collected.",
      },
      {
        id: "h-bdash",
        title: "Branch dashboard",
        caption: "One branch with its trend, groups, staff and open actions.",
      },
      {
        id: "h-subscribers",
        title: "Subscriber intelligence",
        caption:
          "Members with outstanding amount, risk, engagement and preferred channel. Phone numbers are partly hidden.",
      },
      {
        id: "h-collections",
        title: "Collection work queue",
        caption:
          "Accounts in priority order with a recommended next action. Staff can see why an account is ranked high.",
      },
      {
        id: "h-ptp",
        title: "Promise-to-pay",
        caption:
          "Promises due, kept and broken. The screen reminds staff that a promise is not a payment.",
      },
      {
        id: "h-payments",
        title: "Instalments and payments",
        caption:
          "Eight separate payment statuses, so \u201Cinitiated\u201D is never confused with \u201Cconfirmed\u201D.",
      },
      {
        id: "h-field",
        title: "Field collection",
        caption:
          "Agents, planned visits and receipts that wait for a supervisor\u2019s review.",
      },
      {
        id: "h-prized",
        title: "Prized member and surety",
        caption:
          "Document and surety progress. Approval and payout remain with the company.",
      },
      {
        id: "h-support",
        title: "Support and exceptions",
        caption: "Queries and problems with category, owner, status and age.",
      },
      {
        id: "h-ac",
        title: "Automation control centre",
        caption:
          "Rules, recent runs, approvals and failures for automatic actions.",
      },
      {
        id: "h-reports",
        title: "Reports",
        caption:
          "27 reports with filters, totals and an explanation of each calculation.",
      },
    ],
  },
  "institutional-intelligence": {
    customers: [
      {
        who: "Preschools and schools",
        why: "Admissions, attendance and parents need timely contact.",
      },
      {
        who: "Colleges and universities",
        why: "Enquiries and fees involve several departments.",
      },
      {
        who: "Training and coaching institutes",
        why: "Batches start often and leads move quickly.",
      },
      {
        who: "Education groups",
        why: "Each campus works separately but reports to one leadership.",
      },
    ],
    features: {
      Admissions: [
        "available",
        "Enquiry list, grades or courses and visit times",
        "i-school",
      ],
      "Student enquiries": [
        "configured",
        "Approved course and process information",
      ],
      "Parent enquiries": [
        "configured",
        "Approved answers and handover contacts",
        "i-communication",
      ],
      "Fee management support": [
        "available",
        "Due list from your fee records",
        "i-records",
      ],
      "Fee reminders": ["available", "Amount, due date and payment status"],
      "Student communication": [
        "configured",
        "Student group, message and permission",
      ],
      "Parent engagement": [
        "configured",
        "Attendance data and guardian contact",
        "i-agents",
      ],
      "Administrative workflows": [
        "configured",
        "Trigger, conditions and approver",
        "i-workflows",
      ],
      "Enquiry and admission follow-up": [
        "available",
        "Owner, next date and application status",
        "i-tasks",
      ],
      "Institutional reporting": [
        "available",
        "Campaign and verified outcome records",
        "i-intelligence",
      ],
      "RIA Group Intelligence": [
        "configured",
        "Campus list, roles and sharing rules",
        "i-home0",
      ],
      "RIA Assistant": [
        "configured",
        "User role and permissions",
        "i-assistant",
      ],
    },
    controls: [
      {
        decision: "Admission or academic decision",
        owner: "Institution staff",
        ria: "Collects information only",
      },
      {
        decision: "Fee payment status",
        owner: "Accounts records",
        ria: "Does not confirm a payment itself",
      },
      {
        decision: "Campaign launch",
        owner: "Authorised approver",
        ria: "Waits for approval",
      },
      {
        decision: "Sensitive student matter",
        owner: "Teacher, counsellor or principal",
        ria: "Stops and hands over",
      },
    ],
    reports: [
      {
        name: "Admission pipeline",
        shows: "Enquiries, visits and applications",
      },
      {
        name: "Fee follow-up report",
        shows: "Contacted, promised and unresolved",
      },
      {
        name: "Attendance follow-up",
        shows: "Families contacted and reasons shared",
      },
      {
        name: "Campaign report",
        shows: "Attempts, conversations and verified results",
      },
      { name: "Group comparison", shows: "The same measures for each campus" },
    ],
    implementation: [
      {
        title: "Understand the institution",
        text: "Agree category, campuses, workflows and people.",
      },
      {
        title: "Configure",
        text: "Set modules, scripts, languages, roles and approvals.",
      },
      {
        title: "Import and check",
        text: "Use templates and correct records before calling.",
      },
      {
        title: "Test and train",
        text: "Staff try sample workflows and handovers.",
      },
      {
        title: "Go live",
        text: "Activate approved campaigns and review results.",
      },
    ],
    youBring: [
      "Enquiry or fee list",
      "Approved answers and scripts",
      "Academic calendar",
      "Admission and accounts contacts",
    ],
    screenNote:
      "Screens from RIA Institutional Intelligence with sample institutions. Calls and connections are simulated in this version.",
    screens: [
      {
        id: "i-school",
        title: "School dashboard",
        caption:
          "Admissions, fees, attendance and call results for one school. The office can see today\u2019s pending work.",
      },
      {
        id: "i-home0",
        title: "RIA Group Intelligence",
        caption:
          "A combined view for leadership. Each institution still keeps its own records and settings.",
      },
      {
        id: "i-campaigns",
        title: "Campaign Centre",
        caption:
          "Running, scheduled and completed campaigns. Each one is checked and approved before calls begin.",
      },
      {
        id: "i-workflows",
        title: "Workflow Automation",
        caption:
          "Event-based steps, such as a call after repeated absence, with version and run history.",
      },
      {
        id: "i-agents",
        title: "AI agents",
        caption:
          "Separate agents for admissions, fees and parents, with language and activity.",
      },
      {
        id: "i-communication",
        title: "Communication Centre",
        caption:
          "Calls, callbacks and handovers in one list, so a missed contact is visible.",
      },
      {
        id: "i-records",
        title: "Contacts and records",
        caption:
          "Enquiries, students, parents and fees, limited by the user\u2019s role.",
      },
      {
        id: "i-tasks",
        title: "Tasks and follow-ups",
        caption: "Work that needs a person, with an owner, date and priority.",
      },
      {
        id: "i-intelligence",
        title: "Management Intelligence",
        caption:
          "Attempted calls, completed conversations and verified outcomes are counted separately.",
      },
      {
        id: "i-assistant",
        title: "RIA Assistant",
        caption:
          "Staff ask a question or request a draft. Actions wait for approval.",
      },
      {
        id: "i-integrations",
        title: "Integrations Hub",
        caption:
          "Connection settings and status for school and communication systems.",
      },
    ],
  },
  "banking-intelligence": {
    notice: {
      title: "Scope is confirmed with each bank",
      text: "This page describes intended use cases and the limits we would work within. The RIA team confirms what is ready, after a technical, legal and risk review.",
    },
    cardNote: "Scope confirmed with each bank",
    customers: [
      { who: "Banks", why: "Routine questions and reminders take staff time." },
      {
        who: "Cooperative and regional banks",
        why: "Customers expect help in their own language.",
      },
      {
        who: "Regulated finance companies",
        why: "Repayment contact needs early, careful wording.",
      },
      {
        who: "Central service teams",
        why: "Requests pass between branches and departments.",
      },
    ],
    features: {
      "Banking operations support": [
        "assessed",
        "An approved task and customer group",
      ],
      "Customer engagement": [
        "assessed",
        "Contact policy and permitted customer list",
      ],
      "Customer service automation": [
        "assessed",
        "Approved answers and the bank\u2019s identity process",
      ],
      Collections: ["assessed", "Approved reminder data and hardship rules"],
      "Customer communication": ["assessed", "Reviewed wording and languages"],
      "Service workflows": [
        "assessed",
        "Departments, owners and response times",
      ],
      "Follow-up automation": [
        "assessed",
        "Pending items and a completion signal",
      ],
      "Operational intelligence": ["assessed", "Approved request categories"],
      "Management reporting": ["assessed", "Roles, branches and review needs"],
    },
    controls: [
      {
        decision: "Lending, eligibility and limits",
        owner: "The bank",
        ria: "Makes no decision or suggestion",
      },
      {
        decision: "Script, purpose and calling hours",
        owner: "Bank approver",
        ria: "Uses the approved version only",
      },
      {
        decision: "Complaint, hardship or identity concern",
        owner: "Trained bank staff",
        ria: "Stops and hands over",
      },
      {
        decision: "PIN, password, CVV or OTP",
        owner: "Never requested",
        ria: "Does not ask for or process it",
      },
    ],
    reports: [
      {
        name: "Service request report",
        shows: "Request type, owner and status",
      },
      {
        name: "Escalation report",
        shows: "Cases sent to staff and the reason",
      },
      { name: "Reminder report", shows: "Approved reminders and responses" },
      {
        name: "Review sample",
        shows: "Conversations selected for control checks",
      },
    ],
    implementation: [
      {
        title: "Choose one topic",
        text: "Start with a low-risk service request or reminder.",
      },
      {
        title: "Review",
        text: "Complete technical, security, legal and risk checks.",
      },
      { title: "Approve", text: "Agree script, data, limits and escalation." },
      {
        title: "Limited pilot",
        text: "Use a small group with daily human review.",
      },
      { title: "Decide", text: "Expand, adjust or stop, based on evidence." },
    ],
    youBring: [
      "An approved use case",
      "Risk and compliance reviewers",
      "Contact and recording policy",
      "Service team contacts",
    ],
    screenNote: "",
    screens: [],
  },
};
const marketingProduct = {
  slug: "marketing-intelligence",
  name: "RIA Marketing Intelligence",
  short: "Marketing",
  family: "agent",
  direction: "Inbound and outbound",
  headline: "Every enquiry gets a call, a status and a next step.",
  value:
    "RIA calls new leads, answers inbound enquiries, qualifies interest and hands ready prospects to your sales team with the conversation already written down.",
  summary:
    "Contacts and qualifies leads, follows up on schedule and hands ready prospects to your sales team.",
  outcome:
    "Better marketing productivity, customer engagement and sales conversion.",
  audience:
    "Sales and marketing teams that receive more enquiries than they can call back on the same day.",
  challenges: [
    {
      title: "Leads go cold before anyone calls",
      text: "A campaign brings in enquiries on Saturday evening. The first call goes out on Monday, after the prospect has already spoken to someone else.",
    },
    {
      title: "Follow-up depends on memory",
      text: "\u201CCall me next week\u201D is written on paper or in a chat. Next week arrives and nobody owns the callback.",
    },
    {
      title: "Salespeople do first-contact work",
      text: "Experienced advisors spend the day finding out who is interested, so they have less time for the people who are.",
    },
    {
      title: "Managers see call counts, not progress",
      text: "The report says 200 calls were made. It does not say which campaign produced real interest, or which leads were never reached.",
    },
  ],
  solution: {
    lead: "RIA takes over the repetitive part of lead engagement: the first call, the basic questions, the retry and the callback. Your people take over when a prospect is ready to talk.",
    points: [
      {
        title: "One record per lead",
        text: "Source, campaign, stated interest, preferred time, response and owner stay together from first contact to handover.",
      },
      {
        title: "A defined next action",
        text: "Every call ends in a classification, and every classification has a configured next step.",
      },
      {
        title: "A person for the real conversation",
        text: "Pricing discussions, advice and negotiation go to a named member of your team.",
      },
    ],
  },
  features: [
    {
      name: "Lead generation support",
      what: "Brings enquiries from your website, campaigns, referral lists and existing CRM into one queue.",
      how: "Upload an Excel list, or connect a source through an API. RIA checks each record and places it in the right campaign.",
      benefit: "No enquiry sits in a spreadsheet that only one person opens.",
    },
    {
      name: "Lead qualification",
      what: "Finds out what the prospect wants and whether they are ready to speak with your team.",
      how: "RIA asks the qualification questions you approve, such as requirement, timing and preferred contact time.",
      benefit:
        "Salespeople start with prospects who have already said what they need.",
    },
    {
      name: "Inbound enquiry handling",
      what: "Answers calls from people responding to your marketing.",
      how: "RIA replies from your approved company information, notes the requirement and offers a callback or handover.",
      benefit: "Callers get an answer even when your team is busy.",
    },
    {
      name: "Outbound engagement",
      what: "Calls new and existing leads on a planned schedule.",
      how: "Calls run inside the hours, retry rules and contact limits that you set.",
      benefit: "Coverage stays steady when lead volume rises.",
    },
    {
      name: "Campaign execution",
      what: "Runs a calling campaign with its own list, script, languages and goal.",
      how: "Your team prepares and approves the campaign. RIA works through the list and reports each outcome.",
      benefit: "You can run several campaigns without mixing their results.",
    },
    {
      name: "Customer communication",
      what: "Holds a natural conversation in the customer\u2019s language.",
      how: "Telugu, Hindi and English are the launch languages. Others are configured for the market.",
      benefit: "Prospects respond in the language they are comfortable with.",
    },
    {
      name: "Follow-up automation",
      what: "Places the next call without someone having to remember it.",
      how: "The last response decides what happens: a callback at the requested time, a retry, or no further contact.",
      benefit: "Promised callbacks are kept.",
    },
    {
      name: "Lead management",
      what: "Shows where each lead stands and who owns it.",
      how: "Leads are allocated by campaign, branch, advisor or rules you choose.",
      benefit:
        "Two people do not chase the same prospect, and none are left unowned.",
    },
    {
      name: "Sales conversion workflow",
      what: "Moves a qualified prospect from RIA to your advisor.",
      how: "The advisor receives the requirement, the conversation summary and the agreed time.",
      benefit: "The prospect does not have to repeat everything.",
    },
    {
      name: "Marketing performance analytics",
      what: "Reports on campaigns, sources, responses and handovers.",
      how: "Five standard views: daily engagement, follow-up pipeline, qualified handovers, retry queue, and campaign performance with audit trail.",
      benefit: "Budget decisions rest on responses, not only on lead counts.",
    },
  ],
  workflow: [
    {
      title: "Lead arrives",
      actor: "system",
      detail:
        "A prospect fills in a form, replies to a campaign or is added from an Excel list.",
      record: "Source, campaign and contact details",
    },
    {
      title: "Lead allocated",
      actor: "ria",
      detail:
        "RIA places the lead in the correct campaign, branch or advisor queue using your rules.",
      record: "Owner and campaign",
    },
    {
      title: "First conversation",
      actor: "ria",
      detail:
        "RIA calls, says it is an AI assistant, and explains why it is calling.",
      record: "Call time and connection result",
    },
    {
      title: "Requirement shared",
      actor: "customer",
      detail:
        "The prospect describes their need, asks questions or requests a better time.",
      record: "Stated interest and preferred time",
    },
    {
      title: "Lead classified",
      actor: "ria",
      detail:
        "The response becomes one status: interested, callback requested, information requested, not interested or person needed.",
      record: "Classification and next action",
    },
    {
      title: "Handover to sales",
      actor: "team",
      detail:
        "An advisor receives the qualified lead with the summary and takes the discussion forward.",
      record: "Advisor and handover time",
    },
    {
      title: "Result reported",
      actor: "system",
      detail: "Managers see the response by campaign, source and advisor.",
      record: "Campaign performance",
    },
  ],
  conversation: {
    title: "A new enquiry, called back",
    lines: [
      [
        "RIA",
        "Hello, I am RIA, an AI assistant calling for Sunrise Interiors. You asked about office furniture on our website. Is this a good time?",
      ],
      ["Prospect", "Yes, we are moving to a new office. Around thirty desks."],
      ["RIA", "Thank you. When do you expect to need them?"],
      ["Prospect", "By the end of next month. Can someone visit on Thursday?"],
      [
        "RIA",
        "I will ask our sales team to confirm a Thursday visit with you. Shall they call this number?",
      ],
    ],
    record: [
      ["Interest", "Office furniture, about 30 desks"],
      ["Needed by", "End of next month"],
      ["Status", "Qualified for sales discussion"],
      ["Next action", "Sales to confirm Thursday visit"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Understands a spoken requirement, a change of subject or a request to call later, and responds in context.",
    },
    {
      title: "Classification",
      text: "Turns an open conversation into one status from a fixed list, so reports stay consistent.",
    },
    {
      title: "Workflow automation",
      text: "Uses the status to schedule the callback, retry or handover without a manual entry.",
    },
    {
      title: "Decision support",
      text: "Shows uncontacted leads, pending callbacks and campaign response, so managers know where to act.",
    },
  ],
  limits: [
    "Answers only from the company information you approve.",
    "Does not promise prices, discounts or terms.",
    "Stops contacting people who ask not to be called.",
  ],
  roles: [
    "Marketing manager",
    "Campaign manager",
    "Sales advisor",
    "Branch manager",
  ],
  inputs: [
    "Lead lists in Excel",
    "Website and campaign enquiries",
    "Approved company information",
    "Qualification questions",
  ],
  outputs: [
    "Classified leads",
    "Scheduled callbacks",
    "Advisor handovers",
    "Campaign reports",
  ],
  integrations: [
    {
      name: "Excel lead upload",
      status: "Standard",
      detail: "The normal way to start a campaign.",
    },
    {
      name: "CRM",
      status: "Assessed per customer",
      detail: "Through an API, after a technical review of your CRM.",
    },
    {
      name: "Website and campaign forms",
      status: "Assessed per customer",
      detail: "Connected where the form or ad platform can pass leads on.",
    },
    {
      name: "Messaging follow-up",
      status: "Assessed per customer",
      detail: "Uses your approved business messaging account and templates.",
    },
  ],
  scenarios: [
    {
      title: "Insurance advisor team",
      situation:
        "An agency receives leads from a monthly campaign and has six advisors.",
      action:
        "RIA calls each lead, asks which type of cover they are interested in and when an authorised advisor can call.",
      result:
        "Advisors receive a list of people who agreed to talk, each with a time and a stated interest.",
    },
    {
      title: "Admission season",
      situation:
        "A college receives hundreds of course enquiries in two weeks.",
      action:
        "RIA calls each family back, records course and intake, and offers a campus visit.",
      result:
        "Counsellors spend their day on visits. Unreached families stay visible in the retry queue.",
    },
    {
      title: "Dealer launch",
      situation: "A manufacturer wants its dealers to hear about a new range.",
      action:
        "An outbound campaign explains the launch in the dealer\u2019s language and notes who wants samples.",
      result: "The sales team visits the dealers who asked.",
    },
  ],
  outcomes: [
    "New leads are contacted on a consistent schedule.",
    "Callbacks happen at the time the customer chose.",
    "Salespeople spend more of the day on qualified prospects.",
    "Managers can compare campaigns by response.",
  ],
  deployment:
    "Runs as cloud software. Campaigns can be separated by branch, brand or team as you grow.",
  faqs: [
    {
      q: "Will RIA replace my sales team?",
      a: "No. RIA handles first contact, basic questions and follow-up. Your team handles advice, negotiation and closing.",
    },
    {
      q: "How do I give RIA my leads?",
      a: "Upload an Excel file. If you want leads to arrive automatically from a CRM or website, we review the system and connect it through an API where possible.",
    },
    {
      q: "Can I decide what RIA says?",
      a: "Yes. You approve the company information, introduction, qualification questions and languages before a campaign starts.",
    },
    {
      q: "What happens when someone says no?",
      a: "The lead is marked not interested. If the person asks not to be called again, RIA records the opt-out and stops.",
    },
    {
      q: "Does it work for inbound calls too?",
      a: "Yes. RIA can answer people responding to your marketing as well as call your lists.",
    },
  ],
  related: [
    {
      slug: "institutional-intelligence",
      why: "Adds admission records, fee follow-up and parent communication for schools and colleges.",
    },
    {
      slug: "ordering-intelligence",
      why: "Takes the order once a dealer or retailer becomes a customer.",
    },
  ],
  seo: {
    title: "AI Lead Qualification and Marketing Automation",
    description:
      "RIA Marketing Intelligence calls new leads, answers enquiries, qualifies interest and hands ready prospects to your sales team with a full conversation record.",
    keywords: [
      "AI lead qualification",
      "AI marketing calls",
      "lead follow-up automation",
      "inbound enquiry AI",
      "sales handover automation",
    ],
  },
};
const collectionProduct = {
  slug: "collection-intelligence",
  name: "RIA Collection Intelligence",
  short: "Collection",
  family: "agent",
  direction: "Mainly outbound, with inbound support where implemented",
  headline: "Know who promised to pay, when, and what happened next.",
  value:
    "RIA calls customers about outstanding invoices, listens to the answer and turns it into a dated promise, a dispute or a task for your team.",
  summary:
    "Calls about outstanding invoices, records promises to pay and sends disputes to your team.",
  outcome:
    "Better collection efficiency, less manual follow-up and stronger receivables management.",
  audience: "Distributors, wholesalers and any business that sells on credit.",
  challenges: [
    {
      title: "Not every account gets called",
      text: "The accounts team starts at the top of the list each morning and runs out of time. The same small accounts are missed every week.",
    },
    {
      title: "Promises are not written down",
      text: "A retailer says \u201Cafter the festival\u201D. Nobody notes the date, so nobody can tell whether the promise was kept.",
    },
    {
      title: "Customers are asked for money already paid",
      text: "A receipt came in yesterday but the caller is using last week\u2019s list. The customer is annoyed, and rightly.",
    },
    {
      title: "Disputes hide inside overdue balances",
      text: "An invoice is unpaid because the goods were short. It looks like a late payer until someone asks.",
    },
  ],
  solution: {
    lead: "RIA separates the conversation from the numbers. The AI talks with the customer. Fixed business rules decide the balance it may mention, whether it may call, and how the result is recorded.",
    points: [
      {
        title: "Reconcile before calling",
        text: "Outstanding invoices are matched against receipts first. If the records conflict, RIA states no amount and passes the case to a person.",
      },
      {
        title: "One outcome for every call",
        text: "Each conversation ends in a code from a fixed list, such as promise with date, already paid, dispute or call back.",
      },
      {
        title: "Respectful by rule",
        text: "RIA does not threaten, does not discuss dues with the wrong person, and honours opt-out requests.",
      },
    ],
  },
  features: [
    {
      name: "Customer and account identification",
      what: "Confirms RIA is speaking to the right business before discussing an invoice.",
      how: "RIA checks the business name at the start of the call. A wrong number is recorded and the dues are not disclosed.",
      benefit: "Protects your customer\u2019s privacy and your relationship.",
    },
    {
      name: "Outstanding receivables management",
      what: "Keeps a working list of who owes what and for how long.",
      how: "Upload the outstanding report and the day\u2019s receipts. RIA matches them and works out the effective balance.",
      benefit: "Calls are based on the balance after payments.",
    },
    {
      name: "Payment reminders",
      what: "Reminds customers about invoices that are due or overdue.",
      how: "The reminder states the invoice and amount, then gives the customer a chance to respond.",
      benefit: "Routine reminders no longer depend on who has time.",
    },
    {
      name: "Outbound collection calling",
      what: "Places follow-up calls across your customer list.",
      how: "Calls run within set hours, retry gaps and daily limits. RIA introduces itself as an AI assistant.",
      benefit: "Small accounts get the same attention as large ones.",
    },
    {
      name: "Promise-to-pay identification",
      what: "Recognises when a customer commits to pay, and on what date.",
      how: "Phrases such as \u201CFriday\u201D or \u201Cthe 5th\u201D are converted to a calendar date and read back for confirmation.",
      benefit: "A vague answer becomes a date you can check.",
    },
    {
      name: "PTP tracking",
      what: "Lists every promise to pay with its amount, date and status.",
      how: "Promises appear in one view with the customer, the source call and the next action.",
      benefit: "You can see expected payments for the week.",
    },
    {
      name: "Follow-up scheduling",
      what: "Sets the next call from the last result.",
      how: "A callback request is placed at the requested time. No answer triggers a retry within your limits.",
      benefit: "Follow-up stays consistent without a diary.",
    },
    {
      name: "Payment commitment monitoring",
      what: "Checks promised payments against receipts.",
      how: "When receipt data is updated, RIA compares it with due promises. A promise is never treated as a payment.",
      benefit: "Missed commitments surface while they are still fresh.",
    },
    {
      name: "Dispute identification",
      what: "Detects invoice, goods and pricing problems during the call.",
      how: "RIA notes the reason, stops asking for payment on that point and marks the case for review.",
      benefit: "Real problems reach the person who can fix them.",
    },
    {
      name: "Escalation workflow",
      what: "Sends sensitive cases to a named person.",
      how: "Conflicting records, refusals, legal threats and requests for a manager all follow your escalation rules.",
      benefit: "People handle what needs judgement.",
    },
    {
      name: "Ageing and priority",
      what: "Groups overdue amounts by age and ranks accounts for follow-up.",
      how: "Overdue days are counted from the due date. Each rank shows its reasons, such as amount, age and missed promises.",
      benefit: "The team knows where the morning should start.",
    },
    {
      name: "Credit exposure alerts",
      what: "Warns when a customer nears a limit or pays later than usual.",
      how: "RIA compares exposure with the credit limit you supply. The credit manager decides what to do.",
      benefit: "Risk is discussed before the next supply.",
    },
    {
      name: "Payment verification and reconciliation",
      what: "Matches receipts with invoices before a balance is closed.",
      how: "Full, part, excess and unmatched receipts are separated. A customer\u2019s claim of payment opens a check and never closes an invoice.",
      benefit: "Balances close on evidence.",
    },
    {
      name: "Field visit planning",
      what: "Gives executives a visit list built from the same account plan.",
      how: "Visits, outcomes and promises return to the account. Money reported in the field still goes through verification.",
      benefit: "Calls and visits do not overlap.",
    },
    {
      name: "Collection reporting",
      what: "Shows calls, outcomes, promises and ageing.",
      how: "Daily, weekly and monthly views can be exported for accounts and management.",
      benefit: "The day\u2019s work is visible without collecting updates.",
    },
    {
      name: "Collection performance analytics",
      what: "Shows where money is stuck and which follow-ups work.",
      how: "Accounts are grouped by priority, ageing and response history.",
      benefit: "Your team starts with the accounts that matter most.",
    },
  ],
  workflow: [
    {
      title: "Records uploaded",
      actor: "system",
      detail:
        "The outstanding report and receipts come from your accounting software as Excel or CSV files.",
      record: "Customer, invoice, date and amount",
    },
    {
      title: "Balance reconciled",
      actor: "ria",
      detail:
        "RIA matches receipts to invoices. If the two disagree, the account is held for review.",
      record: "Effective balance",
    },
    {
      title: "Permission checks",
      actor: "ria",
      detail:
        "Calling hours, contact limits and opt-outs are checked before every call.",
      record: "Pass, or reason for the block",
    },
    {
      title: "Customer call",
      actor: "ria",
      detail:
        "RIA confirms the business, explains the invoice and asks about payment.",
      record: "Call time and recording, where agreed",
    },
    {
      title: "Customer responds",
      actor: "customer",
      detail:
        "The customer gives a date, says it is paid, raises a problem or asks for another time.",
      record: "Reason in the customer\u2019s words",
    },
    {
      title: "Outcome set",
      actor: "ria",
      detail:
        "The response is stored as one outcome. Dates are confirmed before they are saved.",
      record: "Outcome code and promised date",
    },
    {
      title: "Team follows up",
      actor: "team",
      detail:
        "Disputes and escalations go to a named person. Your team confirms the solution.",
      record: "Owner and resolution",
    },
    {
      title: "Promise checked",
      actor: "system",
      detail:
        "New receipts are compared with the promise. Payment is confirmed only by your records.",
      record: "Kept, missed or pending review",
    },
  ],
  conversation: {
    title: "A dated promise to pay",
    lines: [
      [
        "RIA",
        "Good morning. I am RIA, an AI assistant calling for Deccan Distributors. This call is recorded. Am I speaking with Lakshmi Auto Stores?",
      ],
      ["Retailer", "Yes, tell me."],
      [
        "RIA",
        "Invoice 1042 for \u20B918,400 was due on the 10th. May I know when you plan to pay it?",
      ],
      ["Retailer", "Friday I will transfer."],
      [
        "RIA",
        "Thank you. I will note \u20B918,400 for this Friday, the 15th. Is that correct?",
      ],
      ["Retailer", "Yes, correct."],
    ],
    record: [
      ["Outcome", "Promise to pay, with date"],
      ["Amount", "\u20B918,400"],
      ["Promised for", "Friday the 15th"],
      ["Next action", "Check receipts on the 15th"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Handles objections, delays and partial answers in a normal phone conversation.",
    },
    {
      title: "Data interpretation",
      text: "Converts spoken dates and amounts into values that can be confirmed and stored.",
    },
    {
      title: "Classification",
      text: "Assigns one outcome from a fixed list. Unknown results are rejected rather than guessed.",
    },
    {
      title: "Prioritisation",
      text: "Orders accounts by ageing, amount and response history so the list has a clear starting point.",
    },
  ],
  limits: [
    "The AI cannot change a balance or mark an invoice as paid.",
    "If the records conflict, RIA states no amount.",
    "Calls stop outside the hours you configure.",
    "Dues are not discussed with an unconfirmed person.",
  ],
  roles: [
    "Business owner",
    "Collection manager",
    "Collection executive",
    "Accounts user",
  ],
  inputs: [
    "Outstanding invoice report",
    "Receipt report",
    "Customer phone numbers",
    "Calling rules and escalation contacts",
  ],
  outputs: [
    "Outcome for every call",
    "Promise-to-pay list",
    "Dispute and escalation cases",
    "Collection reports",
  ],
  integrations: [
    {
      name: "Excel and CSV import",
      status: "Standard",
      detail:
        "Includes a simple template for business name, phone, invoice date, number and amount.",
    },
    {
      name: "Marg, Tally and Busy",
      status: "Standard",
      detail:
        "Uses the reports you export from these systems. This is a file import, not a live connection.",
    },
    {
      name: "REST API and webhooks",
      status: "Assessed per customer",
      detail:
        "For new invoices, receipts and agreed updates, where your system allows it.",
    },
    {
      name: "Live ERP connection",
      status: "Assessed per customer",
      detail:
        "Subject to a technical review of your ERP and its access options.",
    },
    {
      name: "Payment link and gateway",
      status: "Assessed per customer",
      detail:
        "Uses a provider approved by your business. RIA never takes card or bank details on a call.",
    },
  ],
  scenarios: [
    {
      title: "Auto-parts distributor",
      situation:
        "Several hundred retailers buy on credit. Two people make the calls.",
      action:
        "RIA works through the due list, notes promises and sends disputes to the accounts desk.",
      result:
        "The two callers spend their time on disputes and large accounts.",
    },
    {
      title: "Customer says it is paid",
      situation:
        "A retailer transferred the money yesterday and the receipt is not in the file.",
      action:
        "RIA thanks them, asks for the payment date and marks the case for verification.",
      result:
        "The customer is not pressed for payment. Accounts checks one clear item.",
    },
    {
      title: "Goods were short",
      situation:
        "A shop is withholding payment because two cartons did not arrive.",
      action: "RIA records the missing cartons and ends the payment request.",
      result: "The warehouse and accounts see the reason on the same day.",
    },
  ],
  outcomes: [
    "Every due account can be followed up, not only the largest.",
    "Promises are dated and easy to check.",
    "Disputes are found earlier.",
    "Manual calling and status updates are reduced.",
  ],
  deployment:
    "Runs as cloud software with a web dashboard. Accounts are kept separate for each business.",
  faqs: [
    {
      q: "Does a promise to pay count as a payment?",
      a: "No. A promise is a commitment with a date. Only a receipt in your authorised records confirms a payment.",
    },
    {
      q: "What data do I need to start?",
      a: "An Excel list with the business name, phone number, invoice date, invoice number and amount. A receipt report helps RIA avoid calling people who have paid.",
    },
    {
      q: "Will RIA pressure my customers?",
      a: "No. It uses respectful language, never threatens, limits how often it calls and passes sensitive situations to a person.",
    },
    {
      q: "Which languages can it speak?",
      a: "Telugu, Hindi and English are the launch languages. Other languages are configured by region.",
    },
    {
      q: "Can it connect directly to my ERP?",
      a: "Most customers start with exported files. A live connection is possible after we assess your ERP.",
    },
    {
      q: "What if the customer wants to speak to someone?",
      a: "RIA records the request and escalates it to the person you have named.",
    },
  ],
  related: [
    {
      slug: "ordering-intelligence",
      why: "Handles the order side of the same retailer relationship.",
    },
    {
      slug: "chitfund-intelligence",
      why: "Built for monthly instalments, prized members and chit groups.",
    },
    {
      slug: "distribution-intelligence",
      why: "Places collection results beside sales and retailer performance.",
    },
  ],
  seo: {
    title: "AI Payment Collection and Receivables Follow-up",
    description:
      "RIA Collection Intelligence calls customers about outstanding invoices, records promise-to-pay dates, identifies disputes and reports every outcome to your team.",
    keywords: [
      "AI collection agent",
      "payment reminder calls",
      "promise to pay tracking",
      "accounts receivable automation",
      "distributor collections",
    ],
  },
};
const orderingProduct = {
  slug: "ordering-intelligence",
  name: "RIA Ordering Intelligence",
  short: "Ordering",
  family: "agent",
  direction: "Inbound and outbound",
  headline: "Retailers say what they need. RIA turns it into a checked order.",
  value:
    "RIA takes orders by phone, matches spoken product names to your catalogue, confirms quantities and prepares each order for the warehouse.",
  summary:
    "Takes orders by phone, matches products to your catalogue and prepares them for picking.",
  outcome:
    "Simpler ordering, better order accuracy and less manual order processing.",
  audience: "Distributors who receive repeat orders from many retailers.",
  challenges: [
    {
      title: "Orders arrive everywhere",
      text: "Phone calls, chat messages, voice notes and paper slips all have to be typed into the same system by the same two people.",
    },
    {
      title: "The shop\u2019s name is not your SKU",
      text: "A retailer asks for \u201Cthe small blue oil\u201D. An experienced operator knows the item. A new one guesses.",
    },
    {
      title: "Problems are found at the warehouse",
      text: "The item is out of stock, the pack size is wrong or the price has changed, and the order is already being picked.",
    },
    {
      title: "Quiet retailers go unnoticed",
      text: "A shop that ordered every week has not ordered for three. Nobody called to ask.",
    },
  ],
  solution: {
    lead: "RIA is an ordering layer that works with your ERP. It captures and checks the order, gets the retailer\u2019s confirmation and passes on a clean record.",
    points: [
      {
        title: "Same checks on every channel",
        text: "Phone, manual entry and uploads go through one order engine, so the rules do not change with the person.",
      },
      {
        title: "Read back before booking",
        text: "The order is confirmed only after the retailer hears the items and quantities and agrees.",
      },
      {
        title: "Exceptions have an owner",
        text: "Unknown items, missing prices and stock conflicts go to a queue with a next action.",
      },
    ],
  },
  features: [
    {
      name: "Retailer communication",
      what: "Speaks with retailers about orders in their own language.",
      how: "RIA recognises the retailer from the phone number and uses their record and order history.",
      benefit: "Retailers order by phone, with no app to install.",
    },
    {
      name: "Inbound order capture",
      what: "Takes an order when a retailer calls.",
      how: "RIA listens to the list, asks about anything unclear and builds the order line by line. If the call drops, the draft is kept and never confirmed automatically.",
      benefit: "Orders can be taken when the order desk is busy.",
    },
    {
      name: "Outbound order follow-up",
      what: "Calls retailers who are due to order.",
      how: "RIA asks once and can offer the last order as a starting point. Consent, calling hours and retry limits apply.",
      benefit: "Regular buyers are not forgotten.",
    },
    {
      name: "Product identification",
      what: "Works out which product the retailer means.",
      how: "RIA uses names, brands, pack sizes and local terms. If two items fit, it asks.",
      benefit: "Fewer wrong items leave the warehouse.",
    },
    {
      name: "SKU matching",
      what: "Links spoken names to the correct stock code.",
      how: "Each customer can have their own product aliases, which are reused on the next order.",
      benefit: "Knowledge stays in the system when an operator leaves.",
    },
    {
      name: "Product catalogue understanding",
      what: "Uses your product master, including pack, unit, tax rate and barcode.",
      how: "Industry fields are available, such as fitment for auto parts and batch or expiry for FMCG and pharma.",
      benefit: "The right questions are asked for each type of product.",
    },
    {
      name: "Quantity and price confirmation",
      what: "Converts cases to units and confirms both.",
      how: "Price comes from the retailer\u2019s effective price list. If the price is missing, RIA does not quote one.",
      benefit: "The retailer and distributor agree on the same order.",
    },
    {
      name: "Order validation",
      what: "Runs 12 checks before an order moves forward.",
      how: "Checks include retailer, product, quantity, stock, price, scheme and credit. Each returns passed, needs clarification, failed or unavailable.",
      benefit: "Problems are found while the retailer is still on the call.",
    },
    {
      name: "Order confirmation",
      what: "Reads the complete order back and waits for a clear yes.",
      how: "Paid and free scheme quantities are listed separately.",
      benefit: "There is a record of what was agreed.",
    },
    {
      name: "Order processing and picklists",
      what: "Creates a picklist for each eligible order.",
      how: "Items that cannot be supplied become a linked backorder, released after the retailer confirms again.",
      benefit: "The warehouse works from one clear list per order.",
    },
    {
      name: "ERP integration",
      what: "Sends confirmed orders to your ERP and tracks the response.",
      how: "An order is shown as posted only after the ERP accepts it. Failed attempts are retried without creating duplicates.",
      benefit: "Your ERP remains the official record.",
    },
    {
      name: "Order reporting",
      what: "52 reports across ordering, retailers, calls, stock, schemes, fulfilment and ERP control.",
      how: "Filter, open the detail behind a figure and export to CSV or Excel.",
      benefit: "Sales, warehouse and management use the same figures.",
    },
  ],
  workflow: [
    {
      title: "Retailer orders",
      actor: "customer",
      detail:
        "The retailer calls, or answers an order call from RIA, and names the products needed.",
      record: "Retailer and channel",
    },
    {
      title: "Products matched",
      actor: "ria",
      detail:
        "RIA matches each spoken item to a SKU and asks when more than one item fits.",
      record: "SKU, pack and alias",
    },
    {
      title: "Order checked",
      actor: "ria",
      detail: "Stock, price, scheme, quantity and credit status are checked.",
      record: "Result of each check",
    },
    {
      title: "Order confirmed",
      actor: "customer",
      detail:
        "RIA reads the order back. The retailer agrees or makes a change.",
      record: "Explicit confirmation",
    },
    {
      title: "Exceptions resolved",
      actor: "team",
      detail:
        "Your team handles missing prices, credit holds and unknown items.",
      record: "Owner and decision",
    },
    {
      title: "Order posted",
      actor: "system",
      detail:
        "Where connected, the ERP accepts or rejects the order and returns a reference.",
      record: "ERP response",
    },
    {
      title: "Picklist prepared",
      actor: "ria",
      detail: "RIA creates the picklist for the warehouse.",
      record: "Picklist number",
    },
    {
      title: "Goods picked",
      actor: "team",
      detail: "Warehouse staff pick the items and a supervisor verifies them.",
      record: "Picked, short or verified",
    },
  ],
  conversation: {
    title: "A repeat order by phone",
    lines: [
      [
        "Retailer",
        "Two cases of the small blue engine oil, and brake shoes for the 100cc, ten sets.",
      ],
      [
        "RIA",
        "The small blue oil, is that the 900 ml bottle you ordered last time?",
      ],
      ["Retailer", "Yes, same one."],
      [
        "RIA",
        "Two cases is 40 bottles. Brake shoes, 100cc, ten sets. Shall I confirm this order?",
      ],
      ["Retailer", "Yes, confirm."],
    ],
    record: [
      ["Line 1", "Engine oil 900 ml, 2 cases (40 units)"],
      ["Line 2", "Brake shoe set 100cc, 10 sets"],
      ["Confirmation", "Yes, on call"],
      ["Next action", "Create picklist"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Follows a spoken list with corrections, pauses and mixed languages.",
    },
    {
      title: "Product understanding",
      text: "Connects local names and past orders to the correct catalogue item.",
    },
    {
      title: "Recommendations",
      text: "Can offer the last order, a relevant scheme or an approved substitute without pushing.",
    },
    {
      title: "Analytics",
      text: "Shows product demand, lost demand and retailers who have stopped ordering.",
    },
  ],
  limits: [
    "Never confirms an order without an explicit yes.",
    "Does not quote a price that is missing from the price list.",
    "Does not approve credit or collect payment.",
    "Credit status is read from your ERP.",
  ],
  roles: [
    "Distributor admin",
    "Sales manager",
    "Order desk",
    "Warehouse supervisor",
    "Salesperson",
    "Accounts viewer",
  ],
  inputs: [
    "Product master and price lists",
    "Retailer master",
    "Daily stock file",
    "Trade schemes",
  ],
  outputs: [
    "Confirmed order records",
    "Picklists",
    "Exception queue",
    "Orders as PDF, CSV or Excel",
  ],
  integrations: [
    {
      name: "Stock and product upload",
      status: "Standard",
      detail: "CSV and Excel files, with row checks before they are published.",
    },
    {
      name: "Marg and other ERP systems",
      status: "Assessed per customer",
      detail:
        "For stock, credit status and order posting, after a technical review.",
    },
    {
      name: "Telephony",
      status: "Assessed per customer",
      detail:
        "Inbound numbers and calling routes are set up for your country and provider.",
    },
    {
      name: "Messaging orders",
      status: "Assessed per customer",
      detail:
        "Orders from a business messaging account use the same checks as calls.",
    },
  ],
  scenarios: [
    {
      title: "Auto parts",
      situation: "A workshop asks for a part by vehicle model.",
      action:
        "RIA checks fitment information and asks for the model year when it matters.",
      result: "The order contains the correct part number.",
    },
    {
      title: "FMCG",
      situation: "A shop orders ten cases and a free-goods scheme is active.",
      action:
        "RIA adds the paid quantity and the free quantity as separate lines and checks free stock.",
      result: "The picklist and invoice agree with the scheme.",
    },
    {
      title: "Stock not available",
      situation: "Only six of ten cases are in stock.",
      action:
        "RIA explains this and asks whether to send six now and keep four as a backorder.",
      result:
        "The retailer decides during the call and the balance is tracked.",
    },
  ],
  outcomes: [
    "Less typing from calls, messages and slips.",
    "Fewer orders corrected at the warehouse.",
    "Lost demand is recorded instead of forgotten.",
    "Retailers who stop ordering are noticed sooner.",
  ],
  deployment:
    "Runs as cloud software. Distributors with several warehouses or sub-distributors can keep each one separate.",
  faqs: [
    {
      q: "Is this an ERP?",
      a: "No. RIA captures and checks orders. Your ERP stays in charge of invoicing, credit and accounts.",
    },
    {
      q: "How does RIA know our products?",
      a: "You upload your product master. RIA also keeps local names for each customer, so matching improves as names are added.",
    },
    {
      q: "What if stock information is old?",
      a: "RIA uses the newest approved source within your freshness limit. If stock is unknown, the order line is flagged and not promised.",
    },
    {
      q: "Can my salespeople still take orders?",
      a: "Yes. They can book for retailers on their beat. RIA and the salesperson do not chase the same order twice.",
    },
    {
      q: "Which industries does it support?",
      a: "Auto parts, FMCG, electrical, paints and hardware, agricultural inputs and pharma, each with its own product fields. Regulated categories need an extra review before use.",
    },
    {
      q: "Is Ordering Intelligence for a retail shop?",
      a: "It is for the business that receives orders: a distributor, wholesaler or supplier taking repeat orders from many shops. A shop that wants to answer its own customer enquiries should look at RIA Marketing Intelligence.",
    },
  ],
  related: [
    {
      slug: "distribution-intelligence",
      why: "Uses order history to show how retailers, brands and areas are performing.",
    },
    {
      slug: "collection-intelligence",
      why: "Follows up on the invoices that result from these orders.",
    },
  ],
  seo: {
    title: "AI Order Taking for Distributors and Retailers",
    description:
      "RIA Ordering Intelligence takes retailer orders by phone, matches spoken names to SKUs, validates stock and price, confirms the order and creates the picklist.",
    keywords: [
      "AI order taking",
      "voice order capture",
      "distributor order management",
      "SKU matching",
      "retailer ordering system",
    ],
  },
};
const distributionProduct = {
  slug: "distribution-intelligence",
  name: "RIA Distribution Intelligence",
  short: "Distribution",
  family: "enterprise",
  direction: "Management intelligence across the network",
  headline:
    "See your whole distribution network, not just today\u2019s invoices.",
  value:
    "RIA Distribution Intelligence is designed to bring distributor, retailer, brand and sales information together, so management can see coverage, performance and gaps in one place.",
  summary:
    "Designed to show how distributors, retailers, brands and areas are performing, and where to act.",
  outcome:
    "Better distribution visibility, operational efficiency and management decisions.",
  audience:
    "Distribution companies, multi-branch groups and brands with a distributor network.",
  challenges: [
    {
      title: "Each branch tells its own story",
      text: "Head office receives different spreadsheets on different days. By the time they are combined, the month is over.",
    },
    {
      title: "Total sales hide weak coverage",
      text: "The target is met because ten large retailers bought more. Sixty small ones did not buy at all.",
    },
    {
      title: "Brands ask questions you cannot answer",
      text: "A principal wants to know which areas stock the new range. The answer needs a week of phone calls.",
    },
    {
      title: "Problems are noticed after the loss",
      text: "A distributor\u2019s orders fall for two months before the trend reaches a management meeting.",
    },
  ],
  solution: {
    lead: "Distribution Intelligence looks across the network. It does not take orders. That is the job of RIA Ordering Intelligence. It uses order, sales and retailer information to show what is changing and who should respond.",
    points: [
      {
        title: "One view of the network",
        text: "Company, branch, distributor, territory, retailer and brand can be read together or one at a time.",
      },
      {
        title: "Questions in plain words",
        text: "Managers look for a quiet area, a slow brand or an inactive retailer without building a new spreadsheet.",
      },
      {
        title: "Insight linked to action",
        text: "A finding can start a follow-up task or an approved engagement workflow.",
      },
    ],
  },
  features: [
    {
      name: "Executive command centre",
      what: "One view of sales, active retailers, territory results and items that need attention.",
      how: "Company, branch, territory and date filters apply to the same set of figures.",
      benefit: "Leaders begin with the whole picture.",
    },
    {
      name: "Distributor intelligence",
      what: "A profile for each distributor or branch with territory, retailers, brands and activity.",
      how: "RIA groups the records you provide under the correct distributor.",
      benefit: "Network reviews start with the same facts for everyone.",
    },
    {
      name: "Retailer intelligence (Retailer 360)",
      what: "One profile with purchase history, product preference, engagement and risk indicators.",
      how: "Order, contact and payment history are arranged on a single retailer record.",
      benefit: "The sales team knows the shop before the visit.",
    },
    {
      name: "Brand intelligence",
      what: "Shows which brands and products move in each area.",
      how: "Sales lines are grouped by brand, category, retailer type and territory.",
      benefit: "You can answer a principal\u2019s question with figures.",
    },
    {
      name: "Sales intelligence",
      what: "Tracks sales by period, area, team and product.",
      how: "Current figures are compared with earlier periods and the targets you enter.",
      benefit: "A slow week is visible before the month closes.",
    },
    {
      name: "Distribution network visibility",
      what: "Shows which areas are covered, thin or inactive.",
      how: "Retailers are mapped to territories, branches and salespeople.",
      benefit: "Expansion starts where the gap is.",
    },
    {
      name: "Retailer engagement",
      what: "Finds retailers who need attention.",
      how: "RIA lists those who have stopped buying, changed their pattern or not been contacted.",
      benefit: "Relationships are repaired before they are lost.",
    },
    {
      name: "Distributor performance",
      what: "Compares distributors on the measures you choose.",
      how: "Each measure keeps its definition and source, so comparisons are fair.",
      benefit: "Reviews focus on what to improve.",
    },
    {
      name: "Inventory intelligence",
      what: "Highlights slow-moving, fast-moving and low-stock items.",
      how: "Works when your ERP or warehouse system can provide reliable stock data.",
      benefit: "Buying decisions take real movement into account.",
    },
    {
      name: "Business performance insights",
      what: "Brings important changes to the front.",
      how: "RIA compares current activity with the normal pattern and explains which records caused the difference.",
      benefit: "Managers spend less time searching for the issue.",
    },
    {
      name: "Management reporting",
      what: "Regular reports for owners, branch heads and brand managers.",
      how: "Each role sees the parts of the network it is allowed to see.",
      benefit: "Meetings begin with decisions, not with data collection.",
    },
    {
      name: "Distribution workflow automation",
      what: "Starts a follow-up when a defined condition is met.",
      how: "For example, an inactive retailer becomes a task for the area salesperson.",
      benefit: "Insight leads to action.",
    },
  ],
  workflow: [
    {
      title: "Data collected",
      actor: "system",
      detail:
        "Sales, retailer, product and territory information is imported from your systems or files.",
      record: "Source and date",
    },
    {
      title: "Records organised",
      actor: "ria",
      detail:
        "RIA links each sale to a distributor, retailer, brand and area, and flags records that do not fit.",
      record: "Network structure and data issues",
    },
    {
      title: "Patterns compared",
      actor: "ria",
      detail:
        "Current activity is compared with past periods and your targets.",
      record: "Change by area, brand and retailer",
    },
    {
      title: "Attention list created",
      actor: "ria",
      detail:
        "Inactive retailers, weak areas and unusual movements are listed with the reason.",
      record: "Insight and supporting records",
    },
    {
      title: "Manager decides",
      actor: "team",
      detail: "A manager reviews the finding and chooses the response.",
      record: "Decision and owner",
    },
    {
      title: "Retailer contacted",
      actor: "customer",
      detail:
        "The retailer explains what changed during a visit or an approved call.",
      record: "Feedback and reason",
    },
    {
      title: "Result reviewed",
      actor: "team",
      detail:
        "The next report shows whether the retailer, area or brand recovered.",
      record: "Before and after",
    },
  ],
  conversation: {
    title: "A question from a regional manager",
    lines: [
      [
        "Manager",
        "Which retailers in the north territory have stopped buying lubricants?",
      ],
      [
        "RIA",
        "Fourteen retailers bought lubricants in the last quarter and have not ordered this month. Nine still buy other products.",
      ],
      ["Manager", "Who looks after those nine?"],
      [
        "RIA",
        "Two salespeople. I can prepare a visit task for each, for your approval.",
      ],
      ["Manager", "Prepare them."],
    ],
    record: [
      ["Finding", "14 inactive for lubricants"],
      ["Still active", "9 retailers, other products"],
      ["Action", "2 visit tasks drafted"],
      ["Status", "Waiting for approval"],
    ],
  },
  ai: [
    {
      title: "Data interpretation",
      text: "Connects sales, retailers, products and territories that usually sit in separate files.",
    },
    {
      title: "Pattern detection",
      text: "Notices changes in buying behaviour against the retailer\u2019s own history.",
    },
    {
      title: "Decision support",
      text: "Presents the reason behind a finding and the records that support it.",
    },
    {
      title: "Workflow automation",
      text: "Turns an approved decision into a task or an engagement activity.",
    },
  ],
  limits: [
    "Findings are only as complete as the data supplied.",
    "Inventory insight needs reliable stock data.",
    "Actions that contact retailers need approval.",
  ],
  roles: [
    "Owner and leadership",
    "Regional manager",
    "Branch head",
    "Brand manager",
    "Sales executive",
  ],
  inputs: [
    "Sales and order history",
    "Retailer and territory lists",
    "Product and brand master",
    "Targets",
    "Stock data, where available",
  ],
  outputs: [
    "Network dashboards",
    "Retailer and brand profiles",
    "Attention lists",
    "Management reports",
  ],
  integrations: [
    {
      name: "Excel and CSV import",
      status: "Standard",
      detail:
        "The starting route for sales, retailer, product and target files.",
    },
    {
      name: "ERP and distributor management systems",
      status: "Assessed per customer",
      detail: "Connected after a review of data quality and access.",
    },
    {
      name: "RIA Ordering Intelligence",
      status: "Assessed per customer",
      detail:
        "Order history can feed the network view when both products are used.",
    },
    {
      name: "Brand and principal systems",
      status: "Planned",
      detail:
        "Considered for larger programmes with the agreement of each party.",
    },
  ],
  scenarios: [
    {
      title: "Multi-branch distributor",
      situation: "Five branches report in five formats.",
      action:
        "RIA brings the files into one structure and marks missing or unclear records.",
      result: "Leadership compares branches using the same measures.",
    },
    {
      title: "New product launch",
      situation: "A brand wants to know how far a launch has reached.",
      action:
        "RIA shows which retailer types and areas have bought the product at least once.",
      result: "The next round of visits goes to areas that have not.",
    },
    {
      title: "Quiet retailers",
      situation: "Regular customers reduce their orders without saying why.",
      action: "RIA lists them with their last order and usual pattern.",
      result: "Salespeople visit with a specific question.",
    },
  ],
  outcomes: [
    "Network changes are meant to be visible sooner.",
    "Retailer coverage can be measured.",
    "Brand discussions can use shared figures.",
    "Less time should go into combining spreadsheets.",
  ],
  deployment:
    "Two models are planned: shared cloud software and a dedicated enterprise environment. The right model is agreed for each engagement.",
  faqs: [
    {
      q: "Is Distribution Intelligence ready to use?",
      a: "It is being delivered in stages. The features on this page describe the planned product scope. Before you commit, we confirm in writing what is ready, what will be configured and when each stage is due.",
    },
    {
      q: "How is this different from Ordering Intelligence?",
      a: "Ordering Intelligence captures and processes orders. Distribution Intelligence is planned to study the network: distributors, retailers, brands, areas and performance.",
    },
    {
      q: "Do I need both?",
      a: "No. Each can be used alone. Using both means order history can feed the network view.",
    },
    {
      q: "Does it include stock forecasting?",
      a: "Forecasting is not offered today. The planned inventory view covers stock movement and low stock where reliable data is available.",
    },
    {
      q: "What data should I prepare?",
      a: "Sales history, a retailer list with territories, and a product list with brands. We check data quality before setup.",
    },
    {
      q: "Can brands see my information?",
      a: "Only if you choose to share a report with them. Access follows the roles you approve.",
    },
  ],
  related: [
    {
      slug: "ordering-intelligence",
      why: "Captures the retailer orders that this product analyses.",
    },
    {
      slug: "collection-intelligence",
      why: "Adds payment behaviour to the retailer picture.",
    },
  ],
  seo: {
    title: "Distribution Network Analytics and Retailer Intelligence",
    description:
      "RIA Distribution Intelligence is designed to give distributors and brands one view of retailers, territory coverage, brand movement and network performance.",
    keywords: [
      "distribution intelligence",
      "retailer analytics",
      "distributor performance",
      "territory coverage",
      "brand sales visibility",
    ],
  },
};
const chitfundProduct = {
  slug: "chitfund-intelligence",
  name: "RIA Chitfund Intelligence",
  short: "Chitfund",
  family: "enterprise",
  direction: "Outbound campaigns and member support",
  headline: "Keep every chit group, member and instalment in view.",
  value:
    "RIA reminds members about monthly instalments, tracks promises, supports prized-member documents and shows branches what needs attention today.",
  summary:
    "Supports monthly instalment follow-up, member communication and branch operations.",
  outcome: "Better chit operations, member servicing and payment collection.",
  audience: "Registered chit fund companies with one branch or many.",
  challenges: [
    {
      title: "The same calls, every month",
      text: "Thousands of members need a reminder within the same few days before the auction.",
    },
    {
      title: "Field and office records differ",
      text: "A collection agent says the member paid. The office has no receipt. The member is called again.",
    },
    {
      title: "Prized members need careful follow-up",
      text: "Documents, sureties and payouts pass through several desks. One missing paper delays everything.",
    },
    {
      title: "Branch problems appear at month end",
      text: "Head office learns that a group is falling behind after the instalment date has passed.",
    },
  ],
  solution: {
    lead: "RIA works beside your chit software. The ERP remains the authority for payments, prizes and payouts. RIA manages communication, follow-up and the list of things people need to do.",
    points: [
      {
        title: "Follow-up with a reason",
        text: "Each account in the work queue shows its priority and the factors behind it.",
      },
      {
        title: "Payments stay protected",
        text: "Only an authorised source can confirm a payment. A promise or a field entry cannot.",
      },
      {
        title: "Campaigns for every stage",
        text: "33 campaign types cover reminders, promises, documents, auctions, service and more.",
      },
    ],
  },
  features: [
    {
      name: "Chit operations",
      what: "Shows groups, branches, instalments and daily activity.",
      how: "Company and branch dashboards present the same measures at different levels.",
      benefit: "Head office and branches discuss the same picture.",
    },
    {
      name: "Member management",
      what: "Keeps subscriber details, groups, contact preferences and history together.",
      how: "A risk score and engagement level help staff choose the right approach. Do-not-call is respected.",
      benefit: "Staff know the member before they call.",
    },
    {
      name: "Member communication",
      what: "Contacts members about instalments, auctions, documents and service.",
      how: "Each campaign has its own member list, approved script and language.",
      benefit: "Members hear consistent information.",
    },
    {
      name: "Monthly payment collection",
      what: "Organises follow-up for the current instalment.",
      how: "Accounts are placed in a P1 to P4 queue built from 11 factors, with a suggested next action.",
      benefit: "Staff begin with the accounts that need them.",
    },
    {
      name: "Payment reminders",
      what: "Calls members before and after the due date.",
      how: "RIA uses the instalment status from your authorised data and stops when payment is confirmed there.",
      benefit: "Paid members are not chased.",
    },
    {
      name: "Payment status monitoring",
      what: "Tracks eight instalment statuses.",
      how: "The status changes only when the authorised source confirms it.",
      benefit: "No one mistakes a promise for money received.",
    },
    {
      name: "Member follow-up and promises",
      what: "Records a promised date and checks it.",
      how: "On the date, RIA looks at the authorised source. The promise is fulfilled, or marked broken and given higher priority.",
      benefit: "Broken promises are acted on the next working day.",
    },
    {
      name: "Field collection support",
      what: "Manages agents, visits and receipt references.",
      how: "A field entry sets \u201Cpayment initiated\u201D and goes to a supervisor. It never confirms a payment.",
      benefit: "Office and field work from one list.",
    },
    {
      name: "Prized member and surety checklist",
      what: "Follows documents after a member is prized.",
      how: "A six-item checklist goes to staff for verification. The payout decision stays with your company and ERP.",
      benefit: "Missing documents are found early.",
    },
    {
      name: "Operational reporting",
      what: "27 reports across collections, campaigns, branches, members and exceptions.",
      how: "Reports can be filtered by branch, group and period and exported.",
      benefit: "Monthly reviews need less preparation.",
    },
    {
      name: "Collection performance",
      what: "Compares branches, groups, staff and campaigns.",
      how: "A 30-day trend is shown beside the previous 30 days.",
      benefit: "A weak group is visible before the auction.",
    },
    {
      name: "Workflow automation",
      what: "Starts an approved action when something happens.",
      how: "Staff build rules from triggers, conditions and actions without writing code. Larger campaigns need approval.",
      benefit: "Routine steps happen on time and leave a history.",
    },
  ],
  workflow: [
    {
      title: "Instalment due",
      actor: "system",
      detail:
        "The chit ERP or an approved file supplies members, groups, dues and payment status.",
      record: "Member, group and amount due",
    },
    {
      title: "Priority set",
      actor: "ria",
      detail:
        "RIA ranks accounts using ageing, history, response and other factors.",
      record: "Priority and reason",
    },
    {
      title: "Campaign approved",
      actor: "team",
      detail:
        "Staff check the list and script. A second person approves where your rules require it.",
      record: "Approver and version",
    },
    {
      title: "Member called",
      actor: "ria",
      detail: "RIA explains the instalment and asks when it will be paid.",
      record: "Call result",
    },
    {
      title: "Member responds",
      actor: "customer",
      detail: "The member gives a date, asks for help or raises an issue.",
      record: "Promise, query or exception",
    },
    {
      title: "Payment verified",
      actor: "system",
      detail: "The authorised source confirms whether the instalment was paid.",
      record: "Official payment status",
    },
    {
      title: "Exceptions resolved",
      actor: "team",
      detail:
        "Disputes, documents and broken promises go to a person with a target date.",
      record: "Owner, notes and resolution",
    },
  ],
  conversation: {
    title: "An instalment reminder",
    lines: [
      [
        "RIA",
        "Namaste. I am RIA, an AI assistant calling for Sri Vardhan Chits. Is this Mr Ramesh?",
      ],
      ["Member", "Yes, speaking."],
      [
        "RIA",
        "Your December instalment for group VC 25 is \u20B99,200. May I note when you will pay?",
      ],
      ["Member", "Salary comes on the 1st. I will pay on the 2nd."],
      [
        "RIA",
        "Thank you. I have noted 2 January. Please pay only through the company\u2019s official payment options.",
      ],
    ],
    record: [
      ["Group", "VC 25, December instalment"],
      ["Outcome", "Promise to pay"],
      ["Promised for", "2 January"],
      ["Payment status", "Not paid, as per ERP"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Talks to members about dates, dues and documents in a natural way.",
    },
    {
      title: "Explainable priority",
      text: "Shows the factors that moved an account up or down the queue.",
    },
    {
      title: "Classification",
      text: "Places issues into 14 exception categories so they reach the right desk.",
    },
    {
      title: "Recommendations",
      text: "Suggests the next action for each account. Staff can follow it or choose another.",
    },
  ],
  limits: [
    "Does not confirm payments, prizes or payouts.",
    "Does not decide eligibility or accept a surety.",
    "Uploads cannot create new member records.",
    "Branch users see their own branch.",
  ],
  roles: [
    "Head office",
    "Branch manager",
    "Collection staff",
    "Field collection agent",
    "Accounts user",
  ],
  inputs: [
    "Member and group records",
    "Instalment status",
    "Campaign lists in Excel",
    "Approved scripts",
  ],
  outputs: [
    "Collection work queue",
    "Promises and broken promises",
    "Exception cases",
    "Branch and campaign reports",
  ],
  integrations: [
    {
      name: "Excel templates",
      status: "Standard",
      detail: "Each campaign type has a sample and a blank template.",
    },
    {
      name: "Chit fund ERP",
      status: "Assessed per customer",
      detail:
        "RIA uses an adapter that is mapped to your ERP. No single vendor is assumed.",
    },
    {
      name: "Payment status source",
      status: "Assessed per customer",
      detail: "The source you authorise to confirm payments.",
    },
    {
      name: "Webhooks and API",
      status: "Assessed per customer",
      detail:
        "Events such as a due instalment or a confirmed payment, where your ERP can send them.",
    },
    {
      name: "Telephony and messaging",
      status: "Assessed per customer",
      detail:
        "Set up with your approved calling numbers and message templates.",
    },
  ],
  scenarios: [
    {
      title: "Before the auction",
      situation:
        "A branch has unpaid instalments three days before the auction.",
      action: "RIA calls in priority order and notes promised dates.",
      result: "The manager knows which members still need a personal call.",
    },
    {
      title: "Broken promise",
      situation: "A member promised the 5th. The ERP shows no payment.",
      action:
        "The promise is marked broken, the priority rises and the approved follow-up starts.",
      result: "Staff see the case the next morning.",
    },
    {
      title: "Prized member",
      situation: "A member has won the prize and must submit documents.",
      action:
        "RIA reminds the member about missing items while staff check each document.",
      result: "Both sides know what is pending.",
    },
  ],
  outcomes: [
    "Members receive reminders on time.",
    "Staff work from a prioritised list.",
    "Promises are compared with authorised payment records.",
    "Branches and head office share the same information.",
  ],
  deployment:
    "Offered as cloud software. Multi-branch companies can control access by branch and role.",
  faqs: [
    {
      q: "Does RIA replace our chit software?",
      a: "No. Your chit ERP remains the official system. RIA adds communication, follow-up and operational visibility.",
    },
    {
      q: "Can RIA mark an instalment as paid?",
      a: "No. Payment status comes only from the source your company has authorised.",
    },
    {
      q: "Can we start without an ERP connection?",
      a: "Yes. Campaigns can start with Excel files. Automatic payment checks need a connection or a regularly updated file.",
    },
    {
      q: "Who approves the campaigns?",
      a: "You decide. For example, branch campaigns and campaigns above a chosen size can require a second approval.",
    },
    {
      q: "Does it handle prize payouts?",
      a: "It helps track documents and readiness. Verification and payout remain with your staff and ERP.",
    },
  ],
  related: [
    {
      slug: "collection-intelligence",
      why: "For invoice-based receivables outside the chit business.",
    },
    {
      slug: "marketing-intelligence",
      why: "For new subscriber enquiries and group launches.",
    },
  ],
  seo: {
    title: "Chit Fund Collection and Member Management AI",
    description:
      "RIA Chitfund Intelligence helps chit fund companies manage instalment reminders, promises, prized-member documents, field collection and branch reporting.",
    keywords: [
      "chit fund software AI",
      "chit collection automation",
      "chit fund member management",
      "instalment reminder calls",
      "prized member documents",
    ],
  },
};
const institutionalProduct = {
  slug: "institutional-intelligence",
  name: "RIA Institutional Intelligence",
  short: "Institutional",
  family: "enterprise",
  direction: "Inbound and outbound",
  headline: "One organised conversation with every student and parent.",
  value:
    "RIA supports admissions, fee reminders, attendance follow-up and parent communication for schools, colleges and education groups.",
  summary:
    "Supports admissions, fee reminders and parent communication for schools and colleges.",
  outcome:
    "Better institutional administration, communication and student-parent engagement.",
  audience: "Schools, colleges, training institutes and education groups.",
  challenges: [
    {
      title: "Admission season overwhelms the office",
      text: "Enquiries arrive by phone, website and walk-in at the same time. Some families never get a second call.",
    },
    {
      title: "Fee follow-up is uncomfortable",
      text: "Teachers and office staff end up making payment calls that they would rather not make.",
    },
    {
      title: "Parents hear late",
      text: "A child is absent for three days before anyone reaches the family.",
    },
    {
      title: "Each campus works differently",
      text: "A group cannot compare enquiries, calls or follow-up because every campus keeps its own records.",
    },
  ],
  solution: {
    lead: "RIA joins the workflows your institution already has. It identifies who needs to be contacted, carries out the approved call or reminder, records the result and starts the next step.",
    points: [
      {
        title: "Planned campaigns",
        text: "Campaign Centre handles work with a list and an end date, such as admissions or term fees.",
      },
      {
        title: "Always-on workflows",
        text: "Workflow Automation responds to events, such as a new enquiry or repeated absence.",
      },
      {
        title: "Staff stay in charge",
        text: "Sensitive matters, approvals and decisions about students remain with your people.",
      },
    ],
  },
  features: [
    {
      name: "Admissions",
      what: "Follows each enquiry from first contact to campus visit and application.",
      how: "RIA calls the family, records grade or course interest and offers an available visit slot.",
      benefit: "The admissions team can see every enquiry and its next step.",
    },
    {
      name: "Student enquiries",
      what: "Answers common questions about courses, dates and process.",
      how: "RIA uses information your institution has approved. Anything else goes to staff.",
      benefit: "Students do not wait for office hours for a simple answer.",
    },
    {
      name: "Parent enquiries",
      what: "Receives parent calls and notes the request.",
      how: "Routine questions are answered. Personal or sensitive matters are handed over.",
      benefit: "Staff receive a clear message instead of a missed call.",
    },
    {
      name: "Fee management support",
      what: "Organises due lists and follow-up by class, term or campus.",
      how: "Amounts and payment status come from your records.",
      benefit: "Accounts can see who has been contacted and what was said.",
    },
    {
      name: "Fee reminders",
      what: "Reminds families before and after a due date.",
      how: "RIA records a promised date, a request for help or a claim that the fee was paid. Only your records confirm payment.",
      benefit: "Teachers can stay out of fee calls.",
    },
    {
      name: "Student communication",
      what: "Shares approved information about exams, events and requirements.",
      how: "Each message or call belongs to a campaign with a defined group.",
      benefit: "The right students receive the right information.",
    },
    {
      name: "Parent engagement",
      what: "Supports attendance follow-up, meetings and feedback.",
      how: "For example, repeated absence can start a call to the guardian and a task for the class teacher.",
      benefit: "Families are included earlier.",
    },
    {
      name: "Administrative workflows",
      what: "Turns events into actions without code.",
      how: "A workflow has a trigger, conditions, actions, a test mode and a version history.",
      benefit: "Routine office steps are followed consistently.",
    },
    {
      name: "Enquiry and admission follow-up",
      what: "Keeps callbacks and pending applications moving.",
      how: "Open items appear in Tasks and Follow-ups with an owner and date.",
      benefit: "Interested families are not forgotten.",
    },
    {
      name: "Institutional reporting",
      what: "Separates calls made, conversations held and verified results.",
      how: "Reports show outcomes by campaign, department and agent.",
      benefit: "Leadership can tell activity from progress.",
    },
    {
      name: "RIA Group Intelligence",
      what: "A management layer for groups with several institutions or campuses.",
      how: "Group leaders see combined results. Each campus works in its own space.",
      benefit: "Standards can be shared without mixing records.",
    },
    {
      name: "RIA Assistant",
      what: "Answers staff questions and prepares drafts.",
      how: "It respects the user\u2019s permissions and asks for approval before taking action.",
      benefit:
        "Staff can ask \u201Cwhich enquiries are pending?\u201D and get a list.",
    },
  ],
  workflow: [
    {
      title: "Enquiry received",
      actor: "customer",
      detail:
        "A parent calls, visits or completes a form about Grade 6 admission.",
      record: "Name, grade and source",
    },
    {
      title: "Enquiry organised",
      actor: "ria",
      detail:
        "RIA creates the follow-up and checks contact permission and calling hours.",
      record: "Campaign and owner",
    },
    {
      title: "Family called",
      actor: "ria",
      detail:
        "RIA introduces itself as an AI assistant, answers approved questions and asks about a visit.",
      record: "Call result and language",
    },
    {
      title: "Visit chosen",
      actor: "customer",
      detail: "The parent chooses from the available times.",
      record: "Preferred slot",
    },
    {
      title: "Visit confirmed",
      actor: "system",
      detail:
        "The slot is checked before it is booked. Calendar updates need a connected system.",
      record: "Booking reference",
    },
    {
      title: "Counsellor meets family",
      actor: "team",
      detail: "Your admissions counsellor handles the visit and the decision.",
      record: "Visit notes",
    },
    {
      title: "Application followed up",
      actor: "ria",
      detail: "RIA reminds the family about missing documents or dates.",
      record: "Pending items",
    },
    {
      title: "Result reported",
      actor: "system",
      detail: "Leadership sees enquiries, visits and applications by campaign.",
      record: "Verified outcome",
    },
  ],
  conversation: {
    title: "Booking a campus visit",
    lines: [
      [
        "RIA",
        "Hello, I am RIA, an AI assistant for Greenfield International School. You asked about Grade 6. Would you like to visit the campus?",
      ],
      ["Parent", "Yes. Is Saturday possible?"],
      [
        "RIA",
        "Let me check. Saturday at 10:30 is available. Would that suit you?",
      ],
      ["Parent", "Yes, 10:30 is fine."],
      [
        "RIA",
        "Your visit is booked for Saturday at 10:30. Our admissions counsellor will meet you.",
      ],
    ],
    record: [
      ["Interest", "Grade 6 admission"],
      ["Outcome", "Campus visit booked"],
      ["Slot", "Saturday, 10:30"],
      ["Next action", "Counsellor to meet family"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Speaks with parents and students using approved information and their chosen language.",
    },
    {
      title: "Workflow automation",
      text: "Responds to events, conditions and pending actions, then starts the next step.",
    },
    {
      title: "Assistance for staff",
      text: "Finds information and prepares a draft, report or campaign for approval.",
    },
    {
      title: "Outcome analytics",
      text: "Counts attempted calls, completed conversations and verified outcomes separately.",
    },
  ],
  limits: [
    "Does not make admission, academic or disciplinary decisions.",
    "Does not confirm a fee payment without your records.",
    "Staff see only the institutions and records they are allowed to see.",
  ],
  roles: [
    "Institution administrator",
    "Admissions team",
    "Accounts team",
    "Class teacher",
    "Group leadership",
  ],
  inputs: [
    "Enquiry and student lists",
    "Fee due lists",
    "Approved information and scripts",
    "Academic calendar",
  ],
  outputs: [
    "Admission follow-ups",
    "Fee reminder results",
    "Staff tasks",
    "Institution and group reports",
  ],
  integrations: [
    {
      name: "CSV templates",
      status: "Standard",
      detail: "A template for each campaign type, with checks before import.",
    },
    {
      name: "Student or school management system",
      status: "Assessed per customer",
      detail:
        "For enquiries, attendance and fee status through an API or scheduled file.",
    },
    {
      name: "Telephony, SMS and email",
      status: "Assessed per customer",
      detail: "Set up with providers approved by your institution.",
    },
    {
      name: "Calendar",
      status: "Assessed per customer",
      detail: "Needed if RIA should book visits into a live calendar.",
    },
  ],
  scenarios: [
    {
      title: "School admissions",
      situation: "A fair brings 300 enquiries in two days.",
      action:
        "RIA calls each family, records the grade and offers visit times.",
      result:
        "Counsellors start the week with a visit list and a list of families still to reach.",
    },
    {
      title: "Term fees",
      situation: "A college has pending fees before exams.",
      action:
        "RIA reminds families, notes promised dates and routes hardship requests to accounts.",
      result: "Staff handle the cases that need understanding.",
    },
    {
      title: "Education group",
      situation: "Leadership runs a preschool, a school and a college.",
      action:
        "Each institution has its own workspace. The group view combines the results.",
      result: "Leaders can see which campus needs support.",
    },
  ],
  outcomes: [
    "Enquiries receive steady follow-up during busy weeks.",
    "Teachers make fewer administrative calls.",
    "Parents hear about absence and deadlines sooner.",
    "Groups gain a consistent view across campuses.",
  ],
  deployment:
    "Offered as cloud software. Modules are selected and confirmed for each institution before go-live.",
  faqs: [
    {
      q: "Which institutions can use it?",
      a: "Preschools, schools, colleges, coaching centres, training and vocational institutes, professional academies and online education providers.",
    },
    {
      q: "Will RIA discuss a student with anyone who calls?",
      a: "No. Student information is limited by permission. Sensitive requests go to authorised staff.",
    },
    {
      q: "Can we choose only admissions?",
      a: "Yes. Start with one area and add fees, attendance or parent communication later.",
    },
    {
      q: "Does it connect to our school software?",
      a: "You can start with CSV files. A direct connection depends on what your software allows, which we check during assessment.",
    },
    {
      q: "Can a group manage several campuses?",
      a: "Yes. RIA Group Intelligence adds a combined view while keeping each institution\u2019s work separate.",
    },
  ],
  related: [
    {
      slug: "marketing-intelligence",
      why: "Supports wider admission campaigns and lead generation.",
    },
    {
      slug: "collection-intelligence",
      why: "For receivables outside student fees.",
    },
  ],
  seo: {
    title: "AI for School and College Admissions and Fees",
    description:
      "RIA Institutional Intelligence helps schools, colleges and education groups manage admission enquiries, fee reminders, attendance follow-up and parent communication.",
    keywords: [
      "school admission automation",
      "fee reminder AI",
      "college enquiry management",
      "parent communication AI",
      "multi-campus management",
    ],
  },
};
const bankingProduct = {
  slug: "banking-intelligence",
  name: "RIA Banking Intelligence",
  short: "Banking",
  family: "enterprise",
  direction: "Inbound and outbound, under bank-approved controls",
  headline: "Banking conversations, handled with control.",
  value:
    "RIA helps banks manage customer communication, service requests and repayment follow-up, with people approving what matters.",
  summary:
    "Supports customer service, communication and repayment follow-up under controlled workflows.",
  outcome:
    "Better customer engagement and operational efficiency through controlled AI automation.",
  audience:
    "Banks and financial institutions that want to review AI in a careful, limited scope.",
  challenges: [
    {
      title: "Simple questions fill the queue",
      text: "Customers wait behind hundreds of routine requests about documents, timings and status.",
    },
    {
      title: "Requests pass between teams",
      text: "The branch, call centre and back office each hold part of the story. The customer repeats it each time.",
    },
    {
      title: "Repayment follow-up is inconsistent",
      text: "Early reminders are missed, and the first real conversation happens when the account is already late.",
    },
    {
      title: "Automation raises fair questions",
      text: "Risk and compliance teams need to know what an AI may say, who approved it and what was recorded.",
    },
  ],
  solution: {
    lead: "RIA starts with a defined task, not open access. The bank approves the purpose, information, limits and escalation path before a workflow is used.",
    points: [
      {
        title: "Narrow, approved tasks",
        text: "Each workflow has one purpose, such as a document reminder or a service update.",
      },
      {
        title: "People hold authority",
        text: "Credit decisions, exceptions, complaints and account changes stay with bank staff.",
      },
      {
        title: "A record of each action",
        text: "The workflow keeps what was asked, what was said and who took over.",
      },
    ],
  },
  features: [
    {
      name: "Banking operations support",
      what: "Organises routine communication work for branches and central teams.",
      how: "The bank defines the task, customer group and approved information.",
      benefit: "Teams use one process for the same request.",
    },
    {
      name: "Customer engagement",
      what: "Contacts customers about approved service topics.",
      how: "RIA calls or responds within the bank\u2019s contact policy and records the customer\u2019s answer.",
      benefit: "Customers receive timely, consistent information.",
    },
    {
      name: "Customer service automation",
      what: "Answers general questions and takes service requests.",
      how: "Answers come from a bank-approved knowledge base. Account-specific questions need the bank\u2019s own identity checks.",
      benefit: "Service staff have more time for complex requests.",
    },
    {
      name: "Collections",
      what: "Supports reminders and follow-up on repayments.",
      how: "RIA shares approved information, records a promised date and escalates hardship or dispute.",
      benefit: "Early contact is regular and respectful.",
    },
    {
      name: "Customer communication",
      what: "Supports conversations in the customer\u2019s language.",
      how: "Languages, wording and disclosures are reviewed before launch.",
      benefit: "Important information is easier to understand.",
    },
    {
      name: "Service workflows",
      what: "Moves a request to the correct team.",
      how: "RIA collects permitted details, assigns the request and sets the next step.",
      benefit: "Fewer requests are lost between desks.",
    },
    {
      name: "Follow-up automation",
      what: "Reminds customers about missing documents or pending steps.",
      how: "A reminder stops when the bank\u2019s system or staff confirm completion.",
      benefit: "Staff do not need a separate reminder list.",
    },
    {
      name: "Operational intelligence",
      what: "Shows common request types, pending work and repeated issues.",
      how: "Conversation outcomes are grouped using categories the bank approves.",
      benefit: "Managers can see what is causing demand.",
    },
    {
      name: "Management reporting",
      what: "Reports activity, escalations and unresolved items.",
      how: "Access is limited by role, branch and function.",
      benefit: "Supervisors can review both service and control.",
    },
  ],
  workflow: [
    {
      title: "Purpose approved",
      actor: "team",
      detail:
        "The bank approves the use case, script, data, hours and escalation rules.",
      record: "Approved version",
    },
    {
      title: "Request starts",
      actor: "customer",
      detail:
        "A customer asks for service, or becomes due for an approved reminder.",
      record: "Request type",
    },
    {
      title: "Checks applied",
      actor: "ria",
      detail:
        "RIA checks the contact policy, purpose and permitted information.",
      record: "Checks completed",
    },
    {
      title: "Conversation held",
      actor: "ria",
      detail:
        "RIA identifies itself as an AI assistant and handles the approved topic.",
      record: "Conversation result",
    },
    {
      title: "Person takes over",
      actor: "team",
      detail:
        "Complaints, hardship, identity concerns and exceptions go to trained staff.",
      record: "Reason and staff owner",
    },
    {
      title: "Bank record updated",
      actor: "system",
      detail:
        "Where an integration has been approved, the result goes to the bank\u2019s system.",
      record: "System response",
    },
    {
      title: "Activity reviewed",
      actor: "team",
      detail:
        "Operations and control teams review samples, outcomes and exceptions.",
      record: "Review notes",
    },
  ],
  conversation: {
    title: "A pending document",
    lines: [
      [
        "RIA",
        "Good afternoon. I am RIA, an AI assistant calling on behalf of your bank\u2019s service team. I will not ask for a PIN, password or OTP.",
      ],
      ["Customer", "What is it about?"],
      [
        "RIA",
        "Your service request has one document pending. You can submit it at your branch. Would you like a staff member to call you?",
      ],
      ["Customer", "Yes, please ask them to call tomorrow."],
      ["RIA", "I have requested a call from the service team for tomorrow."],
    ],
    record: [
      ["Purpose", "Pending document reminder"],
      ["Outcome", "Staff callback requested"],
      ["For", "Tomorrow"],
      ["Sensitive data", "None requested"],
    ],
  },
  ai: [
    {
      title: "Conversational intelligence",
      text: "Understands a request and stays within the approved topic.",
    },
    {
      title: "Classification",
      text: "Sorts requests and signs of difficulty so they reach the right team.",
    },
    {
      title: "Decision support",
      text: "Summarises the conversation for staff. It does not make the banking decision.",
    },
    {
      title: "Analytics",
      text: "Shows service demand, follow-up and escalation patterns.",
    },
  ],
  limits: [
    "Never asks for a PIN, password, CVV or OTP.",
    "Does not approve loans, limits or account changes.",
    "Does not give financial advice.",
    "Use is subject to the bank\u2019s own legal, risk and regulatory review.",
  ],
  roles: [
    "Service operations",
    "Collections team",
    "Branch staff",
    "Risk and compliance reviewer",
    "Management",
  ],
  inputs: [
    "Approved knowledge and scripts",
    "Permitted customer lists",
    "Contact policy",
    "Escalation rules",
  ],
  outputs: [
    "Service requests",
    "Follow-up results",
    "Staff callbacks",
    "Operational and review reports",
  ],
  integrations: [
    {
      name: "Approved file exchange",
      status: "Assessed per customer",
      detail:
        "A limited starting option, using the bank\u2019s secure transfer process.",
    },
    {
      name: "Core banking system",
      status: "Planned",
      detail:
        "No live core-banking integration is claimed. Any connection would need full technical and security review.",
    },
    {
      name: "CRM and service desk",
      status: "Assessed per customer",
      detail: "Through approved APIs.",
    },
    {
      name: "Contact centre telephony",
      status: "Assessed per customer",
      detail: "Depends on the bank\u2019s provider and recording policy.",
    },
  ],
  scenarios: [
    {
      title: "Document reminder",
      situation: "Service requests are waiting for customer documents.",
      action: "RIA reminds customers and explains approved submission options.",
      result: "Staff can focus on requests that are complete.",
    },
    {
      title: "Early repayment reminder",
      situation: "A customer has an instalment due soon.",
      action:
        "RIA gives the approved reminder and offers a call from staff if there is difficulty.",
      result: "Hardship is heard earlier and handled by a person.",
    },
    {
      title: "Branch information",
      situation: "Callers ask about timings and required documents.",
      action: "RIA answers from approved information.",
      result: "Branch lines are freer for personal matters.",
    },
  ],
  outcomes: [
    "Routine service questions are handled consistently.",
    "Requests reach the right team with a summary.",
    "Repayment reminders begin earlier.",
    "Control teams can review automated conversations.",
  ],
  deployment:
    "The deployment model is agreed with each bank. Dedicated or private environments need a separate feasibility and security review.",
  faqs: [
    {
      q: "What is ready today?",
      a: "The RIA team confirms this for each bank. This page describes the intended use cases and the limits we would work within. Nothing is switched on until the bank has approved it.",
    },
    {
      q: "Is RIA certified or approved by a banking regulator?",
      a: "We make no such claim. Each bank must complete its own regulatory, legal and security review before use.",
    },
    {
      q: "Does it connect to our core banking system?",
      a: "We do not claim a ready integration. A limited use case can begin without one. Any connection is assessed separately.",
    },
    {
      q: "Can RIA make a lending decision?",
      a: "No. Lending, eligibility, limits and exceptions remain with the bank.",
    },
    {
      q: "Will it ask customers for an OTP?",
      a: "No. RIA must never ask for a PIN, password, CVV or OTP.",
    },
    {
      q: "How should a bank begin?",
      a: "Choose one low-risk service topic, approve the content and limits, and review the results before expanding.",
    },
  ],
  related: [
    {
      slug: "collection-intelligence",
      why: "For business receivables and invoice follow-up.",
    },
    {
      slug: "chitfund-intelligence",
      why: "For registered chit fund companies.",
    },
  ],
  seo: {
    title: "AI Customer Engagement for Banks",
    description:
      "RIA Banking Intelligence supports bank service requests, customer communication and repayment follow-up through controlled workflows with human approval.",
    keywords: [
      "banking customer service AI",
      "bank communication automation",
      "repayment reminder AI",
      "controlled AI for banks",
      "banking service workflows",
    ],
  },
};
const mergeProduct = (e) => {
    const t = PRODUCT_READINESS[e.slug];
    return {
      ...e,
      ...t,
      features: e.features.map((a) => {
        let n = t.features[a.name];
        if (!n)
          throw new Error(`No readiness entry for "${a.name}" in ${e.slug}`);
        return { ...a, stage: n[0], needs: n[1], screen: n[2] };
      }),
    };
  };

export const PRODUCTS = [
  marketingProduct,
  collectionProduct,
  orderingProduct,
  distributionProduct,
  chitfundProduct,
  institutionalProduct,
  bankingProduct,
].map(mergeProduct);

export const PRODUCT_FAMILIES = {
    agent: {
      name: "RIA AI Agent Intelligence",
      line: "Three agents that talk with your customers.",
    },
    enterprise: {
      name: "RIA Enterprise Intelligence",
      line: "Four solutions built around an industry.",
    },
};

export const getProductBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const getProductPath = (slug) => `/products/${slug}`;

export const PRODUCT_COMPARISONS = [
    {
      pair: ["ordering-intelligence", "distribution-intelligence"],
      text: "Ordering Intelligence handles the order itself: the call, products, quantities, confirmation and picklist. Distribution Intelligence does not take orders. It is planned to show how retailers, brands, areas and branches are performing.",
    },
    {
      pair: ["collection-intelligence", "chitfund-intelligence"],
      text: "Collection Intelligence follows up business invoices and credit. Chitfund Intelligence is for registered chit companies: instalments, groups, members, prized members and branches.",
    },
    {
      pair: ["marketing-intelligence", "institutional-intelligence"],
      text: "Marketing Intelligence handles business leads and campaigns. Institutional Intelligence is for schools, colleges and institutes: admissions, fees, attendance and parents.",
    },
    {
      pair: ["collection-intelligence", "banking-intelligence"],
      text: "Collection Intelligence follows up trade invoices for distributors and suppliers. Banking Intelligence is for banks and regulated lenders, where each use case is reviewed and approved by the bank first.",
    },
    {
      pair: ["marketing-intelligence", "ordering-intelligence"],
      text: "Marketing Intelligence finds out what a new lead needs. Ordering Intelligence serves existing retailers who already buy from you.",
    },
    {
      pair: ["collection-intelligence", "ordering-intelligence"],
      text: "Ordering Intelligence brings the order in. Collection Intelligence follows up the invoice after the goods are supplied.",
    },
  ];

export const PRODUCT_NAME_PATTERNS = [
    [/\border/i, "ordering-intelligence"],
    [/\bdistribut/i, "distribution-intelligence"],
    [/\bcollect/i, "collection-intelligence"],
    [/\bchit/i, "chitfund-intelligence"],
    [/\bmarketing/i, "marketing-intelligence"],
    [/\b(institution|school|college|education)/i, "institutional-intelligence"],
    [/\bbank/i, "banking-intelligence"],
];

const MARKETING = "marketing-intelligence";
const COLLECTION = "collection-intelligence";
const ORDERING = "ordering-intelligence";
const DISTRIBUTION = "distribution-intelligence";
const CHITFUND = "chitfund-intelligence";
const INSTITUTIONAL = "institutional-intelligence";
const BANKING = "banking-intelligence";
export const FINDER_QUESTIONS = [
    {
      id: "industry",
      title: "Which industry are you in?",
      choices: [
        {
          label: "Distribution or wholesale",
          scores: { [ORDERING]: 3, [COLLECTION]: 2, [DISTRIBUTION]: 3 },
        },
        { label: "Retail", scores: { [ORDERING]: 2, [MARKETING]: 2 } },
        { label: "Chit funds", scores: { [CHITFUND]: 9 } },
        { label: "Education", scores: { [INSTITUTIONAL]: 9 } },
        { label: "Banking", scores: { [BANKING]: 9 } },
        {
          label: "Insurance or financial services",
          scores: { [MARKETING]: 4, [COLLECTION]: 2 },
        },
        { label: "Another industry", scores: { [MARKETING]: 1, [COLLECTION]: 1 } },
      ],
    },
    {
      id: "type",
      title: "What best describes your business?",
      choices: [
        { label: "Single location", scores: { [COLLECTION]: 1, [MARKETING]: 1, [ORDERING]: 1 } },
        { label: "Several branches", scores: { [DISTRIBUTION]: 1, [CHITFUND]: 1, [INSTITUTIONAL]: 1 } },
        {
          label: "Network of dealers or retailers",
          scores: { [DISTRIBUTION]: 2, [ORDERING]: 2 },
        },
        { label: "Large organisation", scores: { [DISTRIBUTION]: 1, [BANKING]: 1, [INSTITUTIONAL]: 1 } },
      ],
    },
    {
      id: "challenge",
      title: "Which problem costs you the most time?",
      choices: [
        { label: "Leads are not followed up", scores: { [MARKETING]: 5, [INSTITUTIONAL]: 1 } },
        {
          label: "Payments arrive late",
          scores: { [COLLECTION]: 5, [CHITFUND]: 2, [BANKING]: 1 },
        },
        { label: "Orders are typed by hand", scores: { [ORDERING]: 6 } },
        {
          label: "We cannot see branch or retailer performance",
          scores: { [DISTRIBUTION]: 6, [CHITFUND]: 1, [INSTITUTIONAL]: 1 },
        },
        {
          label: "Too many routine enquiries",
          scores: { [MARKETING]: 3, [INSTITUTIONAL]: 3, [BANKING]: 3 },
        },
      ],
    },
    {
      id: "automation",
      title: "What would you automate first?",
      choices: [
        { label: "Calling new enquiries", scores: { [MARKETING]: 4, [INSTITUTIONAL]: 2 } },
        {
          label: "Payment reminders",
          scores: { [COLLECTION]: 4, [CHITFUND]: 2, [INSTITUTIONAL]: 1, [BANKING]: 1 },
        },
        { label: "Taking orders", scores: { [ORDERING]: 5 } },
        { label: "Management reports", scores: { [DISTRIBUTION]: 4, [CHITFUND]: 1, [INSTITUTIONAL]: 1 } },
        { label: "Customer service", scores: { [BANKING]: 2, [MARKETING]: 2, [INSTITUTIONAL]: 2 } },
      ],
    },
  ];

const INDUSTRY_RESTRICTED = { [CHITFUND]: "Chit funds", [INSTITUTIONAL]: "Education", [BANKING]: "Banking" };
export function scoreProductFinder(answers) {
  let t = {};
  for (let i of FINDER_QUESTIONS) {
    let l = i.choices.find((s) => s.label === answers[i.id]);
    if (l) for (let [s, o] of Object.entries(l.scores)) t[s] = (t[s] ?? 0) + o;
  }
  let a = Object.entries(t)
      .filter(([i]) => !INDUSTRY_RESTRICTED[i] || INDUSTRY_RESTRICTED[i] === answers.industry)
      .sort((i, l) => l[1] - i[1]),
    n = a[0]?.[1] ?? 0;
  return a
    .filter(([, i], l) => l === 0 || (l < 3 && i >= n * 0.45))
    .map(([i]) => i);
}


export const PRODUCT_CUSTOMER_LABELS = {
  "marketing-intelligence": "Prospect",
  "ordering-intelligence": "Retailer",
  "distribution-intelligence": "Retailer",
  "chitfund-intelligence": "Member",
  "institutional-intelligence": "Parent or student",
};
