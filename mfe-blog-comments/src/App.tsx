import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Comments } from './components/Comments';
import { Comment } from './types/types';


const HEADER_COMMENTS_LINKS = [
  { path: "/comments/facebook", label: "Facebook" },
  { path: "/comments/x", label: "X" }
];

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-gray-800 text-white p-4 opacity-80">
      <nav>
        <ul className="flex gap-4 justify-center">
          {HEADER_COMMENTS_LINKS.map((link) => (
            <li>
              <Link className={
                "hover:text-gray-100 transition-colors duration-200 "
                + (location.pathname === link.path ? "text-blue-500 opacity-100" : "opacity-50")
              } to={link.path}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

const BlogCommentsApp: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
    </>
  );
};

const FACEBOOK_COMMENTS: Comment[] = [
  { id: 1, name: "John Doe", comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem nesciunt soluta perferendis molestias sunt praesentium iure at doloremque quas, adipisci nostrum ullam ducimus iusto quasi, accusamus quae, aut omnis qui?" },
  { id: 2, name: "Jane Doe", comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem nesciunt soluta perferendis molestias sunt praesentium iure at doloremque quas, adipisci nostrum ullam ducimus iusto quasi, accusamus quae, aut omnis qui?" },
];

const X_COMMENTS: Comment[] = [
  { id: 1, name: "John Doe", comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem nesciunt soluta perferendis molestias sunt praesentium" },
  { id: 2, name: "Jane Doe", comment: "Lorem ipsum dolor. Voluptatem ullam ducimus iusto quasi, accusamus quae, aut omnis qui?" },
];



const App: React.FC = () => {
  return (
    <Routes>
      <Route path="*" element={
        <BlogCommentsApp children={
          <Routes>
            <Route path="/facebook" element={<Comments
              title="Facebook Comments"
              comments={FACEBOOK_COMMENTS}
              primaryColor="blue-500"
              textColor="gray-800"
              bgColor="bg-gray-200"
            />} />
            <Route path="/x" element={<Comments
              title="X Comments"
              comments={X_COMMENTS}
              primaryColor="gray-500"
              textColor="gray-200"
              bgColor="bg-black"
            />} />
            <Route path="*" element={<Navigate to="/comments/facebook" />} />
          </Routes>
        } />
      } />
    </Routes>
  );
};

export default App;