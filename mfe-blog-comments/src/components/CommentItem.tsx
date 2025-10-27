
import React, { useCallback, useState } from "react";
import { GrLike, GrDislike } from "react-icons/gr";
import { useLocation } from "react-router-dom";

interface CommentProps {
  comment: any;
  primaryColor: string;
  bgColor: string;
  addLike?: () => void;
  removeLike?: () => void;
}

export const CommentItem = ({ comment, primaryColor, bgColor, addLike, removeLike }: CommentProps) => {
  const [ isLike, setIsLike ] = useState<boolean | null>(null);

  const handleLike = () => {
    setIsLike(isLike === null || !isLike);
    isLike ? removeLike?.() : addLike?.();
  };

  return (
    <li className="shadow-lg mb-2 rounded-lg" key={comment.id}>
      <h3 className={"text-xl text-white p-2 rounded-t-lg " + bgColor}>{comment.name}</h3>
      <p className="text-lg my-2 p-2">{comment.comment}</p>
      <div className="flex justify-end p-2 rounded-b-lg">
        <button
          className={
            "p-2 font-bold border rounded rounded-full flex items-center justify-center gap-2 "
            + `border-${primaryColor}-500 ${isLike ? bgColor : "bg-white"}`
          }
          onClick={() => handleLike()}
          type="button">
          {(isLike === null  || !isLike) ? <GrLike size={20} color={isLike ? "white" : primaryColor} /> : <GrDislike size={20} />}
        </button>
      </div>
    </li>
  );
};