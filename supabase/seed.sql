-- Demo catalog. Replace lesson bodies with reviewed course content before public launch.
insert into public.courses(slug,title,description,level,published) values
('ai-basics','مبانی هوش مصنوعی','از مفاهیم پایه تا شناخت مدل‌های زبانی و کاربردهای روزمره هوش مصنوعی.','مبتدی',true),
('prompt-engineering','مهندسی پرامپت','یاد بگیر چطور با دستورهای دقیق‌تر، خروجی‌های بهتر و قابل‌کنترل بگیری.','مبتدی تا متوسط',true),
('generative-ai','هوش مصنوعی مولد','با تولید متن، تصویر، صدا و ویدئو آشنا شو.','متوسط',true),
('python-ai','پایتون برای هوش مصنوعی','مقدمات پایتون و کتابخانه‌های مورد نیاز AI.','متوسط',true),
('machine-learning','یادگیری ماشین','از داده و ویژگی تا آموزش و ارزیابی مدل‌ها.','پیشرفته',true),
('ai-ethics','اخلاق و آینده هوش مصنوعی','سوگیری، حریم خصوصی، امنیت و مسئولیت‌پذیری.','همه سطوح',true)
on conflict(slug) do update set title=excluded.title,description=excluded.description,level=excluded.level,published=excluded.published;
insert into public.lessons(course_id,title,body,position,published)
select c.id,lesson.title,lesson.body,lesson.position,true
from public.courses c
cross join (values
('هوش مصنوعی چیست؟','در این درس با تعریف و نمونه‌های هوش مصنوعی آشنا می‌شوی.',1),
('تفاوت AI، یادگیری ماشین و یادگیری عمیق','مفاهیم اصلی و نسبت آن‌ها را با مثال بررسی می‌کنیم.',2),
('مدل‌های زبانی چگونه کار می‌کنند؟','نگاهی مقدماتی به توکن‌ها، آموزش و تولید متن.',3),
('کاربردهای واقعی و محدودیت‌ها','نمونه‌های کاربردی و خطاهای رایج سیستم‌های هوشمند.',4)
) as lesson(title,body,position)
where not exists(select 1 from public.lessons l where l.course_id=c.id and l.position=lesson.position);
