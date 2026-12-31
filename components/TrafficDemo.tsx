"use client";

import { useEffect, useRef, useState } from "react";

type Pt = { x: number; y: number };
type Dot = { path: Pt[]; leg: number; t: number; speed: number; server: number; fail: boolean; wait: number };

// Node positions as fractions of the stage. Phones get a top-to-bottom layout.
const WIDE = { in: { x: 0, y: 0.5 }, lb: { x: 0.2, y: 0.5 }, s: [{ x: 0.5, y: 0.17 }, { x: 0.5, y: 0.5 }, { x: 0.5, y: 0.83 }], cache: { x: 0.74, y: 0.5 }, db: { x: 0.93, y: 0.5 } };
const TALL = { in: { x: 0.5, y: 0 }, lb: { x: 0.5, y: 0.14 }, s: [{ x: 0.18, y: 0.42 }, { x: 0.5, y: 0.42 }, { x: 0.82, y: 0.42 }], cache: { x: 0.5, y: 0.69 }, db: { x: 0.5, y: 0.91 } };

export default function TrafficDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [up, setUp] = useState([true, true, true]);
  const [cache, setCache] = useState(true);
  const [tall, setTall] = useState(false);
  const live = useRef({ up, cache });
  const layout = tall ? TALL : WIDE;
  const alive = up.filter(Boolean).length;

  useEffect(() => {
    live.current = { up, cache };
  }, [up, cache]);

  useEffect(() => {
    const el = stage.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, L = WIDE, raf = 0, last = 0, spawn = 0, next = 0, visible = true;
    let dots: Dot[] = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const t = w <= 900;
      L = t ? TALL : WIDE;
      setTall(t);
      dots = [];
      draw();
    };
    const px = (p: Pt) => ({ x: p.x * w, y: p.y * h });

    const line = (a: Pt, b: Pt, on: boolean) => {
      const p = px(a), q = px(b);
      ctx.strokeStyle = on ? "rgba(59,13,46,.55)" : "rgba(59,13,46,.16)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash(on ? [] : [4, 7]);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const draw = () => {
      const { up } = live.current;
      ctx.clearRect(0, 0, w, h);
      line(L.in, L.lb, true);
      L.s.forEach((s, i) => {
        line(L.lb, s, up[i]);
        line(s, L.cache, up[i]);
      });
      line(L.cache, L.db, up.some(Boolean));
      for (const d of dots) {
        const a = px(d.path[d.leg]), b = px(d.path[Math.min(d.leg + 1, d.path.length - 1)]);
        const failed = d.fail && d.leg >= d.path.length - 2 && (d.t > 0.85 || d.wait > 0);
        ctx.fillStyle = failed ? "#d3202a" : "#3b0d2e";
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * d.t, a.y + (b.y - a.y) * d.t, failed ? 6.5 : 4.5, 0, 7);
        ctx.fill();
      }
    };

    const add = () => {
      const { up, cache } = live.current;
      const open = [0, 1, 2].filter((i) => up[i]);
      if (!open.length) {
        dots.push({ path: [L.in, L.lb], leg: 0, t: 0, speed: 1, server: -1, fail: true, wait: 0 });
        return;
      }
      const server = open[next++ % open.length];
      const toDb = !cache || Math.random() < 0.15;
      const path = [L.in, L.lb, L.s[server], L.cache];
      if (toDb) path.push(L.db);
      dots.push({ path, leg: 0, t: 0, speed: 0.85 + Math.random() * 0.3, server, fail: !cache && Math.random() < 0.08, wait: 0 });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { up, cache } = live.current;
      spawn += dt;
      while (spawn > 0.085) {
        spawn -= 0.085;
        if (dots.length < 160) add();
      }
      dots = dots.filter((d) => {
        if (d.server >= 0 && !up[d.server] && d.leg <= 1) {
          // Reroute anything still heading for a stopped server.
          const open = [0, 1, 2].filter((i) => up[i]);
          if (!open.length) return false;
          d.server = open[next++ % open.length];
          d.path[2] = L.s[d.server];
        }
        const atDb = d.path.length === 5 && d.leg === 3;
        d.t += (dt * d.speed) / (atDb && !cache ? 2.8 : 0.62);
        if (d.t >= 1) {
          if (d.leg >= d.path.length - 2) {
            d.t = 1;
            d.wait += dt;
            return d.wait < (d.fail ? 0.35 : 0.04);
          }
          d.leg++;
          d.t = 0;
        }
        return true;
      });
      draw();
      raf = visible && !still.matches ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (raf || !visible) return;
      if (still.matches) return draw();
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(el);
    const motion = () => { start(); draw(); };
    still.addEventListener("change", motion);
    el.addEventListener("redraw", draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener("change", motion);
      el.removeEventListener("redraw", draw);
    };
  }, []);

  useEffect(() => {
    stage.current?.dispatchEvent(new Event("redraw"));
  }, [up, cache]);

  const at = (p: Pt) => ({ left: `${p.x * 100}%`, top: `${p.y * 100}%` });
  const status =
    alive === 0
      ? "All three servers are stopped, so nothing gets through. Start one again."
      : !cache
        ? "Every request now waits on the database. In our load test, slow requests took about 3.8 seconds and 8% failed."
        : alive < 3
          ? `${alive === 1 ? "One server is" : "Two servers are"} carrying all the traffic, and visitors never notice.`
          : "Healthy. In our load test, 95% of requests finished in under 200 ms and fewer than 1% failed.";

  return (
    <div className="demo">
      <p className="demo-intro">
        This is a simplified model of LatencyLens, a hackathon project built to survive failure. Stop a server, or turn off the cache, and see what happens.
      </p>
      <div className="stage" ref={stage}>
        <canvas ref={canvas} aria-hidden="true" />
        <span className="node" style={at(layout.lb)}>Load balancer</span>
        {layout.s.map((p, i) => (
          <button
            key={i}
            className="node server"
            style={at(p)}
            aria-pressed={!up[i]}
            onClick={() => setUp((u) => u.map((v, j) => (j === i ? !v : v)))}
          >
            <b>Server {i + 1}</b>
            <span>{up[i] ? "Stop" : "Start"}</span>
          </button>
        ))}
        <button className="node server" style={at(layout.cache)} aria-pressed={!cache} onClick={() => setCache((c) => !c)}>
          <b>Cache</b>
          <span>{cache ? "Turn off" : "Turn on"}</span>
        </button>
        <span className={"node" + (!cache && alive > 0 ? " busy" : "")} style={at(layout.db)}>Database</span>
      </div>
      <p className={"status" + (alive === 0 || !cache ? " bad" : "")} role="status">{status}</p>
    </div>
  );
}
