window.STORIES = window.STORIES || {};
window.STORIES["marketplace"] = {
  tools: "Figma",
  live: "apps/marketplace/index.html",
  story: [
    { type: "stats", items: [
      { value: "6", label: "Key app screens" },
      { value: "2", label: "Sides served: vendors & users" },
    ] },
    { title: "Overview",
      body: [
        "A mobile app where vendors offer their services and users find and book them quickly.",
        "Client work under NDA: the brand name, logo and real data are hidden, and the description is kept short.",
      ] },
    { title: "My role",
      body: [
        "I was the product designer on a small core team. The brief was only a raw idea, so:",
      ],
      list: [
        "**I defined most of the requirements myself** and set a deadline for each stage.",
        "**I designed the information architecture, user flows and wireframes**, with several alternatives in each review.",
        "**I designed the visual identity and the full UI**, then handed it off to the developers.",
      ] },
    { type: "media", title: "Profile, home & update", note: "Completing the user profile, the home screen with offers and services, and the in-app update prompt.", items: [
      { img: "images/cs/marketplace/profile.jpg", label: "Profile", span: "third", bg: "none" },
      { img: "images/cs/marketplace/home.jpg", label: "Home", span: "third", bg: "none" },
      { img: "images/cs/marketplace/update.jpg", label: "Update", span: "third", bg: "none" },
    ] },
    { type: "media", title: "Welcome, membership & store front", note: "Onboarding, membership cards with their benefits, and a vendor’s store front.", items: [
      { img: "images/cs/marketplace/welcome.jpg", label: "Welcome", span: "third", bg: "none" },
      { img: "images/cs/marketplace/cards.jpg", label: "Membership Cards", span: "third", bg: "none" },
      { img: "images/cs/marketplace/store.jpg", label: "Store Front", span: "third", bg: "none" },
    ] },
    { title: "Outcome",
      body: [
        "**A complete, dev-ready MVP design for both sides of the product**: the customer app and the vendor panel.",
      ] },
  ],
};
