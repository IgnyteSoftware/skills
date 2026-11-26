# Accessibility

Runs when the diff changes UI. Run a tool first: axe or the platform's accessibility
inspector on the rendered screen. Report what it finds as findings; the tool has the
ground truth a reading of the code does not.

Then read for what tools miss: a control with no accessible name, focus that is lost
after an action, meaning carried by colour alone, motion with no reduced-motion path,
a custom control that does not work from the keyboard, and text that fails contrast
against its real background.

A finding names the element, the criterion, and how a user is blocked. Leave alone:
ARIA added to elements that already have native semantics.
