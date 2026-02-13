import SearchResultGrid from "@/components/pages/Search/search-results.grid";
import { Suspense } from "react";
import SearchResultHeader from "@/components/pages/Search/search-results.header";
import SearchResultsSkeleton from "@/components/ui/Loaders/search-page.skeleton";
import { SearchResults } from "@/types/types";

async function fetchResults(
  searchParams: URLSearchParams,
): Promise<SearchResults | null> {
  try {
    const response = await fetch(
      `${process.env.API_LOCAL}/search?${searchParams}`,
      {
        method: "GET",
      },
    );

    if (!response.ok) {
      console.error(response.status);
      throw new Error(`Unsuccesful`);
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

type SearchParams = {
  q: string;
  [key: string]: string | string[];
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const paramObjects = await searchParams;
  const urlParams = new URLSearchParams();
  const searchKey = urlParams.toString();

  Object.entries(paramObjects).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => urlParams.append(key, v));
    } else {
      urlParams.append(key, value);
    }
  });
  const response = fetchResults(urlParams);

  return (
    <SearchResultHeader query={paramObjects.q}>
      <Suspense key={searchKey} fallback={<SearchResultsSkeleton />}>
        <SearchResultGrid
          key={paramObjects.q}
          data={response}
          searchQuery={paramObjects.q}
        />
      </Suspense>
    </SearchResultHeader>
  );
}
