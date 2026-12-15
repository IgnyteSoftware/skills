---- MODULE QueueProgress ----
EXTENDS Naturals, Sequences
CONSTANT NewestFirst
VARIABLE queue
vars == <<queue>>

Init == queue = <<"old">>
Arrive == /\ Len(queue) < 2
          /\ queue' = Append(queue, "new")
Dispatch == /\ Len(queue) > 0
            /\ queue' = IF NewestFirst
                        THEN SubSeq(queue, 1, Len(queue) - 1)
                        ELSE Tail(queue)
Spec == Init /\ [][Arrive \/ Dispatch]_vars /\ WF_vars(Dispatch)
Served == <>("old" \notin {queue[i] : i \in DOMAIN queue})
====
