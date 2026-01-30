import { Suspense } from 'react';

import { Header } from '@/components/header';
import { SearchInput } from '@/components/header/search-input';
import { UserButton } from '@/components/header/user-button';

export default function BoardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-405 flex-col gap-8 p-10">
      <Header>
        <Suspense>
          <SearchInput />
        </Suspense>
        <UserButton />
      </Header>

      {children}
    </div>
  );
}
