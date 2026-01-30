import { MoveLeftIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { getIssue } from '@/http/get-issue';
import { IssueDetails } from './issue-details';

interface IssuePageProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({
  params,
}: IssuePageProps): Promise<Metadata> => {
  const { id } = await params;

  const issue = await getIssue({ id });

  return {
    title: `Issue ${issue.title}`,
  };
};

export default async function IssuePage({ params }: IssuePageProps) {
  const { id } = await params;

  return (
    <main className="mx-auto flex w-full max-w-225 flex-col gap-4 rounded-xl border-[0.5px] border-navy-500 bg-navy-800 p-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-navy-200 hover:text-navy-100"
      >
        <MoveLeftIcon className="size-4" />
        <span className="text-xs">Back to board</span>
      </Link>

      <IssueDetails issueId={id} />
    </main>
  );
}
