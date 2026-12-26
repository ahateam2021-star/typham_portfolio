"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

type FlowStage = {
  label: string;
  tool: string;
  title: string;
  description: string;
  preview: ReactNode;
};

const stageDuration = 3200;
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function Row({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div
      className="flow-in flex min-h-11 items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-sm"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Status({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "orange" | "plain" }) {
  const tones = {
    green: "bg-[#57f287] text-black",
    orange: "bg-[#fda220] text-black",
    plain: "bg-white/12 text-white",
  };

  return (
    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>{children}</span>
  );
}

const stages: FlowStage[] = [
  {
    label: "Store",
    tool: "WooCommerce",
    title: "A customer places an order",
    description: "The store records the order and payment as usual.",
    preview: (
      <>
        <Row>
          <span className="font-semibold">Cycling jersey, size M</span>
          <span className="tabular-nums text-[#babcd9]">× 1</span>
        </Row>
        <Row delay={80}>
          <span className="text-[#babcd9]">Shipping</span>
          <span>US standard</span>
        </Row>
        <Row delay={160}>
          <span className="text-[#babcd9]">Order #1048</span>
          <Status>Paid</Status>
        </Row>
      </>
    ),
  },
  {
    label: "Collect",
    tool: "n8n",
    title: "The workflow validates the order",
    description: "It reads the order, checks each field, and flags missing information.",
    preview: (
      <>
        {["Order read from the store", "Required fields checked", "Product matched to supplier"].map((item, index) => (
          <Row key={item} delay={index * 160}>
            <span>{item}</span>
            <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-[#57f287]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10.5l4 4 8-9" />
            </svg>
          </Row>
        ))}
      </>
    ),
  },
  {
    label: "Record",
    tool: "Google Sheets",
    title: "The order is recorded",
    description: "Each value is saved in the correct column and a consistent format.",
    preview: (
      <div className="overflow-hidden rounded-xl bg-white text-[13px] text-[#23272a]">
        {[
          ["Order", "Product", "Status"],
          ["#1046", "Hoodie, L", "Shipped"],
          ["#1047", "T-shirt, S", "Processing"],
          ["#1048", "Jersey, M", "New"],
        ].map((row, index) => (
          <div
            key={row[0]}
            className={`grid min-h-9 grid-cols-[0.8fr_1.3fr_1fr] items-center border-b border-black/10 last:border-b-0 ${
              index === 0 ? "bg-[#e9ecef] font-bold" : ""
            } ${index === 3 ? "flow-in bg-[#c9f9d8] font-bold" : ""}`}
            style={index === 3 ? { animationDelay: "260ms" } : undefined}
          >
            {row.map((cell) => (
              <span key={cell} className="truncate px-3 py-2">
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    label: "Manage",
    tool: "Order dashboard",
    title: "The team manages it in one place",
    description: "Staff can search orders, update statuses, and open tracking pages.",
    preview: (
      <>
        <Row>
          <span className="font-semibold">#1048 Jersey, M</span>
          <Status tone="orange">Processing</Status>
        </Row>
        <Row delay={80}>
          <span className="text-[#babcd9]">#1047 T-shirt, S</span>
          <Status tone="orange">Processing</Status>
        </Row>
        <Row delay={160}>
          <span className="text-[#babcd9]">#1046 Hoodie, L</span>
          <Status tone="plain">Shipped</Status>
        </Row>
      </>
    ),
  },
  {
    label: "Notify",
    tool: "Telegram",
    title: "The responsible person is notified",
    description: "A message confirms the order is ready for the next step.",
    preview: (
      <div className="flow-in max-w-[320px] rounded-2xl rounded-bl-sm bg-[#2c2f33] p-4 text-sm leading-6">
        <p className="font-bold text-[#00b0f4]">Order bot</p>
        <p className="mt-1">Order #1048 is ready to process.</p>
        <p className="text-[#babcd9]">Cycling jersey, size M. Supplier assigned.</p>
      </div>
    ),
  },
];

export function OrderFlowDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const isPlaying = playChoice ?? !reduceMotion;
  const activeStage = stages[activeIndex];

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % stages.length);
    }, stageDuration);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isPlaying]);

  const selectStage = (index: number) => {
    setPlayChoice(false);
    setActiveIndex(index);
  };

  return (
    <div
      role="group"
      aria-label="Demo: how one order moves through an automated system"
      className="w-full rounded-[28px] border border-white/15 bg-[#171924]/95 p-5 sm:p-7 lg:max-w-[560px] lg:justify-self-end"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-bold leading-tight">Automated order workflow</p>
          <p className="mt-1 text-sm text-[#babcd9]">Example with sample data</p>
        </div>
        <button
          type="button"
          onClick={() => setPlayChoice(!isPlaying)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold transition-colors hover:border-[#00b0f4]"
        >
          <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
            {isPlaying ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
          </svg>
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>

      <div className="relative mt-6">
        <div className="flow-track inset-x-[10%] top-[21px]" aria-hidden="true">
          <div
            className="flow-track-fill"
            style={{ transform: `scaleX(${activeIndex / (stages.length - 1)})` }}
          />
        </div>
        <ol className="relative grid grid-cols-5">
          {stages.map((stage, index) => {
            const isActive = index === activeIndex;
            const isDone = index < activeIndex;

            return (
              <li key={stage.label}>
                <button
                  type="button"
                  onClick={() => selectStage(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex w-full flex-col items-center gap-2 rounded-xl pb-1 text-xs font-semibold sm:text-sm"
                >
                  <span
                    className={`grid size-11 place-items-center rounded-full border-2 text-sm font-bold transition-colors duration-300 ${
                      isActive
                        ? "border-white bg-white text-black"
                        : isDone
                          ? "border-[#57f287] bg-[#171924] text-[#57f287]"
                          : "border-[#50555f] bg-[#171924] text-[#babcd9] group-hover:border-white"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className={isActive ? "text-white" : "text-[#babcd9]"}>{stage.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 rounded-[20px] bg-[#050612] p-4 sm:p-5">
        <div key={activeIndex} className="min-h-[318px] sm:min-h-[292px]">
          <p className="text-sm font-semibold text-[#00b0f4]">{activeStage.tool}</p>
          <p className="mt-1 text-xl font-bold leading-tight">{activeStage.title}</p>
          <p className="mt-2 text-sm leading-6 text-[#babcd9]">{activeStage.description}</p>
          <div className="mt-5 grid gap-2">{activeStage.preview}</div>
        </div>
      </div>
    </div>
  );
}
