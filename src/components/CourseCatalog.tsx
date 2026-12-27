"use client";

import { useMemo, useState } from "react";
import Link from "next/link";import Image from "next/image";import {courseMedia} from "@/lib/editorial-media";
import { ArrowLeft, Search, SlidersHorizontal } from "lucide-react";
import type { Course } from "@/lib/data";

export default function CourseCatalog({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [level, setLevel] = useState("همه");
  const categories = useMemo(() => ["همه", ...Array.from(new Set(courses.map((course) => course.category)))], [courses]);
  const levels = useMemo(() => ["همه", ...Array.from(new Set(courses.map((course) => course.level)))], [courses]);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa");
    return courses.filter((course) => {
      const matchesQuery = !normalized || [course.title, course.description, course.category, ...course.syllabus].join(" ").toLocaleLowerCase("fa").includes(normalized);
      return matchesQuery && (category === "همه" || course.category === category) && (level === "همه" || course.level === level);
    });
  }, [courses, query, category, level]);

  return <>
    <div className="catalog-tools">
      <label className="catalog-search"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی موضوع، مهارت یا دوره..." aria-label="جست‌وجوی دوره‌ها"/></label>
      <div className="catalog-filter"><SlidersHorizontal size={17}/><span>دسته‌بندی:</span><div className="filter-chips">{categories.map((item) => <button key={item} type="button" className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      <div className="catalog-filter"><span>سطح:</span><div className="filter-chips">{levels.map((item) => <button key={item} type="button" className={level === item ? "filter-chip active" : "filter-chip"} onClick={() => setLevel(item)}>{item}</button>)}</div></div>
      <p className="catalog-count">{filtered.length} مسیر از {courses.length} مسیر</p>
    </div>
    {filtered.length ? <div className="course-grid all-courses">{filtered.map((course,i)=><Link href={`/courses/${course.slug}`} className="course-card" key={course.slug}><div className={`course-art course-art-photo ${course.color}`}>{courseMedia[course.slug]&&<Image src={courseMedia[course.slug].src} alt={courseMedia[course.slug].alt} fill sizes="(max-width: 700px) 100vw, 33vw"/>}<span className="course-symbol">{course.icon}</span><span className="course-number">{String(i+1).padStart(2,"0")}</span><span className="art-ring"/></div><div className="course-content"><div className="course-meta"><span>{course.level}</span><span>{course.duration}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-bottom"><span>{course.lessons} درس پیشنهادی</span><span className="round-arrow"><ArrowLeft size={17}/></span></div></div></Link>)}</div> : <div className="catalog-empty"><h2>مسیری پیدا نشد</h2><p>عبارت جست‌وجو یا فیلترها را تغییر بده.</p><button className="button button-outline" onClick={() => {setQuery("");setCategory("همه");setLevel("همه");}}>پاک‌کردن فیلترها</button></div>}
  </>;
}
