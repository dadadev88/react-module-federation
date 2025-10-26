import React from 'react';
import './Header.css';
import { Link, useLocation } from 'react-router-dom';

interface LikeEvent {
  total: number;
}

export const Header = () => {
  const [likes, setLikes] = React.useState(0);
  const location = useLocation();

  const handleLike = (event: Event) => {
    const { detail } = event as CustomEvent<LikeEvent>;
    console.log("Received like event from MFE BlogComments", detail);
    setLikes(detail.total);
  };

  React.useEffect(() => {
    window.addEventListener('like', handleLike);

    return () => {
      window.removeEventListener('like', handleLike);
    };
  }, []);

  return (
    <header className="Header">
      <h2>MFE BlogShell</h2>
      <ul className="Header__nav">
        <li className={location.pathname.startsWith("/home") ? "active" : ""}>
          <Link className="header-link" to="/home">Home</Link>
        </li>
        <li className={location.pathname.startsWith("/comments") ? "active" : ""}>
          <Link className="header-link" to="/comments">Comments</Link>
        </li>
      </ul>
      <ul>
        <li>Likes: <span className="Likes">{likes}</span></li>
      </ul>
    </header>
  );
};
