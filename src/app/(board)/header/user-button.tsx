import { Loader2Icon, LogInIcon } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

export function UserButton() {
  const { data: session, isPending } = authClient.useSession();

  async function handleSignIn() {
    await authClient.signIn.social({ provider: 'github', callbackURL: '/' });
  }

  async function handleSignOut() {
    await authClient.signOut();
  }

  return (
    <>
      {isPending ? (
        <div className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700">
          <Loader2Icon className="size-3.5 animate-spin text-navy-200" />
        </div>
      ) : session?.user ? (
        <button
          type="button"
          onClick={handleSignOut}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-500 bg-navy-700 transition-colors duration-150 hover:bg-navy-600"
        >
          <img
            src={session.user.image ?? ''}
            className="size-8 rounded-full"
            alt={session.user.name}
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
