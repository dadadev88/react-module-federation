import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LikeEvent {
  total: number;
}

const HEADER_LINKS = [
  { path: "/home", label: "Home" },
  { path: "/comments", label: "Comments" },
  { path: "/agencies-reto", label: "Agencies" },
];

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
    <header className="flex justify-between items-center bg-gray-800 text-white p-4">
      <h2>MFE BlogShell</h2>
      <ul className="flex gap-4">
        {HEADER_LINKS.map((link) => (
          <li key={link.path} className={location.pathname.startsWith(link.path) ? "text-blue-500" : "opacity-50"}>
            <Link className="header-link" to={link.path}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <ul>
        <li>Likes: <span className="w-6 h-6 inline-flex items-center justify-center bg-red-600 text-white rounded-full">{likes}</span></li>
      </ul>
    </header>
  );
};
