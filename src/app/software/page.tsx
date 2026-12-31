import type {Metadata} from "next";
import Link from "next/link";
import {ExternalLink} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export const metadata:Metadata={
 title:"نرم‌افزارها و پلاگین‌های هتلداری و گردشگری",
 description:"فهرست یکپارچه نرم‌افزارهای هتلداری، ابزارهای هوش مصنوعی و پلاگین‌های گردشگری همراه با لوگو، معرفی کوتاه و وب‌سایت رسمی."
};

const tools=[
{name:"Oracle Hospitality OPERA Cloud",type:"سامانه مدیریت هتل (PMS)",color:"#C74634",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Foracle.com&sz=128",url:"https://www.oracle.com/hospitality/hotel-property-management/",desc:"سامانه‌ای برای ثبت رزرو، مدیریت اتاق‌ها، ورود و خروج مهمان، صورت‌حساب، خانه‌داری و گزارش‌های عملیاتی. برای هتل‌هایی مناسب است که به فرایندهای استاندارد و یکپارچه نیاز دارند.",ai:"از طریق اکوسیستم و اتصال‌های OPERA Cloud می‌توان داده‌های مجاز را به ابزارهای تحلیلی و هوشمند متصل کرد؛ هر قابلیت AI باید جداگانه از نظر محصول، مجوز و اتصال بررسی شود.",learn:["ساختار رزرو، پروفایل مهمان و نوع اتاق را بشناسید.","فرایند ورود، خروج، تغییر رزرو و ثبت هزینه را در محیط آموزشی تمرین کنید.","وضعیت اتاق و کارهای خانه‌داری را با پذیرش هماهنگ کنید.","گزارش روزانه را بخوانید و خطاهای رایج ثبت داده را پیدا کنید."]},
{name:"Mews",type:"PMS ابری و مدیریت تجربه مهمان",color:"#00A88F",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fmews.com&sz=128",url:"https://www.mews.com/en/products/hotel-guest-management-software",desc:"پلتفرم ابری مدیریت مهمان و عملیات هتل با پروفایل یکپارچه، صندوق ورودی مکالمات، پیام‌رسانی و اتوماسیون برخی فرایندها.",ai:"قابلیت‌هایی مانند AI Smart Tips و کمک به پاسخ‌گویی مکالمات در محصولات معرفی‌شده Mews دیده می‌شود؛ دامنه قابلیت‌ها به پلن و تنظیمات بستگی دارد.",learn:["پروفایل مهمان، رزرو و تاریخچه اقامت را بررسی کنید.","صندوق ورودی مکالمات را به درخواست‌های مرتبط با رزرو وصل کنید.","یک قاعده ساده اتوماسیون برای پیام پیش از ورود طراحی کنید.","پاسخ‌های خودکار را از نظر صحت، لحن و ارجاع به نیروی انسانی آزمایش کنید."]},
{name:"Cloudbeds",type:"PMS، توزیع و تجربه مهمان",color:"#1266A8",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fcloudbeds.com&sz=128",url:"https://www.cloudbeds.com/property-management-system/",desc:"سامانه مدیریت هتل با تقویم رزرو، مدیریت کانال‌های فروش، پروفایل مهمان و اتصال به شرکای نرم‌افزاری. برای مدیریت یکپارچه اطلاعات و عملیات کاربرد دارد.",ai:"Cloudbeds قابلیت‌های مرتبط با چت‌بات هوشمند، صندوق ورودی مهمان و تحلیل داده را معرفی می‌کند؛ دسترسی و هزینه هر ماژول باید از فروشنده استعلام شود.",learn:["تقویم رزرو و موجودی اتاق را بخوانید.","تفاوت رزرو مستقیم و رزرو از کانال‌های واسطه را بررسی کنید.","پیام‌های مهمان را در یک مسیر واحد دسته‌بندی کنید.","پاسخ چت‌بات را با پرسش‌های واقعی و سناریوهای حساس آزمایش کنید."]},
{name:"HiJiffy",type:"هوش مصنوعی ارتباط با مهمان",color:"#2754A6",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fhijiffy.com&sz=128",url:"https://www.hijiffy.com/",desc:"پلتفرم ارتباط با مهمان برای پاسخ‌گویی در وب‌سایت، پیام‌رسان‌ها، ایمیل و کانال‌های رزرو آنلاین؛ با امکان ارجاع موارد پیچیده به کارکنان.",ai:"دستیار مکالمه‌ای هتلداری می‌تواند پرسش‌های پرتکرار را پاسخ دهد و در مسیر رزرو و خدمات پیش و حین اقامت کمک کند. درصدهای عملکرد اعلام‌شده توسط فروشنده، ادعای خود شرکت‌اند و باید در پایلوت هتل سنجیده شوند.",learn:["فهرست پرسش‌های پرتکرار مهمان را از مکالمات واقعی استخراج کنید.","پاسخ‌های تأییدشده درباره ساعت ورود، صبحانه، پارکینگ و قوانین را آماده کنید.","قواعد ارجاع درخواست‌های حساس یا نامطمئن به پذیرش را تنظیم کنید.","نرخ پاسخ درست، زمان پاسخ و رضایت مهمان را اندازه بگیرید."]},
{name:"Canary Technologies",type:"تجربه دیجیتال مهمان و عامل‌های هوشمند",color:"#0B7A75",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fcanarytechnologies.com&sz=128",url:"https://www.canarytechnologies.com/products/hospitality-ai",desc:"مجموعه‌ای از ابزارهای دیجیتال هتلداری برای ورود دیجیتال، پیام‌رسانی، تماس، فروش خدمات جانبی و مدیریت تجربه مهمان.",ai:"Canary AI ابزارهایی برای پیام‌رسانی مهمان، پاسخ صوتی و گفت‌وگوی وب معرفی می‌کند. قبل از خرید باید زبان‌های پشتیبانی‌شده، کیفیت فارسی، اتصال به PMS و شرایط قرارداد بررسی شود.",learn:["نقاط تماس مهمان از زمان رزرو تا پس از خروج را ترسیم کنید.","سناریوهای تماس تلفنی و پرسش‌های وب‌سایت را دسته‌بندی کنید.","مرز اختیار عامل هوشمند و موارد نیازمند تأیید انسان را تعیین کنید.","کیفیت پاسخ، ارجاع درست و اثر بر تجربه مهمان را در پایلوت بررسی کنید."]},
{name:"Oracle Hospitality Integration Platform",type:"پلتفرم اتصال و API",color:"#C74634",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Foracle.com&sz=128",url:"https://www.oracle.com/hospitality/integration-platform/",desc:"بستر رسمی برای اتصال نرم‌افزارهای همکار به OPERA Cloud از طریق API، رویدادها و دسترسی کنترل‌شده به داده.",ai:"برای ساخت اتصال میان PMS و ابزارهای هوش مصنوعی یا تحلیل داده کاربرد دارد؛ دسترسی باید با مجوز، حداقل سطح داده و کنترل امنیتی انجام شود.",learn:["API را به زبان ساده بشناسید: راه استاندارد تبادل اطلاعات میان دو نرم‌افزار.","فقط داده‌های ضروری برای یک کاربرد مشخص را انتخاب کنید.","دسترسی آزمایشی و محدود تعریف کنید و رویدادها را ثبت کنید.","اتصال را با داده ساختگی یا ناشناس آزمایش کنید."]},

{name:"SiteMinder",type:"مدیریت کانال‌های فروش و موتور رزرو",color:"#222222",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fsiteminder.com&sz=128",url:"https://www.siteminder.com/",desc:"سامانه اتصال هتل به کانال‌های فروش آنلاین و موتور رزرو مستقیم؛ برای هماهنگ‌کردن نرخ و موجودی اتاق در چند کانال.",ai:"تحلیل عملکرد کانال و الگوی رزرو می‌تواند به تصمیم توزیع کمک کند؛ همگام‌سازی نرخ و موجودی باید در سامانه رسمی کنترل شود.",learn:["کانال فروش، OTA و رزرو مستقیم را از هم تفکیک کنید.","نوع اتاق و طرح نرخ را بین کانال‌ها تطبیق دهید.","تغییر موجودی را با داده آزمایشی تمرین کنید.","خطای همگام‌سازی و رزرو تکراری را بررسی کنید."]},
{name:"Duetto",type:"سامانه مدیریت درآمد (RMS)",color:"#173A63",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fduettocloud.com&sz=128",url:"https://www.duettocloud.com/en-us/",desc:"راهکار مدیریت درآمد برای تحلیل تقاضا، پیش‌بینی و تصمیم‌گیری قیمت‌گذاری در هتل و ریزورت.",ai:"مدل‌های پیش‌بینی و پیشنهاد قیمت می‌توانند تصمیم مدیر درآمد را تقویت کنند؛ خروجی باید با رویدادها، بازار و محدودیت‌های واقعی سنجیده شود.",learn:["مفاهیم اشغال، ADR و RevPAR را یاد بگیرید.","داده تاریخی رزرو و تقویم رویدادها را آماده کنید.","پیش‌بینی را با عملکرد واقعی مقایسه کنید.","تغییر نرخ را با تأیید مدیر درآمد و ثبت نتیجه انجام دهید."]},
{name:"IDeaS",type:"مدیریت درآمد و پیش‌بینی",color:"#315A86",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fideas.com&sz=128",url:"https://ideas.com/",desc:"راهکارهای تحلیل تقاضا، پیش‌بینی و بهینه‌سازی درآمد برای هتل‌ها و مجموعه‌های اقامتی.",ai:"پیش‌بینی تقاضا و توصیه قیمت می‌تواند به برنامه‌ریزی کمک کند؛ کیفیت خروجی وابسته به داده، تنظیمات و نظارت مدیر است.",learn:["ساختار ظرفیت و نرخ را بشناسید.","تاریخ‌های پرتقاضا و کم‌تقاضا را مشخص کنید.","پیش‌بینی را با رزرو واقعی مقایسه کنید.","اثر قیمت بر اشغال و درآمد را اندازه بگیرید."]},
{name:"Revinate",type:"CRM و بازاریابی هتل",color:"#247A82",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Frevinate.com&sz=128",url:"https://www.revinate.com/",desc:"ابزارهای شناخت مهمان، بازاریابی ارتباطی و پیگیری ارتباط پس از اقامت برای هتل‌ها.",ai:"تقسیم‌بندی مهمان و تحلیل رفتار می‌تواند پیام‌های مرتبط‌تری پیشنهاد کند؛ استفاده از داده باید با رضایت و سیاست حریم خصوصی هماهنگ باشد.",learn:["منابع داده مهمان و مجوز استفاده را مشخص کنید.","پروفایل‌های تکراری و داده ناقص را پاک‌سازی کنید.","گروه‌های ساده مهمان تعریف کنید.","نتیجه کمپین و رزرو مجدد را بسنجید."]},
{name:"TrustYou",type:"مدیریت اعتبار و بازخورد مهمان",color:"#278B8A",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Ftrustyou.com&sz=128",url:"https://www.trustyou.com/",desc:"ابزار تحلیل نظرها و بازخورد مهمان برای شناسایی نقاط قوت و ضعف تجربه اقامت.",ai:"تحلیل متن می‌تواند موضوع‌های پرتکرار و احساس کلی را دسته‌بندی کند؛ پاسخ نهایی به مهمان باید انسانی و دقیق باشد.",learn:["منابع نظر مهمان را فهرست کنید.","نظرها را بر اساس تاریخ و بخش خدمت دسته‌بندی کنید.","موضوع‌های نظافت، صبحانه و برخورد کارکنان را جدا کنید.","برای هر مشکل مسئول و شاخص بهبود تعیین کنید."]},
{name:"Oracle MICROS",type:"POS و عملیات رستوران",color:"#C74634",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Foracle.com&sz=128",url:"https://www.oracle.com/hospitality/restaurant-pos-systems/",desc:"راهکارهای فروش و مدیریت عملیات غذا و نوشیدنی، از ثبت سفارش تا گزارش فروش.",ai:"گزارش فروش می‌تواند به پیش‌بینی تقاضا و برنامه‌ریزی مواد اولیه کمک کند؛ برای برآورد بهتر باید رزرو و رویدادها هم دیده شوند.",learn:["منو و دسته‌بندی اقلام را بشناسید.","سفارش آزمایشی و اصلاح سفارش را ثبت کنید.","گزارش فروش شیفت را بخوانید.","فروش روزهای مشابه را مقایسه کنید."]},
{name:"Power BI",type:"هوش تجاری و داشبورد",color:"#E5B900",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fpowerbi.microsoft.com&sz=128",url:"https://learn.microsoft.com/power-bi/",desc:"ابزار تحلیل داده و ساخت داشبورد برای تبدیل فایل‌ها و داده‌های عملیاتی به گزارش مدیریتی.",ai:"می‌توان داده رزرو، درآمد، بازخورد و عملیات را در داشبورد یکپارچه کرد؛ کیفیت و سطح دسترسی داده باید کنترل شود.",learn:["یک فایل تمرینی بدون اطلاعات شخصی بسازید.","داده را پاک‌سازی و ستون‌ها را استاندارد کنید.","اشغال، ADR و RevPAR را محاسبه کنید.","داشبورد را با گزارش منبع تطبیق دهید."]},
{name:"Zapier",type:"اتوماسیون گردش‌کار",color:"#FF4A00",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fzapier.com&sz=128",url:"https://zapier.com/",desc:"اتصال نرم‌افزارها برای انتقال داده و اجرای خودکار کارهای تکراری و کم‌خطر.",ai:"می‌تواند میان فرم درخواست مهمان، ایمیل، CRM و ابزار AI گردش‌کار بسازد؛ اقدامات حساس باید مرحله تأیید داشته باشند.",learn:["یک کار تکراری و کم‌خطر انتخاب کنید.","مبدأ و مقصد داده را مشخص کنید.","گردش‌کار را با داده ساختگی بسازید.","خطا، تکرار و توقف اضطراری را آزمایش کنید."]},
{name:"Make",type:"اتوماسیون بصری",color:"#6D3BEF",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fmake.com&sz=128",url:"https://www.make.com/",desc:"ابزار ساخت گردش‌کارهای چندمرحله‌ای با اتصال برنامه‌ها و شرط‌های منطقی.",ai:"می‌تواند مدل هوش مصنوعی را به فرم‌ها و ابزارهای کاری وصل کند؛ خروجی مدل پیش از اقدام حساس باید بازبینی شود.",learn:["سناریوی کاری را روی کاغذ رسم کنید.","ورودی و خروجی هر مرحله را مشخص کنید.","شرط و مسیر خطا اضافه کنید.","با چند ورودی متفاوت آزمایش کنید."]},
{name:"n8n",type:"اتوماسیون و عامل هوشمند",color:"#EA4B71",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fn8n.io&sz=128",url:"https://n8n.io/",desc:"پلتفرم گردش‌کار قابل توسعه برای اتصال APIها، پایگاه داده و ابزارهای هوش مصنوعی.",ai:"برای ساخت دستیار متصل به پایگاه دانش و فرایندهای داخلی کاربرد دارد؛ امنیت کلیدها و حداقل سطح دسترسی ضروری است.",learn:["مفهوم trigger، node و credential را یاد بگیرید.","یک گردش‌کار ساده دریافت و ارسال پیام بسازید.","API آزمایشی و داده غیرشخصی را متصل کنید.","برای اقدام حساس، تأیید انسانی قرار دهید."]},
{name:"ChatGPT",type:"دستیار هوش مصنوعی",color:"#10A37F",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fchatgpt.com&sz=128",url:"https://chatgpt.com/",desc:"دستیار هوش مصنوعی برای نگارش، تحلیل، تحقیق، ایده‌پردازی و ساخت پیش‌نویس محتوا و فرایند.",ai:"می‌تواند پیش‌نویس پاسخ مهمان، خلاصه گزارش و تحلیل اولیه بسازد؛ اطلاعات محرمانه یا شناسه مهمان را وارد نکنید.",learn:["هدف را به یک کار روشن تبدیل کنید.","زمینه، محدودیت و قالب پاسخ را مشخص کنید.","یک سناریوی هتل را با داده ساختگی تمرین کنید.","پاسخ و اعداد را با منبع واقعی بررسی کنید."]},
{name:"Gemini",type:"دستیار هوش مصنوعی",color:"#4285F4",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fgemini.google.com&sz=128",url:"https://ai.google.dev/gemini-api/docs",desc:"دستیار و خانواده مدل‌های هوش مصنوعی Google برای کار با متن و قابلیت‌های چندرسانه‌ای متناسب با محصول.",ai:"برای تحقیق، تحلیل و تولید پیش‌نویس کاربرد دارد؛ قابلیت اتصال و پردازش داده به نسخه و تنظیمات بستگی دارد.",learn:["محیط و محدودیت‌های نسخه را بشناسید.","پرسش را با زمینه و خروجی مورد انتظار بنویسید.","یک سناریوی گردشگری را تمرین کنید.","منابع و اعداد پاسخ را راستی‌آزمایی کنید."]},
{name:"Claude",type:"دستیار هوش مصنوعی",color:"#C87941",logo:"https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fclaude.ai&sz=128",url:"https://claude.ai/",desc:"دستیار هوش مصنوعی برای تحلیل متن، کار با اسناد و کمک به تدوین و بررسی محتوای طولانی.",ai:"برای خلاصه‌سازی اسناد مجاز و ساخت پیش‌نویس دستورالعمل‌های داخلی مناسب است؛ نسخه و مجوز داده باید کنترل شود.",learn:["یک سند غیرمحرمانه انتخاب کنید.","درخواست خلاصه با ساختار مشخص بنویسید.","نکات نامطمئن را از مدل بخواهید جدا کند.","خروجی را با متن اصلی تطبیق دهید."]},


];

const domesticTools=[
  {
    "name": "آسا سیستم (AAC)",
    "type": "PMS بومی · مدیریت عملیات هتل",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Faacir.com&sz=128",
    "url": "https://aacir.com/",
    "desc": "سامانه بومی برای مدیریت رزرو، پذیرش، وضعیت اتاق، صورتحساب و گزارش‌گیری هتل."
  },
  {
    "name": "مسافر | فن‌آوران اطلاعات سیکاس",
    "type": "PMS بومی · فرانت‌آفیس و عملیات هتل",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fcycass.com&sz=128",
    "url": "https://cycass.com/",
    "desc": "نرم‌افزار مدیریت هتل برای پذیرش، رزرواسیون و فرایندهای فرانت‌آفیس؛ سیکاس محصولات مکملی برای حسابداری، انبار و رستوران نیز معرفی می‌کند."
  },
  {
    "name": "NPZ — مدیریت هتل",
    "type": "PMS بومی · آنلاین و آفلاین",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fnpz.co&sz=128",
    "url": "https://www.npz.co/product.php?slug=Web-Hotel-Manager",
    "desc": "سامانه فارسی مدیریت رزرو، پذیرش، وضعیت اتاق، حساب مهمان، رستوران، انبار و گزارش‌گیری."
  },
  {
    "name": "رومکسا",
    "type": "PMS تحت وب",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Froomexa.ir&sz=128",
    "url": "https://roomexa.ir/",
    "desc": "سامانه رزرو و عملیات هتل برای مدیریت اتاق، پذیرش، خانه‌داری، امور مالی و گزارش‌ها."
  },
  {
    "name": "میدا",
    "type": "رزرو و مدیریت اقامت",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fmida-co.ir&sz=128",
    "url": "https://mida-co.ir/product/17/سیستم-هتل-داری-و-گردشگری",
    "desc": "سامانه تحت وب رزرواسیون و مدیریت رزرو، پرداخت، ورود و خروج و اطلاعات مسافر."
  },
  {
    "name": "نکسورا",
    "type": "سامانه مدیریت و رزرو",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fnexoura.ir&sz=128",
    "url": "https://nexoura.ir/p/سامانه-مدیریت-و-رزرو-هتل",
    "desc": "راهکار مدیریت رزرو آنلاین، ظرفیت اتاق، پذیرش، خدمات، پرداخت و گزارش با پشتیبانی چندزبانه."
  }
];
const plugins=[
  {
    "name": "ALL Accor",
    "type": "وفاداری و خدمات سفر",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fall.accor.com&sz=128",
    "url": "https://all.accor.com/",
    "desc": "برنامه وفاداری و خدمات اکوسیستم Accor برای مسافران و مهمانان هتل."
  },
  {
    "name": "Tripsy",
    "type": "برنامه‌ریزی سفر",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Ftripsy.app&sz=128",
    "url": "https://tripsy.app/",
    "desc": "ابزار سازمان‌دهی برنامه سفر، پرواز، اقامت و برنامه روزانه مسافر."
  },
  {
    "name": "OpenTable",
    "type": "رزرو رستوران",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fopentable.com&sz=128",
    "url": "https://www.opentable.com/",
    "desc": "سامانه رزرو میز و مدیریت تجربه مهمان در رستوران‌ها."
  },
  {
    "name": "HubSpot",
    "type": "CRM و بازاریابی",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fhubspot.com&sz=128",
    "url": "https://www.hubspot.com/",
    "desc": "مدیریت ارتباط با مشتری، سرنخ‌های فروش، بازاریابی و کمپین‌ها."
  },
  {
    "name": "Notion",
    "type": "دانش سازمانی و SOP",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fnotion.so&sz=128",
    "url": "https://www.notion.so/",
    "desc": "ساخت پایگاه دانش، مستندات، چک‌لیست و دستورالعمل‌های داخلی تیم."
  },
  {
    "name": "Slack",
    "type": "هماهنگی تیمی",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fslack.com&sz=128",
    "url": "https://slack.com/",
    "desc": "ارتباط و هماهنگی تیم‌ها، کانال‌های کاری و اعلان‌های سازمانی."
  },
  {
    "name": "Supermetrics",
    "type": "گزارش‌گیری بازاریابی",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fsupermetrics.com&sz=128",
    "url": "https://supermetrics.com/",
    "desc": "گردآوری داده کمپین‌ها و ساخت گزارش تحلیلی برای تیم بازاریابی و مدیریت."
  },
  {
    "name": "Canva",
    "type": "طراحی محتوای بازاریابی",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fcanva.com&sz=128",
    "url": "https://www.canva.com/",
    "desc": "طراحی بروشور، محتوای شبکه‌های اجتماعی و معرفی خدمات هتل با قالب‌های آماده."
  },
  {
    "name": "Make",
    "type": "اتوماسیون و اتصال نرم‌افزارها",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fmake.com&sz=128",
    "url": "https://www.make.com/",
    "desc": "ساخت گردش‌کارهای چندمرحله‌ای و اتصال برنامه‌ها، فرم‌ها و سرویس‌های مختلف."
  },
  {
    "name": "n8n",
    "type": "اتوماسیون و اتصال API",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fn8n.io&sz=128",
    "url": "https://n8n.io/",
    "desc": "پلتفرم قابل توسعه برای اتصال APIها، پایگاه داده و ابزارهای هوش مصنوعی."
  },
  {
    "name": "Firecrawl",
    "type": "پژوهش و داده وب",
    "logo": "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Ffirecrawl.dev&sz=128",
    "url": "https://www.firecrawl.dev/",
    "desc": "استخراج ساختاریافته محتوای صفحات عمومی برای پژوهش و پایش منابع وب."
  }
];
const catalog=[
 ...domesticTools.map(item=>({...item,group:"نرم‌افزار بومی"})),
 ...tools.map(item=>({name:item.name,type:item.type,logo:item.logo,url:item.url,desc:item.desc,group:"نرم‌افزار"})),
 ...plugins.map(item=>({...item,group:"پلاگین و ابزار مکمل"}))
];

export default function SoftwarePage(){
 return <main className="software-directory" dir="rtl">
  <section className="software-directory-hero">
   <div className="container">
    <span className="eyebrow">HOSPITALITY SOFTWARE & PLUGINS</span>
    <h1>نرم‌افزارها و پلاگین‌ها</h1>
    <p>فهرست ابزارهای مورد استفاده در هتلداری، گردشگری، مدیریت مهمان، فروش، بازاریابی و هوش مصنوعی. هر گزینه با نشان برند، معرفی کوتاه و پیوند وب‌سایت رسمی ارائه شده است.</p>
    <div className="software-directory-count">{catalog.length} ابزار و نرم‌افزار در یک فهرست یکپارچه</div>
   </div>
  </section>
  <section className="container section software-directory-section" aria-label="فهرست نرم‌افزارها و پلاگین‌ها">
   <div className="software-directory-grid">
    {catalog.map((item,index)=><article className="software-directory-card" key={item.name} id={index === domesticTools.length + tools.length ? "plugins" : `catalog-${index+1}`}>
     <div className="software-directory-card-top">
      <span className="software-directory-logo"><BrandLogo src={item.logo} name={item.name}/></span>
      <span className="software-directory-kind">{item.group}</span>
     </div>
     <div className="software-directory-copy">
      <span className="software-directory-type">{item.type}</span>
      <h2>{item.name}</h2>
      <p>{item.desc}</p>
     </div>
     <Link className="software-directory-link" href={item.url} target="_blank" rel="noopener noreferrer">وب‌سایت رسمی <ExternalLink size={15}/></Link>
    </article>)}
   </div>
   <p className="software-directory-note">نمایش نام و نشان برندها به معنی همکاری یا تأیید تجاری نیست. قابلیت‌ها، قیمت، دسترسی منطقه‌ای و شرایط اتصال را از وب‌سایت رسمی هر ارائه‌دهنده بررسی کنید.</p>
  </section>
 </main>;
}
