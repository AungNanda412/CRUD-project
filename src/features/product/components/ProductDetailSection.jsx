"use client";

import { fetchProduct, productApiUrl } from "@/services/product";
import { Loader2Icon } from "lucide-react";
import { useParams } from "next/navigation";
import useSWR from "swr";

const ProductDetailSection = () => {
  const { id } = useParams();

  const { data:product, isLoading, error } = useSWR(
    `${productApiUrl}/${id}`,
    fetchProduct
  );

  if (isLoading) {
    return (
      <section className="p-5">
        <Loader2Icon className=" animate-spin" />
      </section>
    );
  }
  if (error) {
    return (
      <section className="p-5">
        <div className="text-red-500">Failed to load product details.</div>
      </section>
    );
  }

  return (
    <section className="flex flex-col p-5">
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Product Detail</h2>   
      </div>
      <div className=" grid grid-cols-4">
        <div className="col-span-1">
          <table className="w-full">
          <tbody>
            <tr className="border-b">
              <td className="py-2 px-4 font-medium">Title</td>
              <td className="py-2 px-4">{product?.title}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4 font-medium">Price</td>
              <td className="py-2 px-4">${product?.price}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4 font-medium">Category</td>
              <td className="py-2 px-4">{product?.category}</td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailSection;
