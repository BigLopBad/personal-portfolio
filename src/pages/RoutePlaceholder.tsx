
interface RoutePlaceholderProps {
  title: string;
  description: string;
}

function RoutePlaceholder({
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <section className="route-placeholder">
      <span>PERSONAL PORTFOLIO / 2026</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

export default RoutePlaceholder;
