/**
 * Fixed atmospheric layer: two slow-drifting colour blooms plus a faint dot
 * field. Pure CSS, no JS, sits behind everything at z-index -10.
 */
export function Aura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="aura-blob aura-a" />
      <div className="aura-blob aura-b" />
      <div className="aura-blob aura-c" />
      <div className="aura-dots" />
      <div className="aura-vignette" />
    </div>
  );
}
