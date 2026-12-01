export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <title>الصفحة ما تحملت</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 Cairo, system-ui, sans-serif; background: #0a0a0a; color: #f5f5f5; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #a3a3a3; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #f5f5f5; color: #0a0a0a; }
      .secondary { background: transparent; color: #f5f5f5; border-color: #404040; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>الصفحة ما تحملت</h1>
      <p>صار خطأ من طرفنا. جرّب تحديث الصفحة أو ارجع للرئيسية.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">حاول مرة ثانية</button>
        <a class="secondary" href="/">الرجوع للرئيسية</a>
      </div>
    </div>
  </body>
</html>`;
}
