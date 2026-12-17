// The English message catalogue, and the reference set of keys: any other
// locale must provide exactly these. `{name}` marks a value filled in at render
// time; keep whole sentences together so a translation can reorder them.
export const en = {
  "app.name": "Tuitio",
  "app.tagline": "milestone-gated tuition escrow on Stellar",
  "app.title": "Tuitio — milestone-gated tuition escrow on Stellar",
  "app.description":
    "Sponsors fund school terms into escrow. Money releases only to verified institutions, one term at a time.",
  "app.footer": "Tuitio · milestone-gated tuition escrow · Stellar testnet",

  "nav.dashboard": "Dashboard",
  "nav.institutions": "Institutions",
  "nav.sponsor": "Fund a grant",
  "nav.portfolio": "My grants",
  "nav.institution": "Institution",
  "nav.admin": "Disputes",

  "common.loading": "Loading…",
  "common.cancel": "Cancel",
  "common.grantNumber": "Grant #{grant}",
  "common.grantTerm": "Grant #{grant}, term {term}",
  "common.sponsor": "Sponsor",
  "common.student": "Student",
  "common.institution": "Institution",
  "common.perTerm": "Per term",
  "common.inEscrow": "In escrow",
  "common.stillInEscrow": "Still in escrow",
  "common.totalCommitted": "Total committed",
  "common.grants": "Grants",

  "wallet.connect": "Connect Freighter",
  "wallet.connecting": "Connecting…",
  "wallet.confirm": "Confirm in Freighter…",
  "wallet.noAddress": "no address returned",
  "wallet.connectFailed": "Could not connect. Is Freighter installed?",
  "wallet.declined": "Freighter declined to sign the transaction",

  "tx.failed": "Transaction failed",
  "tx.failedOrDeclined": "Transaction failed or was declined.",
  "tx.signing": "Signing…",
  "tx.sending": "Sending…",
  "tx.pending": "Submitted to the network, waiting for the indexer…",
  "tx.indexed": "Confirmed and indexed.",
  "tx.timeout":
    "Submitted. The indexer has not caught up yet — the transaction is on chain regardless.",
  "tx.viewOnExplorer": "{hash}… view on explorer",

  "backend.waking":
    "The demo backend is waking up — it sleeps when idle on the free tier. Live data will appear here automatically in a few seconds.",

  "grantStatus.active": "Active",
  "grantStatus.completed": "Completed",
  "grantStatus.cancelled": "Cancelled",

  "termStatus.pending": "Awaiting attestation",
  "termStatus.attested": "Attested — dispute window open",
  "termStatus.disputed": "Disputed — awaiting resolution",
  "termStatus.released": "Released to institution",
  "termStatus.refunded": "Refunded to sponsor",

  "institutionStatus.verified": "verified",
  "institutionStatus.pending": "pending",
  "institutionStatus.suspended": "suspended",

  "countdown.daysHours": "{days}d {hours}h",
  "countdown.hoursMinutes": "{hours}h {minutes}m",
  "countdown.minutes": "{minutes}m",
  "countdown.underAMinute": "under a minute",

  "disputeWindow.loading": "dispute window…",
  "disputeWindow.closed": "window closed — releasable",
  "disputeWindow.left": "{time} left to dispute",

  "dashboard.intro":
    "Every grant below is fully funded on-chain. Money leaves escrow only when a verified institution attests a completed term and the sponsor's dispute window closes without objection.",
  "dashboard.verifiedInstitutions": "Verified institutions",
  "dashboard.termsReleased": "Terms released",
  "dashboard.noGrants": "No grants indexed yet.",
  "dashboard.recentActivity": "Recent activity",

  "queue.title": "Ready to settle",
  "queue.intro":
    "These terms have been attested and their dispute windows have closed, so the escrowed funds are owed to the institution. Anyone can release them — settling is permissionless.",
  "queue.empty":
    "Nothing is due right now. Attested terms appear here once their dispute window closes.",
  "queue.term": "term {term}",
  "queue.to": "to {institution}",
  "queue.windowClosed": "window closed {time}",

  "sweep.releaseAll": "Release all due ({count})",
  "sweep.connect": "Connect wallet to sweep",
  "sweep.batched": "Batched in {batches} transactions of up to {size}",
  "sweep.signingBatch": "Signing batch {batch} of {total}…",
  "sweep.settlingBatch": "Settling batch {batch} of {total}…",
  "sweep.failed": "Sweep transaction failed",
  "sweep.result":
    "Contract reported {settled} {terms} settled and {skipped} skipped (out of {requested} submitted).",
  "sweep.term.one": "term",
  "sweep.term.other": "terms",

  "grant.settledCount": "{settled}/{total} settled",
  "grant.terms": "Terms",
  "grant.settled": "Settled",
  "grant.nextTerm": "Next term",
  "grant.needsAttention": "Term {term} needs your attention",

  "detail.settledSoFar": "Settled so far",
  "detail.token": "Token",
  "detail.created": "Created",
  "detail.actions": "Actions",

  "timeline.term": "Term {term}",
  "timeline.attested": "Attested {time}",
  "timeline.windowCloses": "Window closes {time}",

  "grantActions.closed.completed": "This grant is completed; no further actions are possible.",
  "grantActions.closed.cancelled": "This grant is cancelled; no further actions are possible.",
  "grantActions.closed.other": "This grant is {status}; no further actions are possible.",
  "grantActions.attest": "Attest term {term}",
  "grantActions.dispute": "Dispute this term",
  "grantActions.release": "Release term {term}",
  "grantActions.cancel": "Cancel and refund",
  "grantActions.connect": "Connect the sponsor or institution wallet to act on this grant.",
  "grantActions.disputed":
    "This term is disputed and its funds are frozen until the escrow admin decides. If that is you, resolve it on the {link} page.",
  "grantActions.disputeLink": "dispute resolution",

  "activity.empty": "No activity indexed yet.",
  "activity.stream.connecting": "Connecting…",
  "activity.stream.live": "Live",
  "activity.stream.reconnecting": "Reconnecting…",
  "activity.ledger": "ledger {ledger}",
  "activity.funded": "Grant #{grant} funded for {amount}",
  "activity.institution_registered": "Institution registered",
  "activity.institution_verified": "Institution verified",
  "activity.institution_suspended": "Institution suspended",
  "activity.payout_updated": "Payout address rotated",
  "activity.grant_created": "Grant funded",
  "activity.term_attested": "Term attested",
  "activity.term_released": "Term released",
  "activity.term_disputed": "Term disputed",
  "activity.dispute_resolved": "Dispute resolved",
  "activity.term_refunded": "Term refunded",
  "activity.grant_cancelled": "Grant cancelled",
  "activity.grant_completed": "Grant completed",

  "institutions.title": "Institutions",
  "institutions.intro":
    "Registration is permissionless, but only the registry admin's verification makes an institution eligible to receive grants.",
  "institutions.empty": "No institutions registered yet.",
  "institutions.address": "Address",
  "institutions.payout": "Payout",
  "institutions.country": "Country",
  "institutions.searchPlaceholder": "Search by name, country, or address…",
  "institutions.searchLabel": "Search institutions",
  "institutions.noMatch": "No institutions match “{query}”.",

  "sponsor.title": "Fund a grant",
  "sponsor.intro":
    "Commit a student's tuition terms into escrow. The full amount transfers now; each term releases to the institution only after it attests completion and your dispute window closes. If the student drops out, you cancel and the unspent terms come back to you.",

  "createGrant.loadFailed": "Could not load institutions from the API",
  "createGrant.submitted": "Grant submitted.",
  "createGrant.failed": "Transaction failed. Do you have enough of the tuition token?",
  "createGrant.connect":
    "Connect a Freighter wallet to fund a grant. The wallet must hold the tuition token ({name} — {symbol}).",
  "createGrant.institution": "Institution (verified)",
  "createGrant.noInstitutions": "No verified institutions",
  "createGrant.beneficiary": "Student address (beneficiary)",
  "createGrant.addressPlaceholder": "G…",
  "createGrant.beneficiaryHint":
    "The student can never withdraw the funds — only the institution's registered payout address receives tuition.",
  "createGrant.amount": "Amount per term ({symbol})",
  "createGrant.terms": "Number of terms",
  "createGrant.total": "Total commitment: {total} transfers into escrow now.",
  "createGrant.perTerm": "Per term: {amount}",
  "createGrant.submit": "Fund grant",

  "portfolio.title": "My grants",
  "portfolio.description": "Grants you fund, and the dispute window on each attested term.",
  "portfolio.intro":
    "Everything you have funded. When an institution attests a term you have a limited window to object before the money releases — the time left is shown on each grant.",
  "portfolio.connect": "Connect your wallet to see the grants you fund.",
  "portfolio.empty": "This wallet has not funded any grants yet.",
  "portfolio.fundFirst": "Fund your first grant",
  "portfolio.openClaims": "Open claims",
  "portfolio.searchPlaceholder": "Search grants by id, status, token, or address…",
  "portfolio.searchLabel": "Search your grants",
  "portfolio.noMatch": "No grants match “{query}”.",

  "roleGrants.loadFailed": "Could not load grants from the API.",

  "institution.title": "Institution dashboard",
  "institution.description":
    "Grants naming your institution, and the terms awaiting your attestation.",
  "institution.intro":
    "Grants funded for your students. Attest a term once the student has completed it; the funds release to your registered payout address after the sponsor's dispute window closes.",
  "institution.connect": "Connect the wallet registered as your institution.",
  "institution.unregistered": "This wallet is not a registered institution.",
  "institution.unregisteredHint":
    "Registration is permissionless, but only a verified institution can be named in a grant. Register the address, then ask the registry admin to verify it.",
  "institution.paidTo": "Tuition is paid to {payout}",
  "institution.unverifiedHint": "Only a verified institution can be named in new grants.",
  "institution.grantsNamingYou": "Grants naming you",
  "institution.attestable": "Terms you can attest",
  "institution.owed": "Still in escrow for you",
  "institution.awaiting": "Awaiting your attestation",
  "institution.releases": "Releases {amount} once the sponsor's window closes",
  "institution.attest": "Attest term",
  "institution.allGrants": "All grants naming your institution",
  "institution.noGrants": "No sponsor has funded a grant for your institution yet.",

  "admin.title": "Dispute resolution",
  "admin.description": "Resolve disputed terms: pay the institution or refund the sponsor.",
  "admin.intro":
    "When a sponsor objects to an attested term, the funds freeze until the escrow admin decides. Either the term happened and the institution is paid, or it did not and the sponsor is refunded. Either way the term is final and the grant moves on.",
  "admin.configFailed": "Could not read the escrow configuration.",
  "admin.connect": "Connect the escrow admin wallet to resolve disputes.",
  "admin.checking": "Checking permissions…",
  "admin.forbidden": "This wallet cannot resolve disputes.",
  "admin.forbiddenHint":
    "The escrow names {admin} as its admin. Dispute resolution is deliberately a separate role from registry verification, so no single key both admits an institution and settles claims against it.",
  "admin.loading": "Loading disputes…",
  "admin.empty": "No disputed terms. Nothing to decide.",
  "admin.sponsorLabel": "Sponsor:",
  "admin.institutionLabel": "Institution:",
  "admin.attestedLabel": "Attested:",
  "admin.confirmRelease": "Pay {amount} to the institution? This is final.",
  "admin.confirmRefund": "Refund {amount} to the sponsor? This is final.",
  "admin.confirmYes": "Yes, do it",
  "admin.pay": "Pay the institution",
  "admin.refund": "Refund the sponsor",

  "notFound.title": "Page not found",
  "notFound.body":
    "That route doesn't exist, or the grant or institution it points to isn't in the index.",
  "notFound.back": "Back to dashboard",

  "error.title": "Something went wrong",
  "error.body":
    "This page hit an unexpected error while rendering. If the demo backend is still waking up on its free tier, a retry usually clears it.",
  "error.globalBody": "The app hit an unexpected error. Please try again.",
  "error.ref": "ref: {digest}",
  "error.retry": "Try again",
} as const;
