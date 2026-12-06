/**
 * Architecture of the Fest Food Coupon System, drawn with HTML/CSS so it
 * stays readable on phones (columns stack) and follows the light/dark theme.
 */
const columns = [
  {
    title: "Clients",
    nodes: [
      { id: "stall", name: "Stall scanner", tech: "Next.js", note: "Scans the student's QR code" },
      { id: "phone", name: "Student phone", tech: "Next.js", note: "Shows the QR code and live balance" },
    ],
  },
  {
    title: "Backend",
    nodes: [
      { id: "api", name: "REST API", tech: "Django REST", note: "Validates the code, debits the wallet" },
      { id: "ws", name: "WebSocket layer", tech: "WebSockets", note: "Pushes balance updates" },
    ],
  },
  {
    title: "Data",
    nodes: [
      { id: "db", name: "Database", tech: "PostgreSQL", note: "Wallets, codes, payments; row-level locks" },
      { id: "redis", name: "Message bus", tech: "Redis", note: "Carries events from the API to sockets" },
    ],
  },
];

const steps = [
  { n: 1, text: "Stall scanner sends the scanned code and amount to the REST API." },
  { n: 2, text: "API opens a transaction, locks the code and wallet rows, debits, marks the code used, records the payment, commits." },
  { n: 3, text: "After the commit, the API publishes a balance-changed event to Redis." },
  { n: 4, text: "The WebSocket layer picks it up and pushes the new balance to the student's phone." },
];

export default function FestArchitecture() {
  return (
    <figure className="arch">
      <figcaption className="arch-caption">Fest Food Coupon System: how a payment flows</figcaption>
      <div className="arch-grid">
        {columns.map((col) => (
          <div key={col.title} className="arch-col">
            <p className="arch-col-title">{col.title}</p>
            {col.nodes.map((node) => (
              <div key={node.id} className={`arch-node arch-${node.id}`}>
                <p className="arch-name">{node.name}</p>
                <p className="arch-tech">{node.tech}</p>
                <p className="arch-note">{node.note}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <ol className="arch-steps">
        {steps.map((s) => (
          <li key={s.n}>
            <span className="arch-step-n" aria-hidden="true">
              {s.n}
            </span>
            {s.text}
          </li>
        ))}
      </ol>
    </figure>
  );
}
