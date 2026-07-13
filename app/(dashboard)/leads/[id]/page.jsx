import LeadDetailView from "@/components/leads/LeadDetailView";
export default async function LeadDetailPage({ params }) {
  const { id } = await params;
  return <LeadDetailView id={id} />;
}
