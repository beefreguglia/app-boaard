import { ArchiveIcon, MoveLeftIcon, ThumbsUpIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { Button } from '@/components/button';
import { getIssue } from '@/http/get-issue';
import { IssueCommentsList } from './issue-comments-list';
import { IssueCommentsSkeleton } from './issue-comments-skeleton';

interface IssuePageProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({
  params,
}: IssuePageProps): Promise<Metadata> => {
  const { id } = await params;

  const { title } = await getIssue({ id });

  return {
    title: `Issue: ${title}`,
  };
};

const statusLabels = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
} as const;

export default async function Issues({ params }: IssuePageProps) {
  const { id } = await params;

  const {
    comments,
    createdAt,
    description,
    id: issueId,
    issueNumber,
    status,
    title,
  } = await getIssue({ id });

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
        <span className="flex items-center gap-2 rounded-lg bg-navy-700 px-3 py-1.5 text-xs">
          <ArchiveIcon className="size-3" />
          {statusLabels[status]}
        </span>
        <Button>
          <ThumbsUpIcon className="size-3" />
          <span className="text-sm">12</span>
        </Button>
      </div>

      <div className="space-y-2">
        <h1 className="font-semibold text-2xl">{title}</h1>
        <p className="text-navy-100 text-sm leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-semibold">Comments</span>
        <form />
        <div className="mt-3">
          <Suspense fallback={<IssueCommentsSkeleton />}>
            <IssueCommentsList issueId={issueId} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
