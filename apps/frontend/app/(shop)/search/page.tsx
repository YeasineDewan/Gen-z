interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Search</h1>
      {q && <p className="text-muted-foreground mb-4">Results for: {q}</p>}
      <p className="text-muted-foreground">Search page coming soon...</p>
    </div>
  );
}

