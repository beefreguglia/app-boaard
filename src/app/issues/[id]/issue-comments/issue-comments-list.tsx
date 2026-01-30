import { formatDistanceToNow } from 'date-fns';

import { Comment } from '@/components/comment';
import { listIssuesComments } from '@/http/list-issue-comments';

interface IssueCommentsListProps {
  issueId: string;
}

export async function IssueCommentsList({ issueId }: IssueCommentsListProps) {
  const { comments } = await listIssuesComments({ issueId });

  if (comments.length === 0) {
    return (
      <p className="py-2 text-center text-navy-400 text-sm">No comments yet.</p>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <Comment.Root key={comment.id}>
          <Comment.Avatar src={comment.author.avatar} />
          <Comment.Content>
            <Comment.Header>
              <Comment.Author>{comment.author.name}</Comment.Author>
              <Comment.Time>
                {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
              </Comment.Time>
            </Comment.Header>
            <Comment.Text>{comment.text}</Comment.Text>
          </Comment.Content>
        </Comment.Root>
      ))}
    </div>
  );
}
