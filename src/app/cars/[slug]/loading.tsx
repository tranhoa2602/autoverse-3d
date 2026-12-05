// Viewer-shaped placeholder while the car loads.
export default function Loading() {
  return (
    <div className="container" aria-busy="true" style={{ paddingTop: 40 }}>
      <div className="skel" style={{ height: 48, width: "45%" }} />
      <div className="skel" style={{ aspectRatio: "16/8", marginTop: 24 }} />
      <div className="skel skel-line" /><div className="skel skel-line short" />
    </div>
  );
}
