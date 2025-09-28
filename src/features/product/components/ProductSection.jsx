"use client";

import { fetchProduct, productApiUrl } from "@/services/product";
import useSWR from "swr";
import ProductRow from "./ProductRow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const ProductSection = () => {
  const {
    data: products,
    isLoading,
    error,
  } = useSWR(productApiUrl, fetchProduct);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  console.log(products);
  return (
    <section className="p-4">
      <div className="flex justify-between items-center mb-5">
        <div>
          <Input placeholder="Search Product" />
        </div>
        <div>
          <Link href={`/product/create`}>
            <Button>Create Product</Button>
          </Link>
        </div>
      </div>
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">
              #
            </th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">
              Title
            </th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">
              Category
            </th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">
              Price
            </th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} />
          ))}
        </tbody>
      </table>
      <div></div>
    </section>
  );
};

export default ProductSection;
