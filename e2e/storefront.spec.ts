import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
test("home renders local artwork, all products and no horizontal overflow", async ({page},info)=>{
  const errors:string[]=[];
  page.on("pageerror", e=>errors.push(e.message));
  const response=await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator("html")).toHaveAttribute("dir","rtl");
  await expect(page.locator(".product-card")).toHaveCount(8);
  await expect(page.locator(".product-card.future")).toHaveCount(7);
  for(const image of await page.locator(".product-art img, .showcase-art img").all()){
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate(el=> (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth>0)).toBe(true);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual((await page.viewportSize())!.width+1);
  expect(errors).toEqual([]);
  await page.evaluate(()=>window.scrollTo(0,0));
  await mkdir("artifacts/browser",{recursive:true});
  await page.screenshot({path:"artifacts/browser/"+info.project.name+"-homepage.png",fullPage:true,animations:"disabled"});
});
test("future products cannot be opened and payment remains disabled",async({page})=>{
  await page.goto("/");
  await expect(page.locator(".product-card.future a")).toHaveCount(0);
  for(const button of await page.locator(".product-card.future button").all())await expect(button).toBeDisabled();
  await expect(page.getByRole("button",{name:"خرید هنوز فعال نیست"})).toBeDisabled();
  await expect(page.locator(".product-card.current")).toContainText("۲۰۰٬۰۰۰");
  await page.locator(".product-card.current a").click();
  await expect(page).toHaveURL(/#plan$/);
});
test("catalog supports English, Persian and empty results",async({page})=>{
  await page.goto("/");
  const search=page.getByRole("searchbox");
  await search.fill("Claude");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card h3")).toHaveText("Claude");
  await search.fill("چت‌جی‌پی‌تی");
  await expect(page.locator(".product-card h3")).toHaveText("ChatGPT");
  await search.fill("zznotfound");
  await expect(page.locator(".empty-products")).toBeVisible();
  await search.fill("");
  await page.locator(".filter-tabs").getByRole("button",{name:"به‌زودی",exact:true}).click();
  await expect(page.locator(".product-card")).toHaveCount(7);
  await page.getByRole("button",{name:"طرح فعلی",exact:true}).click();
  await expect(page.locator(".product-card")).toHaveCount(1);
});
test("carousel and FAQ controls work",async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"اسلاید ۲",exact:true}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("یک طرح ساده");
  await page.getByRole("button",{name:"اسلاید ۳",exact:true}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("دسترسی آسان");
  await page.locator("#faq summary").first().click();
  await expect(page.locator("#faq details").first()).toHaveAttribute("open","");
});
test("public routes and health endpoint work without enabling real services",async({page,request})=>{
  for(const path of ["/login","/dashboard","/support","/privacy","/channels"]){
    const r=await page.goto(path);
    expect(r?.ok()).toBeTruthy();
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual((await page.viewportSize())!.width+1);
  }
  const health=await request.get("/api/health");
  expect(health.ok()).toBeTruthy();
  expect(await health.json()).toMatchObject({status:"ok",mode:"preview",checkoutEnabled:false,smsEnabled:false});
});

test("refined header and hero stay accessible and responsive", async ({ page }) => {
  await page.goto("/");
  const header = page.locator(".store-header");
  const hero = page.locator(".showcase");
  await expect(page.getByRole("searchbox", { name: "جستجوی محصولات" })).toBeVisible();
  await expect(header.getByRole("link", { name: "ورود و ثبت‌نام" })).toHaveAttribute("href", "/login");
  await expect(hero.getByRole("link", { name: "مشاهده محصولات" })).toHaveAttribute("href", "#products");
  await hero.getByRole("button", { name: "اسلاید بعدی" }).click();
  await expect(hero.getByRole("heading", { level: 1 })).toContainText("یک طرح ساده");
  await hero.getByRole("button", { name: "اسلاید قبلی" }).click();
  await expect(hero.getByRole("button", { name: "اسلاید ۱", exact: true })).toHaveAttribute("aria-pressed", "true");
  for (const selector of [".store-header .store-nav", ".showcase", ".showcase-art", ".hero-controls"]) {
    const bounds = await page.locator(selector).boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(-1);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  }
  await expect(hero.locator(".hero-note")).toContainText("حساب مستقل");
});

test("cinematic asset uses full-bleed desktop placement when installed", async ({page,request})=>{
  const available=(await request.get("/art/raster/hero-cinematic-v2.webp")).ok();
  await page.goto("/");
  const hero=page.locator(".showcase");
  await expect(hero).toHaveAttribute("data-artwork",available?"cinematic":"fallback");
  if(available && page.viewportSize()!.width>760){
    const bounds=await hero.boundingBox();
    const art=await hero.locator(".showcase-art").boundingBox();
    expect(bounds).not.toBeNull();expect(art).not.toBeNull();
    expect(Math.abs(bounds!.width-art!.width)).toBeLessThan(2);
    expect(Math.abs(bounds!.x-art!.x)).toBeLessThan(2);
  }
  const box=await hero.boundingBox(), arrow=await hero.locator(".slide-arrow.prev").boundingBox();
  expect(box).not.toBeNull();expect(arrow).not.toBeNull();
  expect(box!.x+box!.width-arrow!.x-arrow!.width).toBeLessThan(45);
});

