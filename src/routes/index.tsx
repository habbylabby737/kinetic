import { useEffect, useState, type ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BootScreen } from "@/components/playground/boot-screen";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [Playground, setPlayground] = useState<ComponentType | null>(null);

  useEffect(() => {
    let live = true;
    void import("@/components/playground/playground").then((mod) => {
      if (live) setPlayground(() => mod.Playground);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!Playground) return <BootScreen />;
  return <Playground />;
}
