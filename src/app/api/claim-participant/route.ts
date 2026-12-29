import { adminDb, verifyRequestUser } from "@/lib/tract-agent/config";

export async function POST(req: Request) {
  const authUser = await verifyRequestUser(req);
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const userId = authUser.id;
  const email = authUser.email?.trim().toLowerCase();
  if (!email) {
    return Response.json({ claimed: 0 });
  }

  // Find participant records with this email that have no user link
  const result = await adminDb.query({
    participants: {
      user: {},
      $: { where: { email: email.toLowerCase() } },
    },
  });

  const unclaimed = (result?.participants ?? []).filter(
    (p: any) => !p.user
  );

  if (unclaimed.length === 0) {
    return Response.json({ claimed: 0 });
  }

  // Link each unclaimed participant to this user
  await adminDb.transact(
    unclaimed.map((p: any) =>
      adminDb.tx.participants[p.id].link({ user: userId })
    )
  );

  return Response.json({ claimed: unclaimed.length });
}
