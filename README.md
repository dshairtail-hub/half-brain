# half-brain

A tiny terminal toy: two hemispheres, one asleep at a time.

```bash
node half-brain.mjs          # loop
node half-brain.mjs --once   # one screen, then exit
node half-brain.mjs --fast   # faster cycle
node half-brain.mjs --clock  # simulate a day: both awake by day, one hemisphere sleeps at night
```

Inspired by **unihemispheric slow-wave sleep** in cetaceans — dolphins and whales sleep one hemisphere at a time while the other stays awake. Here the two sides alternate: the awake side shows a tight wave, the sleeping side a sparse dotted line, and the label tells you which is which.

With `--clock`, a simulated hour passes every frame: daytime (06:00–22:00) both hemispheres stay awake; at night they take turns, one sleeping while the other keeps watch. `--once --clock` runs a full 24-hour sample.

No dependencies. Node 18+. Nothing else.
