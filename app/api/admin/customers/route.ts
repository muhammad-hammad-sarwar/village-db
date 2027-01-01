import { NextResponse } from "next/server";
import {
  AdminCustomerDataError,
  getAdminCustomers,
} from "@/lib/adminCustomerData";
import { createClient } from "@/lib/supabase/server";

const privateHeaders = { "Cache-Control": "private, no-store" };
const STAFF_ROLES = new Set(["staff", "admin", "owner"]);

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    return NextResponse.json(
      { error: "Could not verify your staff session." },
      { status: 503, headers: privateHeaders },
    );
  }
  if (!user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401, headers: privateHeaders },
    );
  }
  if (
    typeof user.app_metadata?.role !== "string" ||
    !STAFF_ROLES.has(user.app_metadata.role)
  ) {
    return NextResponse.json(
      { error: "Staff access required." },
      { status: 403, headers: privateHeaders },
    );
  }

  try {
    const customers = await getAdminCustomers();
    return NextResponse.json({ customers }, { headers: privateHeaders });
  } catch (error) {
    if (!(error instanceof AdminCustomerDataError)) throw error;
    console.error("Admin customer API data load failed:", error.message);
    return NextResponse.json(
      { error: "Customer data could not be loaded." },
      { status: 500, headers: privateHeaders },
    );
  }
}
