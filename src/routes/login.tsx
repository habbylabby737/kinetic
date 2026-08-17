import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg px-6 text-fg">
      <div className="w-full max-w-sm">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-fg"
        >
          <ArrowLeft className="size-3.5" strokeWidth={1.75} />
          Back to workshop
        </Link>
        <p className="font-display text-4xl tracking-tight">Kinetic</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Sign in to keep a name on the bench. The playground itself is open.
        </p>
        <div className="mt-8 space-y-2.5">
          {authEnabled ? (
            GROK_PROVIDERS.map((provider) => (
              <button
                key={provider.providerId}
                type="button"
                onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
                className="flex h-11 w-full items-center justify-center rounded-xl bg-surface text-sm font-medium text-fg shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-[background-color,transform] duration-150 ease-[var(--ease-out-soft)] hover:bg-surface-2 active:scale-[0.98]"
              >
                Continue with {provider.label}
              </button>
            ))
          ) : (
            <p className="text-sm text-muted">Sign-in is disabled.</p>
          )}
        </div>
      </div>
    </main>
  );
}
