'use client';
import { SearchInput } from '@/app/(board)/header/search-input';
import { UserButton } from '@/app/(board)/header/user-button';

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-225 items-center justify-between">
      <div className="space-y-1">
        <h1 className="font-semibold text-xl">Product Roadmap</h1>
        <p className="text-navy-100 text-sm">
          Follow the development progress of our entire platform.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <SearchInput />
        <UserButton />
      </div>
    </header>
  );
}
