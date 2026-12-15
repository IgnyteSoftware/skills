from workflows import receive, reserve, send


class Winner:
    initial = ((0, "empty"), 0)

    def steps(self, state):
        slot, latest = state
        for revision, team in [(1, "A"), (2, "B")]:
            yield (
                team,
                (receive(slot, (revision, team), self.fixed), max(latest, revision)),
            )

    def violation(self, state):
        slot, latest = state
        if slot[0] != latest:
            return "correction lost"


class Booking:
    initial = (1, 0, (None, None))

    def steps(self, state):
        remaining, tickets, customers = state
        for i, saved in enumerate(customers):
            if saved is None and remaining:
                updated = list(customers)
                updated[i] = remaining
                yield f"start {i}", (remaining, tickets, tuple(updated))
            elif saved == 1:
                updated = list(customers)
                updated[i] = 0
                counts = reserve(remaining, tickets, saved, self.fixed)
                yield f"confirm {i}", (*counts, tuple(updated))

    def violation(self, state):
        remaining, tickets, _ = state
        if remaining + tickets != 1:
            return "oversold"

    def terminal(self, state):
        remaining, _, customers = state
        return not remaining and 1 not in customers


class Confirmation:
    initial = ("queued", (), False)

    def steps(self, state):
        phase, outbox, restarted = state
        if phase == "queued":
            yield "send", ("sent", send(outbox, "order", self.fixed), restarted)
        if phase == "sent":
            yield "record", ("done", outbox, restarted)
            if not restarted:
                yield "restart", ("queued", outbox, True)

    def violation(self, state):
        phase, outbox, _ = state
        if len(outbox) > 1:
            return "duplicate mail"
        if phase == "done" and not outbox:
            return "missing mail"

    def terminal(self, state):
        return state[0] == "done"
