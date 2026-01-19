import { ArchiveIcon } from 'lucide-react';

import { Section } from '@/components/section';

export default function Home() {
  return (
    <div className="mx-auto flex h-dvh max-w-405 flex-col p-10">
      <div />

      <main className="grid flex-1 grid-cols-4 items-stretch gap-5">
        <Section.Root>
          <Section.Header>
            <Section.Title>
              <ArchiveIcon className="size-3" />
              Backlog
            </Section.Title>
            <Section.IssueCount>16</Section.IssueCount>
          </Section.Header>

          <Section.Content>
            <div>card 1</div>
          </Section.Content>
        </Section.Root>
      </main>
    </div>
  );
}
