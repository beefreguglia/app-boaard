'use client';

import { Loader2Icon, LogInIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

export function UserButton() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  async function handleSignIn() {
    await authClient.signIn.social({ provider: 'github', callbackURL: '/' });
  }

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          u;
        },
      },
    });
  }

  return (
    <>
      {isPending ? (
        <div className="flex size-8 items-center justify-center rounded-full border border-navy-500 bg-navy-700">
          <Loader2Icon className="size-3.5 animate-spin text-navy-200" />
        </div>
      ) : session?.user ? (
        <button
          type="button"
          onClick={handleSignOut}
          className="size-8 cursor-pointer overflow-hidden rounded-full border-2 border-transparent transition-colors duration-150 hover:border-navy-200"
        >
          {/** biome-ignore lint/performance/noImgElement: Github already optimizes the image */}
          <img
            src={session.user.image ?? ''}
            alt={session.user.name}
            className="size-8 rounded-full"
          />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleSignIn}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700 transition-colors duration-150 hover:bg-navy-600"
        >
          <LogInIcon className="size-3.5 text-navy-200" />
        </button>
      )}
    </>
  );
}
