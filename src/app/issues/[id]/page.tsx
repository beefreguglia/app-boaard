import { ArchiveIcon, MessageCirclePlusIcon, MoveLeftIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Input } from '@/components/input';
import { getIssue } from '@/http/get-issue';
import { IssueCommentsList } from './issue-comments-list';
import { IssueCommentsSkeleton } from './issue-comments-skeleton';
import { IssueLikeButton } from './issue-like-button';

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

const statusLabels = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
} as const;

export default async function IssuePage({ params }: IssuePageProps) {
  const { id } = await params;

  const issue = await getIssue({ id });

  return (
    <main className="mx-auto flex w-full max-w-[900px] flex-col gap-4 rounded-xl border-[0.5px] border-navy-500 bg-navy-800 p-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-navy-200 hover:text-navy-100"
      >
        <MoveLeftIcon className="size-4" />
        <span className="text-xs">Back to board</span>
      </Link>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-2 rounded-lg bg-navy-700 px-3 py-1.5 text-xs">
          <ArchiveIcon className="size-3" />
          {statusLabels[issue.status]}
        </span>
        <IssueLikeButton issueId={issue.id} />
      </div>
      <div className="space-y-2">
        <h1 className="font-semibold text-2xl">{issue.title}</h1>
        <p className="text-navy-100 text-sm leading-relaxed">
          {issue.description}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-semibold">Comments</span>
        <form className="relative w-full">
          <Input
            className="h-11 w-full bg-navy-700 pr-24"
            placeholder="Leave a comment..."
          />
          <button
            type="submit"
            className="-translate-y-1/2 absolute top-1/2 right-3 flex cursor-pointer items-center gap-2 text-indigo-400 text-xs hover:text-indigo-300 disabled:opacity-50"
          >
            Publish
            <MessageCirclePlusIcon className="size-3" />
          </button>{' '}
        </form>{' '}
        <div className="mt-3">
          {' '}
          <Suspense fallback={<IssueCommentsSkeleton />}>
            {' '}
            <IssueCommentsList issueId={issue.id} />{' '}
          </Suspense>{' '}
        </div>{' '}
      </div>{' '}
    </main>
  );
}
