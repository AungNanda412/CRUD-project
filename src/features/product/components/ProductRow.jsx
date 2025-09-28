import { Button } from "@/components/ui/button";
import { destoryProduct, productApiUrl } from "@/services/product";
import { ArrowRight, Edit, Trash, Trash2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import { useSWRConfig } from "swr";

const ProductRow = ({ product: { id, title, category, price } }) => {
  const { mutate } = useSWRConfig();

  const handleDelete = async () => {
    try {
      const res = await destoryProduct(id);

      if (!res.ok) {
        throw new Error("Product Delete api fail");
      }

      toast.success("Product successfully deleted.");

      mutate(productApiUrl);
    } catch (e) {
      toast.error("Fail to delete");
    }
  };

  return (
    <tr className="border-b hover:bg-gray-100">
      <td className="px-4 py-2">{id}</td>
      <td className="px-4 py-2 font-semibold">{title}</td>
      <td className="px-4 py-2 text-gray-600">{category}</td>
      <td className="px-4 py-2 text-right">${price}</td>
      <td className="px-4 py-2 flex flex-row gap-2">
        <Link href={`/product/${id}/edit`}>
          <Button variant={`outline`}>
            <Edit />
          </Button>
        </Link>
        <Button variant={`outline`} onClick={handleDelete}>
          <Trash2 />
        </Button>
        <Link href={`/product/${id}`}>
          <Button variant={"outline"}>
            <ArrowRight />
          </Button>
        </Link>
      </td>
    </tr>
  );
};

export default ProductRow;
