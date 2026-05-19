const quotes: string[] = [
  "A task begun is a task half done. Start before you're ready.",
  "Your to-do list is a promise you make to yourself. Keep it.",
  "Small daily progress beats occasional perfection every time.",
  "The secret of getting ahead is getting started.",
  "You don't have to be great to start, but you have to start to be great.",
  "Productivity is never an accident. It's always the result of a commitment to excellence.",
  "Focus on being productive instead of busy.",
  "One task at a time. Done well. Every time.",
  "Discipline is choosing between what you want now and what you want most.",
  "Don't count the days, make the days count.",
  "The key is not to prioritize what's on your schedule, but to schedule your priorities.",
  "Eat the frog first — tackle your hardest task before anything else.",
  "Done is better than perfect. Ship it.",
  "Every checked task is a small victory. Celebrate it.",
  "Your future self is watching you right now through your memories. Make them proud.",
  "Clarity about what matters most provides clarity about what doesn't.",
  "You can do anything, but not everything. Pick wisely.",
  "The way to get things done is to not mind who gets the credit.",
  "An organized list today means a stress-free tomorrow.",
  "Motivation gets you started. Habit keeps you going.",
  "Stop managing time. Start managing your energy.",
  "A goal without a plan is just a wish. Break it into tasks.",
  "The biggest room in the world is the room for improvement.",
];

const PROJECT_IMAGES = [
  { key: "image-1", src: "https://github.com/shadcn.png", label: "Avatar 1" },
  { key: "image-2", src: "https://github.com/vercel.png", label: "Avatar 2" },
  { key: "image-3", src: "https://github.com/rauchg.png", label: "Avatar 3" },
  { key: "image-4", src: "https://github.com/leerob.png", label: "Avatar 4" },
  {
    key: "image-5",
    src: "https://github.com/evilrabbit.png",
    label: "Avatar 5",
  },
  {
    key: "image-6",
    src: "https://github.com/huntabyte.png",
    label: "Avatar 6",
  },
] as const;

type ImageKey = (typeof PROJECT_IMAGES)[number]["key"];

const getImageSrc = (key: ImageKey): string =>
  PROJECT_IMAGES.find((img) => img.key === key)?.src ?? "";
export { quotes, getImageSrc, PROJECT_IMAGES };

export type { ImageKey };
