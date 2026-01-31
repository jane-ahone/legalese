import React, { useEffect, useState } from "react";

interface FetchType<T> {
  data: T | any;
  loading: boolean;
  error: Record<string, boolean | string | null>;
}

const useFetch = <T,>(url: string) => {
  const [state, setState] = useState<FetchType<T>>({
    data: null,
    loading: false,
    error: {
      status: false,
      message: null,
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        setState({
          data: await response.json(),
          loading: true,
          error: {
            status: false,
            message: null,
          },
        });
      } catch (error) {
        setState({
          data: null,
          loading: true,
          error: {
            status: true,
            message: error as string,
          },
        });
      }
    };
    fetchData();

    setResults(results);
  }, []);

  return <div></div>;
};

export default useFetch;
