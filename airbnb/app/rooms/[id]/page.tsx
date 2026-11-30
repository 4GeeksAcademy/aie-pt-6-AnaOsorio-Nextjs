import { Suspense } from "react";
import { LoadingState } from "@/components/LoadingState";
import { RoomDetail } from "@/components/RoomDetail";

const RoomContent = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <RoomDetail id={id} />;
};

export default function RoomPage({ params }: PageProps<"/rooms/[id]">) {
  return (
    <Suspense fallback={<LoadingState />}>
      <RoomContent params={params} />
    </Suspense>
  );
}
