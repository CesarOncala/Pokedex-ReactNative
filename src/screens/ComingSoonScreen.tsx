import { EmptyState } from '../components/EmptyState/EmptyState';

/** Placeholder for tabs that are not implemented yet, styled like the rest of the app. */
export function ComingSoonScreen({ title, icon }: { title: string; icon: string }) {
  return <EmptyState icon={icon} title={title} message="Coming soon" />;
}
