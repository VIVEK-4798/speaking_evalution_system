import React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import SpeakingClient from "./speaking-client";

export const metadata = {
  title: "Speaking Practice - TalkEval",
};

export default async function SpeakingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <SpeakingClient userName={session.user.name} />
  );
}
