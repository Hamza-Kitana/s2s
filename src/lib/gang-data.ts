export const DISCORD_URL = "https://discord.com/invite/mpcKwQgdx";

/** Muted looping site background (S2S clip from Anas). */
export const HOME_BG_VIDEO = "/bg-s2s.mp4";


export const NAV = [
  { to: "/", label: "الرئيسية" },
  { to: "/members", label: "الأعضاء" },
  { to: "/gallery", label: "المعرض" },
  { to: "/videos", label: "الفيديوهات" },
  { to: "/streamers", label: "الستريمرز" },
  { to: "/rules", label: "القوانين" },
  { to: "/apply", label: "التقديم" },
] as const;

export const PAGE_NAMES: Record<string, string> = {
  "/": "الرئيسية",
  "/members": "الأعضاء",
  "/gallery": "المعرض",
  "/videos": "الفيديوهات",
  "/streamers": "الستريمرز",
  "/rules": "القوانين",
  "/apply": "التقديم",
};

/** Screenshots / stills from `public/ss`. */
export const GALLERY = [
  "South_Side_Crew_by_the_Coast.png",
  "IMG_20260718_112229.png",
  "Screenshot_2026-11-22_085507.png",
  "Screenshot_2026-10-20_200122.png",
  "4A6EABCE-93BD-4FB8-969E-5E17E52FC246.png",
  "99b781c8-1f88-4ead-bd24-92eecb478a79.png",
  "CB764012-B153-436B-B9C4-87EAE9872AA8.png",
  "file_0000000036808210a0e2f5588319d1c5.png",
  "file_000000004fe481f484dedd4d10129039.png",
  "file_00000000a44c81f49d41d95ef2bac8ff.png",
  "file_00000000ae7c81f4b878658d955e4ac8.png",
  "file_00000000c02c82469e48006f78126051.png",
  "file_00000000c33881f4a56d97069e631f5d.png",
  "file_00000000d9d08246924dd40fc26c6929.png",
  "file_00000000eebc81f49267b910c213bef8.png",
  "file_00000000f71081f49e9b7d10fea71d9d.png",
].map((file) => ({
  src: `/ss/${file}`,
  alt: file.replace(/\.[^.]+$/, "").replace(/_/g, " "),
}));

export type MemberPerson = {
  name: string;
  role: string;
  tag?: string;
  bio?: { ar: string; en: string };
  image: string;
};

/** Top: 2 bosses — عبسي + أنس */
export const BOSSES: MemberPerson[] = [
  {
    name: "عبسي",
    role: "BOSS",
    tag: "#001",
    bio: {
      ar: "بوس العصابة — صاحب القرار وهيبة شوارع لوس سانتوس.",
      en: "Gang boss — the call and the presence of Los Santos streets.",
    },
    image: "/members/anas.jpg",
  },
  {
    name: "أنس",
    role: "BOSS",
    tag: "#002",
    bio: {
      ar: "بوس العصابة — يدير الشغل اليومي ويوزع الأوامر في الميدان.",
      en: "Gang boss — runs day-to-day work and calls the shots in the field.",
    },
    image: "/members/ghost.jpg",
  },
];

/** 4 co-bosses */
export const CO_BOSSES: MemberPerson[] = [
  {
    name: "Pablo",
    role: "CO-BOSS",
    tag: "#003",
    bio: {
      ar: "كو بوس — مسؤول العمليات والتنظيم.",
      en: "Co-boss — ops and organization.",
    },
    image: "/members/pablo.jpg",
  },
  {
    name: "صلاحات",
    role: "CO-BOSS",
    tag: "#004",
    bio: {
      ar: "كو بوس — يد قوية في الميدان.",
      en: "Co-boss — heavy hand in the field.",
    },
    image: "/members/viper.jpg",
  },
  {
    name: "الشيمي",
    role: "CO-BOSS",
    tag: "#005",
    bio: {
      ar: "كو بوس — حضور وصوت العيلة.",
      en: "Co-boss — presence and voice of the family.",
    },
    image: "/members/saqr.jpg",
  },
  {
    name: "Nero",
    role: "CO-BOSS",
    tag: "#006",
    bio: {
      ar: "كو بوس — تنسيق وخطط.",
      en: "Co-boss — coordination and plans.",
    },
    image: "/members/nero.jpg",
  },
];

