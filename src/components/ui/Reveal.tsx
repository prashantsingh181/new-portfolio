type Props = {
  children: React.ReactNode;
  className?: string;
  /** delay in ms before the element animates in */
  delay?: number;
};

/**
 * Fades + rises its children into view the first time they enter the viewport.
 *
 * This is a plain server component: it only renders the `.reveal` wrapper.
 * A single <RevealObserver /> in the root layout watches every `.reveal`
 * element, so the page doesn't hydrate one client component per wrapper.
 * Without JavaScript, content stays visible (see globals.css).
 */
export default function Reveal({ children, className = "", delay = 0 }: Props) {
  return (
    <div className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
