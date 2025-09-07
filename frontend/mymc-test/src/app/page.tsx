"use client";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "../apollo";
import ReferralDashboard from "@/components/ReferralDashboard";

export default function Page() {
  return (
    <ApolloProvider client={apolloClient}>
      <main className="grid min-h-screen place-items-start bg-slate-100 p-6">
        <ReferralDashboard />
      </main>
    </ApolloProvider>
  );
}
