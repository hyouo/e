import { useCallback, useEffect, useMemo, useState } from "react";
import type { Library } from "../lib/atlas";
import type { Lang } from "../lib/text";
import { fullView, makeWorld, type Camera } from "../lib/world";
import { cleared, mapScene, readView, viewAddress, type RouteQuery, type WorldState } from "../lib/worldState";

export function useAtlasView(lib: Library, lang: Lang) {
  const world = useMemo(() => makeWorld(lib), [lib]);
  const resolve = useCallback(
    (state: WorldState) => {
      const scene = mapScene(lib, world, state);
      return { state, scene, camera: scene.fit(window.innerWidth < 750) };
    },
    [lib, world],
  );
  const visit = useCallback(() => {
    const view = resolve(readView(lib, location.search));
    return {
      ...view,
      camera: (history.state?.worldView as Camera | undefined) ?? view.camera,
      invalid: !view.state.selected && /[?&](node|edge)=/.test(location.search),
    };
  }, [lib, resolve]);

  const [{ state, scene, camera, invalid }, setView] = useState(visit);
  const move = useCallback((next: Camera) => setView((v) => ({ ...v, camera: next })), []);
  const { selected, route, field, group } = state;
  const { visible, path, highlight } = scene;
  const record = lib.byId.get(selected) ?? lib.byEdge.get(selected);
  const [preview, previewStep] = useState("");
  const [picking, pickEndpoint] = useState<"from" | "to">();
  const [hidden, hide] = useState(false);
  const [guide, showGuide] = useState(false);
  const [immersive, immerse] = useState(false);

  function clearTools() {
    previewStep("");
    pickEndpoint(undefined);
    hide(false);
    showGuide(false);
  }
  function navigate(next: WorldState, position?: Camera) {
    const view = resolve(next);
    if (position) view.camera = position;
    history.replaceState({ worldView: camera }, "");
    history.pushState({ worldView: view.camera }, "", viewAddress(next, lang));
    clearTools();
    setView({ ...view, invalid: false });
  }
  const reset = () => navigate(cleared);
  const filter = (updates: Partial<Pick<WorldState, "group" | "field">>) =>
    navigate({ ...cleared, field, group, ...updates }, camera);
  const updateRoute = (query: RouteQuery) => navigate({ ...cleared, route: query });
  function select(id: string) {
    if (route && (picking || !route.from || !route.to)) {
      if (!world.byId.has(id)) return;
      updateRoute({ ...route, [picking ?? (route.from ? "to" : "from")]: id });
      return;
    }
    const unfiltered =
      visible &&
      (lib.byEdge.has(id) ? !visible.has(id) : field && !lib.byId.get(id)?.field.some((f) => f === field));
    navigate({ ...(unfiltered ? cleared : state), selected: id });
  }
  const close = () => {
    if (selected && route) navigate({ ...state, selected: "" });
    else navigate({ ...state, selected: "", route: undefined }, fullView);
  };

  useEffect(() => {
    function back() {
      clearTools();
      setView(visit());
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [visit]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "/" && !e.metaKey && !e.ctrlKey) immerse(false);
      if (e.key !== "Escape") return;
      if (picking) return pickEndpoint(undefined);
      if (e.target instanceof HTMLInputElement) return;
      if (guide) showGuide(false);
      else if (immersive) immerse(false);
      else if (record || route) close();
      else if (field || group || camera.z > 1) reset();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return {
    world,
    camera,
    move,
    invalid,
    selected,
    route,
    field,
    group,
    path,
    visible,
    highlight,
    record,
    preview,
    previewStep,
    picking,
    pickEndpoint,
    hidden,
    hide,
    guide,
    showGuide,
    immersive,
    immerse,
    reset,
    select,
    close,
    updateRoute,
    filter,
    inspect: (id: string) => navigate({ ...state, selected: id }),
  };
}
export type AtlasView = ReturnType<typeof useAtlasView>;
