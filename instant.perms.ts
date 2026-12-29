export default {
  $default: {
    allow: {
      $default: "false",
    },
  },
  attrs: {
    allow: {
      $default: "false",
      create: "false",
    },
  },
  contracts: {
    allow: {
      // Only participants can see a contract
      view: "auth.id != null && auth.id in data.ref('participants.user.id')",
      // Only verified (non-guest) users can create contracts owned by themselves
      create: "auth.id != null && auth.email != null && auth.id in data.ref('owner.id')",
      // Only participants can update (e.g. rename)
      update: "auth.id != null && auth.id in data.ref('participants.user.id')",
      // Only the owner can delete
      delete: "auth.id != null && auth.id in data.ref('owner.id')",
    },
  },
  commits: {
    allow: {
      // Participants of the parent contract can view
      view: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      // Only non-guest contract participants/owners can create commits. Guests are view-only.
      create:
        "auth.id != null && auth.email != null && (auth.id in data.ref('contract.owner.id') || auth.id in data.ref('contract.participants.user.id'))",
      // Allow updating a commit if the user is the author (e.g. for squashing/amending)
      update: "auth.id != null && auth.id in data.ref('author.id')",
      delete: "false",
    },
  },
  participants: {
    allow: {
      // Can view if you're also a participant of the same contract
      view: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      // Only contract owner or an existing participant can create participant/invite records
      create:
        "auth.id != null && (auth.id in data.ref('contract.owner.id') || auth.id in data.ref('contract.participants.user.id'))",
      // Participants can only update their own participant record. Guests (no email) may not
      // move a version pointer (headCommitId) — they are view-only.
      update:
        "auth.id != null && auth.id in data.ref('user.id') && (auth.email != null || !('headCommitId' in request.modifiedFields))",
      // Only the contract owner can remove participants, or participants can remove themselves
      delete:
        "auth.id != null && (auth.id in data.ref('contract.owner.id') || auth.id in data.ref('user.id'))",
    },
  },
  issues: {
    allow: {
      view: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      create:
        "auth.id != null && auth.id in data.ref('contract.participants.user.id') && auth.id in data.ref('creator.id')",
      update: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      delete: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
    },
  },
  comments: {
    allow: {
      view: "auth.id != null && auth.id in data.ref('issue.contract.participants.user.id')",
      create:
        "auth.id != null && auth.id in data.ref('issue.contract.participants.user.id') && auth.id in data.ref('creator.id')",
      update: "auth.id != null && auth.id in data.ref('creator.id')",
      delete: "auth.id != null && auth.id in data.ref('creator.id')",
    },
  },
  pullRequests: {
    allow: {
      view: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      create:
        "auth.id != null && auth.id in data.ref('contract.participants.user.id') && auth.id in data.ref('requester.id')",
      update: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      delete: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
    },
  },
  signatures: {
    allow: {
      view: "auth.id != null && auth.id in data.ref('contract.participants.user.id')",
      create:
        "auth.id != null && auth.id in data.ref('contract.participants.user.id') && auth.id in data.ref('creator.id')",
      update: "false",
      delete: "false",
    },
  },
  $users: {
    allow: {
      view:
        "auth.id != null && (auth.id == data.id || auth.id in data.ref('participations.contract.participants.user.id') || auth.id in data.ref('ownedContracts.participants.user.id') || auth.id in data.ref('commits.contract.participants.user.id'))",
      create: "auth.id != null && auth.id == data.id",
      update: "false",
      delete: "false",
    },
  },
} as const;
