import React from "react";
import { type Funnel } from "@prisma/client";
import { redirect } from "next/navigation";
import Link from "next/link";

import { getConnectAccountProducts } from "@/lib/stripe/stripe-actions";
import { getSubAccountDetails } from "@/queries/subaccount";

import FunnelDetails from "@/components/forms/FunnelDetails";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FunnelProductsTable from "./FunnelProductsTable";

interface FunnelSettingsProps {
  subAccountId: string;
  defaultData: Funnel;
}

const FunnelSettings: React.FC<FunnelSettingsProps> = async ({
  subAccountId,
  defaultData,
}) => {
  // WIP: go connect your stripe to sell products
  const subaccountDetails = await getSubAccountDetails(subAccountId);

  if (!subaccountDetails) redirect("/subaccount/unauthorized");
  
  // 🔥 Make Stripe connection optional - show message instead of redirecting
  const products = subaccountDetails.connectAccountId
    ? await getConnectAccountProducts(subaccountDetails.connectAccountId)
    : [];

  return (
    <div className="flex gap-4 flex-col max-w-4xl w-full mx-auto items-center">
      {/* 🔥 Show info if Stripe not connected */}
      {!subaccountDetails.connectAccountId && (
        <Card className="w-full border-blue-500/50 bg-blue-500/10">
          <CardHeader>
            <CardTitle className="text-lg">💡 Connect Stripe to Sell Products</CardTitle>
            <CardDescription>
              To sell products on this funnel, connect your Stripe account. 
              You can still configure the funnel without it.
            </CardDescription>
            <Link
              href={`/subaccount/${subAccountId}/launchpad`}
              className="mt-2 p-2 w-fit bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Connect Stripe
            </Link>
          </CardHeader>
        </Card>
      )}

      <Card className="flex-1 flex-shrink w-full">
        <CardHeader>
          <CardTitle>Funnel Products</CardTitle>
          <CardDescription>
            Select the products and services you wish to sell on this funnel.
            You can sell one time and recurring products too.
            {!subaccountDetails.connectAccountId && " (Connect Stripe to see products)"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FunnelProductsTable defaultData={defaultData} products={products} />
        </CardContent>
      </Card>

      <FunnelDetails subAccountId={subAccountId} defaultData={defaultData} />
    </div>
  );
};

export default FunnelSettings;
