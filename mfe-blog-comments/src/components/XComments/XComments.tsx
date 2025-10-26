import React from "react";
import { CommentItem } from "../CommentItem/CommentItem";

const comments = [
  { id: 1, name: "John Doe", comment: "This is a comment" },
  { id: 2, name: "Jane Doe", comment: "This is another comment" },
];

export const XComments = () => {

  return (
    <section className="CommentsX">
      <h2>MFE BlogComments (X)</h2>
      <ul>
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
          />
        ))}
      </ul>
    </section>
  );
};