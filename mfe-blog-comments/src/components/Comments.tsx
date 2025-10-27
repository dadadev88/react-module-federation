import React from "react";
import { CommentItem } from "./CommentItem";
import { useLikes } from "../hooks/useLikes";
import { Comment } from "../types/types";
import { CgProfile } from "react-icons/cg";
import { GrLike } from "react-icons/gr";


interface CommentsProps {
  title: string;
  comments: Comment[];
  primaryColor: string;
  textColor: string;
  bgColor: string;
}

export const Comments = ({ title, comments, primaryColor, textColor, bgColor }: CommentsProps) => {
  const primaryColorClass = "text-" + primaryColor;
  const textColorClass = "text-" + textColor;
  return (
    <section className="relative isolate overflow-hidden p-6">
      <h1 className="text-2xl font-bold text-white text-center mb-6">{title}</h1>
      <div className={"mx-auto max-w-2xl lg:max-w-4xl rounded-lg p-6 " + bgColor}>
        {comments.map((comment, i) => (
          <figure key={comment.id}>
            <figcaption className="mt-10 flex justify-center items-center">
              <CgProfile size={30} className={primaryColorClass}/>
              <span className={primaryColorClass + " ml-2"}> {comment.name} </span>
            </figcaption>
            <blockquote className="text-center text-lg sm:text-xl max-w-xl mx-auto my-4 flex flex-col items-center">
              <p className={textColorClass + " text-sm"}>{comment.comment}</p>
              {i === 0 && <div className="mt-10 border-t border-gray-800 pt-4 max-w-lg mx-auto"></div>}
            </blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
};

