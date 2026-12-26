/**
 * The hero visual: two stalls charge the same wallet at once, and the row lock
 * makes the second one wait. Plain HTML/CSS so it stays readable on phones.
 */
export default function PaymentRace() {
  return (
    <div className="race">
      <p className="race-head race-a">Stall A</p>
      <p className="race-head race-wallet">Wallet, ₹100</p>
      <p className="race-head race-b">Stall B</p>

      <p className="race-msg race-a race-r1">Charge ₹80</p>
      <p className="race-msg race-b race-r1">Charge ₹60</p>
      <div className="race-lock race-lock-a">
        <strong>Locked by A</strong>
        <span>100 − 80 = 20</span>
        <span>Commit</span>
      </div>
      <p className="race-wait race-b">Waits for the lock</p>
      <p className="race-msg race-a race-r3 is-paid">Paid</p>

      <div className="race-lock race-lock-b">
        <strong>Locked by B</strong>
        <span>20 &lt; 60</span>
      </div>
      <p className="race-msg race-b race-r4 is-refused">Refused</p>
    </div>
  );
}
