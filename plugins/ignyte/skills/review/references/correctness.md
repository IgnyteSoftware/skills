# Correctness

Look for behaviour this change introduces that is wrong under inputs the code will
actually see: state that can go stale or inconsistent, failure paths that leave work
half done, removed behaviour nobody replaced, off-by-one and boundary cases, ordering
and concurrency assumptions, and language-specific pitfalls such as async calls that
are not awaited or collections changed while enumerated.

A finding names the inputs or state that produce the wrong result. "This might fail
if" is not a finding until you can say what fails and how.

Leave alone: style and naming, error handling at a boundary that already handles it,
and anything the tests in the diff already prove. Report a problem the change did not
introduce once, marked pre-existing.
