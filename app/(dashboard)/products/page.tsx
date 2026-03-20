import Link from "next/link";

export default function ProductsPage() {
  const products = [
    { id: "1", name: "Assinatura Premium" },
    { id: "2", name: "Pack de Templates" },
    { id: "3", name: "Consultoria Individual" },
  ];

  return (
    <div>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`}>
              <strong>{product.name}</strong>
              <br />
              <span>Ver detalhes</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}