
import React, { useState } from "react";

interface CommentProps {
  comment: any;
  addLike?: () => void;
  removeLike?: () => void;
}

export const CommentItem = ({ comment, addLike, removeLike }: CommentProps) => {
  const [ isLike, setIsLike ] = useState(false);

  const handleLike = () => {
    setIsLike(!isLike);
    isLike ? removeLike?.() : addLike?.();
  };

  return (
    <li className="Comment" key={comment.id}>
      <h3>{comment.name}</h3>
      <p>{comment.comment}</p>
      <button
        className={isLike ? "like" : "dislike"}
        onClick={() => handleLike()}
        type="button">
        Like {isLike ? "👍🏽" : "👎🏽"}
      </button>
    </li>
  );
};