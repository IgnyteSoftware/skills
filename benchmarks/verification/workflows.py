def receive(slot, event, fixed):
    current, _ = slot
    revision, _ = event
    if revision == current or (fixed and revision < current):
        return slot
    return event


def reserve(remaining, tickets, saved_count, fixed):
    available = remaining if fixed else saved_count
    if available == 0:
        return remaining, tickets
    return available - 1, tickets + 1


def send(outbox, key, fixed):
    if fixed and key in outbox:
        return outbox
    return outbox + (key,)
