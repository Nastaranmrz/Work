window.STORIES = window.STORIES || {};
window.STORIES["admin-panel"] = {
  tools: "Figma",
  live: "apps/admin-panel/index.html",
  story: [
    { type: "stats", items: [
      { value: "3", label: "Key panel screens" },
      { value: "Web", label: "Desktop admin for vendors" },
    ] },
    { title: "Overview",
      body: [
        "A web admin panel where vendors manage their services, customers and messages. Changes show up straight away in the customer app.",
        "Client work under NDA: the brand name, logo and real data are hidden, and the description is kept short.",
      ] },
    { title: "My role",
      body: [

      ],
      list: [
        "**I mapped what a vendor needs day to day**: services, customers and messages.",
        "**I designed the information architecture and flows**, so each task takes as few steps as possible.",
        "**I designed the full UI** and handed it off to the developers.",
      ] },
    { type: "media", title: "Customer management", note: "All customers in one table — service level, mobile number and last purchase, with quick view and edit actions.", items: [
      { img: "images/cs/admin-panel/customers.jpg", label: "Customer management", bg: "none" },
    ] },
    { type: "media", title: "Customer profile", note: "A single customer’s details, current orders and activity history.", items: [
      { img: "images/cs/admin-panel/customer-profile.jpg", label: "Customer profile", bg: "none" },
    ] },
    { type: "media", title: "Chat list", note: "Conversations between the vendor and their customers.", items: [
      { img: "images/cs/admin-panel/chat.jpg", label: "Chat list", bg: "none" },
    ] },
    { title: "Outcome",
      body: [
        "**A complete, dev-ready design for the vendor side**, where every change shows up straight away in the customer app.",
      ] },
  ],
};
