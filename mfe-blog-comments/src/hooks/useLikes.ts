import React from "react";


class LikePayload {
  total: number;

  constructor(total: number) {
    this.total = total;
  }
}

export const useLikes = () => {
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

  return { likes, addLike, removeLike };
};