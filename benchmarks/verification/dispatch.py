from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Dispatch:
    pending: tuple = ("A", "B")
    active: str = ""
    sent: tuple = ()
    delivered: tuple = ()

    def start(self):
        if self.active or not self.pending:
            return self
        item, *rest = self.pending
        return replace(self, pending=tuple(rest), active=item, sent=self.sent + (item,))

    def timeout(self):
        if not self.active:
            return self
        return replace(self, pending=(self.active,) + self.pending, active="")

    def acknowledge(self, item):
        if item not in self.sent or not self.active:
            return self
        done = self.delivered
        if item not in done:
            done += (item,)
        return replace(self, active="", delivered=done)
