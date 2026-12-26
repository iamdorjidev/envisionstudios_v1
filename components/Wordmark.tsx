/**
 * The "enVision STUDIO" wordmark from the logo artwork. Sized by font-size on
 * the element or a parent, so it scales with the surrounding lockup.
 */
export default function Wordmark({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === 'dark' ? '/brand/wordmark-dark.png' : '/brand/wordmark.png'}
      alt=""
      aria-hidden="true"
      width={857}
      height={209}
      className={`wordmark-img${className ? ` ${className}` : ''}`}
      draggable={false}
    />
  );
}
