/**
 * The room the panels float in: wall, floor, a key light, window light and
 * film grain. Pure CSS (see .backdrop in globals.css), fixed behind everything.
 */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="backdrop">
      <div className="backdrop-beams" />
      <div className="backdrop-grain" />
    </div>
  );
}
