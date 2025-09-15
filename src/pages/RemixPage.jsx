import { useRef, useEffect, useState } from "react";

export default function RemixPage() {
  const videoRef = useRef(null);
  const [filter, setFilter] = useState("none");

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(err => console.error("Camera error:", err));
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
        style={{ filter }}
      />
      <div className="absolute bottom-10 flex gap-4">
        <button onClick={() => setFilter("none")} className="p-2 bg-white rounded">Normal</button>
        <button onClick={() => setFilter("grayscale(1)")} className="p-2 bg-white rounded">Gray</button>
        <button onClick={() => setFilter("sepia(1)")} className="p-2 bg-white rounded">Sepia</button>
      </div>
    </div>
  );
}
