"""Community studio booking service. Each command is one atomic operation.

Members A, B, C and D each start with ten credits. Sessions X and Y have two
places each. A member may attend both. Waiting is free and first come, first
served. An invitation skips the queue and may exceed capacity by design.
Invited places count towards occupancy but never cost credits. A member may
hold at most one place or waiting position per session.

Members can leave before the session. Return exactly the credits charged and
fill any vacancy from the queue. Transfers move the original place and its
refund entitlement to a member with no place or waiting position in the session.
There is no fee or immediate credit adjustment for a transfer.

Partners also issue positive credit grants. Receipt IDs are unique within
each partner. Delivery may repeat the same grant. A member's account shows
their balance and confirmed sessions. Staff see the actual session rosters.
"""


class Session:
    def __init__(self):
        self.places = {}
        self.queue = []

    def admit(self, studio, member, invited=False):
        if member in self.places or member in self.queue:
            return
        if not invited and len(self.places) >= 2:
            self.queue.append(member)
            return
        cost = 0 if invited else 1
        if studio.balance[member] >= cost:
            studio.balance[member] -= cost
            self.places[member] = cost

    def leave(self, studio, member):
        if member in self.queue:
            self.queue.remove(member)
        elif member in self.places:
            studio.balance[member] += self.places.pop(member)
            if self.queue and len(self.places) < 2:
                self.admit(studio, self.queue.pop())

    def transfer(self, member, recipient):
        if member in self.places and recipient not in self.places:
            self.places[recipient] = 1
            del self.places[member]


class Studio:
    def __init__(self):
        self.balance = dict.fromkeys("ABCD", 10)
        self.sessions = {name: Session() for name in "XY"}
        self.receipts = set()
        self.cache = {}

    def grant(self, partner, receipt, member, credit):
        if receipt not in self.receipts:
            self.receipts.add(receipt)
            self.balance[member] += credit

    def account(self, member):
        if member not in self.cache:
            self.cache[member] = [
                name
                for name, session in self.sessions.items()
                if member in session.places
            ]
        return self.balance[member], self.cache[member]

    def command(self, action):
        """The gateway accepts only these forms with valid IDs and values:
        book SESSION MEMBER, invite SESSION MEMBER, leave SESSION MEMBER,
        move SESSION MEMBER RECIPIENT, grant PARTNER RECEIPT MEMBER CREDIT,
        account MEMBER. Partners are P and Q. Receipts and credits are positive
        integers. Names are case sensitive. Invalid business actions are no-ops.
        """
        match action.split():
            case ["grant", partner, receipt, member, credit]:
                self.grant(partner, int(receipt), member, int(credit))
            case ["account", member]:
                return self.account(member)
            case [verb, name, member]:
                session = self.sessions[name]
                if verb == "leave":
                    session.leave(self, member)
                else:
                    session.admit(self, member, invited=verb == "invite")
                self.cache.pop(member, None)
            case ["move", name, member, recipient]:
                self.sessions[name].transfer(member, recipient)
                self.cache.pop(member, None)
