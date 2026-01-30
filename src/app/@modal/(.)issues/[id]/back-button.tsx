'use client';

import { MoveLeftIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function BackButton() {
  const router = useRouter();

  function handleBack() {
    router.back();
  }

  return (
    <Link
      href="/"
      onClick={handleBack}
      className="flex cursor-pointer items-center gap-2 text-navy-200 hover:text-navy-100"
    >
      <MoveLeftIcon className="size-4" />
      <span className="text-xs">Back to board</span>
    </Link>
  );
}
