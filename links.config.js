/* Link Hub configuration — edit this ONE file to change the page.
 *
 * OWNER CHECKLIST before publishing (mission rule: publish only after approval):
 * [ ] Replace every TODO-VERIFY URL with the real, public URL.
 * [ ] Confirm each project's status ("active" | "in-development").
 * [ ] Set the professional contact email (entry with url: "").
 * [ ] Never point a project link at a private repository.
 */

// Optional click tracking: set to the backend base URL (e.g. the Cloudflare
// Tunnel URL) to enable click beacons to POST /api/track/click. Empty = off.
window.IWISH_TRACKING_URL = "";

window.IWISH_LINKS = {
  brand: "iwishtorise",
  handle: "@iwishtorise",
  bio: "Building AI tools and open-source projects. Explore my work below.",
  avatar: "avatar.jpg",
  sections: [
    {
      title: "Projects",
      links: [
        {
          slug: "github",
          label: "GitHub",
          description: "Source code and open-source work",
          url: "https://github.com/iwishtorise", // Verified HTTP 200 on 2026-12-14.
          status: "active",
        },
        {
          slug: "iphonedrive",
          label: "iPhoneDrive",
          description: "Experimental source release — mount an iPhone folder in Finder (macOS)",
          url: "https://github.com/iwishtorise/iphonedrive", // Public repo, verified 2026-12-18.
          status: "active",
        },
        {
          slug: "clearclass-ai",
          label: "ClearClass AI",
          description: "AI assistant for studying and learning",
          url: "https://github.com/iwishtorise/clearclass-ai", // Verified HTTP 200 (public repo) on 2026-12-14.
          status: "in-development",
        },
        {
          slug: "auto-trading-bot",
          label: "Auto Trading Bot",
          description: "Automated trading experiments",
          url: "https://github.com/iwishtorise/auto-trading-bot", // Verified HTTP 200 (public repo) on 2026-12-14.
          status: "in-development",
        },
        {
          slug: "taskykiko",
          label: "TaskyKiko",
          description: "Task management app",
          // No public repo found (probed 2026-12-14: guessed slugs 404; not in
          // the public repo list). TODO-VERIFY: owner sets the real public URL
          // (never a private repo) or keeps this entry disabled until it exists.
          url: "",
          status: "in-development",
        },
        {
          slug: "elo-ai",
          label: "Elo AI",
          description: "AI project in active development",
          // Same as TaskyKiko: no public URL verified on 2026-12-14.
          // TODO-VERIFY: owner sets the real public URL when ready to share.
          url: "",
          status: "in-development",
        },
      ],
    },
    {
      title: "Follow",
      links: [
        {
          slug: "linkedin",
          label: "LinkedIn",
          description: "Professional profile",
          url: "https://www.linkedin.com/in/fabio-fragoso-elostudio/", // Slug from the owner's previous profile README; LinkedIn blocks automated probes (HTTP 999) — owner confirm in browser.
          status: "active",
        },
        {
          slug: "instagram",
          label: "Instagram",
          description: "Daily updates and project stories",
          url: "https://www.instagram.com/iwishtorise",
          status: "active",
        },
        {
          slug: "tiktok",
          label: "TikTok",
          description: "Short videos and demos",
          url: "https://www.tiktok.com/@iwishtorise", // Probed HTTP 200 on 2026-12-14; owner confirm it is the right account.
          status: "active",
        },
        {
          slug: "youtube",
          label: "YouTube",
          description: "Tutorials and project walkthroughs",
          url: "https://www.youtube.com/@iwishtorise", // Probed HTTP 200 on 2026-12-14; owner confirm it is the right channel.
          status: "active",
        },
      ],
    },
    {
      title: "Contact",
      links: [
        {
          slug: "contact",
          label: "Professional contact",
          description: "For partnerships and opportunities",
          url: "mailto:elostudio.dev@gmail.com",
          status: "active",
        },
      ],
    },
  ],
};
