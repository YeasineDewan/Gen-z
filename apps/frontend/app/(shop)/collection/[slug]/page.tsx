interface CollectionPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Collection: {slug}</h1>
      <p className="text-muted-foreground">Collection details page coming soon...</p>
    </div>
  );
}

