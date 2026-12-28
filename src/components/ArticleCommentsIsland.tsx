"use client";
import dynamic from "next/dynamic";

const ArticleComments = dynamic(() => import("@/components/ArticleComments"), {
  ssr: false,
  loading: () => <div className="article-comments-loading" aria-live="polite">در حال آماده‌سازی بخش دیدگاه‌ها…</div>,
});

export default function ArticleCommentsIsland({path}:{path:string}) {
  return <ArticleComments path={path}/>;
}
