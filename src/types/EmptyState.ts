export type EmptyStateProps = {
  title: string;
  description?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryHrefLabel?: string;
  secondaryHref?: string;
  icon?: React.ReactNode;
};