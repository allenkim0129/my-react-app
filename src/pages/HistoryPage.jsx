export default function HistoryPage() {
  return (
    <div className="h-full flex items-center justify-center bg-black">
      <video controls autoPlay className="w-full h-full object-contain">
        <source src="/sample-history.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
