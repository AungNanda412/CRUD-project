"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

const HomePage = () => {
  return (
    <div className="p-5">
      <Link href={`http://localhost:3000/product`}>
        <Button>Products</Button>
      </Link>
      
    </div>
  )
}

export default HomePage
