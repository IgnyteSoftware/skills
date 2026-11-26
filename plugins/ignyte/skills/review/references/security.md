# Security

Look for exploitable weaknesses this change introduces: injection through any
interpreter, missing or wrong authorization, tenant or user data crossing a boundary,
secrets in code or logs, unsafe deserialization, path traversal, server-side request
forgery, broken cryptography, and trust placed in a value the caller controls.

A finding traces a path from an input an attacker controls to the effect. Name the
entry point, the missing check, and what the attacker gets.

Leave alone: defense-in-depth suggestions where the primary control exists, denial
of service and rate limiting, generic input validation with no proven impact, open
redirects without a payload, and hardening of code the diff does not touch.
