export const PRIVACY_CONFIG = {
    approvedOn: "",
    entity: "Roxy Distributors LLP",
    place: "Hyderabad, Telangana, India",
    privacyEmail: "info.ria@roxygroup.in",
    enquiryRetention: "12 months from our last contact with you",
    replyDays: 30,
    aiConnected: !1,
    analytics: !1,
    emailProvider: "Resend",
};

export const getPrivacySections = (phone) => [
    {
      title: "Who is responsible",
      text: `${PRIVACY_CONFIG.entity}, ${PRIVACY_CONFIG.place}, operates this website for RIA \u2013 Roxy Intelligent AI and decides how the details you send here are used. This notice covers this website only. If RIA calls you for another business, that business decides how your details are used.`,
    },
    {
      title: "What we collect",
      text: "We collect only what you choose to send, plus basic technical details needed to run the site.",
      points: [
        "Enquiry form: name, business, country, email, phone, enquiry type, product and message. Phone and business are optional.",
        "RIA assistant: the messages you type. They are used to answer you and are not saved by this website. If you ask us to contact you, the details in that request are sent like an enquiry.",
        "Technical details: your IP address and browser request, used for security and to limit repeated submissions.",
      ],
    },
    {
      title: "Why we use it",
      text: "We use your enquiry to reply, arrange a demonstration and continue the discussion you asked for. We do not sell it. We use it for anything else only if you agree.",
    },
    {
      title: "Your consent",
      text: "The form cannot be sent until you agree. You can withdraw your consent at any time, as easily as you gave it. Work already done before that remains valid.",
    },
    {
      title: "Who receives it",
      text: `The RIA team receives your enquiry by email. ${PRIVACY_CONFIG.emailProvider} delivers that email for us, and our hosting provider carries the request. These companies may process data outside India. We may also share information when the law requires it.`,
    },
    PRIVACY_CONFIG.aiConnected
      ? {
          title: "AI provider",
          text: "Your question to the RIA assistant and the matching approved information are sent to our AI provider to prepare a reply. Your name and contact details are not added to that request.",
        }
      : {
          title: "AI provider",
          text: "The assistant on this website answers from approved information stored with the site. Your messages are not sent to an outside AI provider.",
        },
    {
      title: "Voice",
      text: "Voice is optional. The microphone starts only when you press its button. Your browser\u2019s own speech service, such as Google\u2019s in Chrome, changes your speech to text. This website does not record or keep the audio. Replies are read aloud by your device.",
    },
    PRIVACY_CONFIG.analytics
      ? {
          title: "Cookies and analytics",
          text: "We use Google Analytics only if you accept it in the banner. Your choice is kept in your browser, and you can clear it in your browser settings.",
        }
      : {
          title: "Cookies and analytics",
          text: "This website does not use advertising or analytics cookies. Our hosting provider may use essential security cookies.",
        },
    {
      title: "How long we keep it",
      text: `We keep website enquiries for ${PRIVACY_CONFIG.enquiryRetention}, unless you become a customer or the law requires a longer period. We then delete them.`,
    },
    {
      title: "How we protect it",
      text: "The site uses encrypted connections. Service keys stay on the server. Access to enquiries is limited to people who need to reply.",
    },
    {
      title: "What not to send",
      text: "Please do not send passwords, PINs, OTPs, card numbers, government identity numbers or your customers\u2019 private details. The form and assistant refuse common forms of these where they can detect them.",
    },
    {
      title: "Your rights",
      text: `Under India\u2019s Digital Personal Data Protection Act, 2023, you can ask what we hold about you, have it corrected or deleted, withdraw consent, and name someone to act for you. We reply within ${PRIVACY_CONFIG.replyDays} days.`,
    },
    {
      title: "Children",
      text: "RIA is a business service for adults. We do not knowingly collect details of anyone under 18 through this website.",
    },
    {
      title: "Questions and complaints",
      text: `Write to ${PRIVACY_CONFIG.privacyEmail} or call ${phone}. If our reply does not settle the matter, you can complain to the Data Protection Board of India.`,
    },
  ];
