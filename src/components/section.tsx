import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

interface SectionRootProps extends ComponentProps<'div'> {}

function SectionRoot({ className, ...props }: SectionRootProps) {
  return (
    <div
      className={twMerge(
        'relative flex flex-col gap-1 rounded-xl border-[0.5px] border-navy-500 bg-navy-800 pt-3',
        className
      )}
      {...props}
    />
  );
}

interface SectionHeaderProps extends ComponentProps<'div'> {}

function SectionHeader({ className, ...props }: SectionHeaderProps) {
  return (
    <div
      className={twMerge('flex items-center justify-between px-3', className)}
      {...props}
    />
  );
}

interface SectionTitleProps extends ComponentProps<'span'> {}

function SectionTitle({ className, ...props }: SectionTitleProps) {
  return (
    <span
      className={twMerge(
        'flex items-center gap-2 rounded-lg bg-navy-700 px-3 py-1.5 text-xs',
        className
      )}
      {...props}
    />
  );
}

interface SectionIssueCountProps extends ComponentProps<'span'> {}

function SectionIssueCount({ className, ...props }: SectionIssueCountProps) {
  return (
    <span className={twMerge('text-navy-200 text-xs', className)} {...props} />
  );
}

interface SectionContentProps extends ComponentProps<'div'> {}

function SectionContent({ className, ...props }: SectionContentProps) {
  return (
    <div
      className={twMerge(
        'scrollbar scrollbar-thumb-navy-600 scrollbar-track-transparent absolute inset-0 top-10 flex flex-col gap-2.5 overflow-y-auto p-3',
        className
      )}
      {...props}
    />
  );
}

export const Section = {
  Root: SectionRoot,
  Header: SectionHeader,
  Title: SectionTitle,
  IssueCount: SectionIssueCount,
  Content: SectionContent,
};
