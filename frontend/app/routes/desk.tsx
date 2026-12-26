import { Suspense } from "react";
import { Await, type ShouldRevalidateFunctionArgs } from "react-router";
import { Desk } from "~/components/desk/desk";
import { DeskSkeleton } from "~/components/desk/desk-skeleton";
import { demoClient } from "~/lib/demo-client";
import type { Route } from "./+types/desk";

export const meta = () => [{ title: "Panel recepcji, Hotel Desk AI" }];

// Not awaited: the page opens at once and shows the skeleton until the rooms arrive.
export const clientLoader = () => ({ rooms: demoClient.getRooms() });

export const shouldRevalidate = ({ currentUrl, nextUrl }: ShouldRevalidateFunctionArgs) =>
  currentUrl.pathname !== nextUrl.pathname;

export const HydrateFallback = DeskSkeleton;

export default function DeskRoute({ loaderData }: Route.ComponentProps) {
  return (
    <Suspense fallback={<DeskSkeleton />}>
      <Await resolve={loaderData.rooms}>{(rooms) => <Desk rooms={rooms} client={demoClient} />}</Await>
    </Suspense>
  );
}
