import Link from "next/link";

const features = [
  { t: "WhatsApp booking", d: "Patients book in a chat they already use — no app to install." },
  { t: "Live OPD queue", d: "Bookings and walk-ins in one doctor-wise queue with digital tokens." },
  { t: "Turn alerts", d: "A live queue link and one alert when their turn is close." },
  { t: "Visit records & Rx", d: "Vitals, digital prescriptions sent on WhatsApp, follow-ups." },
  { t: "Desk tools", d: "Calendar, chamber handoff, leave notices, token slips, booking QR." },
  { t: "Whole team in sync", d: "Reception logins, staff inbox and a Smart TV queue display." },
];

const queue = [
  { token: "#24", name: "Aarav M.", via: "WhatsApp", status: "In consultation" },
  { token: "#25", name: "Priya S.", via: "Walk-in", status: "Waiting" },
  { token: "#26", name: "Rohan P.", via: "WhatsApp", status: "Waiting" },
  { token: "#27", name: "Neha D.", via: "Walk-in", status: "Waiting" },
];

/** Home-page spotlight for our flagship product. Mock UI is illustrative. */
export default function ClinicTurnSpotlight() {
  return (
    <section className="spotlight" aria-labelledby="ct-title">
      <div className="spot-inner">
        <div className="spot-copy">
          <p className="spot-badge reveal">
            <span aria-hidden="true">★</span> Our flagship product
          </p>
          <h2 className="reveal" id="ct-title">
            ClinicTurn
          </h2>
          <p className="spot-tag reveal">
            Less managing. <em>More care.</em>
          </p>
          <p className="spot-lead reveal">
            WhatsApp-first clinic management for OPD practices across India — bookings, live token queues, visit records and desk tools in
            one browser workspace. Designed, built and run by our team.
          </p>
          <div className="spot-actions reveal">
            <a
              href="https://www.clinicturn.com"
              className="btn btn-solid"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor="Visit"
            >
              Visit clinicturn.com <span aria-hidden="true">↗</span>
            </a>
            <Link href="/work/clinicturn" className="btn btn-ghost" data-magnetic>
              Read the case study
            </Link>
          </div>
          <p className="spot-for reveal">Made for independent practices · growing clinics · hospital OPDs</p>
        </div>

        <div className="spot-visual reveal" aria-hidden="true">
          <div className="ct-window">
            <div className="ct-bar">
              <i />
              <i />
              <i />
              <span>clinicturn · Live queue</span>
            </div>
            <div className="ct-body">
              <div className="ct-stats">
                <div>
                  <small>Total visits</small>
                  <b>30</b>
                </div>
                <div>
                  <small>Waiting</small>
                  <b>6</b>
                </div>
                <div>
                  <small>Completed</small>
                  <b>23</b>
                </div>
              </div>
              <div className="ct-table">
                {queue.map((r) => (
                  <div className="ct-row" key={r.token}>
                    <em>{r.token}</em>
                    <span className="ct-name">{r.name}</span>
                    <span className={`ct-via ${r.via === "WhatsApp" ? "wa" : ""}`}>{r.via}</span>
                    <span className="ct-status">{r.status}</span>
                  </div>
                ))}
              </div>
              <div className="ct-call">
                Dr. A. Mehta · Room 01 <b>Call next patient →</b>
              </div>
            </div>
          </div>
          <div className="ct-phone">
            <div className="ct-chat">
              <p className="msg in">Hi! I&apos;d like an appointment.</p>
              <p className="msg out">You&apos;re booked ✓</p>
              <div className="ct-token">
                <small>Your digital token</small>
                <b>#26</b>
                <span>Dr. A. Mehta · Room 01</span>
              </div>
              <p className="msg out alert">Your turn is close 🔔</p>
            </div>
          </div>
        </div>
      </div>

      <ul className="spot-features">
        {features.map((f, i) => (
          <li key={f.t} className="reveal">
            <span className="sf-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