/** 3 leaders */
export const LEADERS: MemberPerson[] = [
  { name: "Leo", role: "LEADER", tag: "#007", image: "/members/leo.jpg" },
  { name: "Shadow", role: "LEADER", tag: "#008", image: "/members/shadow.jpg" },
  { name: "Kaiser", role: "LEADER", tag: "#009", image: "/members/kaiser.jpg" },
];

/** Regular members */
export const MEMBERS: MemberPerson[] = [
  { name: "Ghost", role: "Member", image: "/members/ghost.jpg" },
  { name: "Rami", role: "Member", image: "/members/rami.jpg" },
  { name: "Saqr", role: "Member", image: "/members/saqr.jpg" },
];

export const STREAMERS = [
  {
    name: "Absi",
    displayName: "عبسي",
    platform: "Kick",
    channel: "absi",
    followers: "12.4K",
    viewers: "1.2K",
    live: false,
    verified: true,
    url: "https://kick.com/absi",
    image: "/members/anas.jpg",
    previewVideoId: "",
  },
  {
    name: "ElShimy",
    displayName: "الشيمي",
    platform: "Kick",
    channel: "elshimy",
    followers: "8.1K",
    viewers: "0",
    live: false,
    verified: true,
    url: "https://kick.com/elshimy",
    image: "/members/pablo.jpg",
    previewVideoId: "",
  },
  {
    name: "Anas",
    displayName: "أنس",
    platform: "Kick",
    channel: "team_wolf",
    followers: "21K",
    viewers: "0",
    live: false,
    verified: true,
    url: "https://kick.com/team_wolf",
    image: "/members/ghost.jpg",
    previewVideoId: "",
  },
  {
    name: "Salahat",
    displayName: "صلاحات",
    platform: "Kick",
    channel: "salahat8",
    followers: "54K",
    viewers: "0",
    live: false,
    verified: true,
    url: "https://kick.com/salahat8",
    image: "/members/viper.jpg",
    previewVideoId: "",
  },
];

export const VIDEOS = [
  {
    title: { ar: "أكبر عملية سطو على البنك المركزي", en: "Biggest heist on the central bank" },
    time: "12:40",
    id: "Ks-_Mh1QhMc",
  },
  {
    title: { ar: "مطاردة الشرطة في وسط لوس سانتوس", en: "Police chase through downtown Los Santos" },
    time: "08:15",
    id: "QkkoHAzjnUs",
  },
  {
    title: { ar: "اجتماع العصابة السري", en: "Secret gang meeting" },
    time: "05:02",
    id: "hvL1339luv0",
  },
  {
    title: { ar: "حرب الأحياء — الجزء الأول", en: "Hood war — part one" },
    time: "15:30",
    id: "d9MyW72ELq0",
  },
];

