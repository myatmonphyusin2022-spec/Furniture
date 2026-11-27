import type { Post } from "@/types";
import { Link } from "react-router";

interface Postprops {
  posts: Post[];
}

function BlogPostList({ posts }: Postprops) {
  return (
    <div className="my-8 grid grid-cols-1 gap-16 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-3">
      {posts.map((post) => {
        const authorName =
          typeof post.author === "string" ? post.author : post.author.fullName;

        return (
          <Link to={`/blogs/${post.id}`} key={post.id}>
            <img
              src={post.image}
              alt="Blog Post"
              className="mb-4 w-full rounded-xl"
            />
            <h2 className="line-clamp-1 text-xl font-extrabold">
              {post.title}
            </h2>
            <h3 className="my-2 line-clamp-3 text-base font-normal">
              {post.content}
            </h3>
            <div className="text-sm">
              <span>
                by <span className="font-semibold"> {authorName} </span> on
                <span className="font-semibold"> {post.updatedAt}</span>
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default BlogPostList;
