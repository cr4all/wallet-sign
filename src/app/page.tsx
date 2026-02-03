import { AuthActions } from "./components/AuthActions";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-100 to-zinc-50 font-sans dark:from-zinc-950 dark:to-black">
      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-12 px-6 py-16 sm:px-8">
        <header className="flex flex-col items-center gap-4 text-center">
          <span className="rounded-full border border-zinc-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
            Auth + Web3
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Sign in. Connect your wallet.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Use your account to sign in, then connect a Web3 wallet like MetaMask to link your address.
          </p>
        </header>

        <section className="w-full max-w-sm rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Get started
          </h2>
          <AuthActions />
        </section>

        <p className="text-center text-sm text-zinc-500 dark:text-zinc-500">
          Secure sign-in with Clerk · Connect any Ethereum-compatible wallet
        </p>
      </main>
    </div>
  );
}
