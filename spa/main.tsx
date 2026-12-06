"use client";
import { createRoot } from "react-dom/client";
import { Providers } from "@/components/Providers";
import { AppShell } from "@/components/layout/AppShell";
import Landing from "@/app/page";
import Auth from "@/app/auth/page";
import Onboarding from "@/app/onboarding/page";
import Lesson from "@/app/lesson/[id]/page";
import Exam from "@/app/exam/[id]/page";
import Practice from "@/app/practice/page";
import NotFound from "@/app/not-found";
import Dashboard from "@/app/(app)/dashboard/page";
import Learn from "@/app/(app)/learn/page";
import Vocabulary from "@/app/(app)/vocabulary/page";
import Grammar from "@/app/(app)/grammar/page";
import GrammarTopic from "@/app/(app)/grammar/[id]/page";
import Speaking from "@/app/(app)/speaking/page";
import RealLife from "@/app/(app)/real-life/page";
import Scenario from "@/app/(app)/real-life/[id]/page";
import Review from "@/app/(app)/review/page";
import Tests from "@/app/(app)/tests/page";
import Writing from "@/app/(app)/tests/writing/[id]/page";
import Achievements from "@/app/(app)/achievements/page";
import Settings from "@/app/(app)/settings/page";
import { match, ParamsContext, useLocation } from "./router";

const ROUTES: { p: string; C: React.ComponentType; shell?: boolean }[] = [
  { p: "/", C: Landing },
  { p: "/auth", C: Auth },
  { p: "/onboarding", C: Onboarding },
  { p: "/lesson/:id", C: Lesson },
  { p: "/exam/:id", C: Exam },
  { p: "/practice", C: Practice },
  { p: "/dashboard", C: Dashboard, shell: true },
  { p: "/learn", C: Learn, shell: true },
  { p: "/vocabulary", C: Vocabulary, shell: true },
  { p: "/grammar", C: Grammar, shell: true },
  { p: "/grammar/:id", C: GrammarTopic, shell: true },
  { p: "/speaking", C: Speaking, shell: true },
  { p: "/real-life", C: RealLife, shell: true },
  { p: "/real-life/:id", C: Scenario, shell: true },
  { p: "/review", C: Review, shell: true },
  { p: "/tests", C: Tests, shell: true },
  { p: "/tests/writing/:id", C: Writing, shell: true },
  { p: "/achievements", C: Achievements, shell: true },
  { p: "/settings", C: Settings, shell: true },
];

function App() {
  const { path } = useLocation();
  for (const r of ROUTES) {
    const params = match(r.p, path);
    if (!params) continue;
    const page = <r.C key={path} />;
    return <ParamsContext.Provider value={params}>{r.shell ? <AppShell>{page}</AppShell> : page}</ParamsContext.Provider>;
  }
  return <NotFound />;
}

createRoot(document.getElementById("root")!).render(
  <Providers>
    <App />
  </Providers>,
);
