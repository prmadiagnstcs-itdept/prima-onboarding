// Paste your Google Apps Script web app URL here (ends in /exec).
// Leave it empty to test the page: answers then stay on this device only.
window.PRIMA_CONFIG = {
  ENDPOINT: "https://script.google.com/macros/s/AKfycbxNdyW_6jeYAKdO3RpcHtfq3QDtdMM944ySob0zr5e4hUwiBfKfVHnOGQua1nfIu7IuAg/exec",

  // Campaigns shown in Part 3, in this order. Each draft below names its group.
  GROUPS: [
    { id: "fbpage", title: "Facebook page makeover for December",
      plan: "A holiday profile picture and a new cover that says what Prima offers, where you are and how to book. Your current cover shows only a cropped logo. Pick the cover you like. In January we switch to a clean year-round profile picture." },
    { id: "promos", title: "Lab promos and packages",
      plan: "Turn \"message us\" into clear offers. One featured promo, a price list and a package each month, so people know what they get before they message." },
    { id: "ape", title: "Company APE and partners",
      plan: "Reach HR managers and business owners in Biñan and nearby while companies plan their annual physical exams. Ads lead to a quick quote, then we invite them to partner with Prima for pre-employment and yearly check-ups." },
    { id: "yakap", title: "PhilHealth YAKAP",
      plan: "A three-part campaign: announce the free check-up, show who qualifies, then walk people through registration step by step. Eligibility details will be checked with you before anything is posted." },
    { id: "trust", title: "Trust and health tips",
      plan: "Show the care behind every result and share short health tips people pass on to family. These build trust between promos." }
  ],

  // To add a draft: put the image(s) in /drafts and add a line here.
  // A carousel uses imgs: [...] with one image per slide.
  DRAFTS: [
    { id: "fb1", group: "fbpage", title: "Cover option 1: Happy Holidays", why: "Warm pine and lights, with services, address and phone. Shown with the December profile picture.", img: "drafts/FB-mockup-1.jpg" },
    { id: "fb2", group: "fbpage", title: "Cover option 2: Prima blue",     why: "Brand blue with pine and pine cones; says Prima is the one-stop diagnostic center in Biñan.",       img: "drafts/FB-mockup-2.jpg" },
    { id: "fb3", group: "fbpage", title: "Profile picture from January",   why: "The official logo, bigger and clearer than today, so it's readable in comments and chats.",         img: "drafts/FB-pfp-yearround-card.jpg" },

    { id: "a01", group: "promos", title: "Promo price post",     why: "One test, big price, clear savings. For monthly lab promos.", img: "drafts/A01-PromoHero.jpg" },
    { id: "a02", group: "promos", title: "Lab price list",       why: "Several prices at a glance, with the old price struck out.",   img: "drafts/A02-PriceMenu.jpg" },
    { id: "b01", group: "promos", title: "Health package",       why: "Shows what's inside a package and its price.",                img: "drafts/B01-MedicalPkgHero.jpg" },
    { id: "c01", group: "promos", title: "Ultrasound feature",   why: "Puts one imaging service in the spotlight.",                  img: "drafts/C01-UltrasoundHero.jpg" },

    { id: "d01", group: "ape", title: "APE for companies",       why: "The main ad for HR and business owners.",                     img: "drafts/D01-APEHero.jpg" },
    { id: "d06", group: "ape", title: "Calling all HR",          why: "Speaks to the HR person's pain: chasing employees to many clinics.", img: "drafts/D06-HRCallout.jpg" },
    { id: "d02", group: "ape", title: "Get an APE quote",        why: "Makes asking for a quote easy: just 3 details.",              img: "drafts/D02-APEQuote.jpg" },
    { id: "d08", group: "ape", title: "APE season slots",        why: "Creates urgency with open dates. The dates shown are samples.", img: "drafts/D08-APESeason.jpg" },
    { id: "d05", group: "ape", title: "Partner with us (carousel)", why: "5 slides on why companies choose Prima, ending with a quote request.",
      imgs: ["drafts/D05-PartnerCarousel-1.jpg", "drafts/D05-PartnerCarousel-2.jpg", "drafts/D05-PartnerCarousel-3.jpg", "drafts/D05-PartnerCarousel-4.jpg", "drafts/D05-PartnerCarousel-5.jpg"] },

    { id: "e01", group: "yakap", title: "YAKAP announcement",    why: "Step 1: free check-up for PhilHealth members.",               img: "drafts/E01-YakapHero.jpg" },
    { id: "e03", group: "yakap", title: "Who can avail YAKAP",   why: "Step 2: a quick checklist so people see if they qualify.",    img: "drafts/E03-YakapWho.jpg" },
    { id: "e02", group: "yakap", title: "How to avail YAKAP (carousel)", why: "Step 3: registration in 3 easy steps.",
      imgs: ["drafts/E02-YakapSteps-1.jpg", "drafts/E02-YakapSteps-2.jpg", "drafts/E02-YakapSteps-3.jpg", "drafts/E02-YakapSteps-4.jpg"] },

    { id: "f01", group: "trust", title: "Our lab team",          why: "Shows the care behind every result.",                         img: "drafts/F01-MeetTeam.jpg" },
    { id: "f03", group: "trust", title: "Myth or fact",          why: "Short health tips that people like to share.",                img: "drafts/F03-MythFact.jpg" },
    { id: "g01", group: "trust", title: "Reel cover",            why: "Cover style for the 4 Reels from our on-site shoot.",         img: "drafts/G01-ReelCover.jpg" }
  ]
};
