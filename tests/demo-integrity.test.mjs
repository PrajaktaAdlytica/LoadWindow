import test from "node:test";
import assert from "node:assert/strict";
import { cases, trace, packetFor, offers } from "../src/data.js";

test("synthetic queue identities and declared workflow counts reconcile", () => {
  assert.equal(new Set(cases.map((c) => c.id)).size, 10);
  assert(cases.every((c) => c.synthetic));
  const counts = cases.reduce(
    (a, c) => ((a[c.status] = (a[c.status] || 0) + 1), a),
    {},
  );
  assert.deepEqual(counts, {
    Completed: 3,
    Pending: 3,
    Blocked: 2,
    Rejected: 2,
  });
});
test("shift conserves energy, protects compute, and recovers below the cap", () => {
  const p = packetFor();
  assert.equal(
    p.baseline_mw,
    p.protected_mw + p.noncritical_mw + p.facility_mw,
  );
  assert.equal(
    (p.baseline_mw - p.proposed_event_mw) * 0.5,
    p.energy_shifted_mwh,
  );
  assert.equal((p.recovery_mw - p.baseline_mw) * 0.5, p.energy_shifted_mwh);
  assert(trace.every((t) => t.protected === 7));
  assert(trace.every((t) => t.proposal <= 15));
  assert.equal(
    trace.reduce(
      (sum, t, i) =>
        sum + (i < trace.length - 1 ? (t.proposal - t.baseline) * 0.5 : 0),
      0,
    ),
    0,
  );
});
test("the canonical UPS violation preserves a veto in exported evidence", () => {
  const p = packetFor();
  assert(p.ups_minutes < p.required_ups_minutes);
  assert.equal(p.state, "Rejected");
  assert.equal(p.decision, "Facility veto");
  assert(p.cooling_percent >= p.required_cooling_percent);
});
test("all packets preserve provenance and cannot imply control authority", () => {
  for (const c of cases) {
    const p = JSON.parse(JSON.stringify(packetFor(c)));
    assert(p.is_synthetic);
    assert.match(p.display_label, /SYNTHETIC/);
    assert.equal(p.actuation_enabled, false);
    assert.equal(p.external_writeback, "none");
    assert.equal(p.live_event_authorization, "absent");
    if (c.num !== "004") assert.match(p.detail_limit, /no fully populated/);
  }
});
test("source timestamps are coherent and precede the simulated event", () => {
  const p = packetFor();
  assert.equal(p.sources.length, 7);
  for (const s of p.sources) {
    assert(s.is_synthetic);
    assert(Date.parse(s.observed_at) <= Date.parse(s.received_at));
    assert(Date.parse(s.received_at) < Date.parse(p.event.start));
  }
  assert(p.missingness.length > 0);
  assert(p.alternative_explanation.length > 0);
});
test("local review notes supplement and never overwrite authored veto", () => {
  const note = {
    action: "Acknowledged reading; veto remains",
    reason: "Synthetic review",
    synthetic: true,
  };
  const p = packetFor(cases[3], [note]);
  assert.deepEqual(p.local_reviews, [note]);
  assert.equal(p.decision, "Facility veto");
  assert.equal(p.actuation_enabled, false);
  assert.deepEqual(packetFor().local_reviews, []);
});
test("five offers retain separate scopes and quoting units", () => {
  assert.equal(offers.length, 5);
  assert.equal(new Set(offers.map((o) => o.id)).size, 5);
  assert.deepEqual(
    offers.map((o) => [o.price, o.unit]),
    [
      ["$10,000", "per site"],
      ["$8,000", "per workload group"],
      ["$15,000", "per site"],
      ["$3,000", "per month / site"],
      ["$5,000", "per quarter / site"],
    ],
  );
});
