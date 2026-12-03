import CityExplorer from "@/components/CityExplorer";
import ErrorBoundary from "@/components/ErrorBoundary";

export default function Home() {
  return (
    <ErrorBoundary>
      <CityExplorer />
    </ErrorBoundary>
  );
}
