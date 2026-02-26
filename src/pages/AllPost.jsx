import React, { useState, useEffect } from "react";
import { Container, PostCard } from "../Components";
import appwriteService from "../appwrite/config";

function AllPost() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);
  return (
    <div className="w-full py-2">
      <Container>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
          <p className="mt-1 text-sm text-gray-500">Browse all published blog posts.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {posts.map((post) => (
          <div key={post.$id}>
            <PostCard {...post} />
          </div>
        ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPost;
