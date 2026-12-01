export const DISCORD_URL = "https://discord.com/invite/mpcKwQgdx";

/** Muted looping YouTube background on the home page (GTA V official trailer). */
export const HOME_BG_VIDEO_ID = "QkkoHAzjnUs";

/** Looping site soundtrack (YouTube). */
export const SITE_MUSIC_ID = "vSzaPyaV6l4";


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
  bio: "الكنج — صاحب الكلمة الأخيرة وهيبة شوارع لوس سانتوس.",
  image: "/members/anas.jpg",
};

export const BOSS = {
  name: "Anas",
  role: "BOSS",
  tag: "#001",
  bio: "بوس العصابة، يدير الشغل اليومي ويوزع الأوامر في الميدان.",
  image: "/members/ghost.jpg",
};

export const COBOSS = {
  name: "Pablo",
  role: "CO-BOSS",
  tag: "#002",
  bio: "اليد اليمنى للبوس، مسؤول العمليات والتنظيم.",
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
  { title: "أكبر عملية سطو على البنك المركزي", time: "12:40", id: "Ks-_Mh1QhMc" },
  { title: "مطاردة الشرطة في وسط لوس سانتوس", time: "08:15", id: "QkkoHAzjnUs" },
  { title: "اجتماع العصابة السري", time: "05:02", id: "hvL1339luv0" },
  { title: "حرب الأحياء — الجزء الأول", time: "15:30", id: "d9MyW72ELq0" },
];

export const RULES = [
  {
    id: "respect",
    t: "احترام الكنج والعيلة",
    d: "كلمة عبسي والقيادة فوق الكل. ممنوع الاستهزاء أو رفع الصوت أو خلق فتنة بين الأعضاء. الاحترام أساس البقاء في S2S.",
    section: "العيلة",
    image: "/rules/respect.jpg",
  },
  {
    id: "loyalty",
    t: "الولاء للعيلة فقط",
    d: "ما في انتماء ثاني وأنت داخل S2S. ممنوع التعاون مع عصابات ثانية ضدنا، وممنوع بيع العيلة بأي شكل.",
    section: "العيلة",
    image: "/rules/secret.jpg",
  },
  {
    id: "server",
    t: "قوانين Justice أولاً",
    d: "سيرفر Justice فوق كل شيء. أي مخالفة لقوانين السيرفر تُحاسب عليها العصابة كمان، وقد توصل للطرد الفوري.",
    section: "السيرفر",
    image: "/rules/server.jpg",
  },
  {
    id: "secret",
    t: "السرية شغل مقدس",
    d: "أماكن التخزين، الخطط، الأسماء الحقيقية، ورومات الديسكورد الداخلية… كلها سر. التسريب = خيانة.",
    section: "العيلة",
    image: "/rules/attend.jpg",
  },
  {
    id: "rdm",
    t: "ممنوع العشوائية",
    d: "لا RDM ولا VDM. أي إطلاق نار أو دهس لازم يكون له سبب رول بلاي واضح ومبرّر داخل القصة.",
    section: "اللعب",
    image: "/rules/rdm.jpg",
  },
  {
    id: "meta",
    t: "الرول بلاي النظيف",
    d: "ممنوع Meta Gaming وPower Gaming. لا تستخدم معلومات من الديسكورد أو برا اللعبة داخل السيناريو، ولا تفرض أفعالك على غيرك.",
    section: "اللعب",
    image: "/rules/meta.jpg",
  },
  {
    id: "uniform",
    t: "الأبيض هويتنا",
    d: "في الاجتماعات والعمليات الكبيرة الزي الأبيض أو لبس العصابة الرسمي إجباري. المظهر جزء من هيبة S2S.",
    section: "الهوية",
    image: "/rules/uniform.jpg",
  },
  {
    id: "ops",
    t: "الانضباط بالعمليات",
    d: "في العمليات تسمع أوامر القائد الميداني بدون نقاش فوضوي. التأخير، التخريب، أو الخروج عن الخطة ينحسب عليك.",
    section: "اللعب",
    image: "/rules/respect.jpg",
  },
];

export const RULE_SECTIONS = ["العيلة", "السيرفر", "اللعب", "الهوية"] as const;

export const APPLY_STEPS = [
  { t: "ادخل الديسكورد", d: "انضم لسيرفر الديسكورد الرسمي لعصابة S2S." },
  { t: "روح لروم التقديم", d: "افتح روم #التقديم واقرأ الشروط كاملة." },
  { t: "عبّي النموذج", d: "اكتب اسمك بالسيرفر، عمرك، خبرتك بالرول بلاي، وليش بدك تنضم." },
  { t: "المقابلة", d: "إذا انقبل طلبك بتنعمل معك مقابلة صوتية مع البوس أو الكو بوس." },
];
