import { Header } from '@/components/header';
import { UserButton } from '@/components/header/user-button';

export default function IssueLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-405 flex-col gap-8 p-10">
      <Header>
        <UserButton />
      </Header>

      {children}
    </div>
  );
}
