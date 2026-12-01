# S2S Crew Hub

الموقع الرسمي لعصابة **S2S** على سيرفر **Justice FiveM**.

واجهة عربية RTL (أبيض على أسود) مع صفحة رئيسية بدون سكرول، مشهد 3D، صفحات الأعضاء والفيديوهات والستريمرز والقوانين والتقديم عبر Discord.

## Development

تحتاج Node.js و [Bun](https://bun.sh) (أو npm).

```sh
bun install
bun run dev
```

أوامر أخرى:

```sh
bun run build
bun run preview
bun run test
bun run lint
```

## Content

عدّل أسماء الأعضاء والروابط والقوانين من ملف واحد:

`src/lib/gang-data.ts`
