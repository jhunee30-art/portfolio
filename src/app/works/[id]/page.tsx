import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { works, getWorkById } from "@/data/works";
import PageShell from "@/components/layout/PageShell";
import WorkDetail from "@/components/works/WorkDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return works.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const work = getWorkById(id);
  if (!work) return { title: "Not Found" };
  return {
    title: work.title,
    description: work.description,
  };
}

export default async function WorkPage({ params }: Props) {
  const { id } = await params;
  const work = getWorkById(id);
  if (!work) notFound();

  return (
    <PageShell>
      <WorkDetail work={work} />
    </PageShell>
  );
}
