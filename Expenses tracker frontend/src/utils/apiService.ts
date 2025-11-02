import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8000",
  prepareHeaders: (headers) => {
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

export const apiCall = async <T>(
  method: string,
  url: string,
  body?: any
): Promise<T> => {
  try {
    const fakeApi: any = {
      signal: new AbortController().signal,
      dispatch: () => {},
      getState: () => ({}),
      extra: undefined,
      endpoint: "",
      type: "",
    };

    const result = await baseQuery(
      { url, method: method.toUpperCase(), body },
      fakeApi,
      {}
    );

    if (result.error) throw result.error;
    return result.data as T; // 👈 Explicitly cast to T
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
