# Performance

Runs when the diff touches data access, a request path, a loop over user-sized data,
a background job, or anything measured.

Look for a query inside a loop, an unbounded result set, a waterfall of sequential
calls that could be one, work repeated per item that could be done once, a cache that
cannot be invalidated, and allocation or I/O on a hot path. On the web, add bundle
size and render-blocking resources.

A finding names the path, the input size at which it hurts, and a measured or
estimated cost. "This could be slow" without a size or a number is not a finding.
Leave alone: micro-optimizations on cold paths.
