const MAX_TILT = 3.5;

function handlePointerMove(event) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
  card.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
}

function resetTilt(event) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

// Glass surface whose border lights up under the mouse. `tilt` adds the 3D lean.
function GlassCard({ as: Tag = "div", tilt = false, className = "", ...props }) {
  return (
    <Tag
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className={`glass rounded-2xl ${tilt ? "tilt" : ""} ${className}`}
      {...props}
    />
  );
}

export default GlassCard;
