import Autoplay from "embla-carousel-autoplay";
import { Link } from "react-router";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Product } from "@/types";
import { resolveImageUrl } from "@/lib/utils";

interface ProductProps {
  products: Product[];
}

export default function CarouselCard({ products }: ProductProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <Carousel
      className="w-full"
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
      <CarouselContent className="-ml-1">
        {products.map((product) => {
          const slideImageUrl = resolveImageUrl(product.images?.[0]);

          return (
            <CarouselItem key={product.id} className="pl-1 lg:basis-1/3">
              <div className="flex gap-4 p-4 lg:px-4">
                <img
                  src={slideImageUrl || undefined}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="size-28 rounded-md object-cover"
                />
                <div>
                  <h3 className="line-clamp-1 text-sm font-bold">
                    {product.name}
                  </h3>
                  <p className="my-2 line-clamp-2 text-sm text-gray-600">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.id}`}
                    className="text-sm font-semibold hover:underline"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
