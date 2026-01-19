import { ArchiveIcon, MessageCircleIcon, ThumbsUpIcon } from 'lucide-react';

import { Card } from '@/components/card';
import { Section } from '@/components/section';

export default function Home() {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-405 flex-col gap-8 p-10">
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
            <Card.Root>
              <Card.Header>
                <Card.Number>ECO-001</Card.Number>
                <Card.Title>Implementar cartão de credito</Card.Title>
              </Card.Header>
              <Card.Footer>
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-navy-600 px-2.5 py-1 text-navy-100"
                >
                  <ThumbsUpIcon className="size-3" />
                  <span className="text-sm">12</span>
                </button>
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-navy-600 px-2.5 py-1 text-navy-100"
                >
                  <MessageCircleIcon className="size-3" />
                  <span className="text-sm">6</span>
                </button>
              </Card.Footer>
            </Card.Root>
          </Section.Content>
        </Section.Root>
      </main>
    </div>
  );
}
