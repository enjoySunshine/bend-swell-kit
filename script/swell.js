"use strict";

const { booleans, minkowski, primitives, measurements } = require("../packages/modeling");

const { cuboid } = primitives;
const { union } = booleans;
const { minkowskiSum } = minkowski;

function bend(length, rise) {
  return union(
    cuboid({ size: [length, 1, 1], center: [(length - 1) / 2, 0, 0] }),
    cuboid({ size: [1, rise, 1], center: [0, (rise - 1) / 2, 0] })
  );
}

function show(name, geomA, geomB) {
  try {
    const solid = minkowskiSum(geomA, geomB);
    const box = measurements.measureBoundingBox(solid);
    console.log(name, measurements.measureVolume(solid), JSON.stringify(box));
  } catch (err) {
    console.log(name, err && err.message ? err.message : err);
  }
}

const peg = cuboid({ size: [1, 1, 1], center: [0, 0, 0] });
const bar = cuboid({ size: [4, 1, 1], center: [0, 0, 0] });

show("直梁", bar, peg);
show("单弯", bend(4, 4), peg);
show("双弯", bend(4, 4), bend(2, 2));
show("短折", bend(3, 3), bend(2, 2));
