# Tests

Judge the tests in the diff by one question: would they fail if the behaviour they
cover were broken? Pick one assertion and imagine the behaviour removed or inverted;
a test that would still pass is a finding. Look for assertions that only mirror the
implementation, mocks that replace the thing under test, fixtures that hide the real
input, and tests that pass by accident of ordering or shared state.

Where the change adds behaviour with no test at all, say so once, with the behaviour
named. The repo's policy decides whether a test must be written; the finding is the
gap, not a demand.

Leave alone: test style, naming, and framework choice.
