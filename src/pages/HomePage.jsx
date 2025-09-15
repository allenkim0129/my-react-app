export default function HomePage() {
  const videos = [
    {
      id: 1,
      title: "Funny Cat",
      src: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      title: "Epic Win",
      src: "https://www.w3schools.com/html/movie.mp4",
    },
  ];

  return (
    <div className="page-content bg-light">
      <div className="w-100" style={{ maxWidth: "500px" }}>
        {videos.map((video) => (
          <div
            key={video.id}
            className="mb-4 p-3 bg-white rounded shadow-sm border"
          >
            <video
              controls
              className="w-100 rounded"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
            <h6 className="mt-2 text-center">{video.title}</h6>
          </div>
        ))}
      </div>
    </div>
  );
}
