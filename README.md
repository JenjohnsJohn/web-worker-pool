# web-worker-pool

Bounded task dispatcher for reusable web workers.

**Developer preview · MIT**

Pass one promise-returning function per Worker instance. A worker receives the next item only after its current promise resolves. A rejected task rejects the batch without cancelling in-flight jobs.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
