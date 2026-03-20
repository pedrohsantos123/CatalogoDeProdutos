import Link from "next/link";

interface ProductDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { id } = await params;

  return (
    <div>
      <h1>Detalhes do Produto</h1>

      <p>ID do produto: {id}</p>

      <Link href="/products">
        Voltar para produtos
      </Link>
    </div>
  );
}