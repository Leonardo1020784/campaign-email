import Sidebar from "./components/sidebar";
import Header from "./components/header";
import Campaign from "./components/campaign";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />
        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <Campaign />
        </main>
      </div>
    </div>
  );
}