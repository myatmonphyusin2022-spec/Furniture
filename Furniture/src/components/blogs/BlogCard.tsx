import type { Post } from "@/types";
import { Link } from "react-router";

interface Postprops {
  posts: Post[];
}

function BlogCard({ posts }: Postprops) {
  return (
    <div className="my-8 grid grid-cols-1 gap-8 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-3">
      {posts.map((post) => (
        <Link to={`/blogs/${post.id}`} key={post.id}>
          <img
            src={post.image}
            alt="Blog Post"
            className="mb-4 w-full rounded-2xl"
          />
          <h3 className="ml-4 line-clamp-1 font-semibold">{post.title}</h3>
          <div className="mt-2 ml-4 text-sm">
            <span>
              by{" "}
              <span className="font-semibold">
                {typeof post.author === "string"
                  ? post.author
                  : post.author.fullName}
              </span>{" "}
              on
              <span className="font-semibold"> {post.updatedAt}</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default BlogCard;