test("header and cinematic copy do not collide at wide viewports", async ({page})=>{
  await page.goto("/");
  const logo=await page.locator(".store-header .store-brand").boundingBox();
  const nav=await page.locator(".store-header nav").boundingBox();
  const actions=await page.locator(".store-header .header-actions").boundingBox();
  expect(logo).not.toBeNull();expect(nav).not.toBeNull();expect(actions).not.toBeNull();
  if(page.viewportSize()!.width>900){
    expect(logo!.x).toBeGreaterThanOrEqual(nav!.x+nav!.width-1);
    expect(nav!.x).toBeGreaterThanOrEqual(actions!.x+actions!.width-1);
  }
  const heading=await page.locator(".showcase h1").boundingBox();
  const arrow=await page.locator(".showcase .slide-arrow.prev").boundingBox();
  expect(heading).not.toBeNull();expect(arrow).not.toBeNull();
  if(page.viewportSize()!.width>760)expect(heading!.x+heading!.width).toBeLessThanOrEqual(arrow!.x+1);
});

test("wide desktop hero keeps navigation compact and copy clear", async ({page})=>{
  await page.setViewportSize({width:1920,height:800});
  await page.goto("/");
  const nav=page.locator(".store-header nav");
  const links=await nav.locator("a").all();
  const boxes=await Promise.all(links.map(link=>link.boundingBox()));
  expect(boxes.every(Boolean)).toBe(true);
  const span=Math.max(...boxes.map(b=>b!.x+b!.width))-Math.min(...boxes.map(b=>b!.x));
  expect(span).toBeLessThan(570);
  const hero=page.locator(".showcase");
  const copy=await hero.locator(".hero-copy").boundingBox();
  const arrow=await hero.locator(".slide-arrow.prev").boundingBox();
  expect(copy).not.toBeNull();expect(arrow).not.toBeNull();
  expect(copy!.x+copy!.width).toBeLessThanOrEqual(arrow!.x);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(1921);
});

test("first viewport contains header and hero only; plan is below the fold", async ({page,request})=>{
  const available=(await request.get("/art/raster/hero-cinematic-v2.webp")).ok();
  await page.goto("/");
  const hero=page.locator(".showcase");
  await expect(hero).toHaveAttribute("data-artwork",available?"cinematic":"fallback");
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  const result=await page.evaluate(()=>{
    const hero=document.querySelector(".showcase")!.getBoundingClientRect();
    const plan=document.querySelector("#plan")!.getBoundingClientRect();
    return {heroBottom:hero.bottom,planTop:plan.top,viewport:window.innerHeight};
  });
  expect(result.heroBottom).toBeGreaterThanOrEqual(result.viewport-1);
  expect(result.planTop).toBeGreaterThanOrEqual(result.viewport-1);
  await page.locator("#plan").scrollIntoViewIfNeeded();
  await expect(page.locator("#plan")).toBeInViewport();
});

test("cinematic image itself covers the complete hero on every viewport",async({page})=>{
  // Exercise the real asset layout even in CI checkouts without local raster assets.
  await page.route("**/art/raster/hero-cinematic-v2.webp",route=>route.fulfill({
    status:200,contentType:"image/png",
    body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=","base64")
  }));
  await page.goto("/");
  const hero=page.locator(".showcase");
  await expect(hero).toHaveAttribute("data-artwork","cinematic");
  const actual=await hero.locator(".cinematic-art").evaluate(img=>{
    const rect=img.getBoundingClientRect();
    const hero=img.closest(".showcase")!.getBoundingClientRect();
    const css=getComputedStyle(img);
    return {dx:Math.abs(rect.x-hero.x),dy:Math.abs(rect.y-hero.y),dw:Math.abs(rect.width-hero.width),dh:Math.abs(rect.height-hero.height),fit:css.objectFit,mask:css.maskImage};
  });
  expect(actual.dx).toBeLessThan(2);expect(actual.dy).toBeLessThan(2);
  expect(actual.dw).toBeLessThan(2);expect(actual.dh).toBeLessThan(2);
  expect(actual.fit).toBe("cover");expect(actual.mask).toBe("none");
});

