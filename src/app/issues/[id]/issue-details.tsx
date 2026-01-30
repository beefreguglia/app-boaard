import { ArchiveIcon } from 'lucide-react';
import { headers } from 'next/headers';
import { Suspense } from 'react';
import { createComment } from '@/http/create-comment';
import { getIssue } from '@/http/get-issue';
import { authClient } from '@/lib/auth-client';
import { IssueCommentsForm } from './issue-comments/issue-comments-form';
import { IssueCommentsList } from './issue-comments/issue-comments-list';
import { IssueCommentsSkeleton } from './issue-comments/issue-comments-skeleton';
import { IssueLikeButton } from './issue-like-button';

const statusLabels = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
} as const;

interface IssueDetailsProps {
  issueId: string;
}

export async function IssueDetails({ issueId }: IssueDetailsProps) {
  const issue = await getIssue({ id: issueId });

  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  const isAuthenticated = !!session?.user;

  async function handleCreateComment(text: string) {
    'use server';

    await createComment({ issueId, text });
  }

  return (
    <>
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
        <IssueCommentsForm
          onCreateComment={handleCreateComment}
          isAuthenticated={isAuthenticated}
        />
        <div className="mt-3">
          <Suspense fallback={<IssueCommentsSkeleton />}>
            <IssueCommentsList issueId={issue.id} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
