"use client";

import {
  environmentManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactNode } from "react";

function makeQueryClient() {
  return new QueryClient({  //instance created
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;
//undefined means no instance has been created yet.


function getQueryClient() {
  if (environmentManager.isServer()) {
    // SERVER: Always create a brand-new instance per request
    return makeQueryClient();
  } else {
    if (!browserQueryClient) {
    // BROWSER: Create once, then reuse the exact same instance (Singleton)
      browserQueryClient = makeQueryClient();
    }

    return browserQueryClient;
  }
}
/*• On the Server (isServer() is true): A Node.js server handles thousands of different users simultaneously. If you used a global Singleton on the server, User A's private data would get stored in the shared cache and leaked to User B. Returning a fresh makeQueryClient() guarantees every incoming request gets its own isolated, temporary cache.
• In the Browser (isServer() is false): The code runs on one user's personal device. The if (!browserQueryClient) check ensures that on the first render, it creates one instance and saves it in the module variable browserQueryClient. On every subsequent render or page navigation, it reuses that exact same Singleton instance so your cache stays intact.
(Note: In standard TanStack Query docs, isServer is imported directly from @tanstack/react-query, though your snippet uses an environmentManager.isServer() helper that serves the exact same purpose.)
*/




export default function QueryProvider({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}