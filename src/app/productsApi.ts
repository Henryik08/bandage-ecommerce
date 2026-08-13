import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ProductsResponse } from "../types/product";

export const PAGE_SIZE = 10;

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    /**
     * Paginated product list used on the homepage "Load More" section.
     * All calls share ONE cache entry (serializeQueryArgs ignores `skip`)
     * and `merge` appends each new page into the existing list, so the
     * grid grows in place instead of being replaced or refetched from
     * scratch on every click.
     */
    getProducts: builder.query<ProductsResponse, { skip: number }>({
      query: ({ skip }) => `/products?limit=${PAGE_SIZE}&skip=${skip}`,
      serializeQueryArgs: ({ endpointName }) => endpointName,
      merge: (currentCache, newData, { arg }) => {
        if (arg.skip === 0) {
          return newData;
        }
        currentCache.products.push(...newData.products);
        currentCache.skip = newData.skip;
        currentCache.total = newData.total;
        currentCache.limit = newData.limit;
      },
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.skip !== previousArg?.skip,
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;