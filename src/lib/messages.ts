export type Lang = "ar" | "en";

const ar = {
  nav_home: "الرئيسية",
  nav_members: "الأعضاء",
  nav_gallery: "المعرض",
  nav_videos: "الفيديوهات",
  nav_streamers: "الستريمرز",
  nav_rules: "القوانين",
  nav_apply: "التقديم",
  nav_menu: "القائمة",
  lang_switch: "English",
  lang_switch_short: "EN",

  home_tagline: "الشارع إلنا… والأبيض هويتنا",
  home_join: "الانضمام",
  home_members: "الأعضاء",
  home_server: "السيرفر",

  loader_text: "جاري تحميل عالم العصابة...",

  members_title: "الأعضاء",
  members_sub: "الهرم واضح: البوس، الكو بوس، الليدر، بعدين العيلة",
  members_bosses: "البوس",
  members_cobosses: "الكو بوس",
  members_leaders: "الليدر",
  members_section: "الأعضاء",

  gallery_title: "المعرض",
  gallery_sub: "لقطات من العيلة وشوارع لوس سانتوس",
  gallery_open: "فتح الصورة",
  gallery_close: "إغلاق",
  gallery_prev: "السابق",
  gallery_next: "التالي",

  videos_title: "الفيديوهات",
  videos_sub: "أقوى اللقطات والعمليات من شوارع لوس سانتوس",
  videos_play: "تشغيل",

  streamers_title: "الستريمرز",
  streamers_sub: "الحالة تتحدث تلقائيًا — LIVE أو OFFLINE",
  streamers_offline: "مو على البث الحين",
  streamers_open_live: "فتح البث",
  streamers_open_channel: "فتح القناة",

  rules_title: "القوانين",
  rules_sub: "اللي بيكسر القانون… بيطلع من العيلة",
  rules_intro:
    "نرجو منك قراءة جميع القوانين الخاصة بالسيرفر والالتزام بها.",
  rules_sections: "القوانين",
  rules_note:
    "ملاحظة: قوانين القذف والشتم والنشر تشمل الخاص.",

  apply_title: "التقديم",
  apply_sub: "بدك تصير من العيلة؟ التقديم كله عبر الديسكورد",
  apply_click: "اضغط للانضمام وفتح التقديم",
  apply_cta: "قدّم الآن على الديسكورد",
  apply_discord_aria: "انضم لديسكورد S2S",

  music_unmute: "تشغيل الصوت",
  music_mute: "كتم الصوت",
  music_vol_down: "تخفيض الصوت",
  music_vol_up: "رفع الصوت",
  music_volume: "مستوى الصوت",

  not_found_title: "الصفحة غير موجودة",
  not_found_desc: "الرابط غلط أو الصفحة انمسحت.",
  not_found_home: "الرجوع للرئيسية",
  error_title: "الصفحة ما تحملت",
  error_desc: "صار خطأ من طرفنا. جرّب تحديث الصفحة أو ارجع للرئيسية.",
  error_retry: "حاول مرة ثانية",

  transition_to: "انتقلت إلى",
} as const;

const en: { [K in keyof typeof ar]: string } = {
  nav_home: "Home",
  nav_members: "Members",
  nav_gallery: "Gallery",
  nav_videos: "Videos",
  nav_streamers: "Streamers",
  nav_rules: "Rules",
  nav_apply: "Apply",
  nav_menu: "Menu",
  lang_switch: "العربية",
  lang_switch_short: "ع",

  home_tagline: "The street is ours… and white is our identity",
  home_join: "Join",
  home_members: "Members",
  home_server: "Server",

  loader_text: "Loading the gang world...",

  members_title: "Members",
  members_sub: "Clear pyramid: Bosses, Co-Bosses, Leaders, then the family",
  members_bosses: "Bosses",
  members_cobosses: "Co-Bosses",
  members_leaders: "Leaders",
  members_section: "Members",

  gallery_title: "Gallery",
  gallery_sub: "Stills from the family and the streets of Los Santos",
  gallery_open: "Open image",
  gallery_close: "Close",
  gallery_prev: "Previous",
  gallery_next: "Next",

  videos_title: "Videos",
  videos_sub: "Best clips and ops from the streets of Los Santos",
  videos_play: "Play",

  streamers_title: "Streamers",
  streamers_sub: "Status updates automatically — LIVE or OFFLINE",
  streamers_offline: "Not live right now",
  streamers_open_live: "Open stream",
  streamers_open_channel: "Open channel",

  rules_title: "Rules",
  rules_sub: "Break the code… leave the family",
  rules_intro: "Please read through these, and ensure that you abide by them at all times.",
  rules_sections: "Rules",
  rules_note: "Note: swearing/ads rules include private chat.",

  apply_title: "Apply",
  apply_sub: "Want in the family? Applications are only through Discord",
  apply_click: "Click to join and open applications",
  apply_cta: "Apply on Discord now",
  apply_discord_aria: "Join S2S Discord",

  music_unmute: "Unmute",
  music_mute: "Mute",
  music_vol_down: "Lower volume",
  music_vol_up: "Raise volume",
  music_volume: "Volume",

  not_found_title: "Page not found",
  not_found_desc: "Wrong link or the page was removed.",
  not_found_home: "Back to home",
  error_title: "Page failed to load",
  error_desc: "Something went wrong on our side. Try refreshing or go home.",
  error_retry: "Try again",

  transition_to: "Moving to",
};

export const messages = { ar, en } as const;
export type MessageKey = keyof typeof ar;

export const NAV_I18N = [
  { to: "/", key: "nav_home" as const },
  { to: "/members", key: "nav_members" as const },
  { to: "/gallery", key: "nav_gallery" as const },
  { to: "/videos", key: "nav_videos" as const },
  { to: "/streamers", key: "nav_streamers" as const },
  { to: "/rules", key: "nav_rules" as const },
  { to: "/apply", key: "nav_apply" as const },
] as const;
