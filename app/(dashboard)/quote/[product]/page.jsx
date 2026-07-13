import QuoteFlow from "@/components/quote/QuoteFlow";

export default async function QuotePage({ params }) {
  const { product } = await params;
  return <QuoteFlow product={product} />;
}
