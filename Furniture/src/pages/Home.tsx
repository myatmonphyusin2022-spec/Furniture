import { Link, useLoaderData } from "react-router-dom";
import Couch from "@/data/images/couch.png";
import { Button } from "@/components/ui/button";

import CarouselCard from "@/components/products/CarouselCard";
import { products } from "@/data/products";
import { posts } from "@/data/posts";
import BlogCard from "@/components/blogs/BlogCard";
import ProductCard from "@/components/products/ProductCard";
import type { Product } from "@/types";

type HomeLoaderData = {
  productsData?: { products?: Product[] } | null;
  postData?: unknown;
};

const formattedPosts = posts.map((post) => ({
  ...post,
  author:
    typeof post.author === "string" ? { fullName: post.author } : post.author,
}));

const samplePosts = formattedPosts.slice(0, 3);
const sampleProducts = products.slice(0, 4).map((product, index) => ({
  ...product,
  id: Number(product.id) || index + 1,
  images: Array.isArray(product.images)
    ? product.images.map((img, imgIndex) =>
        typeof img === "string" ? { id: imgIndex + 1, path: img } : img,
      )
    : [],
}));

function SectionTitle({
  title,
  href,
  sideText,
}: {
  title: string;
  href: string;
  sideText: string;
}) {
  return (
    <div className="mt-28 mb-10 flex flex-col px-4 md:flex-row md:justify-between md:px-0 lg:flex-row lg:justify-between">
      <h2 className="mb-4 text-2xl font-bold md:mb-0">{title}</h2>
      <Link to={href} className="text-muted-foreground font-semibold">
        {sideText}
      </Link>
    </div>
  );
}

function Home() {
  const { productsData } = (useLoaderData() as HomeLoaderData) ?? {};
  return (
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row lg:justify-between">
        {/* text Section */}
        <div className="my-8 text-center lg:mt-16 lg:mb-0 lg:w-2/5 lg:text-left">
          <div className="space-y-8">
            <h4 className="text-own text-4xl font-extrabold lg:text-6xl">
              Modern Interior Design Studio
            </h4>

            <p className="text-own">
              Furniture is an essential component of any living space, providing
              functionality, comfort, and asthetic appeal.
            </p>

            <div className="mt-6">
              <Button
                asChild
                className="mr-2 rounded-full bg-orange-300 px-8 py-6 text-base font-bold"
              >
                <Link to="#">Shop Now</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="text-own rounded-full px-8 py-6 text-base font-bold"
              >
                <Link to="#">Explore</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* image section */}
        <img src={Couch} alt="Couch" className="w-full lg:w-3/5" />
      </div>

      <CarouselCard products={productsData?.products ?? []} />
      <SectionTitle
        title="Featured Products"
        href="/products"
        sideText="View All Products"
      />
      <div className="grid grid-cols-1 gap-10 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-4">
        {sampleProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>

      <SectionTitle
        title="Recent Blog"
        href="/blogs"
        sideText="View All Posts"
      />
      <BlogCard posts={samplePosts} />
    </div>
  );
}

export default Home;
