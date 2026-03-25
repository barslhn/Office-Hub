export type Props = {
  name: React.ReactNode;
  department: string;
  zodiac: string;
  avatarUrl: string;
  selected: boolean;
  onToggleSelect: () => void;
};
