const LAYERS = 4;

export default function EdgeBlur() {
  return (
    <div className="edge-blur" aria-hidden="true">
      {Array.from({ length: LAYERS }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
