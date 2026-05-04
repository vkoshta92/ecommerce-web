import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const subcategory = searchParams.get("subcategory");
  const id = searchParams.get("id");

  try {
    const client = await connectToDatabase();
    const db = client.db();
    const productsCollection = db.collection("products");

    if (id) {
      const product = await productsCollection.findOne({ id });
      return NextResponse.json(product || null);
    }

    const query: any = {};
    if (category) query.category = { $regex: new RegExp(`^${category}$`, "i") };
    if (subcategory) query.subcategory = { $regex: new RegExp(`^${subcategory}$`, "i") };

    const products = await productsCollection.find(query).toArray();
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
