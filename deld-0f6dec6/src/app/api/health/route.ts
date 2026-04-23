import { NextResponse } from "next/server";

type HealthResponse = {
  status: "ok";
};

export async function GET(): Promise<NextResponse<HealthResponse>> {
  return NextResponse.json({ status: "ok" });
}
