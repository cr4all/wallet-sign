"use client";

import Link from "next/link";
import { SignOutButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { ConnectWalletButton } from "./ConnectWalletButton";

const signOutButtonClass =
"flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:hover:bg-[#ccc] md:w-[158px]";

export function AuthActions() {
  return (
    <div className="flex flex-col gap-4 text-base font-medium sm:flex-row sm:items-center sm:justify-center">
      <SignedIn>
        <div className="flex flex-col gap-4 items-center sm:items-start">
          <ConnectWalletButton />
          <SignOutButton>
            <button type="button" className={signOutButtonClass}>
              Sign out
            </button>
          </SignOutButton>
        </div>
      </SignedIn>
      <SignedOut>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link
          className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
          href="/sign-in"
        >
          Sign in
        </Link>
        <Link
          className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          href="/sign-up"
        >
          Sign up
        </Link>
        </div>
      </SignedOut>
    </div>
  );
}
