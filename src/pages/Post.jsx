import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../Components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="py-2">
      <Container>
        <div className="w-full relative overflow-hidden rounded-xl border border-gray-200 bg-white p-3 mb-6">
          <img
            src={appwriteService.getFilePreview(post.featuredImage)}
            alt={post.title}
            className="w-full max-h-[420px] object-cover rounded-lg"
          />

          {isAuthor && (
            <div className="absolute right-5 top-5 flex gap-2">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-emerald-600">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>
        <div className="w-full mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 leading-7 text-gray-800">
          {parse(post.content)}
        </div>
      </Container>
    </div>
  ) : null;
}
