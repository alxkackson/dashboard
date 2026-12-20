const CONFIG = {
  profile: {
    name: "Alexa Jackson",
    bio: "I always delete my mistakes. Well, mostly.",
    avatar: "profiles/profile.jpg",
    location: "Seattle, WA",
  },

  // type: "text" | "list" | "links"
  sections: [
    {
      title: "About",
      type: "text",
      body: "Backend developer and like macos and linux",
    },
    {
      title: "Projects",
      type: "list",
      items: [
        {
          title: "GitHub",
          meta: "Old experiments & archived repos",
          url: "https://github.com/alxkackson/calcflow-missing",
        },
      ],
    },
  ],

  socialMedia: {},

  background: {
    image: "assets/background.png",
    overlay: 0,
    parallax: false,
    strength: 1,
  },

  footerText: "© 2026 Alexa Jackson",
};

if (typeof module !== "undefined" && module.exports) module.exports = CONFIG;
else if (typeof window !== "undefined") window.CONFIG = CONFIG;