test("requested header links and animated perimeter are present",async({page})=>{
  await page.goto("/");
  const nav=page.getByRole("navigation",{name:"منوی اصلی"});
  const expected=[["محصولات","/#products"],["پلاگین مولا جی‌پی‌تی","/#extension"],["بلاگ","/#guides"],["تماس با ما","/support"],["سوالات متداول","/#faq"]];
  await expect(nav.getByRole("link")).toHaveCount(expected.length);
  for(const [name,href] of expected)await expect(nav.getByRole("link",{name,exact:true})).toHaveAttribute("href",href);
  const header=page.locator(".store-header");
  await expect(header.getByRole("link",{name:"کانال‌های ما"})).toHaveAttribute("href","/channels");
  const frame=header.locator(".store-nav");
  const track=frame.locator(".header-neon-track");
  const runner=track.locator(".neon-core");
  await expect(track).toHaveAttribute("aria-hidden","true");
  await expect(runner).toHaveAttribute("pathLength","1000");
  expect(await runner.evaluate(el=>getComputedStyle(el).animationName)).toBe("mola-neon-orbit");
  expect(await runner.evaluate(el=>getComputedStyle(el).animationDuration)).toBe("8s");
  expect(await runner.evaluate(el=>parseFloat(getComputedStyle(el).strokeWidth))).toBe(1);
  const trail=track.locator(".neon-trail");
  expect(await trail.evaluate(el=>parseFloat(getComputedStyle(el).strokeWidth))).toBe(1);
  expect(await trail.evaluate(el=>parseFloat(getComputedStyle(el).strokeDasharray))).toBe(20);
  expect(await trail.evaluate(el=>parseFloat(getComputedStyle(el).strokeOpacity))).toBeCloseTo(0.48);
  expect(await runner.evaluate(el=>getComputedStyle(el).animationTimingFunction)).toBe("linear");

  const initialOffset=await runner.evaluate(el=>getComputedStyle(el).strokeDashoffset);
  await expect.poll(()=>runner.evaluate(el=>getComputedStyle(el).strokeDashoffset)).not.toBe(initialOffset);
  expect(await track.evaluate(el=>getComputedStyle(el).pointerEvents)).toBe("none");
  const geometry=await runner.evaluate(el=>{const r=(el as SVGRectElement).getBBox();const frame=el.closest(".store-nav")!.getBoundingClientRect();return {width:r.width,height:r.height,frameWidth:frame.width,frameHeight:frame.height};});
  expect(Math.abs(geometry.width-geometry.frameWidth)).toBeLessThan(5);
  expect(Math.abs(geometry.height-geometry.frameHeight)).toBeLessThan(5);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(track).toBeHidden();
  expect(await runner.evaluate(el=>getComputedStyle(el).animationName)).toBe("none");
  await header.getByRole("link",{name:"کانال‌های ما"}).click();
  await expect(page.getByRole("heading",{level:1,name:"کانال‌های ما"})).toBeVisible();
});

test("midnight emerald purchase section preserves preview-only checkout and fits viewport",async({page})=>{
  await page.goto("/");
  const zone=page.locator(".plan-zone");
  const plan=zone.locator("#plan");
  await expect(plan.getByRole("heading",{name:"خرید سریع هوش مصنوعی"})).toBeVisible();
  await expect(plan.locator(".quick-fields > div")).toHaveCount(4);
  await expect(plan.locator("#quick-tier")).toBeDisabled();
  await plan.locator(".product-trigger").click();
  await expect(plan.locator(".quick-option")).toHaveCount(8);
  await expect(plan.locator(".quick-option:disabled")).toHaveCount(7);
  await plan.locator(".quick-option").filter({hasText:"ChatGPT"}).click();
  await expect(plan.locator("#quick-tier option:disabled")).toHaveCount(0);
  await plan.locator("#quick-tier").selectOption("plus");
  await expect(plan.locator("#quick-account option:disabled")).toHaveCount(0);
  await plan.locator("#quick-account").selectOption("independent");
  await expect(plan.locator("#quick-duration option:disabled")).toHaveCount(0);
  await expect(plan.locator("#quick-duration option[value='60']")).toHaveCount(1);
  await plan.locator("#quick-duration").selectOption("30");
  await expect(plan.locator(".price")).toContainText("۲۰۰٬۰۰۰");
  await expect(plan.getByRole("button",{name:"خرید هنوز فعال نیست"})).toBeDisabled();
  await expect(plan.locator(".plan-disclaimer")).toContainText("تأیید نشده");
  await expect(zone.locator(".benefit-strip")).toHaveCount(0);
  await expect(zone.locator(".credit-preview")).toHaveCount(0);
  await plan.locator("#quick-account").selectOption("shared");
  await plan.locator("#quick-duration").selectOption("90");
  await expect(plan.locator(".quick-bottom")).toContainText("قیمت این ترکیب هنوز تعیین نشده است.");
  await expect(plan.locator(".price")).toHaveCount(0);
  const bounds=await zone.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(-1);
  expect(bounds!.x+bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width+1);
  expect(await zone.evaluate(el=>getComputedStyle(el).backgroundImage)).toContain("gradient");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width+1);
});

test("exchange widget shows sourced toman quote and timestamp",async({page})=>{
  await page.route("**/api/exchange-rate",route=>route.fulfill({json:{priceToman:289500,asOf:"2026-12-08T16:29:57.000Z",stale:false,source:"Iran Market Data / TGJU"}}));
  await page.goto("/");
  const rate=page.locator(".exchange-preview");
  await expect(rate.locator(".exchange-value")).toContainText("۲۸۹٬۵۰۰");
  await expect(rate.getByRole("link",{name:"منبع نرخ"})).toHaveAttribute("href","https://iran-market.github.io/");
});
