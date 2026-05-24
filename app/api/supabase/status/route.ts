import { NextResponse } from "next/server";
import { createSupabaseAdminClient, getSupabaseConfigStatus } from "@/lib/supabase";

export async function GET() {
  const status = getSupabaseConfigStatus();

  if (!status.url || !status.hasPublishableKey || !status.hasServiceRoleKey) {
    return NextResponse.json(
      {
        ok: false,
        status
      },
      { status: 500 }
    );
  }

  try {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1 });

    return NextResponse.json({
      ok: !error,
      status,
      serviceRoleReachable: !error,
      error: error?.message
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        status,
        error: error instanceof Error ? error.message : "Unknown Supabase status error"
      },
      { status: 500 }
    );
  }
}
