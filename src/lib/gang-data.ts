export const DISCORD_URL = "https://discord.com/invite/mpcKwQgdx";

/** Muted looping site background (S2S clip from Anas). */
export const HOME_BG_VIDEO = "/bg-s2s.mp4";


export const NAV = [
  { to: "/", label: "الرئيسية" },
  { to: "/members", label: "الأعضاء" },
  { to: "/videos", label: "الفيديوهات" },
  { to: "/streamers", label: "الستريمرز" },
  { to: "/rules", label: "القوانين" },
  { to: "/apply", label: "التقديم" },
] as const;

export const PAGE_NAMES: Record<string, string> = {
  "/": "الرئيسية",
  "/members": "الأعضاء",
  "/videos": "الفيديوهات",
  "/streamers": "الستريمرز",
  "/rules": "القوانين",
  "/apply": "التقديم",
};

export const KING = {
  name: "عبسي",
  role: "THE KING",
  tag: "#000",
  bio: {
    ar: "الكنج — صاحب الكلمة الأخيرة وهيبة شوارع لوس سانتوس.",
    en: "The King — final word and the presence of Los Santos streets.",
  },
  image: "/members/anas.jpg",
};

export const BOSS = {
  name: "Anas",
  role: "BOSS",
  tag: "#001",
  bio: {
    ar: "بوس العصابة، يدير الشغل اليومي ويوزع الأوامر في الميدان.",
    en: "Gang boss — runs day-to-day work and calls the shots in the field.",
  },
  image: "/members/ghost.jpg",
};

export const COBOSS = {
  name: "Pablo",
  role: "CO-BOSS",
  tag: "#002",
  bio: {
    ar: "اليد اليمنى للبوس، مسؤول العمليات والتنظيم.",
    en: "The boss's right hand — ops and organization.",
  },
  image: "/members/pablo.jpg",
};

export const MEMBERS = [
  { name: "صلاحات", role: "Member", image: "/members/viper.jpg" },
  { name: "Ghost", role: "Shooter", image: "/members/ghost.jpg" },
  { name: "Nero", role: "Hacker", image: "/members/nero.jpg" },
  { name: "Saqr", role: "Shooter", image: "/members/saqr.jpg" },
  { name: "Leo", role: "Negotiator", image: "/members/leo.jpg" },
  { name: "Shadow", role: "Sniper", image: "/members/shadow.jpg" },
  { name: "Rami", role: "Driver", image: "/members/rami.jpg" },
  { name: "Kaiser", role: "Enforcer", image: "/members/kaiser.jpg" },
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
