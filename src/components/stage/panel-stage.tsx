"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { isPanelId, panels, type PanelId } from "@/content/panels";
import { PanelSlot, type SlotState } from "./panel-slot";
import { ExpandedWindow } from "./expanded-window";

type Content = Record<PanelId, React.ReactNode>;

/*
 * The three panels and the window they open into.
 *
 * State model
 *   preview  the panel being hovered (or keyboard-focused). A hint only.
 *   active   the window that's open (pinned) — set by click, tap, Enter/Space,
 *            the switcher, a deep link, or the mobile bar. Hover never opens.
 *   closing  the window is shrinking back into its panel. Opening again
 *            during this simply reverses it.
 *
 * Deep links: #about, #projects and #experience open their window. Opening
 * pushes a history entry, so the browser's back button closes the window
 * (expected on phones); switching windows replaces it.
 */
export function PanelStage({ previews, windows }: { previews: Content; windows: Content }) {
  const [preview, setPreview] = useState<PanelId | null>(null);
  const [active, setActive] = useState<PanelId | null>(null);
  const [closing, setClosing] = useState(false);
  /** The panel whose opacity swaps instantly, because the window sits exactly on it. */
  const [handoff, setHandoff] = useState<PanelId | null>(null);
  const anchors = useRef(new Map<PanelId, HTMLAnchorElement>());
  const history = useRef({ pushed: false, ignorePop: false });
  const row = useMediaQuery("(min-width: 48rem)");
  const [warming, setWarming] = useState(false);
  const warmed = useCallback(() => setWarming(false), []);

  // Once the page is idle, lay the windows out once, invisibly, and throw them
  // away. The first open then finds its fonts shaped, images decoded and code
  // warm, instead of doing all of that during the opening animation.
  useEffect(() => {
    const start = () => setWarming(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1500);
    return () => clearTimeout(id);
  }, []);

  const open = useCallback(
    (id: PanelId, { push = true } = {}) => {
      setPreview(null);
      setClosing(false);
      if (active === null) {
        setHandoff(id);
        setActive(id);
      } else if (active !== id) {
        setHandoff(null);
        setActive(id);
      }
      const url = `${location.pathname}${location.search}#${id}`;
      if (active !== null && !closing) {
        window.history.replaceState(window.history.state, "", url);
      } else if (push && !history.current.pushed) {
        window.history.pushState(window.history.state, "", url);
        history.current.pushed = true;
      }
    },
    [active, closing],
  );

  const close = useCallback(
    ({ fromHistory = false } = {}) => {
      if (active === null || closing) return;
      setClosing(true);
      setHandoff(null);
      if (fromHistory) {
        history.current.pushed = false;
      } else if (history.current.pushed) {
        // Undo our own history entry so Back doesn't reopen what was just closed.
        history.current.pushed = false;
        history.current.ignorePop = true;
        window.history.back();
      } else {
        window.history.replaceState(window.history.state, "", `${location.pathname}${location.search}`);
      }
    },
    [active, closing],
  );

  const onClosed = useCallback(() => {
    setHandoff(active);
    setActive(null);
    setClosing(false);
  }, [active]);

  // History: open the window named in the URL on load, and follow Back/Forward.
  const live = useRef({ open, close });
  useEffect(() => {
    live.current = { open, close };
  });
  useEffect(() => {
    const fromUrl = () => {
      const id = location.hash.slice(1);
      if (isPanelId(id)) live.current.open(id, { push: false });
      else live.current.close({ fromHistory: true });
    };
    const onPop = () => {
      if (history.current.ignorePop) {
        history.current.ignorePop = false;
        return;
      }
      fromUrl();
    };
    const frame = requestAnimationFrame(fromUrl);
    window.addEventListener("popstate", onPop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // Other parts of the page (the mobile bar, the dock) open windows through this event.
  useEffect(() => {
    const onRequest = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (isPanelId(id)) live.current.open(id);
    };
    window.addEventListener("open-panel", onRequest);
    return () => window.removeEventListener("open-panel", onRequest);
  }, []);

  function stateOf(id: PanelId): SlotState {
    if (active !== null) {
      if (id === active) return "hidden";
      return closing ? "rest" : "receded";
    }
    if (preview !== null) return id === preview ? "preview" : "dimmed";
    return "rest";
  }

  return (
    <>
      <div className="grid gap-12 md:grid-cols-3 md:grid-rows-[auto_auto] md:gap-x-5 md:gap-y-0 lg:gap-x-8 xl:gap-x-10">
        {panels.map((panel, i) => (
          <PanelSlot
            key={panel.id}
            panel={panel}
            index={i}
            state={stateOf(panel.id)}
            lean={row ? 1 - i : 0}
            instant={handoff === panel.id}
            anchorRef={(el) => {
              if (el) anchors.current.set(panel.id, el);
              else anchors.current.delete(panel.id);
            }}
            onOpen={() => open(panel.id)}
            onPreview={(on) => {
              setHandoff(null);
              setPreview((current) => (on ? panel.id : current === panel.id ? null : current));
            }}
          >
            {previews[panel.id]}
          </PanelSlot>
        ))}
      </div>

      {warming && active === null && <WarmUp onDone={warmed}>{windows}</WarmUp>}

      {active !== null && (
        <ExpandedWindow
          active={active}
          closing={closing}
          getOrigin={(id) => anchors.current.get(id) ?? null}
          previews={previews}
          windows={windows}
          onClose={() => close()}
          onSwitch={(id) => open(id)}
          onClosed={onClosed}
        />
      )}
    </>
  );
}

/** Renders the windows' content hidden for two frames, then reports done. */
function WarmUp({ children, onDone }: { children: Content; onDone: () => void }) {
  useEffect(() => {
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(onDone);
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [onDone]);

  return (
    <div aria-hidden="true" inert className="warmup">
      {panels.map((p) => (
        <div key={p.id} className="window-body @container">
          {children[p.id]}
        </div>
      ))}
    </div>
  );
}

/** Opens a panel's window from anywhere on the page. */
export function requestPanel(id: PanelId) {
  window.dispatchEvent(new CustomEvent("open-panel", { detail: id }));
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => true,
  );
}
