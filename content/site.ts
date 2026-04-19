// All editable site copy lives here.
// Tena (or whoever helps her) can change text without touching layout code.
// Items marked TODO are placeholders waiting on real content.

export type Book = {
  slug: string;
  title: string;
  series: string | null;
  bookNumber: string | null;
  teaser: string;
  longDescription: readonly string[];
  status: string;
  releaseDate: string;
  preorderUrl: string | null;
  coverImage: string | null;
  excerpt: string | null;
};

export const site = {
  authorDisplayName: "Tena Marshall",
  authorPenName: "T.E. Marshall",
  tagline: "Author of Song of the Sea Serpent",
  shortBio:
    "TODO: One-sentence intro that runs in the hero section under the tagline.",

  bio: [
    "TODO: First paragraph of Tena's bio. Where she's from, how she came to writing, what draws her to stories of the sea. Warm, personal, in her own voice.",
    "TODO: Second paragraph. Maybe about her process, her influences, what she's working on, where she lives now, family/pets if she likes to share.",
    "TODO: Third paragraph (optional). Closing thought — what she hopes readers take away, where they can find her.",
  ],

  // Books — listed newest / most-anticipated first.
  // The first entry is treated as the "featured" book on the home page.
  books: [
    {
      slug: "song-of-the-sea-serpent",
      title: "Song of the Sea Serpent",
      series: "TODO: Series name",
      bookNumber: "Book One",
      teaser:
        "TODO: 2–3 sentence teaser. The hook. The protagonist. What's at stake. End on a question or a promise that makes readers want more.",
      longDescription: [
        "TODO: First paragraph of the full book description — set the scene, introduce the protagonist and the world.",
        "TODO: Second paragraph — the inciting incident, the stakes, the central conflict.",
        "TODO: Third paragraph — the question the book leaves the reader holding, or the larger arc of the series.",
      ],
      status: "Coming Soon",
      releaseDate: "TODO: e.g. 'Spring 2026'",
      preorderUrl: null,
      coverImage: null,
      excerpt:
        "TODO: Optional — a short opening paragraph or evocative line from the book itself. Italicized on the page.",
    },
    {
      slug: "fintans-story",
      title: "Fintan's Story",
      series: null,
      bookNumber: null,
      teaser:
        "TODO: 2–3 sentence teaser for Fintan's Story. (Currently in progress — edit the status field below when ready to announce a release.)",
      longDescription: [
        "TODO: First paragraph of Fintan's Story description.",
        "TODO: Second paragraph.",
      ],
      status: "In Progress",
      releaseDate: "TODO: e.g. 'TBA'",
      preorderUrl: null,
      coverImage: null,
      excerpt: null,
    },
  ] as Book[],

  // List the awards Tena has won. Each entry shows on the About page.
  awards: [
    {
      title: "TODO: Award name",
      organization: "TODO: Awarding body",
      year: "TODO: Year",
      description:
        "TODO: One sentence on what the award was for or what it recognizes.",
    },
  ],

  // Praise / blurbs / press quotes. Add as many as you like.
  press: [
    {
      quote: "TODO: A short quote of praise (under 30 words works best).",
      attribution: "TODO: Reviewer name, Publication",
    },
  ],

  // News posts / updates — newest first.
  news: [
    {
      slug: "welcome",
      title: "A new chapter",
      date: "2026-04-19",
      excerpt:
        "TODO: A short note from Tena to introduce the site and what's coming next.",
      body: [
        "TODO: First paragraph of the post.",
        "TODO: Second paragraph.",
      ],
    },
  ],

  email: "tenalemarshall@gmail.com",

  socials: {
    instagram: "https://www.instagram.com/t.e.marshall.author",
  },

  meta: {
    title: "Tena Marshall — Author of Song of the Sea Serpent",
    description:
      "T.E. Marshall is the author of Song of the Sea Serpent, the first book in a forthcoming series. Subscribe for news on the release.",
    siteUrl: "https://temarshallauthor.com",
  },

  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/books", label: "Books" },
    { href: "/news", label: "News" },
    { href: "/#subscribe", label: "Subscribe" },
  ],
} as const;

export type Site = typeof site;

// Convenience: the featured book is the first one in the array.
export const featuredBook = site.books[0];
