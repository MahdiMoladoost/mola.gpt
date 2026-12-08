import type {Metadata} from "next";import Link from "next/link";import "./globals.css";import "./storefront.css";import {StoreIcon} from "./store-icon";
export const metadata:Metadata={title:"مولا جی‌پی‌تی | MolaGPT",description:"پیش‌نمایش فروشگاه خدمات هوش مصنوعی مولا جی‌پی‌تی",robots:{index:false,follow:false},icons:{icon:"/art/brand.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="fa" dir="rtl"><body><header className="store-header">
  <div className="store-nav shell">
    <Link className="store-brand" href="/" aria-label="صفحه اصلی مولا جی‌پی‌تی"><img src="/art/mola-mark.svg" alt="" width="44" height="44"/><span>مولا جی‌پی‌تی<small>MOLAGPT</small></span></Link>
    <nav aria-label="منوی اصلی">
      <Link href="/#products"><StoreIcon name="grid"/>محصولات</Link>
      <Link href="/#extension"><StoreIcon name="extension"/>افزونه مرورگر</Link>
      <Link href="/#guides"><StoreIcon name="book"/>آموزش‌ها</Link>
      <Link href="/support"><StoreIcon name="support"/>پشتیبانی</Link>
    </nav>
    <div className="header-actions">
      <Link className="search-link" href="/#catalog-search" aria-label="جستجوی محصولات"><StoreIcon name="search"/><span>جستجوی محصولات</span></Link>
      <Link href="/dashboard" className="subtle-link" aria-label="پنل مشتری"><StoreIcon name="user"/><span>پنل مشتری</span></Link>
      <Link className="store-btn gradient" href="/login"><StoreIcon name="login"/>ورود / ثبت‌نام</Link>
    </div>
  </div>
</header><main>{children}</main><footer className="store-footer"><div className="shell footer-grid"><div><Link className="store-brand" href="/"><img src="/art/brand.svg" width="44" height="44" alt=""/><span>مولا جی‌پی‌تی<small>MOLAGPT</small></span></Link><p>پلتفرم مستقل خدمات هوش مصنوعی با تمرکز بر تجربه کاربری ساده، حساب مستقل و پشتیبانی فارسی.</p></div><div><h3>دسترسی سریع</h3><Link href="/#products">محصولات</Link><Link href="/#extension">افزونه مرورگر</Link><Link href="/#guides">آموزش‌ها</Link></div><div><h3>خدمات مشتریان</h3><Link href="/dashboard">پنل مشتری</Link><Link href="/support">پشتیبانی</Link><Link href="/#faq">سوالات متداول</Link></div><div><h3>مولا جی‌پی‌تی</h3><Link href="/privacy">حریم خصوصی</Link><Link href="/#plan">شرایط طرح پیشنهادی</Link><span>molagpt.ir</span></div></div><div className="footer-bottom"><div className="shell">© ۱۴۰۵ مولا جی‌پی‌تی · نسخه پیش‌نمایش <span>سرویس مستقل؛ وابسته به OpenAI یا سایر ارائه‌دهندگان نیست.</span></div></div></footer></body></html>}