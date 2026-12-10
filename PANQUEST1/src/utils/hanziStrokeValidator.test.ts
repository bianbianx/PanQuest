import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyStrokeLabel,
  checkStrokeDirection,
  evaluateDrawnStroke,
  getCharacterStrokePaths,
  getResolvedStrokeList,
  computeTargetStrokeOverlapRatio,
  interpolatePointOnPolyline,
  HANZI_DRAWING_TUTORIAL_STEPS,
} from './hanziStrokeValidator';

test('classifyStrokeLabel identifies single and compound Mandarin strokes accurately', () => {
  assert.equal(classifyStrokeLabel('橫 (héng)').category, 'heng');
  assert.equal(classifyStrokeLabel('豎 (shù)').category, 'shu');
  assert.equal(classifyStrokeLabel('撇 (piě)').category, 'pie');
  assert.equal(classifyStrokeLabel('捺 (nà)').category, 'na');
  assert.equal(classifyStrokeLabel('點 (diǎn)').category, 'dian');
  assert.equal(classifyStrokeLabel('提 (tí)').category, 'ti');
  assert.equal(classifyStrokeLabel('橫撇 (héngpiě)').category, 'turning');
  assert.equal(classifyStrokeLabel('橫折鉤 (héngzhégōu)').category, 'turning');
});

test('checkStrokeDirection accepts correct stroke directions and rejects reverse or wrong directions', () => {
  // 橫 (Left -> Right)
  assert.equal(
    checkStrokeDirection(
      [
        { x: 60, y: 100 },
        { x: 140, y: 102 },
        { x: 210, y: 100 },
      ],
      'heng'
    ),
    true
  );
  // Rejects Right -> Left for 橫
  assert.equal(
    checkStrokeDirection(
      [
        { x: 210, y: 100 },
        { x: 140, y: 102 },
        { x: 60, y: 100 },
      ],
      'heng'
    ),
    false
  );
  // Rejects vertical line when 橫 is expected
  assert.equal(
    checkStrokeDirection(
      [
        { x: 100, y: 50 },
        { x: 102, y: 190 },
      ],
      'heng'
    ),
    false
  );

  // 豎 (Top -> Bottom)
  assert.equal(
    checkStrokeDirection(
      [
        { x: 140, y: 50 },
        { x: 140, y: 200 },
      ],
      'shu'
    ),
    true
  );
  // Rejects Bottom -> Top for 豎
  assert.equal(
    checkStrokeDirection(
      [
        { x: 140, y: 200 },
        { x: 140, y: 50 },
      ],
      'shu'
    ),
    false
  );
});

test('evaluateDrawnStroke rejects off-guide and wrong-direction strokes and accepts accurate strokes', () => {
  const validPoints = [
    { x: 60, y: 110 },
    { x: 130, y: 110 },
    { x: 200, y: 110 },
  ];

  // 1. Off-guide stroke (overlapRatio = 0.12)
  const offGuideRes = evaluateDrawnStroke({
    points: validPoints,
    overlapRatio: 0.12,
    expectedStrokeLabel: '橫 (héng)',
    strokeIndex: 0,
    totalStrokes: 4,
    char: '友',
    strictGuide: true,
  });
  assert.equal(offGuideRes.isValid, false);
  assert.equal(offGuideRes.reason, 'off-guide');

  // 2. Wrong direction stroke (drawing right-to-left for 橫 even if on guide)
  const wrongDirRes = evaluateDrawnStroke({
    points: [
      { x: 200, y: 110 },
      { x: 130, y: 110 },
      { x: 60, y: 110 },
    ],
    overlapRatio: 0.88,
    expectedStrokeLabel: '橫 (héng)',
    strokeIndex: 0,
    totalStrokes: 4,
    char: '友',
    strictGuide: true,
  });
  assert.equal(wrongDirRes.isValid, false);
  assert.equal(wrongDirRes.reason, 'wrong-direction');

  // 3. Valid on-guide stroke with correct direction
  const validRes = evaluateDrawnStroke({
    points: validPoints,
    overlapRatio: 0.91,
    expectedStrokeLabel: '橫 (héng)',
    strokeIndex: 0,
    totalStrokes: 4,
    char: '友',
    strictGuide: true,
  });
  assert.equal(validRes.isValid, true);
  assert.equal(validRes.accuracyPercent, 91);
});

test('getCharacterStrokePaths and getResolvedStrokeList provide complete Kaiti vector strokes for 師, 謝, and 友', () => {
  assert.equal(HANZI_DRAWING_TUTORIAL_STEPS.length, 3);

  const youStrokes = getCharacterStrokePaths('友', [
    '橫 (héng)',
    '撇 (piě)',
    '橫撇 (héngpiě)',
    '捺 (nà)',
  ]);
  assert.equal(youStrokes.length, 4);
  assert.equal(youStrokes[0].strokeNumber, 1);
  assert.equal(youStrokes[0].category, 'heng');
  assert.ok(Boolean(youStrokes[0].svgPath));
  assert.ok(youStrokes[0].endPoint.x > youStrokes[0].startPoint.x);

  // Verify 師 has all 10 strokes with authentic Kaiti SVG paths (never stops at 9!)
  const shiList = getResolvedStrokeList('師', []);
  assert.equal(shiList.length, 10);
  const shiStrokes = getCharacterStrokePaths('師', shiList);
  assert.equal(shiStrokes.length, 10);
  assert.ok(shiStrokes.every((st) => Boolean(st.svgPath)));

  // Verify computeTargetStrokeOverlapRatio accepts tracing on target stroke and rejects wrong-side strokes
  const stroke10Target = shiStrokes[9].points;
  const onTargetRatio = computeTargetStrokeOverlapRatio(stroke10Target, stroke10Target, 42);
  assert.equal(onTargetRatio, 1);
  const wrongSideRatio = computeTargetStrokeOverlapRatio(shiStrokes[1].points, stroke10Target, 42);
  assert.equal(wrongSideRatio, 0);

  // Verify 謝 resolves to all 17 strokes even if given a short list
  const xieStrokes = getCharacterStrokePaths('謝', ['點 (diǎn)']);
  assert.equal(xieStrokes.length, 17);

  const midPt = interpolatePointOnPolyline(
    [
      { x: 0, y: 100 },
      { x: 200, y: 100 },
    ],
    0.5
  );
  assert.equal(midPt.x, 100);
  assert.equal(midPt.y, 100);
});
