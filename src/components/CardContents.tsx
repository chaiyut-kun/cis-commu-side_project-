import Avatar from "./Avatar";
import Divider from "./Divider";
import { useEffect, useState } from "react";
import { getStatusById, LikePost } from "../services/apiService";
import axios from "axios";
import { userData } from "../services/user";

type FeedCardProps = {
  email: string;
  content: string;
  likes: [];
  statusId: string;
  // comments: [{ email: string; content: string }];
};

export function FeedCard({ statusId, email, content}: FeedCardProps) {
  const shortEmail = email.slice(0, email.indexOf("."));
  const [isLiked, setIsLiked] = useState(false);

  // check if User is liked this post
  const UserLiked = async () => {
    const thisUser = userData()
    const response = await getStatusById(statusId)
    const likes = response.data.like

    console.log(response)
    
    likes.map((user) => {
      if (user.email === thisUser.email) {
        setIsLiked(true)
      }
    })
  }

  const handleLike = async () => {
    const response = await LikePost(statusId)
    setIsLiked(!isLiked)
    console.log(response)
  }
  
  useEffect(() => {
    // Fetch initial like status from API
    // const fetchLikeStatus = async () => {
    //   try {
    //        const response = await LikePost(statusId);
    //        console.log(response.data);
    //   } catch (error) {
    //     console.error("Error fetching like status:", error);
    //   }
    // };
    
    // fetchLikeStatus();
    UserLiked()
  }, [isLiked]);

  return (
    // card
    <div className="border border-gray-200 bg-white rounded-xl">
      <section className="px-6 py-2 ">
        {/* header (avatar & Short Email)*/}
        <section className="flex gap-2 py-1 items-center">
          <Avatar name={email} />
          <p className="text-xl capitalize ">{shortEmail}</p>
        </section>
        <Divider />
        <section className="py-2 px-1">
          <p>{content}</p>
        </section>
      </section>
      {/* action button group */}
      <section className="grid grid-cols-2">
        {/* like button */}
        <button
          className="group text-blue-500 py-2 flex items-center justify-center gap-1"
          onClick={handleLike}

        >
          <i
            className={`bi ${isLiked ? "bi-hand-thumbs-up-fill" : "bi-hand-thumbs-up"} transition-transform group-hover:scale-120`}
          ></i>
          Like
        </button>

        {/* comment button */}
        <button className="group text-blue-500 py-2 flex items-center justify-center gap-1">
          <i className="bi bi-chat-dots transition-transform group-hover:scale-125"></i>
          Comment
        </button>
      </section>
    </div>
  );
}
