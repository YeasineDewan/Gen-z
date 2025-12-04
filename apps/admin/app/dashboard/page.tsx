export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Total Sales</h2>
            <p className="text-3xl font-bold">$0.00</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Orders</h2>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Products</h2>
            <p className="text-3xl font-bold">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