export const RULES = [
  {
    id: "1",
    t: {
      ar: "احترام الجميع",
      en: "Always be respectful",
    },
    d: {
      ar: "يرجى احترام الجميع، أعطِ الاحترام الذي تريد أن يُمنح لك.",
      en: "Always be respectful and courteous. Give the respect you want to receive.",
    },
    image: "/rules/respect.jpg",
  },
  {
    id: "2",
    t: {
      ar: "منع التجارة والإعلان والانتحال",
      en: "No trading, ads, or impersonation",
    },
    d: {
      ar: "يمنع النشر والتجارة والإعلان والانتحال في السيرفر أو في الخاص للأعضاء منعاً نهائياً.",
      en: "Any type of trading/transactions/ads/impersonation are prohibited in the server.",
    },
    image: "/rules/secret.jpg",
  },
  {
    id: "3",
    t: {
      ar: "منع العنصرية والتهديد",
      en: "No hate or threats",
    },
    d: {
      ar: "تُمنع العنصرية بجميع أنواعها بناءً على سمات مثل العرق أو الأصل القومي أو الجنس أو الانتماء الديني.",
      en: "It's unacceptable to attack a person or a community based on attributes such as their race, ethnicity, national origin, sex, gender, religious affiliation, or disabilities. Do not make threats of violence.",
    },
    image: "/rules/server.jpg",
  },
  {
    id: "4",
    t: {
      ar: "أسماء وصور مناسبة",
      en: "Appropriate names & avatars",
    },
    d: {
      ar: "يمنع استخدام أسماء غير مناسبة أو صور غير مناسبة، وقد تتعرض للحظر النهائي أو الطرد من السيرفر.",
      en: "Any members with inappropriate names or avatars will be kicked or banned from the server.",
    },
    image: "/rules/uniform.jpg",
  },
  {
    id: "5",
    t: {
      ar: "منع المحتوى الإباحي",
      en: "No NSFW content",
    },
    d: {
      ar: "يمنع نشر المحتوى غير الأخلاقي والإباحي في السيرفر، وعقوبته الباند النهائي.",
      en: "This server does not have an NSFW channel, meaning NSFW is not allowed in this server.",
    },
    image: "/rules/meta.jpg",
  },
  {
    id: "6",
    t: {
      ar: "منع السياسة والدين",
      en: "No politics or religion",
    },
    d: {
      ar: "يمنع منعاً باتاً التحدث بالمواضيع السياسية أو الدينية.",
      en: "No political or religious discussions.",
    },
    image: "/rules/attend.jpg",
  },
  {
    id: "7",
    t: {
      ar: "منع المواعدة",
      en: "No dating",
    },
    d: {
      ar: "المواعدة أو البحث عن علاقات الحب في الخادم غير مسموح به نهائياً.",
      en: "Dating or looking for relationships is not allowed on this server.",
    },
    image: "/rules/rdm.jpg",
  },
  {
    id: "8",
    t: {
      ar: "العربية والإنجليزية فقط",
      en: "Arabic & English only",
    },
    d: {
      ar: "اللغتان الوحيدتان في السيرفر هما العربية أو الإنجليزية، نرجو الالتزام بذلك.",
      en: "The only supported languages in the server are English and Arabic — please don't use any other languages.",
    },
    image: "/rules/respect.jpg",
  },
  {
    id: "9",
    t: {
      ar: "منع طلب الرتب",
      en: "Don't ask for roles",
    },
    d: {
      ar: "يمنع طلب الرتب الإدارية أو الرتب الشرفية منعاً باتاً، وقد يضعك طلبك في القائمة السوداء للإدارة.",
      en: "Asking the server management for roles is just plainly annoying, so please just don't do it.",
    },
    image: "/rules/server.jpg",
  },
  {
    id: "10",
    t: {
      ar: "منع القذف والسب",
      en: "No excessive swearing",
    },
    d: {
      ar: "يمنع القذف والسب بجميع أنواعه، كما يمنع استخدام ألفاظ غير مناسبة للفئة العمرية دون سن الـ 13.",
      en: "Do not excessively swear or use non-PG-13 words.",
    },
    image: "/rules/secret.jpg",
  },
];

export const APPLY_STEPS = [
  {
    t: { ar: "ادخل الديسكورد", en: "Join Discord" },
    d: {
      ar: "انضم لسيرفر الديسكورد الرسمي لعصابة S2S.",
      en: "Join the official S2S Discord server.",
    },
  },
  {
    t: { ar: "روح لروم التقديم", en: "Go to applications" },
    d: {
      ar: "افتح روم #التقديم واقرأ الشروط كاملة.",
      en: "Open the #apply channel and read the full requirements.",
    },
  },
  {
    t: { ar: "عبّي النموذج", en: "Fill the form" },
    d: {
      ar: "اكتب اسمك بالسيرفر، عمرك، خبرتك بالرول بلاي، وليش بدك تنضم.",
      en: "Write your server name, age, RP experience, and why you want to join.",
    },
  },
  {
    t: { ar: "المقابلة", en: "Interview" },
    d: {
      ar: "إذا انقبل طلبك بتنعمل معك مقابلة صوتية مع البوس أو الكو بوس.",
      en: "If accepted, you'll get a voice interview with the boss or co-boss.",
    },
  },
];
