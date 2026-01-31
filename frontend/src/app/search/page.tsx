import SearchResultGrid from "@/components/pages/Search/search-results.grid";
import { Suspense } from "react";
import SearchResultHeader from "@/components/pages/Search/search-results.header";
import SearchResultsSkeleton from "@/components/ui/Loaders/search-page.skeleton";
import { SearchResults } from "@/types/types";

async function fetchResults(searchParams): Promise<SearchResults | null> {
  console.log(`process.env.NEXT_PUBLIC_API_LOCAL/search?${searchParams}`);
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

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] }>;
}) {
  const paramObjects = await searchParams;
  const urlParams = new URLSearchParams();

  Object.entries(paramObjects).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => urlParams.append(key, v));
    } else {
      urlParams.append(key, value);
    }
  });

  const response = fetchResults(urlParams);

  return (
    <section>
      <SearchResultHeader>
        <Suspense fallback={<SearchResultsSkeleton />}>
          <SearchResultGrid data={response} />
        </Suspense>
      </SearchResultHeader>
    </section>
  );
}
