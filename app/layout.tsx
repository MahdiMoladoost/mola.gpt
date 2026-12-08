import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "مولا جی‌پی‌تی | MolaGPT", description: "پلتفرم مستقل خدمات هوش مصنوعی؛ نسخه پیش‌نمایش", robots: { index: false, follow: false } };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
return <html lang="fa" dir="rtl"><body><header className="header"><div className="nav wrap"><Link className="brand" href="/"><span className="logo" aria-hidden="true">M<span>✦</span></span><span>مولا جی‌پی‌تی<small>MOLAGPT</small></span></Link><nav aria-label="منوی اصلی"><Link href="/#plan">اشتراک</Link><Link href="/#faq">سوالات متداول</Link><Link href="/support">پشتیبانی</Link></nav><Link className="button outline" href="/login">ورود / ثبت‌نام</Link></div></header><main>{children}</main><footer className="wrap footer"><strong>مولا جی‌پی‌تی</strong><span>سرویس مستقل؛ وابسته به OpenAI نیست.</span><Link href="/privacy">حریم خصوصی</Link><span>نسخه پیش‌نمایش · ۱۴۰۵</span></footer></body></html>;
}
