export function generateStaticParams() {
  return [{ slug: "getting-started-with-physics" }];
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-300 px-6 py-16">
      <p className="text-sm text-navy-muted">Article slug: {slug}</p>
    </div>
  );
}
