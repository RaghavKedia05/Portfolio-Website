/**
 * ─────────────────────────────────────────────────────────────
 *  WRITING: short technical posts.
 *  Each post is a list of blocks. Wrap inline code in `backticks`.
 *  Add a post by adding an object to `posts`; its page and the
 *  card on the home page are generated automatically.
 * ─────────────────────────────────────────────────────────────
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; caption?: string; code: string }
  | { type: "callout"; text: string }
  /** A diagram component from src/components/diagrams. */
  | { type: "diagram"; name: "fest-architecture" };

export type Post = {
  slug: string;
  title: string;
  /** One sentence shown on the home page card and in search results. */
  summary: string;
  /** ISO date, e.g. "2026-12-07". */
  date: string;
  tags: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "zero-double-spends",
    title: "Zero double-spends at 500 payments an hour",
    summary:
      "How row-level locks inside atomic transactions kept a college fest's food wallet correct when two stalls charged the same student at once.",
    date: "2026-12-07",
    tags: ["PostgreSQL", "Django", "Concurrency"],
    body: [
      {
        type: "p",
        text: "Our college fest used paper food coupons. They were slow at the counter, easy to copy, and nobody could say at the end of the day how much had actually been spent. We replaced them with a digital wallet: students top up, show a single-use QR code at a stall, and the stall scans it to pay. Over the fest it served 1,000+ students and peaked at more than 500 payments an hour.",
      },
      {
        type: "p",
        text: "The feature list was short. The part that took real care was making sure a wallet could never go negative, even when the same student was being charged from two stalls in the same second.",
      },
      { type: "h2", text: "The race" },
      {
        type: "p",
        text: "The naive version of a payment reads the balance, checks it, and writes the new value back. Under load, two requests can interleave like this:",
      },
      {
        type: "code",
        lang: "text",
        caption: "Two stalls charging a wallet that holds ₹100",
        code: `Stall A: read balance  → 100
Stall B: read balance  → 100
Stall A: 100 ≥ 80, write 100 − 80 → 20
Stall B: 100 ≥ 60, write 100 − 60 → 40   ← A's payment is lost

Both stalls hand over food. The wallet says ₹40.`,
      },
      {
        type: "p",
        text: "Nothing crashes and no error is logged. The money just disappears, which is the worst kind of bug in a payment system, because nobody notices until the totals don't add up.",
      },
      { type: "h2", text: "The fix: lock the row, then decide" },
      {
        type: "p",
        text: "Every debit runs inside one database transaction that first takes a row-level lock on the wallet (`SELECT … FOR UPDATE`). A second payment for the same wallet waits at that line until the first one commits, then reads the updated balance. Payments for different wallets don't block each other at all, so throughput stays high.",
      },
      {
        type: "code",
        lang: "python",
        caption: "Simplified: the shape of the debit, not the production code",
        code: `from django.db import transaction

@transaction.atomic
def pay(code: str, stall, amount: int):
    qr = QRCode.objects.select_for_update().get(code=code)
    if qr.used:
        raise AlreadyUsed()

    wallet = Wallet.objects.select_for_update().get(pk=qr.wallet_id)
    if wallet.balance < amount:
        raise InsufficientFunds()

    wallet.balance -= amount
    wallet.save(update_fields=["balance"])
    qr.used = True
    qr.save(update_fields=["used"])
    Payment.objects.create(wallet=wallet, stall=stall, amount=amount)
    return wallet.balance`,
      },
      {
        type: "p",
        text: "Three things happen in the same transaction: the QR code is marked as used, the balance is debited, and a payment row is written. Either all three commit or none do, so a code can't be used twice, a balance can't drift from its payment history, and a crash halfway through leaves nothing half-done.",
      },
      {
        type: "callout",
        text: "Rule of thumb: if a decision depends on a value you just read, lock that value for the length of the decision.",
      },
      { type: "h2", text: "Showing the balance live" },
      {
        type: "p",
        text: "Students wanted to see their balance change the moment they paid. After a payment commits, the API publishes an event through Redis, and a WebSocket connection pushes the new balance to the student's phone. Publishing happens only after the commit, so the phone never shows a balance that was later rolled back.",
      },
      { type: "diagram", name: "fest-architecture" },
      { type: "h2", text: "What I'd tell someone building this" },
      {
        type: "list",
        items: [
          "Find every read-then-write on money or stock and ask what happens if two of them interleave.",
          "Keep the locked section short: lock, check, write, commit. No network calls inside it.",
          "Lock rows in a consistent order (here: QR code, then wallet) so two transactions can't deadlock each other.",
          "Write a test that fires concurrent requests at one wallet. A single-threaded test will pass even with the bug.",
        ],
      },
    ],
  },
  {
    slug: "three-ways-to-stop-overselling",
    title: "Three ways to stop selling the same thing twice",
    summary:
      "Row locks, optimistic locking and atomic conditional updates: why three of my projects each picked a different one.",
    date: "2026-12-05",
    tags: ["PostgreSQL", "Concurrency", "System design"],
    body: [
      {
        type: "p",
        text: "Three of my projects have the same underlying problem. Fest Food can't spend money twice, ShareCircle can't lend an item to two people for the same dates, and Apex Auto can't reserve the last car for two buyers. Each one uses a different technique, and the reasons are more interesting than the code.",
      },
      { type: "h2", text: "1. Pessimistic: lock the row first (Fest Food)" },
      {
        type: "p",
        text: "Take a lock with `SELECT … FOR UPDATE`, check, write, commit. Competing requests wait their turn.",
      },
      {
        type: "list",
        items: [
          "Good when conflicts are common: one popular wallet charged from several stalls at peak.",
          "Good when the check involves several rows that must stay consistent (code, wallet, payment record).",
          "Cost: waiting requests hold connections, so the locked section has to stay short.",
        ],
      },
      { type: "h2", text: "2. Optimistic: detect the conflict at write time (ShareCircle)" },
      {
        type: "p",
        text: "Don't lock on read. Every write names the status it expects the loan to be in, and only succeeds if the loan is still there. If it isn't, someone else got there first and the request fails cleanly.",
      },
      {
        type: "code",
        lang: "sql",
        caption: "Simplified",
        code: `UPDATE borrow_requests
SET    status = 'APPROVED'
WHERE  id = :id AND status = 'PENDING';
-- 0 rows updated → someone changed it first: tell the user, don't overwrite`,
      },
      {
        type: "list",
        items: [
          "Good when conflicts are rare: two neighbours wanting the same drill on the same dates happens, but not every second.",
          "Nothing waits, so it suits slower, human-paced flows like request, approve and hand over.",
          "Cost: the losing request has to be handled in the UI, not just retried blindly.",
        ],
      },
      {
        type: "p",
        text: "That guards a single loan. Two different requests for the same dates are caught by an overlap check when the owner approves, which also declines the clashing ones. ShareCircle pairs both with a table-driven state machine: every loan status and every allowed transition is listed in one place, so an approved loan can't jump straight to returned, and a conflicting request can't sneak through a transition it isn't allowed to make.",
      },
      { type: "h2", text: "3. Atomic conditional update (Apex Auto)" },
      {
        type: "p",
        text: "When the whole decision fits in one statement, let the database do it. Decrement stock only if there's stock left, and look at how many rows changed.",
      },
      {
        type: "code",
        lang: "sql",
        caption: "Simplified: inside the same transaction that creates the reservation",
        code: `UPDATE vehicles
SET    quantity = quantity - 1
WHERE  id = $1 AND quantity > 0;
-- 0 rows updated → sold out: roll back and refuse the reservation`,
      },
      {
        type: "list",
        items: [
          "The simplest of the three: one round trip, no explicit lock, nothing to read first.",
          "Only works when the rule can be written as a `WHERE` clause on a single row.",
        ],
      },
      { type: "h2", text: "Choosing" },
      {
        type: "list",
        items: [
          "One row, rule fits in a WHERE clause → atomic conditional update.",
          "Conflicts rare, humans in the loop → optimistic locking.",
          "Conflicts frequent, or several rows must change together → lock first.",
        ],
      },
      {
        type: "callout",
        text: "Whichever you pick, test it with concurrent requests. All three bugs pass every single-user test.",
      },
    ],
  },
];

/** Posts sorted newest first. */
export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Rough reading time at ~220 words per minute. */
export const readingTime = (post: Post) => {
  const words = post.body
    .map((b) => ("text" in b ? b.text : "code" in b ? b.code : "items" in b ? b.items.join(" ") : ""))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};
