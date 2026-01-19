'use client';

import { LoaderIcon, LogInIcon, SearchIcon } from 'lucide-react';
import { debounce, parseAsString, useQueryState } from 'nuqs';
import type { ChangeEvent } from 'react';
import { Input } from '@/components/input';
import { authClient } from '@/lib/auth-client';

export function Header() {
  const { data: session, isPending } = authClient.useSession();
  const [search, setSearch] = useQueryState('q', parseAsString.withDefault(''));

  function handleSearchUpdate(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value, {
      limitUrlUpdates: event.target.value !== '' ? debounce(500) : undefined,
    });
  }

  async function handleSignIn() {
    await authClient.signIn.social({ provider: 'github', callbackURL: '/' });
  }

  async function handleSignOut() {
    await authClient.signOut();
  }

  return (
    <header className="mx-auto flex w-full max-w-225 items-center justify-between">
      <div className="space-y-1">
        <h1 className="font-semibold text-xl">Product Roadmap</h1>
        <p className="text-navy-100 text-sm">
          Follow the development progress of our entire platform.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-2.5 size-4 text-navy-200" />

          <Input
            type="text"
            placeholder="Search for features..."
            className="w-67.5 pl-8"
            value={search}
            onChange={(e) => handleSearchUpdate(e)}
          />
        </div>

        {isPending ? (
          <div className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700">
            <LoaderIcon className="size-3.5 animate-spin text-navy-200" />
          </div>
        ) : session?.user ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700 transition-colors duration-150 hover:bg-navy-600"
          >
            <img
              src={session.user.image ?? ''}
              className="size-8 rounded-full"
              alt={session.user.name}
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSignIn}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700 transition-colors duration-150 hover:bg-navy-600"
          >
            <LogInIcon className="size-3.5 text-navy-200" />
          </button>
        )}
      </div>
    </header>
  );
}
