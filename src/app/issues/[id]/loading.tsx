import { MoveLeftIcon } from 'lucide-react';
import Link from 'next/link';

import { Skeleton } from '@/components/skeleton';

export default function IssueLoading() {
  return (
    <main className="mx-auto flex w-full max-w-225 flex-col gap-4 rounded-xl border-[0.5px] border-navy-500 bg-navy-800 p-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-navy-200 hover:text-navy-100"
      >
        <MoveLeftIcon className="size-4" />
        <span className="text-xs">back to board</span>
      </Link>

      <div className="flex items-center gap-2">
        <Skeleton className="h-7 w-12" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-8 w-2/3" />
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      </div>
    </main>
  );
}
