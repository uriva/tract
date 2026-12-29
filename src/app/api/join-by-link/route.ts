import { id } from "@instantdb/admin";
import { adminDb, verifyRequestUser } from "@/lib/tract-agent/config";

export async function POST(req: Request) {
  try {
    const authUser = await verifyRequestUser(req);
    if (!authUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = authUser.id;
    const email = authUser.email ?? undefined;
    const { participantId } = await req.json();

    if (!participantId) {
      return Response.json({ error: "Missing participantId" }, { status: 400 });
    }

    // Query participant by ID using adminDb
    const result = await adminDb.query({
      participants: {
        contract: {},
        user: {},
        $: { where: { id: participantId } },
      },
    });

    const participant = result?.participants?.[0];
    if (!participant) {
      return Response.json({ error: "Invite link not found or invalid" }, { status: 404 });
    }

    const contract = participant.contract;
    if (!contract) {
      return Response.json({ error: "Contract not found for this invite" }, { status: 404 });
    }

    const contractId = contract.id;

    // Check if this user is already a participant in the contract
    const userQuery = await adminDb.query({
      $users: {
        participations: {
          contract: {},
        },
        $: { where: { id: userId } },
      },
    });

    const existingParticipant = userQuery?.$users?.[0]?.participations?.find(
      (p: any) => p.contract?.id === contractId
    );

    const alreadyParticipant = !!existingParticipant;

    const isUnlimited = participant.inviteType === "unlimited";

    if (alreadyParticipant) {
      if (!isUnlimited && !participant.user && existingParticipant.id !== participantId) {
        // User is already a participant. Delete the redundant unclaimed invite participant record
        await adminDb.transact([
          adminDb.tx.participants[participantId].delete(),
        ]);
      }
      return Response.json({ contractId });
    }

    if (isUnlimited) {
      // Create a brand new participant record for the user, copying settings from the template
      const newParticipantId = id();
      const updateData: any = {
        role: participant.role || "collaborator",
        headCommitId: participant.headCommitId,
        joinedAt: Date.now(),
      };
      if (email) {
        updateData.email = email.toLowerCase();
      }

      await adminDb.transact([
        adminDb.tx.participants[newParticipantId]
          .update(updateData)
          .link({ contract: contractId })
          .link({ user: userId }),
      ]);

      return Response.json({ contractId });
    }

    // Check if participant is already linked to a user
    if (participant.user) {
      if (participant.user.id === userId) {
        // Already joined
        return Response.json({ contractId });
      } else {
        // Linked to someone else
        return Response.json(
          { error: "This invite link has already been used by another user." },
          { status: 400 }
        );
      }
    }

    // Update participant with user link and email
    const updateData: any = {};
    if (email) {
      updateData.email = email.toLowerCase();
    }

    await adminDb.transact([
      adminDb.tx.participants[participantId]
        .update(updateData)
        .link({ user: userId }),
    ]);

    return Response.json({ contractId });
  } catch (err) {
    console.error("Error in join-by-link API:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
