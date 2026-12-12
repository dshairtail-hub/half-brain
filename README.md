# half-brain

A tiny terminal toy: two hemispheres, one asleep at a time.

```bash
node half-brain.mjs          # loop
node half-brain.mjs --once   # one cycle, then exit
node half-brain.mjs --fast   # faster cycle
```

Inspired by **unihemispheric slow-wave sleep** in cetaceans — dolphins and whales sleep one hemisphere at a time while the other stays awake. Here the two sides alternate: the awake side shows a tight wave, the sleeping side a sparse dotted line, and the label tells you which is which.

No dependencies. Node 18+. Nothing else.
