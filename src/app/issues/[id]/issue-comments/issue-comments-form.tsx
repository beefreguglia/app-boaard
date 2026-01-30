'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2Icon, MessageCirclePlusIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Input } from '@/components/input';

const createCommentSchema = z.object({
  text: z.string().min(1, 'Comment cannot be empty'),
});

type CreateCommentSchema = z.Infer<typeof createCommentSchema>;

interface IssueCommentsFormProps {
  onCreateComment: (text: string) => Promise<void>;
  isAuthenticated: boolean;
}

export function IssueCommentsForm({
  onCreateComment,
  isAuthenticated,
}: IssueCommentsFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateCommentSchema>({
    resolver: zodResolver(createCommentSchema),
  });

  async function handleCreateComment({ text }: CreateCommentSchema) {
    await onCreateComment(text);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(handleCreateComment)}
      className="relative w-full"
    >
      <Input
        className="h-11 w-full bg-navy-700 pr-24"
        placeholder={
          !isAuthenticated ? 'Sign in to comment...' : 'Leave a comment...'
        }
        disabled={isSubmitting || !isAuthenticated}
        {...register('text')}
      />
      {errors?.text && (
        <span className="mt-1 text-red-400 text-xs">{errors.text.message}</span>
      )}
      <button
        type="submit"
        disabled={isSubmitting || !isAuthenticated}
        className="-translate-y-1/2 absolute top-1/2 right-3 flex cursor-pointer items-center gap-2 text-indigo-400 text-xs hover:text-indigo-300 disabled:opacity-50"
      >
        Publish
        {isSubmitting ? (
          <Loader2Icon className="size-3 animate-spin" />
        ) : (
          <MessageCirclePlusIcon className="size-3" />
        )}
      </button>
    </form>
  );
}
