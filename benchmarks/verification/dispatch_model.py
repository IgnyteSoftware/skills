from dispatch import Dispatch

initial = Dispatch(), ()


def steps(state):
    app, acknowledged = state
    if not app.active and app.pending:
        yield "start", (app.start(), acknowledged)
        return
    if app.active and len(app.sent) < 3:
        yield "timeout", (app.timeout(), acknowledged)
    for item in sorted(set(app.sent)):
        if acknowledged.count(item) < app.sent.count(item):
            yield f"ack {item}", (app.acknowledge(item), acknowledged + (item,))


def terminal(state):
    app, _ = state
    return not app.active and not app.pending


def violation(state):
    app, _ = state
    if {"A", "B"}.difference(app.pending, app.delivered, [app.active]):
        return "order lost"


def label(state):
    app, acknowledged = state
    return f"active {app.active or '-'} pending {app.pending} sent {app.sent} ack {acknowledged}"
