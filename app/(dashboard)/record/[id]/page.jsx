import RecordDetailView from "@/components/RecordDetailView";

export default async function RecordPage({ params }) {
  const { id } = await params;
  return <RecordDetailView id={id} backLabel="Back to list" />;
}
