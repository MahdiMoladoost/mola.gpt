# MolaGPT | مولا جی‌پی‌تی

Persian RTL subscription storefront for molagpt.ir.

## Product scope
- One proposed 30-day service plan, 200,000 toman (2,000,000 IRR).
- Customers use their own independent ChatGPT accounts.
- No shared account credentials, cookies, session distribution, or bypasses.
- Checkout, real SMS and paid fulfillment stay disabled until a lawful, economically viable service and providers are verified.
- No claim that this price purchases an official ChatGPT Plus subscription.

## Development
Next.js + TypeScript; PostgreSQL, SMS OTP, ticketing and browser extension planned.

Independent service; not affiliated with OpenAI.

## استاندارد دائمی مالک — منوی کشویی سفارشی (2026-12-14)
<!-- OWNER-CUSTOM-SELECT-STANDARD-2026-12-14 -->
- در تمامی صفحات عمومی، فرم‌ها و پنل‌های فعلی و آینده پروژه، برای انتخاب گزینه از **Custom Select Dropdown** (منوی کشویی سفارشی و هماهنگ با سیستم طراحی) استفاده شود؛ ظاهر خام و پیش‌فرض منوی بازشونده مرورگر برای رابط نهایی پذیرفته نیست.
- از کامپوننت/سیستم طراحی مشترک و قابل استفاده مجدد استفاده شود؛ اصلاح اصولی در سورس، نه وصله‌های پراکنده CSS/JS یا MutationObserver و نه استفاده روتین از !important.
- ظاهر شامل گوشه گرد، فاصله مناسب، فلش باز/بسته، حالت انتخاب‌شده مشخص، hover/focus/disabled، محدودیت ارتفاع و اسکرول، فونت پروژه، RTL و ارقام فارسی در رابط فارسی، واکنش‌گرایی و حالت روشن/تاریک (در صورت وجود) باشد.
- فهرست طولانی نیازمند Searchable Select / Combobox است؛ در صورت نیاز واقعی به چند گزینه از Multi Select و در صورت نیاز به دسته‌بندی از Grouped Select استفاده شود.
- دسترس‌پذیری، برچسب، صفحه‌کلید، Escape، فوکوس، انتخاب لمسی، اعتبارسنجی فرم، مقادیر و رویدادهای موجود حفظ شود. راهکار CSS استاندارد با تشخیص پشتیبانی مجاز است، مشروط به اینکه برای مرورگرهای هدفِ فاقد پشتیبانی نیز راهکار سازگار و طراحی حرفه‌ای در نظر گرفته شود؛ fallback بومی فقط برای ضرورت دسترس‌پذیری/سازگاری، نه طراحی نهایی پیش‌فرض.
- هنگام توسعه هر صفحه و بازبینی UI، selectهای خام موجود شناسایی و به‌تدریج به استاندارد مشترک منتقل شوند؛ تست رگرسیون و بررسی بصری دسکتاپ/تبلت/موبایل الزامی است. این قانون به معنی مجوز انتشار، تغییر داده یا تکمیل خودکار پیاده‌سازی نیست و گیت‌های اختصاصی پروژه حفظ می‌شوند.
