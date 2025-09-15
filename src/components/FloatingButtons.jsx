import { Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function FloatingButtons() {
  // styles for the floating container
  const style = {
    position: 'absolute',
    right: '1rem',
    bottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  };

  const btnClass = "btn btn-light rounded-circle shadow-lg";

  return (
    <div style={style}>
      <OverlayTrigger
        placement="left"
        overlay={<Tooltip>Remix</Tooltip>}
      >
        <Link to="/remix" className={btnClass + " p-3"}>
          <i className="bi bi-brush-fill fs-4"></i>
        </Link>
      </OverlayTrigger>

      <OverlayTrigger
        placement="left"
        overlay={<Tooltip>History</Tooltip>}
      >
        <Link to="/history" className={btnClass + " p-3"}>
          <i className="bi bi-clock-history fs-4"></i>
        </Link>
      </OverlayTrigger>

      <OverlayTrigger
        placement="left"
        overlay={<Tooltip>Like</Tooltip>}
      >
        <button className={btnClass + " p-3"}>
          <i className="bi bi-heart-fill fs-4 text-danger"></i>
        </button>
      </OverlayTrigger>

      <OverlayTrigger
        placement="left"
        overlay={<Tooltip>Share</Tooltip>}
      >
        <button className={btnClass + " p-3"}>
          <i className="bi bi-share-fill fs-4"></i>
        </button>
      </OverlayTrigger>
    </div>
  );
}
