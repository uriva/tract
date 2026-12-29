import { NextRequest, NextResponse } from "next/server";
import { geminiGenText, injectGeminiToken } from "@uriv/chaff";
import { adminDb, verifyRequestUser } from "@/lib/tract-agent/config";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  const authUser = await verifyRequestUser(req);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!GEMINI_API_KEY) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY not configured" },
      { status: 500 },
    );
  }

  const { contractId } = await req.json();
  if (!contractId) {
    return NextResponse.json(
      { error: "contractId is required" },
      { status: 400 },
    );
  }

  // Fetch contract with all commits and participants
  const result = await adminDb.query({
    contracts: {
      commits: { author: {}, parent: {} },
      participants: { user: {} },
      $: { where: { id: contractId } },
    },
  });

  const contract = result?.contracts?.[0];
  if (!contract) {
    return NextResponse.json({ error: "Contract not found" }, { status: 404 });
  }

  // Build context for LLM
  const commits = contract.commits ?? [];
  const participants = contract.participants ?? [];
  if (!participants.some((p: any) => p.user?.id === authUser.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // For each participant, walk their ancestry to describe their version
  const commitMap = new Map(commits.map((c: any) => [c.id, c]));

  function getAncestry(headCommitId: string | undefined, limit = 5) {
    const chain: any[] = [];
    let current = headCommitId ? commitMap.get(headCommitId) : null;
    while (current && chain.length < limit) {
      chain.push(current);
      current = current.parent?.id ? commitMap.get(current.parent.id) : null;
    }
    return chain;
  }

  const participantSummaries = participants.map((p: any) => {
    const name =
      p.user?.email?.split("@")[0] ?? p.email?.split("@")[0] ?? "Unknown";
    const ancestry = getAncestry(p.headCommitId);
    const commitDescriptions = ancestry
      .map(
        (c: any) =>
          `- "${c.message}" (by ${c.author?.[0]?.email?.split("@")[0] ?? c.author?.email?.split("@")[0] ?? "Tract"})`,
      )
      .join("\n");
    return `${name} (${p.email ?? "no email"}) — current version: ${p.headCommitId?.slice(0, 7) ?? "none"}\nRecent commits in their version:\n${commitDescriptions || "  (no commits)"}`;
  });

  // Check if all participants are on same commit
  const headIds = new Set(
    participants.map((p: any) => p.headCommitId).filter(Boolean),
  );
  const agreementNote =
    headIds.size === 1 && participants.length >= 2
      ? "All participants are currently on the same version (consensus)."
      : headIds.size > 1
        ? `There are ${headIds.size} different versions among participants.`
        : "";

  const prompt = `Write a brief summary of what's happening with this collaborative document. Focus on the latest events — who did what recently and where things stand now.

Document: "${contract.name}"

Participants and their versions:
${participantSummaries.join("\n\n")}

${agreementNote}

Keep it short and direct. Emphasize recent activity and who made which changes. Use first names (part before @ in emails). Plain text only, no markdown or quotes.`;

  const summary = await injectGeminiToken(GEMINI_API_KEY)(async () => {
    try {
      const text = await (geminiGenText as any)({ tier: "flash" }, prompt);
      return text?.trim() ?? "";
    } catch (err) {
      console.error("ai-utils geminiGenText error:", err);
      return "";
    }
  })();

  if (!summary) {
    return NextResponse.json(
      { error: "Empty response from model" },
      { status: 502 },
    );
  }

  const now = Date.now();

  // Cache summary on the contract
  await adminDb.transact([
    adminDb.tx.contracts[contractId].update({
      summary,
      summaryGeneratedAt: now,
    }),
  ]);

  return NextResponse.json({
    summary,
    generatedAt: now,
    cached: false,
  });
}
