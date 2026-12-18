/**
 * The "enVision STUDIO" wordmark set as live text in the brand font, so it
 * stays sharp at any size. Size it with font-size on the element or a parent.
 */
export default function Wordmark({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span className={`wordmark wordmark--${tone}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <span className="wordmark-name">
        en<span className="wordmark-v">V</span>ision
      </span>
      <span className="wordmark-studio">STUDIO</span>
    </span>
  );
}
