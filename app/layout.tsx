import type {Metadata} from "next";import Link from "next/link";import "./globals.css";import "./storefront.css";import {StoreIcon} from "./store-icon";import {StoreBrandMark} from "./store-brand-mark";
export const metadata:Metadata={title:"مولا جی‌پی‌تی | MolaGPT",description:"پیش‌نمایش فروشگاه خدمات هوش مصنوعی مولا جی‌پی‌تی",robots:{index:false,follow:false},icons:{icon:"/art/mola-mark.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="fa" dir="rtl"><body><header className="store-header">
  <div className="store-nav shell">
    <svg className="header-neon-track" aria-hidden="true" focusable="false">
      <rect className="neon-runner neon-aura" pathLength={1000}/>
      <rect className="neon-runner neon-trail" pathLength={1000}/>
      <rect className="neon-runner neon-body" pathLength={1000}/>
      <rect className="neon-runner neon-core" pathLength={1000}/>
    </svg>
    <Link className="store-brand" href="/" aria-label="صفحه اصلی مولا جی‌پی‌تی"><StoreBrandMark/><span>مولا جی‌پی‌تی<small>MolaGPT</small></span></Link>
    <nav aria-label="منوی اصلی">
      <Link href="/#products">محصولات</Link>
      <Link href="/#extension">پلاگین مولا جی‌پی‌تی</Link>
      <Link href="/#guides">بلاگ</Link>
      <Link href="/support">تماس با ما</Link>
      <Link href="/#faq">سوالات متداول</Link>
    </nav>
    <div className="header-actions">
      <Link className="store-btn channel-link" href="/channels"><StoreIcon name="globe"/>کانال‌های ما</Link>
      
      <Link className="store-btn gradient" href="/login"><StoreIcon name="user"/>ورود و ثبت‌نام</Link>
    </div>
  </div>
</header><main>{children}</main><footer className="store-footer"><div className="shell footer-grid"><div><Link className="store-brand" href="/"><StoreBrandMark/><span>مولا جی‌پی‌تی<small>MOLAGPT</small></span></Link><p>پلتفرم مستقل خدمات هوش مصنوعی با تمرکز بر تجربه کاربری ساده، حساب مستقل و پشتیبانی فارسی.</p></div><div><h3>دسترسی سریع</h3><Link href="/#products">محصولات</Link><Link href="/#extension">افزونه مرورگر</Link><Link href="/#guides">آموزش‌ها</Link></div><div><h3>خدمات مشتریان</h3><Link href="/dashboard">پنل مشتری</Link><Link href="/support">پشتیبانی</Link><Link href="/#faq">سوالات متداول</Link></div><div><h3>مولا جی‌پی‌تی</h3><Link href="/privacy">حریم خصوصی</Link><Link href="/#plan">شرایط طرح پیشنهادی</Link><span>molagpt.ir</span></div></div><div className="footer-bottom"><div className="shell">© ۱۴۰۵ مولا جی‌پی‌تی · نسخه پیش‌نمایش <span>سرویس مستقل؛ وابسته به OpenAI یا سایر ارائه‌دهندگان نیست.</span></div></div></footer></body></html>}