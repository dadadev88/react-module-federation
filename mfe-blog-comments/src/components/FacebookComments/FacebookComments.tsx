import React from "react";
import { CommentItem } from "../CommentItem/CommentItem";
import "./FacebookComments.css";

class LikePayload {
  total: number;

  constructor(total: number) {
    this.total = total;
  }
}

const comments = [
  { id: 1, name: "John Doe", comment: "This is a comment", },
  { id: 2, name: "Jane Doe", comment: "This is another comment", },
];

const useLikes = () => {
  const [likes, setLikes] = React.useState(0);

  const dispatchLike = (total: number) => {
    const payload = new LikePayload(total);
    console.log("Sending like event to BlogShell", payload);
    window.dispatchEvent(new CustomEvent("like", { detail: payload }));
  };

  const addLike = () => {
    dispatchLike(likes + 1);
    setLikes(likes + 1);
  };

  const removeLike = () => {
    dispatchLike(likes - 1);
    setLikes(likes - 1);
  };

  return { likes, addLike, removeLike};
};

export const FacebookComments = () => {
  const { likes, addLike, removeLike } = useLikes();

  return (
    <section className="Comments">
      <h2>MFE BlogComments (Facebook)</h2>
      <p>Likes: {likes}</p>
      <ul>
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            addLike={addLike}
            removeLike={removeLike}
          />
        ))}
      </ul>
    </section>
  );
};
