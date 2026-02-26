import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="h-full w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div className="w-full mb-4 overflow-hidden rounded-lg bg-gray-100">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="h-44 w-full object-cover"
          />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
