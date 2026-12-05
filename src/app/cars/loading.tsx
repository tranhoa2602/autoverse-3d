// Card-shaped placeholders while the filtered list loads.
export default function Loading() {
  return (
    <div className="container" aria-busy="true">
      <header className="page-head"><div className="skel" style={{ height: 64, width: "50%" }} /></header>
      <div className="grid" style={{ marginTop: 32 }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}><div className="skel" style={{ aspectRatio: "16/10" }} /><div className="skel skel-line" /><div className="skel skel-line short" /></div>
        ))}
      </div>
    </div>
  );
}
