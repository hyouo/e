import { lazy, Suspense, useEffect, useState } from "react";
import { indexAtlas, type Atlas, type Library } from "../lib/atlas";

const WorldAtlas = lazy(() => import("./WorldAtlas"));
const GraphCanvas = lazy(() => import("./GraphCanvas"));
const Directory = lazy(() => import("./Directory"));
type AppProps = { page: "graph" | "search" | "people" | "sources" };

export default function AtlasApp(props: AppProps) {
  const [lib, setLibrary] = useState<Library>();
  const [failed, setFailed] = useState(false);
  const lang = document.documentElement.lang === "en" ? "en" : "zh";
  useEffect(() => {
    fetch("/atlas.json")
      .then((res) => res.json())
      .then((data: Atlas) => setLibrary(indexAtlas(data)))
      .catch(() => setFailed(true));
  }, []);
  if (failed)
    return (
      <main className="loading" role="alert">
        {lang === "zh" ? "图谱数据加载失败。" : "Could not load atlas data. "}
        <button onClick={() => location.reload()}>{lang === "zh" ? "重新加载" : "Retry"}</button>
      </main>
    );
  const waiting = (
    <main className="loading" role="status">
      {lang === "zh" ? "正在载入图谱…" : "Loading atlas…"}
    </main>
  );
  if (!lib) return waiting;
  const params = new URLSearchParams(location.search);
  return (
    <Suspense fallback={waiting}>
      {props.page !== "graph" ? (
        <Directory lib={lib} lang={lang} page={props.page} />
      ) : params.has("story") || params.has("focus") ? (
        <GraphCanvas lib={lib} lang={lang} />
      ) : (
        <WorldAtlas lib={lib} lang={lang} />
      )}
    </Suspense>
  );
}
