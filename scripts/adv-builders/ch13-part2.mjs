import assert from 'node:assert/strict';
import { makeQ } from '../advanced-bank-helper.mjs';

const CH_ID = '13';
const CH_NAME = 'Computer Graphics';
const SRC_HB = 'Hearn & Baker – Computer Graphics C Version';
const SRC_FV = 'Foley & van Dam – Computer Graphics: Principles and Practice';

// Programmatic verifiers for Chapter 13 Part 2 numericals
function matMul3(A, B) {
  const R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 3; k++) R[i][j] += A[i][k] * B[k][j];
    }
  }
  return R;
}

function applyMat3(M, [x, y]) {
  const rx = M[0][0] * x + M[0][1] * y + M[0][2];
  const ry = M[1][0] * x + M[1][1] * y + M[1][2];
  return [Math.round(rx * 1e6) / 1e6, Math.round(ry * 1e6) / 1e6];
}

const T2 = (tx, ty) => [[1, 0, tx], [0, 1, ty], [0, 0, 1]];
const S2 = (sx, sy) => [[sx, 0, 0], [0, sy, 0], [0, 0, 1]];
const R2 = (deg) => {
  const rad = (deg * Math.PI) / 180;
  return [[Math.cos(rad), -Math.sin(rad), 0], [Math.sin(rad), Math.cos(rad), 0], [0, 0, 1]];
};
const ShX = (shx) => [[1, shx, 0], [0, 1, 0], [0, 0, 1]];
const ShY = (shy) => [[1, 0, 0], [shy, 1, 0], [0, 0, 1]];

// Verify 2D transformation numericals
assert.deepEqual(applyMat3(T2(5, -2), [3, 4]), [8, 2]);
assert.deepEqual(applyMat3(R2(90), [4, 0]), [0, 4]);
assert.deepEqual(applyMat3(matMul3(T2(1, 1), matMul3(R2(90), T2(-1, -1))), [3, 2]), [0, 3]);
assert.deepEqual(applyMat3(matMul3(T2(2, 2), matMul3(S2(2, 0.5), T2(-2, -2))), [4, 6]), [6, 4]);
assert.deepEqual(applyMat3(ShX(2), [3, 4]), [11, 4]);
assert.deepEqual(applyMat3(ShY(3), [2, 5]), [2, 11]);
// Non-commutativity check:
// First translate (1,2), then scale (2,2) => S · T · P
assert.deepEqual(applyMat3(matMul3(S2(2, 2), T2(1, 2)), [2, 3]), [6, 10]);
// First scale (2,2), then translate (1,2) => T · S · P
assert.deepEqual(applyMat3(matMul3(T2(1, 2), S2(2, 2)), [2, 3]), [5, 8]);

// Window-to-viewport verifier
function mapViewport(xw, yw, wMin, wMax, vMin, vMax) {
  const sx = (vMax[0] - vMin[0]) / (wMax[0] - wMin[0]);
  const sy = (vMax[1] - vMin[1]) / (wMax[1] - wMin[1]);
  return {
    sx,
    sy,
    xv: vMin[0] + (xw - wMin[0]) * sx,
    yv: vMin[1] + (yw - wMin[1]) * sy,
  };
}

const vp1 = mapViewport(30, 40, [10, 20], [50, 60], [0, 0], [200, 100]);
assert.equal(vp1.sx, 5);
assert.equal(vp1.sy, 2.5);
assert.equal(vp1.xv, 100);
assert.equal(vp1.yv, 50);

const vp2 = mapViewport(5, -5, [-10, -10], [10, 10], [100, 50], [300, 250]);
assert.equal(vp2.xv, 250);
assert.equal(vp2.yv, 100);

// Cohen-Sutherland TBRL outcode verifier (Bit3=Top(8), Bit2=Bottom(4), Bit1=Right(2), Bit0=Left(1))
function outcode(x, y, xmin, ymin, xmax, ymax) {
  let c = 0;
  if (y > ymax) c |= 8;
  if (y < ymin) c |= 4;
  if (x > xmax) c |= 2;
  if (x < xmin) c |= 1;
  return c;
}

assert.equal(outcode(5, 45, 10, 10, 50, 40), 0b1001);
assert.equal(outcode(60, 5, 10, 10, 50, 40), 0b0110);
assert.equal(outcode(30, 50, 10, 10, 50, 40), 0b1000);
assert.equal((outcode(5, 45, 10, 10, 50, 40) & outcode(30, 50, 10, 10, 50, 40)), 0b1000);
assert.equal((outcode(5, 25, 10, 10, 50, 40) & outcode(60, 25, 10, 10, 50, 40)), 0);

// Liang-Barsky verifier
function liangBarsky(x1, y1, x2, y2, xmin, ymin, xmax, ymax) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - xmin, xmax - x1, y1 - ymin, ymax - y1];
  let u1 = 0;
  let u2 = 1;
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) u1 = Math.max(u1, r);
      else u2 = Math.min(u2, r);
    }
  }
  if (u1 > u2) return null;
  return {
    u1,
    u2,
    start: [x1 + u1 * dx, y1 + u1 * dy],
    end: [x1 + u2 * dx, y1 + u2 * dy],
  };
}

const lb1 = liangBarsky(-4, 2, 8, 8, 0, 0, 10, 10);
assert.equal(Math.round(lb1.u1 * 1e6) / 1e6, Math.round((1 / 3) * 1e6) / 1e6);
assert.equal(lb1.u2, 1);
assert.deepEqual(lb1.start, [0, 4]);
assert.deepEqual(lb1.end, [8, 8]);

const lb2 = liangBarsky(-2, 0, 14, 8, 0, 0, 10, 10);
assert.equal(lb2.u1, 0.125);
assert.equal(lb2.u2, 0.75);
assert.deepEqual(lb2.start, [0, 1]);
assert.deepEqual(lb2.end, [10, 6]);

// 3D rotation & perspective verifiers
function rot3DX([x, y, z], deg) {
  const r = (deg * Math.PI) / 180;
  return [
    Math.round(x * 1e6) / 1e6,
    Math.round((y * Math.cos(r) - z * Math.sin(r)) * 1e6) / 1e6,
    Math.round((y * Math.sin(r) + z * Math.cos(r)) * 1e6) / 1e6,
  ];
}
function rot3DY([x, y, z], deg) {
  const r = (deg * Math.PI) / 180;
  return [
    Math.round((z * Math.sin(r) + x * Math.cos(r)) * 1e6) / 1e6,
    Math.round(y * 1e6) / 1e6,
    Math.round((z * Math.cos(r) - x * Math.sin(r)) * 1e6) / 1e6,
  ];
}
assert.deepEqual(rot3DX([1, 2, 0], 90), [1, 0, 2]);
assert.deepEqual(rot3DY([0, 3, 5], 90), [5, 3, 0]);

// Perspective projection onto z = d from origin COP: (x*d/z, y*d/z, d)
assert.deepEqual([(8 * 5) / 20, (12 * 5) / 20, 5], [2, 3, 5]);

// Bezier verifiers
function quadBezier(P0, P1, P2, u) {
  const b0 = (1 - u) ** 2;
  const b1 = 2 * u * (1 - u);
  const b2 = u ** 2;
  return [b0 * P0[0] + b1 * P1[0] + b2 * P2[0], b0 * P0[1] + b1 * P1[1] + b2 * P2[1]];
}
function cubicBezier(P0, P1, P2, P3, u) {
  const b0 = (1 - u) ** 3;
  const b1 = 3 * u * (1 - u) ** 2;
  const b2 = 3 * u ** 2 * (1 - u);
  const b3 = u ** 3;
  return [
    b0 * P0[0] + b1 * P1[0] + b2 * P2[0] + b3 * P3[0],
    b0 * P0[1] + b1 * P1[1] + b2 * P2[1] + b3 * P3[1],
  ];
}
assert.deepEqual(quadBezier([0, 0], [2, 4], [4, 0], 0.5), [2, 2]);
assert.deepEqual(cubicBezier([0, 0], [0, 4], [4, 4], [4, 0], 0.5), [2, 3]);

export function buildCh13Part2() {
  const qs = [];
  let qn = 101;
  const add = (subChapter, cfg) => {
    qs.push(
      makeQ({
        chapterId: CH_ID,
        chapterName: CH_NAME,
        subChapter,
        questionNumber: qn++,
        ...cfg,
      })
    );
  };

  // =========================================================================
  // SUBCHAPTER 5: Transformations (28 Qs: Q101 - Q128)
  // =========================================================================
  const SUB5 = 'Transformations';

  add(SUB5, {
    questionText: 'Why are 2D points represented in Homogeneous Coordinates as 3-element vectors $(x, y, 1)^T$ with $3 \\times 3$ transformation matrices instead of $2 \\times 2$ matrices?',
    correctText: 'So that 2D Translation (which is additive in Cartesian space) can be expressed as matrix multiplication and composed uniformly with Rotation, Scaling, Reflection, and Shearing into a single composite $3 \\times 3$ matrix.',
    distractors: [
      { text: 'Because $2 \\times 2$ matrices cannot represent Rotation or Scaling about the origin.', whyWrong: '$2 \\times 2$ matrices easily represent Rotation, Scaling, Reflection, and Shearing about the origin; only Translation fails to be linear in 2D.' },
      { text: 'Because homogeneous coordinates automatically convert 2D shapes into 3D volumes.', whyWrong: 'The third coordinate `h = 1` is a projective scaling factor, not a physical 3D z-depth.' },
      { text: 'Because $3 \\times 3$ matrices always commute during matrix multiplication.', whyWrong: 'Matrix multiplication of $3 \\times 3$ matrices is STILL non-commutative in general (e.g., Translate then Rotate ≠ Rotate then Translate).' },
    ],
    explanation: 'In 2D Cartesian coordinates, Rotation and Scaling are multiplicative (`P\' = M·P`), whereas Translation is additive (`P\' = P + T`). Expanding points to homogeneous coordinates `(x, y, 1)^T` makes translation multiplicative via a `3×3` matrix, allowing any sequence of transformations to be pre-multiplied into one composite `3×3` matrix.',
    conceptSummary: 'Homogeneous coordinates unify additive translation with linear transforms into single `3×3` (2D) or `4×4` (3D) matrix multiplications.',
    example: 'Applying translate -> rotate -> scale to 10,000 vertices requires multiplying the three `3×3` matrices once, then one multiply per vertex.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Homogeneous Coordinates',
  });

  add(SUB5, {
    questionText: 'A 2D point in homogeneous coordinates is given as $(12, -18, 3)$. What are its corresponding 2D Cartesian coordinates $(x, y)$?',
    correctText: '$(4, -6)$',
    distractors: [
      { text: '$(12, -18)$', whyWrong: 'You must divide by the non-zero homogeneous parameter $h = 3$, not drop it.' },
      { text: '$(36, -54)$', whyWrong: 'Cartesian coordinates divide by $h$ ($x_h/h, y_h/h$), not multiply by $h$.' },
      { text: '$(9, -21)$', whyWrong: 'Homogeneous normalization is division by $h$, not subtraction of $h$.' },
    ],
    explanation: 'A homogeneous point $(x_h, y_h, h)$ with $h \\neq 0$ corresponds to the unique 2D Cartesian point $(x_h / h, y_h / h)$. Dividing by $h = 3$ gives $(12/3, -18/3) = (4, -6)$.',
    conceptSummary: 'Homogeneous $(x_h, y_h, h)$ maps to Cartesian $(x_h/h, y_h/h)$ for any $h \\neq 0$.',
    example: 'Both $(4, -6, 1)$ and $(8, -12, 2)$ represent the exact same Cartesian point $(4, -6)$.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Homogeneous to Cartesian Conversion',
  });

  add(SUB5, {
    questionText: 'What is the $3 \\times 3$ homogeneous 2D Translation matrix (using column-vector convention $P\' = T \\cdot P$) for shifting a point by $(t_x, t_y)$?',
    correctText: '$\\begin{bmatrix} 1 & 0 & t_x \\\\ 0 & 1 & t_y \\\\ 0 & 0 & 1 \\end{bmatrix}$',
    distractors: [
      { text: '$\\begin{bmatrix} t_x & 0 & 0 \\\\ 0 & t_y & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'Placing factors on the main diagonal defines Scaling, not Translation.' },
      { text: '$\\begin{bmatrix} 1 & t_x & 0 \\\\ t_y & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'Off-diagonal entries in the upper-left $2 \\times 2$ block define Shearing, not Translation.' },
      { text: '$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ t_x & t_y & 1 \\end{bmatrix}$', whyWrong: 'Putting $t_x, t_y$ in the bottom row applies to ROW-vector convention ($P\' = P \\cdot T$), not column-vector convention ($P\' = T \\cdot P$).' },
    ],
    explanation: 'With column vectors $(x, y, 1)^T$, multiplying $\\begin{bmatrix} 1 & 0 & t_x \\\\ 0 & 1 & t_y \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}$ yields $(x + t_x, y + t_y, 1)^T$.',
    conceptSummary: 'Column-vector 2D Translation puts $(t_x, t_y)$ in the rightmost column with 1s on the main diagonal.',
    example: 'Translating $(3, 4)$ by $t_x = 5, t_y = -2$ gives $(3+5, 4-2) = (8, 2)$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '2D Translation Matrix',
  });

  add(SUB5, {
    questionText: 'Which set of 2D transformations are strictly "Rigid-Body Transformations" (preserving both distances between points and angles between lines without distorting shape or size)?',
    correctText: 'Translation and Rotation (and Reflection as an improper isometry)',
    distractors: [
      { text: 'Translation and Non-uniform Scaling', whyWrong: 'Scaling changes lengths (and non-uniform scaling also distorts angles).' },
      { text: 'Shearing and Scaling', whyWrong: 'Shearing distorts angles (turning rectangles into parallelograms) and scaling changes lengths.' },
      { text: 'Rotation and Shearing', whyWrong: 'Shearing skews angles and stretches diagonals, so it is NOT rigid-body.' },
    ],
    explanation: 'A rigid-body transformation moves an object without any deformation — all distances and angles remain invariant. Translation and Rotation are proper rigid-body transformations (determinant = +1). Reflection also preserves distances/angles (isometry) while reversing handedness (determinant = −1).',
    conceptSummary: 'Rigid-body transforms preserve lengths and angles: Translation and Rotation (det = +1). Scaling and Shearing deform geometry.',
    example: 'Moving and rotating a chess piece across a board is a rigid-body transformation.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Rigid-Body Transformations',
  });

  add(SUB5, {
    questionText: 'What is the standard $3 \\times 3$ homogeneous matrix for a 2D Counter-Clockwise (CCW) Rotation by angle $\\theta$ about the origin (column-vector convention)?',
    correctText: '$\\begin{bmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$',
    distractors: [
      { text: '$\\begin{bmatrix} \\cos\\theta & \\sin\\theta & 0 \\\\ -\\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'That is the CLOCKWISE rotation matrix (or transpose / inverse $R(-\\theta)$), not counter-clockwise.' },
      { text: '$\\begin{bmatrix} \\sin\\theta & -\\cos\\theta & 0 \\\\ \\cos\\theta & \\sin\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'At $\\theta = 0$, this fails to produce the identity matrix.' },
      { text: '$\\begin{bmatrix} \\cos\\theta & \\sin\\theta & 0 \\\\ \\sin\\theta & -\\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'This matrix has determinant $-1$ and represents a Reflection, not a Rotation.' },
    ],
    explanation: 'Rotating $(x, y)$ counter-clockwise by $+\\theta$ around the origin produces $x\' = x\\cos\\theta - y\\sin\\theta$ and $y\' = x\\sin\\theta + y\\cos\\theta$. For example, at $\\theta = 90^\\circ$, $(1, 0)$ rotates to $(0, 1)$, confirming the minus sign is in row 1, column 2.',
    conceptSummary: '2D CCW Rotation (column vector): $x\' = x\\cos\\theta - y\\sin\\theta$, $y\' = x\\sin\\theta + y\\cos\\theta$; determinant = +1.',
    example: 'Rotating $(4, 0)$ by $90^\\circ$ CCW gives $(4\\cdot 0 - 0\\cdot 1, 4\\cdot 1 + 0\\cdot 0) = (0, 4)$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '2D Rotation Matrix',
  });

  add(SUB5, {
    questionText: 'Because a 2D Rotation matrix $R(\\theta)$ is an orthogonal matrix, what is its inverse $R^{-1}(\\theta)$?',
    correctText: '$R^T(\\theta) = R(-\\theta)$ (its transpose, which equals rotation by $-\\theta$)',
    distractors: [
      { text: '$-R(\\theta)$ (negating every element of the matrix)', whyWrong: 'Negating every element rotates by $\\theta + 180^\\circ$ and negates the bottom-right 1 to −1, not the inverse.' },
      { text: '$R(90^\\circ - \\theta)$', whyWrong: 'Multiplying $R(\\theta)$ by $R(90^\\circ - \\theta)$ gives $R(90^\\circ)$, not the identity $R(0^\\circ)$.' },
      { text: 'It has no inverse when $\\theta = 90^\\circ$ because $\\cos 90^\\circ = 0$.', whyWrong: 'The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1 \\neq 0$ for ALL angles, so $R(\\theta)$ is always invertible.' },
    ],
    explanation: 'Rotation matrices are orthogonal: their columns are orthonormal unit vectors, so $R^T(\\theta) \\cdot R(\\theta) = I$. Replacing $\\theta$ by $-\\theta$ leaves $\\cos(-\\theta) = \\cos\\theta$ unchanged and flips $\\sin(-\\theta) = -\\sin\\theta$, which is literally the transpose $R^T(\\theta)$.',
    conceptSummary: 'Rotation matrices are orthogonal: $R^{-1}(\\theta) = R^T(\\theta) = R(-\\theta)$ and $\\det(R) = +1$.',
    example: 'The inverse of a $30^\\circ$ CCW rotation is simply a $30^\\circ$ CW ($-30^\\circ$) rotation, found by transposing the matrix.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Orthogonality of Rotation Matrix',
  });

  add(SUB5, {
    questionText: 'Find the new coordinates of point $P(3, 2)$ after a $90^\\circ$ Counter-Clockwise (CCW) rotation about the pivot point $(x_r, y_r) = (1, 1)$.',
    correctText: '$(0, 3)$',
    distractors: [
      { text: '$(-2, 3)$', whyWrong: '$(-2, 3)$ is the result of rotating $(3, 2)$ about the ORIGIN $(0, 0)$, ignoring pivot $(1, 1)$.' },
      { text: '$(2, -1)$', whyWrong: '$(2, -1)$ results from a $90^\\circ$ CLOCKWISE rotation about $(1, 1)$, not counter-clockwise.' },
      { text: '$(2, 3)$', whyWrong: 'After translating $(3, 2)$ by $(-1, -1)$ to $(2, 1)$ and rotating $90^\\circ$ CCW to $(-1, 2)$, translating back by $(+1, +1)$ gives $(0, 3)$, not $(2, 3)$.' },
    ],
    explanation: 'Use the 3-step pivot-point rotation $T(1,1) \\cdot R(90^\\circ) \\cdot T(-1,-1)$:\n1. Translate pivot to origin: $(3-1, 2-1) = (2, 1)$.\n2. Rotate $90^\\circ$ CCW: $(x, y) \\to (-y, x) \\implies (2, 1) \\to (-1, 2)$.\n3. Translate back by $(+1, +1)$: $(-1+1, 2+1) = (0, 3)$.',
    conceptSummary: 'Rotation about fixed pivot $(x_r, y_r)$: $M = T(x_r, y_r) \\cdot R(\\theta) \\cdot T(-x_r, -y_r)$.',
    example: 'Notice distance from pivot $(1,1)$ stays $\\sqrt{2^2+1^2} = \\sqrt{5}$: from $(1,1)$ to $(0,3)$ is $\\sqrt{(-1)^2+2^2} = \\sqrt{5}$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Fixed-Point Rotation Numerical',
  });

  add(SUB5, {
    questionText: 'What is the correct composite matrix order (using column-vector convention $P\' = M \\cdot P$) to scale an object by $(s_x, s_y)$ about a fixed point $(x_f, y_f)$?',
    correctText: '$M = T(x_f, y_f) \\cdot S(s_x, s_y) \\cdot T(-x_f, -y_f)$',
    distractors: [
      { text: '$M = T(-x_f, -y_f) \\cdot S(s_x, s_y) \\cdot T(x_f, y_f)$', whyWrong: 'In column-vector multiplication $M \\cdot P$, the RIGHTMOST matrix acts first; you must translate by $(-x_f, -y_f)$ FIRST, then scale, then translate back by $(+x_f, +y_f)$.' },
      { text: '$M = S(s_x, s_y) \\cdot T(x_f, y_f)$', whyWrong: 'Translating and scaling without moving the fixed point to the origin shifts the fixed point itself away from $(x_f, y_f)$.' },
      { text: '$M = T(x_f, y_f) \\cdot T(-x_f, -y_f) \\cdot S(s_x, s_y)$', whyWrong: '$T(x_f, y_f) \\cdot T(-x_f, -y_f) = I$, which simply scales about the origin!' },
    ],
    explanation: 'Under column-vector convention ($P\' = M_3 M_2 M_1 P$), matrices apply right-to-left: (1) $T(-x_f, -y_f)$ shifts the fixed point to the origin, (2) $S(s_x, s_y)$ scales about the origin, and (3) $T(x_f, y_f)$ restores the fixed point to $(x_f, y_f)$.',
    conceptSummary: 'Fixed-point scaling (column vectors): $T(x_f, y_f) \\cdot S(s_x, s_y) \\cdot T(-x_f, -y_f)$ (apply right-to-left).',
    example: 'Checking on $(x_f, y_f)$ itself: $(x_f, y_f) \\to (0,0) \\to (0,0) \\to (x_f, y_f)$ remains fixed!',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Fixed-Point Scaling Composite Matrix',
  });

  add(SUB5, {
    questionText: 'Point $P(4, 6)$ is scaled by factors $s_x = 2, s_y = 0.5$ with respect to the fixed point $(x_f, y_f) = (2, 2)$. What are the resulting coordinates?',
    correctText: '$(6, 4)$',
    distractors: [
      { text: '$(8, 3)$', whyWrong: '$(8, 3)$ scales $(4, 6)$ about the origin $(0, 0)$, ignoring the fixed point $(2, 2)$.' },
      { text: '$(4, 2)$', whyWrong: '$(4, 2)$ forgets to translate back by $(+2, +2)$ after scaling the offset $(2, 4)$.' },
      { text: '$(10, 5)$', whyWrong: 'Using $x\' = x_f + (x - x_f)s_x = 2 + (4 - 2)(2) = 6$ and $y\' = 2 + (6 - 2)(0.5) = 4$.' },
    ],
    explanation: 'Step 1 (shift to origin): $(4 - 2, 6 - 2) = (2, 4)$. Step 2 (scale by $s_x=2, s_y=0.5$): $(2 \\times 2, 4 \\times 0.5) = (4, 2)$. Step 3 (shift back by $+2, +2$): $(4 + 2, 2 + 2) = (6, 4)$.',
    conceptSummary: 'Fixed-point scaling formula: $x\' = x_f + (x - x_f)s_x$, $y\' = y_f + (y - y_f)s_y$.',
    example: 'Directly plugging in: $x\' = 2 + 2(2) = 6$, $y\' = 2 + 4(0.5) = 4$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Fixed-Point Scaling Numerical',
  });

  add(SUB5, {
    questionText: 'What is the result of reflecting point $P(5, -3)$ across the diagonal line $y = x$?',
    correctText: '$(-3, 5)$',
    distractors: [
      { text: '$(5, 3)$', whyWrong: '$(5, 3)$ is reflection across the X-axis $(x, -y)$.' },
      { text: '$(-5, -3)$', whyWrong: '$(-5, -3)$ is reflection across the Y-axis $(-x, y)$.' },
      { text: '$(3, -5)$', whyWrong: '$(3, -5)$ is reflection across the line $y = -x$ $(-y, -x)$, not $y = x$.' },
    ],
    explanation: 'Reflection about the diagonal line $y = x$ simply swaps the x and y coordinates: $(x, y) \\to (y, x)$, using matrix $\\begin{bmatrix} 0 & 1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$. Thus $(5, -3) \\to (-3, 5)$.',
    conceptSummary: 'Reflections: X-axis $(x,-y)$, Y-axis $(-x,y)$, Origin $(-x,-y)$, $y=x \\to (y,x)$, $y=-x \\to (-y,-x)$.',
    example: 'Reflecting the point $(1, 4)$ about $y = x$ gives $(4, 1)$.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '2D Reflection',
  });

  add(SUB5, {
    questionText: 'A 2D reflection about the Origin $(x, y) \\to (-x, -y)$ is geometrically equivalent to which single 2D transformation?',
    correctText: 'A 2D Rotation by $180^\\circ$ about the origin (or uniform scaling with $s_x = -1, s_y = -1$)',
    distractors: [
      { text: 'A 2D Rotation by $90^\\circ$ about the origin', whyWrong: 'Rotating by $90^\\circ$ CCW maps $(x, y) \\to (-y, x)$, not $(-x, -y)$.' },
      { text: 'A single reflection about the X-axis only', whyWrong: 'X-axis reflection gives $(x, -y)$, keeping $x$ unchanged.' },
      { text: 'An X-direction shear with $sh_x = -1$', whyWrong: 'X-shear gives $(x - y, y)$, which distorts angles and does not negate $(x, y)$.' },
    ],
    explanation: 'Setting $\\theta = 180^\\circ$ in the 2D rotation matrix gives $\\cos 180^\\circ = -1$ and $\\sin 180^\\circ = 0$, yielding $\\begin{bmatrix} -1 & 0 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$, which maps $(x, y) \\to (-x, -y)$ — identical to reflecting about both X and Y axes (origin reflection)!',
    conceptSummary: 'Origin reflection = $R(180^\\circ)$ = X-reflection followed by Y-reflection (det = +1).',
    example: 'Rotating $(5, -3)$ by $180^\\circ$ yields $(-5, 3)$, matching origin reflection.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Origin Reflection Equivalence',
  });

  add(SUB5, {
    questionText: 'What is the reflection of point $P(5, -3)$ about the line $y = -x$?',
    correctText: '$(3, -5)$',
    distractors: [
      { text: '$(-3, 5)$', whyWrong: '$(-3, 5)$ is reflection about $y = +x$, not $y = -x$.' },
      { text: '$(-5, 3)$', whyWrong: '$(-5, 3)$ is reflection about the origin $(-x, -y)$.' },
      { text: '$(5, 3)$', whyWrong: '$(5, 3)$ is reflection about the X-axis.' },
    ],
    explanation: 'Reflection across the line $y = -x$ swaps and negates both coordinates: $(x, y) \\to (-y, -x)$ via $\\begin{bmatrix} 0 & -1 & 0 \\\\ -1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$. Applying this to $(5, -3)$ gives $(-(-3), -5) = (3, -5)$.',
    conceptSummary: 'Reflection about $y = -x$: $(x, y) \\to (-y, -x)$.',
    example: 'Checking midpoint of $(5, -3)$ and $(3, -5)$: $(4, -4)$, which lies squarely on $y = -x$!',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Reflection about y = -x',
  });

  add(SUB5, {
    questionText: 'An X-direction Shear transformation relative to the X-axis ($y_{ref} = 0$) with shear factor $sh_x = 2$ is applied to point $P(3, 4)$. What is the transformed point $P\'$?',
    correctText: '$(11, 4)$',
    distractors: [
      { text: '$(3, 10)$', whyWrong: '$(3, 10)$ applies a Y-direction shear ($y\' = y + sh_y \\cdot x = 4 + 2(3) = 10$), not an X-direction shear.' },
      { text: '$(6, 4)$', whyWrong: '$(6, 4)$ multiplies $x$ by $2$ (X-scaling), rather than adding $sh_x \\cdot y$.' },
      { text: '$(5, 4)$', whyWrong: '$(5, 4)$ translates $x$ by $+2$ instead of shearing by $sh_x \\cdot y = 2 \\times 4 = 8$.' },
    ],
    explanation: 'X-direction shear relative to $y = 0$ uses $x\' = x + sh_x \\cdot y$ and $y\' = y$. Substituting $(3, 4)$ and $sh_x = 2$: $x\' = 3 + 2(4) = 11$, $y\' = 4 \\implies P\'(11, 4)$.',
    conceptSummary: 'X-shear (ref $y=0$): $(x + sh_x y, y)$; Y-shear (ref $x=0$): $(x, y + sh_y x)$.',
    example: 'A unit square $(0,0),(1,0),(1,1),(0,1)$ under $sh_x = 2$ becomes a parallelogram with top edge shifted right by 2.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '2D Shearing Numerical',
  });

  add(SUB5, {
    questionText: 'A Y-direction Shear with factor $sh_y = 3$ (relative to $x_{ref} = 0$) is applied to point $P(2, 5)$. What are the new coordinates?',
    correctText: '$(2, 11)$',
    distractors: [
      { text: '$(17, 5)$', whyWrong: '$(17, 5)$ is an X-direction shear ($2 + 3 \\times 5 = 17$), not a Y-direction shear.' },
      { text: '$(2, 15)$', whyWrong: '$(2, 15)$ scales $y$ by 3 ($5 \\times 3$), whereas shearing computes $y + sh_y \\cdot x = 5 + 3(2) = 11$.' },
      { text: '$(5, 8)$', whyWrong: '$(5, 8)$ translates both coordinates by $+3$, not a Y-shear.' },
    ],
    explanation: 'Y-direction shear leaves $x$ unchanged and shifts $y$ proportionally to $x$: $x\' = x = 2$, $y\' = y + sh_y \\cdot x = 5 + 3(2) = 11$. Thus $P\' = (2, 11)$.',
    conceptSummary: 'Y-shear matrix has $sh_y$ in row 2, column 1: $x\' = x$, $y\' = y + sh_y x$.',
    example: 'Points on the Y-axis ($x = 0$) remain completely invariant under a Y-shear relative to $x = 0$.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: '2D Shearing Numerical',
  });

  add(SUB5, {
    questionText: 'What happens to the AREA of a 2D polygon when a pure X-direction or Y-direction Shear transformation is applied?',
    correctText: 'The area remains completely UNCHANGED (determinant of a pure shear matrix is 1).',
    distractors: [
      { text: 'The area multiplies by $(1 + sh_x)$.', whyWrong: 'The determinant of $\\begin{bmatrix} 1 & sh_x \\\\ 0 & 1 \\end{bmatrix}$ is $1 \\cdot 1 - sh_x \\cdot 0 = 1$, independent of $sh_x$!' },
      { text: 'The area always doubles for any positive shear factor.', whyWrong: 'Shearing slides parallel layers horizontally without changing base or perpendicular height.' },
      { text: 'The area becomes zero because angles are distorted.', whyWrong: 'A singular matrix (det = 0) collapses area to zero; pure shear has det = 1.' },
    ],
    explanation: 'Under any 2D affine matrix $M$, area scales by $|\\det(M)|$. For an X-shear $\\begin{bmatrix} 1 & sh_x & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$, $\\det(M) = 1$. Geometrically, turning a rectangle into a sheared parallelogram preserves both base and height, so area is strictly conserved.',
    conceptSummary: 'Area scaling factor = $|\\det(M)|$. Pure 2D X-shear or Y-shear has $\\det = 1$, so it preserves area!',
    example: 'Shearing a $4 \\times 3$ rectangle (area 12) by $sh_x = 5$ produces a parallelogram with base 4 and height 3 (area still 12).',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Shear Area Invariance',
  });

  add(SUB5, {
    questionText: 'Demonstrating non-commutativity of 2D transformations: take point $P(2, 3)$, translation $T(1, 2)$, and uniform scaling $S(2, 2)$. Compare (i) Translate FIRST then Scale vs (ii) Scale FIRST then Translate.',
    correctText: '(i) Translate then Scale gives $(6, 10)$; (ii) Scale then Translate gives $(5, 8)$.',
    distractors: [
      { text: 'Both orders produce the identical point $(6, 10)$.', whyWrong: 'Scaling and Translation do NOT commute because scaling multiplies the translation offset when performed second.' },
      { text: '(i) Translate then Scale gives $(5, 8)$; (ii) Scale then Translate gives $(6, 10)$.', whyWrong: 'This swaps the two outcomes: translating first gives $(3, 5)$, which scales to $(6, 10)$.' },
      { text: '(i) Translate then Scale gives $(4, 6)$; (ii) Scale then Translate gives $(3, 5)$.', whyWrong: 'These omit either the translation or the scaling step.' },
    ],
    explanation: '• (i) Translate first: $(2+1, 3+2) = (3, 5)$; then Scale by $(2, 2)$: $(6, 10)$ (matrix $S \\cdot T$).\n• (ii) Scale first: $(2 \\times 2, 3 \\times 2) = (4, 6)$; then Translate by $(1, 2)$: $(5, 8)$ (matrix $T \\cdot S$). Since $(6, 10) \\neq (5, 8)$, $S \\cdot T \\neq T \\cdot S$.',
    conceptSummary: 'Transformation order matters! $S \\cdot T \\neq T \\cdot S$ and $R \\cdot T \\neq T \\cdot R$ in general.',
    example: 'Applying $S \\cdot T$ scales the translation vector $(t_x, t_y)$ by $(s_x, s_y)$ as well!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Non-Commutativity Numerical',
  });

  add(SUB5, {
    questionText: 'Which of the following pairs of 2D transformations ALWAYS commute ($M_1 M_2 = M_2 M_1$) regardless of parameters?',
    correctText: 'Uniform scaling ($s_x = s_y = s$) about the origin AND Rotation $R(\\theta)$ about the origin',
    distractors: [
      { text: 'Non-uniform scaling ($s_x \\neq s_y$) about the origin AND Rotation $R(\\theta)$ about the origin', whyWrong: 'Stretching along X then rotating tilts the stretched axis, whereas rotating then stretching along X stretches a different axis!' },
      { text: 'Translation $T(t_x, t_y)$ AND Rotation $R(\\theta)$ about the origin', whyWrong: 'Translating then rotating orbits the object around the origin; rotating then translating spins it in place before moving.' },
      { text: 'X-direction Shear AND Y-direction Shear', whyWrong: 'Multiplying $\\begin{bmatrix} 1 & a \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 0 \\\\ b & 1 \\end{bmatrix} = \\begin{bmatrix} 1+ab & a \\\\ b & 1 \\end{bmatrix}$ differs from the reverse product $\\begin{bmatrix} 1 & a \\\\ b & 1+ab \\end{bmatrix}$.' },
    ],
    explanation: 'Commutative 2D transformation pairs (Hearn & Baker): (1) Two translations $T_1 T_2 = T_2 T_1$, (2) Two rotations about origin $R(\\theta_1)R(\\theta_2) = R(\\theta_2)R(\\theta_1)$, (3) Two scalings about origin $S_1 S_2 = S_2 S_1$, and (4) Uniform scaling ($s I$) with Rotation about origin ($sI \\cdot R = R \\cdot sI$).',
    conceptSummary: 'Commutative pairs: T+T, R+R (origin), S+S (origin), and Uniform S + R (origin).',
    example: 'Doubling size uniformly ($s_x = s_y = 2$) then rotating $45^\\circ$ yields the exact same result as rotating $45^\\circ$ then doubling size.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Commutative Transformations',
  });

  add(SUB5, {
    questionText: 'What is the composite result of applying two successive 2D translations $T(t_{x1}, t_{y1})$ followed by $T(t_{x2}, t_{y2})$?',
    correctText: 'A single translation $T(t_{x1} + t_{x2}, t_{y1} + t_{y2})$ (translations are additive)',
    distractors: [
      { text: 'A translation $T(t_{x1} \\cdot t_{x2}, t_{y1} \\cdot t_{y2})$', whyWrong: 'Scaling factors multiply ($s_{x1} s_{x2}$), whereas translation offsets ADD.' },
      { text: 'A translation $T(t_{x1} - t_{x2}, t_{y1} - t_{y2})$', whyWrong: 'Successive translations add together; subtraction applies only to inverse translation.' },
      { text: 'A rotation followed by a scaling', whyWrong: 'Composing two translations produces purely a translation.' },
    ],
    explanation: 'Multiplying $T(t_{x2}, t_{y2}) \\cdot T(t_{x1}, t_{y1})$ adds the right-column entries directly, giving $T(t_{x1} + t_{x2}, t_{y1} + t_{y2})$. Similarly, rotations are additive ($R(\\theta_1 + \\theta_2)$) while scalings are multiplicative ($S(s_{x1}s_{x2}, s_{y1}s_{y2})$).',
    conceptSummary: 'Composition laws: Translations ADD, Rotations ADD angles, Scalings MULTIPLY factors.',
    example: 'Translating by $(3, -1)$ then by $(-5, 4)$ equals one translation by $(-2, 3)$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Composite Translation Laws',
  });

  add(SUB5, {
    questionText: 'Which geometric properties are ALWAYS preserved by ANY invertible 2D Affine Transformation (Translation, Rotation, Scaling, Reflection, Shearing, or their compositions)?',
    correctText: 'Straight lines remain straight lines, parallel lines remain parallel, and ratios of distances along a line are preserved.',
    distractors: [
      { text: 'All angles and all Euclidean lengths are always preserved.', whyWrong: 'Non-uniform scaling and shearing alter both angles and lengths.' },
      { text: 'Circles always remain perfect circles.', whyWrong: 'Non-uniform scaling and shearing transform circles into ellipses.' },
      { text: 'Area and perimeter of every polygon always remain unchanged.', whyWrong: 'Scaling by $s$ multiplies area by $s^2$ and perimeter by $s$.' },
    ],
    explanation: 'Any 2D affine transformation has the form $\\begin{bmatrix} a & b & t_x \\\\ c & d & t_y \\\\ 0 & 0 & 1 \\end{bmatrix}$ with $ad - bc \\neq 0$. Affine transforms always preserve collinearity (lines -> lines), parallelism (parallel lines -> parallel lines), convexity, and midpoints/ratios along lines, though not necessarily angles or lengths.',
    conceptSummary: 'Affine transformations preserve collinearity, parallelism, convexity, and distance ratios along lines.',
    example: 'Under any affine matrix, the midpoint of segment AB always maps to the midpoint of segment A\'B\'.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Affine Transformation Invariants',
  });

  add(SUB5, {
    questionText: 'What is the effect of applying a 2D Scaling matrix $S(s_x, s_y)$ with $0 < s_x < 1$ and $0 < s_y < 1$ about the origin to an object positioned in the first quadrant away from the origin?',
    correctText: 'The object both shrinks in size AND moves closer to the origin.',
    distractors: [
      { text: 'The object shrinks in size while its center stays fixed at its original position.', whyWrong: 'Scaling about the origin multiplies every vertex $(x, y)$ by $(s_x, s_y)$, pulling the object toward $(0, 0)$.' },
      { text: 'The object enlarges and moves farther away from the origin.', whyWrong: 'Enlargement and moving away occur when $s_x > 1, s_y > 1$.' },
      { text: 'The object flips across the origin into the third quadrant.', whyWrong: 'Flipping into the third quadrant requires negative scaling factors ($s_x < 0, s_y < 0$).' },
    ],
    explanation: 'Scaling relative to the origin maps $(x, y) \\to (s_x x, s_y y)$. When $0 < s_x, s_y < 1$, both the object’s dimensions and its distance from $(0, 0)$ shrink proportionally. To shrink in place, one must scale about a fixed point (such as the object’s centroid).',
    conceptSummary: 'Origin scaling with $0 < s < 1$ reduces size AND pulls the object toward $(0, 0)$; $s > 1$ enlarges AND pushes away.',
    example: 'Scaling a square at $(10,10)-(12,12)$ by $0.5$ about the origin moves it to $(5,5)-(6,6)$.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Origin Scaling Side Effect',
  });

  add(SUB5, {
    questionText: 'How is a Reflection about an arbitrary straight line $y = mx + c$ computed as a composite 2D matrix transformation?',
    correctText: 'Translate by $(0, -c)$ so the line passes through the origin -> Rotate by $-\\theta$ (where $\\tan\\theta = m$) to align with X-axis -> Reflect about X-axis -> Rotate back by $+\\theta$ -> Translate back by $(0, +c)$.',
    distractors: [
      { text: 'Simply negate both $x$ and $y$ and add $c$ to $y$.', whyWrong: 'Negating $(x, y)$ reflects about the origin, ignoring slope $m$ completely.' },
      { text: 'Apply X-shear by $m$ and then translate by $(0, c)$.', whyWrong: 'Shearing distorts shape and angles; reflection must preserve distances and angles.' },
      { text: 'Reflect about X-axis first, then translate by $(0, -c)$, then rotate by $+\\theta$.', whyWrong: 'You must bring the line onto the X-axis BEFORE applying the X-axis reflection, then undo the rotation and translation.' },
    ],
    explanation: 'Any reflection across an arbitrary line $y = mx + c$ uses the 5-step change-of-basis sequence: $M = T(0, c) \\cdot R(\\theta) \\cdot Ref_X \\cdot R(-\\theta) \\cdot T(0, -c)$, where $\\theta = \\arctan(m)$.',
    conceptSummary: 'Reflection across $y = mx + c$: $T(0,c) \\cdot R(\\theta) \\cdot Ref_X \\cdot R(-\\theta) \\cdot T(0,-c)$.',
    example: 'For $y = x + 2$ ($m=1, \\theta=45^\\circ, c=2$), shift down 2, rotate $-45^\\circ$, flip Y, rotate $+45^\\circ$, shift up 2.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Reflection About Arbitrary Line',
  });

  add(SUB5, {
    questionText: 'A polygon has area $25\\text{ units}^2$. It is transformed by a 2D scaling matrix $S(3, 4)$ followed by a $37^\\circ$ rotation and a translation $T(10, -5)$. What is the exact area of the transformed polygon?',
    correctText: '$300\\text{ units}^2$',
    distractors: [
      { text: '$175\\text{ units}^2$', whyWrong: 'Area multiplies by $|s_x \\cdot s_y| = 12$, not by $(s_x + s_y) = 7$.' },
      { text: '$25\\text{ units}^2$', whyWrong: 'Rotation and translation preserve area (det = 1), but scaling $S(3, 4)$ has det = $3 \\times 4 = 12$.' },
      { text: '$600\\text{ units}^2$', whyWrong: '$25 \\times 3 \\times 4 = 300$, not 600.' },
    ],
    explanation: 'Area scales by the absolute value of the determinant of the composite matrix: $|\\det(T \\cdot R \\cdot S)| = |\\det(T)| \\cdot |\\det(R)| \\cdot |\\det(S)| = 1 \\times 1 \\times (3 \\times 4) = 12$. Thus New Area = $25 \\times 12 = 300\\text{ units}^2$.',
    conceptSummary: 'New Area = Old Area $\\times |\\det(M)|$; translations and rotations have determinant 1, scaling has determinant $s_x s_y$.',
    example: 'Uniformly scaling by 2 quadruples ($2^2 = 4\\times$) the 2D area.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Determinant and Area Scaling',
  });

  add(SUB5, {
    questionText: 'What is the X-direction shear formula relative to an arbitrary horizontal reference line $y = y_{ref}$ (rather than the X-axis $y = 0$)?',
    correctText: '$x\' = x + sh_x (y - y_{ref}), \\quad y\' = y$',
    distractors: [
      { text: '$x\' = x + sh_x (y + y_{ref}), \\quad y\' = y$', whyWrong: 'On the reference line $y = y_{ref}$, points must remain stationary ($x\' = x$), which requires $(y - y_{ref})$, not $(y + y_{ref})$.' },
      { text: '$x\' = x + sh_x y, \\quad y\' = y - y_{ref}$', whyWrong: 'X-shear must keep all $y$ coordinates unchanged ($y\' = y$).' },
      { text: '$x\' = x - sh_x y_{ref}, \\quad y\' = y$', whyWrong: 'That is merely a constant horizontal translation independent of $y$, not a shear.' },
    ],
    explanation: 'To keep points on the horizontal line $y = y_{ref}$ fixed during an X-shear, we shift $y_{ref}$ to 0, shear, and shift back: $x\' = x + sh_x(y - y_{ref})$ and $y\' = y$. In matrix form, row 1 is $[1, sh_x, -sh_x y_{ref}]$.',
    conceptSummary: 'X-shear about reference line $y = y_{ref}$: $x\' = x + sh_x(y - y_{ref})$, $y\' = y$.',
    example: 'For $sh_x = 0.5$ and $y_{ref} = -1$, points along $y = -1$ do not move while points at $y = 1$ shift right by $0.5(2) = 1$.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Shear Relative to Reference Line',
  });

  add(SUB5, {
    questionText: 'How can a 2D Rotation by angle $\\theta$ be decomposed into a sequence of Shear transformations (Paeth’s algorithm, useful for raster image rotation)?',
    correctText: 'Three successive 1D shears: X-shear, then Y-shear, then X-shear',
    distractors: [
      { text: 'A single X-shear is sufficient for any rotation angle.', whyWrong: 'A single X-shear cannot change $y$ coordinates, so it can never produce a rotation.' },
      { text: 'Two shears (one X-shear and one Y-shear) reproduce exact rotation for all angles.', whyWrong: 'Two shears alone always distort length along one axis unless accompanied by scaling; exact area-preserving rotation needs 3 shears.' },
      { text: 'Rotation cannot be decomposed into shear matrices at all.', whyWrong: 'Since $\\det(R) = 1$, $R(\\theta) = Sh_x(-\\tan(\\theta/2)) \\cdot Sh_y(\\sin\\theta) \\cdot Sh_x(-\\tan(\\theta/2))$.' },
    ],
    explanation: 'Paeth’s classic identity proves any 2D rotation matrix (for $\\theta \\neq 180^\\circ$) factors cleanly into three 1D shears: $R(\\theta) = \\begin{bmatrix} 1 & -\\tan(\\theta/2) \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ \\sin\\theta & 1 \\end{bmatrix} \\begin{bmatrix} 1 & -\\tan(\\theta/2) \\\\ 0 & 1 \\end{bmatrix}$, allowing fast scan-line-by-scan-line raster rotation.',
    conceptSummary: 'Any 2D rotation factors into 3 consecutive 1D shears (X-shear, Y-shear, X-shear) with determinant 1.',
    example: 'Bitmap editors rotate images smoothly without holes by running three fast 1D row/column shear passes.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'Low',
    conceptTag: 'Rotation via Three Shears',
  });

  add(SUB5, {
    questionText: 'In 2D graphics using ROW-vector convention $P\' = P \\cdot M$ (where $P = [x, y, 1]$), how does the composite transformation matrix differ from COLUMN-vector convention $P\' = M \\cdot P$?',
    correctText: 'Each matrix is the transpose of the column-vector version, and matrices are multiplied LEFT-TO-RIGHT in the order transformations are applied.',
    distractors: [
      { text: 'The matrices are identical, and multiplication order is still right-to-left.', whyWrong: 'Using $(M P)^T = P^T M^T$, every matrix transposes AND the product order reverses!' },
      { text: 'The translation components move to the top-left corner.', whyWrong: 'Transposing the right column $[t_x, t_y, 1]^T$ moves $t_x, t_y$ to the BOTTOM row $[t_x, t_y, 1]$.' },
      { text: 'Row-vector convention cannot represent homogeneous coordinates.', whyWrong: 'DirectX and several textbooks routinely use row-vector homogeneous coordinates $[x, y, 1]$.' },
    ],
    explanation: 'By the transpose law $(M_2 M_1 P)^T = P^T M_1^T M_2^T$, switching from column vectors (OpenGL, Hearn & Baker) to row vectors (DirectX) transposes every individual matrix (moving $t_x, t_y$ to the bottom row) and reverses concatenation order to left-to-right.',
    conceptSummary: 'Column vectors ($M_2 M_1 P$): right-to-left, $t_x,t_y$ in last column. Row vectors ($P M_1^T M_2^T$): left-to-right, $t_x,t_y$ in bottom row.',
    example: 'Applying Translate then Scale is $S \\cdot T \\cdot P$ in column notation and $P \\cdot T^T \\cdot S^T$ in row notation.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Column vs Row Vector Convention',
  });

  add(SUB5, {
    questionText: 'What is the determinant of a pure 2D Reflection matrix (such as reflection across the X-axis, Y-axis, or line $y = x$)?',
    correctText: '$-1$',
    distractors: [
      { text: '$+1$', whyWrong: '$+1$ is the determinant of orientation-preserving rigid transforms (Rotation, Translation) and pure Shear; Reflection reverses orientation (det = $-1$).' },
      { text: '$0$', whyWrong: 'Determinant 0 represents a degenerate/singular projection onto a line or point, whereas reflection is invertible.' },
      { text: '$+2$', whyWrong: 'Reflections preserve area ($|\\det| = 1$), so determinant cannot be 2.' },
    ],
    explanation: 'A single axis or line reflection reverses polygon winding order (clockwise becomes counter-clockwise) while preserving distances and area, giving $\\det = -1$. Applying TWO reflections (e.g., X-axis then Y-axis) gives $(-1)(-1) = +1$, which is a pure rotation!',
    conceptSummary: 'Single reflection: $\\det = -1$ (reverses handedness). Two reflections: $\\det = +1$ (equals a rotation).',
    example: 'For X-reflection $\\text{diag}(1, -1, 1)$, determinant = $1 \\times (-1) \\times 1 = -1$.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Reflection Determinant',
  });

  add(SUB5, {
    questionText: 'How can a 2D Scaling along arbitrary perpendicular axes (tilted at angle $\\theta$ to the X-axis) with scale factors $(s_1, s_2)$ be expressed using basic matrices?',
    correctText: '$R(\\theta) \\cdot S(s_1, s_2) \\cdot R(-\\theta)$',
    distractors: [
      { text: '$S(s_1, s_2) \\cdot R(\\theta)$', whyWrong: 'That rotates first and then scales along the global X/Y axes, not along the tilted $\\theta$ axes.' },
      { text: '$R(-\\theta) \\cdot S(s_1, s_2) \\cdot R(\\theta)$', whyWrong: 'To align axes tilted at $+\\theta$ with the X/Y axes first, the rightmost matrix must be $R(-\\theta)$, followed by $S$, then $R(+\\theta)$.' },
      { text: '$T(s_1, s_2) \\cdot R(\\theta)$', whyWrong: 'Translation cannot perform scaling.' },
    ],
    explanation: 'To scale along principal directions oriented at angle $+\\theta$: (1) rotate by $-\\theta$ so those directions align with the X and Y axes, (2) apply axis-aligned scaling $S(s_1, s_2)$, and (3) rotate back by $+\\theta$. In column-vector order: $R(\\theta) \\cdot S(s_1, s_2) \\cdot R(-\\theta)$.',
    conceptSummary: 'Directional scaling at angle $\\theta$: $M = R(\\theta) \\cdot S(s_1, s_2) \\cdot R(-\\theta)$.',
    example: 'Stretching a circle along the $45^\\circ$ diagonal produces a $45^\\circ$-tilted ellipse.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Directional Scaling',
  });

  add(SUB5, {
    questionText: 'What is the geometric effect of applying the 2D transformation matrix $\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ to a 2D polygon?',
    correctText: 'Orthogonal projection (flattening) of every vertex onto the X-axis ($y\' = 0$)',
    distractors: [
      { text: 'Reflection of the polygon across the X-axis', whyWrong: 'Reflection across the X-axis has $-1$ in entry $(2,2)$, not $0$.' },
      { text: 'Scaling the polygon uniformly by 1 (Identity transformation)', whyWrong: 'Identity requires $1$ in entry $(2,2)$; $0$ collapses all $y$ coordinates to $0$.' },
      { text: 'Rotation of the polygon by $90^\\circ$', whyWrong: 'Rotation has determinant $+1$; this matrix is singular (determinant $0$).' },
    ],
    explanation: 'Multiplying $\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} x \\\\ 0 \\\\ 1 \\end{bmatrix}$ collapses every point onto the X-axis. Because $\\det = 0$, this projection is non-invertible (degenerate scaling $s_y = 0$).',
    conceptSummary: 'A zero diagonal scaling factor ($s_y = 0$) is a singular matrix ($\det = 0$) that projects 2D geometry onto the X-axis.',
    example: 'Triangle $(1,2), (4,5), (6,1)$ flattens into the segment from $(1,0)$ to $(6,0)$ along the X-axis.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Low',
    conceptTag: 'Degenerate Projection Matrix',
  });

  // =========================================================================
  // SUBCHAPTER 6: Windowing and Clipping (26 Qs: Q129 - Q154)
  // =========================================================================
  const SUB6 = 'Windowing and Clipping';

  add(SUB6, {
    questionText: 'In 2D viewing terminology (Hearn & Baker), what is the exact distinction between a "Window" and a "Viewport"?',
    correctText: 'A Window defines WHAT is to be viewed (a rectangular region in World Coordinates); a Viewport defines WHERE it is to be displayed (a rectangular region on the display device).',
    distractors: [
      { text: 'A Window is defined in screen pixels, whereas a Viewport is defined in world meters.', whyWrong: 'This reverses the definitions: Window is in World Coordinates and Viewport is in Device/Normalized Device Coordinates.' },
      { text: 'A Window applies only to 3D graphics, whereas a Viewport applies only to 2D graphics.', whyWrong: 'Both concepts apply to 2D and 3D viewing pipelines.' },
      { text: 'A Window performs color conversion, whereas a Viewport performs line rasterization.', whyWrong: 'Window and Viewport define geometric coordinate regions for viewing transformation, not color conversion.' },
    ],
    explanation: 'Hearn & Baker’s classic mnemonic: "A world-coordinate area selected for display is called a window (defines what is to be viewed). An area on a display device to which a window is mapped is called a viewport (defines where it is to be displayed)."',
    conceptSummary: 'Window = WHAT to view (World Coordinates); Viewport = WHERE to display it (Device Coordinates).',
    example: 'Zooming in shrinks the World Window while keeping the Screen Viewport fixed.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Window vs Viewport',
  });

  add(SUB6, {
    questionText: 'Given a World Window from $(x_{w\\min}, y_{w\\min}) = (10, 20)$ to $(x_{w\\max}, y_{w\\max}) = (50, 60)$ and a Viewport from $(0, 0)$ to $(200, 100)$, where does the world point $(30, 40)$ map in Viewport coordinates?',
    correctText: '$(100, 50)$',
    distractors: [
      { text: '$(150, 100)$', whyWrong: 'You must subtract $x_{w\\min} = 10$ and $y_{w\\min} = 20$ before multiplying by $s_x$ and $s_y$.' },
      { text: '$(100, 100)$', whyWrong: 'Here $s_y = (100 - 0)/(60 - 20) = 2.5$, so $y_v = 0 + (40 - 20) \\times 2.5 = 50$, not $100$.' },
      { text: '$(50, 100)$', whyWrong: 'This swaps the x and y viewport coordinates.' },
    ],
    explanation: 'Compute scaling factors: $s_x = \\frac{200 - 0}{50 - 10} = \\frac{200}{40} = 5$, and $s_y = \\frac{100 - 0}{60 - 20} = \\frac{100}{40} = 2.5$.\nThen $x_v = x_{v\\min} + (x_w - x_{w\\min})s_x = 0 + (30 - 10)(5) = 100$, and $y_v = y_{v\\min} + (y_w - y_{w\\min})s_y = 0 + (40 - 20)(2.5) = 50$. Notice $(30, 40)$ is the center of the window and maps cleanly to the center $(100, 50)$ of the viewport!',
    conceptSummary: 'Viewport mapping: $x_v = x_{v\\min} + (x_w - x_{w\\min})\\frac{x_{v\\max}-x_{v\\min}}{x_{w\\max}-x_{w\\min}}$ (and analogously for $y_v$).',
    example: 'Because $s_x = 5 \\neq s_y = 2.5$, a square in this window stretches horizontally by 2× into a rectangle in the viewport.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Window-to-Viewport Numerical',
  });

  add(SUB6, {
    questionText: 'A World Window spans $(-10, -10)$ to $(10, 10)$ and maps to a Viewport spanning $(100, 50)$ to $(300, 250)$. What are the viewport coordinates of the world point $(5, -5)$?',
    correctText: '$(250, 100)$',
    distractors: [
      { text: '$(150, 0)$', whyWrong: 'You forgot to subtract $x_{w\\min} = -10$ and $y_{w\\min} = -10$ ($5 - (-10) = 15$, $-5 - (-10) = 5$).' },
      { text: '$(250, 200)$', whyWrong: '$y_w = -5$ is $1/4$ of the way up from $-10$ to $+10$, so $y_v = 50 + 0.25(200) = 100$, not $200$.' },
      { text: '$(150, 100)$', whyWrong: '$x_w = +5$ is $3/4$ of the way across from $-10$ to $+10$, giving $x_v = 100 + 0.75(200) = 250$, not $150$.' },
    ],
    explanation: '$s_x = (300 - 100)/(10 - (-10)) = 200/20 = 10$; $s_y = (250 - 50)/(10 - (-10)) = 200/20 = 10$.\n$x_v = 100 + (5 - (-10)) \\times 10 = 100 + 150 = 250$.\n$y_v = 50 + (-5 - (-10)) \\times 10 = 50 + 50 = 100$.',
    conceptSummary: 'Preserve relative proportions: $\\frac{x_v - x_{v\\min}}{x_{v\\max} - x_{v\\min}} = \\frac{x_w - x_{w\\min}}{x_{w\\max} - x_{w\\min}}$.',
    example: 'Since $s_x = s_y = 10$, aspect ratio is preserved with zero distortion.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Window-to-Viewport Numerical',
  });

  add(SUB6, {
    questionText: 'Under what condition does Window-to-Viewport transformation introduce NO geometric distortion (circles remain circles and squares remain squares)?',
    correctText: 'When the Window and Viewport have the exact same aspect ratio ($s_x = s_y$)',
    distractors: [
      { text: 'When the Window and Viewport have the exact same area', whyWrong: 'A $40 \\times 10$ window and a $20 \\times 20$ viewport have the same area (400) yet severely distort shapes!' },
      { text: 'When the Viewport origin $(x_{v\\min}, y_{v\\min})$ is at $(0, 0)$', whyWrong: 'Viewport position only translates the image; distortion depends strictly on $s_x$ vs $s_y$.' },
      { text: 'When $s_x + s_y = 1$', whyWrong: 'Uniform scaling requires $s_x = s_y$, not $s_x + s_y = 1$.' },
    ],
    explanation: 'Window-to-viewport mapping scales horizontally by $s_x = \\Delta x_v / \\Delta x_w$ and vertically by $s_y = \\Delta y_v / \\Delta y_w$. Equal aspect ratios ($\\Delta x_w / \\Delta y_w = \\Delta x_v / \\Delta y_v$) guarantee $s_x = s_y$ (uniform scaling), preserving exact proportions.',
    conceptSummary: 'Zero viewport distortion iff $s_x = s_y$ (Window Aspect Ratio = Viewport Aspect Ratio).',
    example: 'Mapping a 16:9 world window onto a 4:3 screen viewport horizontally squashes circles into tall ellipses.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Viewport Aspect Ratio Distortion',
  });

  add(SUB6, {
    questionText: 'If you keep the Screen Viewport fixed and SHRINK the World Window to half its width and half its height around the center, what visual effect appears on the screen?',
    correctText: 'Zooming IN by 2× (the central objects appear twice as large)',
    distractors: [
      { text: 'Zooming OUT by 2× (objects appear half as large)', whyWrong: 'Zooming out happens when you ENLARGE the World Window so more of the world is squeezed into the same viewport.' },
      { text: 'Panning horizontally with no change in object size', whyWrong: 'Panning translates the World Window without changing its width or height.' },
      { text: 'Rotating the entire scene by $180^\\circ$', whyWrong: 'Resizing a window scales $s_x, s_y$ without rotating.' },
    ],
    explanation: 'Since $s_x = \\Delta x_v / \\Delta x_w$, halving the World Window dimensions $\\Delta x_w, \\Delta y_w$ while holding $\\Delta x_v, \\Delta y_v$ constant DOUBLES $s_x$ and $s_y$, magnifying the selected region by 2× (zoom-in).',
    conceptSummary: 'Smaller World Window = Zoom In; Larger World Window = Zoom Out; Moving World Window = Pan.',
    example: 'Interactive map apps zoom in by narrowing the latitude/longitude world window mapped to your browser canvas.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Zooming and Panning via Window',
  });

  add(SUB6, {
    questionText: 'In Point Clipping against a rectangular clip window $[x_{w\\min}, x_{w\\max}] \\times [y_{w\\min}, y_{w\\max}]$, what is the exact condition for a point $(x, y)$ to be saved (visible)?',
    correctText: '$x_{w\\min} \\le x \\le x_{w\\max}$ AND $y_{w\\min} \\le y \\le y_{w\\max}$',
    distractors: [
      { text: '$x_{w\\min} \\le x \\le x_{w\\max}$ OR $y_{w\\min} \\le y \\le y_{w\\max}$', whyWrong: 'Using OR would accept points far above/below or far left/right of the window.' },
      { text: '$x + y \\le x_{w\\max} + y_{w\\max}$', whyWrong: 'That tests a triangular half-plane, not a rectangular clipping window.' },
      { text: '$x^2 + y^2 \\le x_{w\\max}^2 + y_{w\\max}^2$', whyWrong: 'That tests a circular disk around the origin, not a rectangular window.' },
    ],
    explanation: 'A point $(x, y)$ lies inside or on the boundary of an axis-aligned rectangular clip window if and only if all four inequalities hold simultaneously: $x \\ge x_{w\\min}$, $x \\le x_{w\\max}$, $y \\ge y_{w\\min}$, and $y \\le y_{w\\max}$.',
    conceptSummary: 'Point clipping requires 4 simultaneous bounds checks: $x_{\\min} \\le x \\le x_{\\max}$ AND $y_{\\min} \\le y \\le y_{\\max}$.',
    example: 'For window $[0, 10] \\times [0, 10]$, point $(5, 11)$ fails $y \\le 10$ and is clipped (discarded).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Point Clipping',
  });

  add(SUB6, {
    questionText: 'In the Cohen-Sutherland 2D Line Clipping algorithm, how many spatial regions does the clip window divide the 2D plane into, and what is the standard 4-bit region outcode convention (from MSB Bit 4 to LSB Bit 1)?',
    correctText: '9 regions; 4-bit outcode TBRL (Top, Bottom, Right, Left)',
    distractors: [
      { text: '4 regions; 2-bit outcode RL (Right, Left)', whyWrong: 'Extended clip boundaries divide the plane into a $3 \\times 3 = 9$ grid requiring 4 bits (one per boundary).' },
      { text: '16 regions; 4-bit outcode TRBL', whyWrong: 'Although 4 bits have 16 binary combinations, Top+Bottom cannot both be 1 and Left+Right cannot both be 1 simultaneously, so only 9 valid spatial regions exist!' },
      { text: '6 regions; 6-bit outcode FBTBRL', whyWrong: '6 bits (Front, Back, Top, Bottom, Right, Left) are used in 3D Cohen-Sutherland (27 regions), not 2D.' },
    ],
    explanation: 'Extending the 4 rectangular clip window edges divides the 2D plane into 9 regions (1 central interior region `0000` plus 8 exterior regions). Each endpoint gets a 4-bit region code `TBRL`: Bit 4 (MSB) = Top ($y > y_{\\max}$), Bit 3 = Bottom ($y < y_{\\min}$), Bit 2 = Right ($x > x_{\\max}$), Bit 1 (LSB) = Left ($x < x_{\\min}$).',
    conceptSummary: '2D Cohen-Sutherland: 9 regions, 4-bit outcode `TBRL` (center = `0000`). 3D version: 27 regions, 6-bit outcode.',
    example: 'A point both above $y_{\\max}$ and left of $x_{\\min}$ has TBRL code `1001`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cohen-Sutherland Outcodes',
  });

  add(SUB6, {
    questionText: 'Using the standard Cohen-Sutherland TBRL outcode convention for a clip window with $(x_{\\min}, y_{\\min}) = (10, 10)$ and $(x_{\\max}, y_{\\max}) = (50, 40)$, what are the 4-bit outcodes of points $A(5, 45)$ and $B(60, 5)$?',
    correctText: '$A = 1001$ (Top-Left), $B = 0110$ (Bottom-Right)',
    distractors: [
      { text: '$A = 1010$, $B = 0101$', whyWrong: '$1010$ is Top-Right and $0101$ is Bottom-Left; $x_A = 5 < 10$ is Left (`0001`), not Right (`0010`).' },
      { text: '$A = 0101$, $B = 1010$', whyWrong: '$y_A = 45 > 40$ is Top (`1000`), not Bottom (`0100`).' },
      { text: '$A = 1100$, $B = 0011$', whyWrong: 'Codes `1100` (Top AND Bottom) and `0011` (Right AND Left) are geometrically impossible in 2D.' },
    ],
    explanation: 'Check TBRL bits for $A(5, 45)$: Top ($45 > 40$)=1, Bottom ($45 < 10$)=0, Right ($5 > 50$)=0, Left ($5 < 10$)=1 $\\implies 1001$.\nCheck TBRL bits for $B(60, 5)$: Top ($5 > 40$)=0, Bottom ($5 < 10$)=1, Right ($60 > 50$)=1, Left ($60 < 10$)=0 $\\implies 0110$.',
    conceptSummary: 'TBRL bits: T=($y>y_{\\max}$), B=($y<y_{\\min}$), R=($x>x_{\\max}$), L=($x<x_{\\min}$).',
    example: 'No valid point can ever have both T=1 and B=1, or both R=1 and L=1.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cohen-Sutherland Outcode Numerical',
  });

  add(SUB6, {
    questionText: 'In Cohen-Sutherland line clipping, given endpoint region codes `C1` and `C2`, what bitwise tests identify (a) Trivial Acceptance and (b) Trivial Rejection?',
    correctText: '(a) Trivial Accept: `(C1 | C2) == 0000`; (b) Trivial Reject: `(C1 & C2) != 0000`',
    distractors: [
      { text: '(a) Trivial Accept: `(C1 & C2) == 0000`; (b) Trivial Reject: `(C1 | C2) != 0000`', whyWrong: 'A line crossing the entire window from Left (`0001`) to Right (`0010`) has `(C1 & C2) == 0000` and `(C1 | C2) != 0000`, yet it is clearly neither trivially accepted nor trivially rejected!' },
      { text: '(a) Trivial Accept: `(C1 ^ C2) == 0000`; (b) Trivial Reject: `(C1 ^ C2) != 0000`', whyWrong: 'If both endpoints are in Top-Left (`1001`), `C1 ^ C2 == 0000`, yet the line is completely OUTSIDE and must be rejected!' },
      { text: '(a) Trivial Accept: `(C1 & C2) != 0000`; (b) Trivial Reject: `(C1 | C2) == 0000`', whyWrong: 'This completely swaps accept and reject!' },
    ],
    explanation: '• If `(C1 | C2) == 0000`, BOTH `C1` and `C2` are `0000`, meaning both endpoints lie inside the window -> Trivially Accepted.\n• If `(C1 & C2) != 0000`, both endpoints share at least one `1` bit, meaning both lie entirely on the same outside side of a window boundary (e.g., both above Top) -> Trivially Rejected.',
    conceptSummary: 'Cohen-Sutherland: `(C1 | C2) == 0` -> Accept; `(C1 & C2) != 0` -> Reject; otherwise -> Clip against a window boundary.',
    example: 'Endpoints with codes `1001` and `1000` have `1001 & 1000 = 1000 ≠ 0` -> both are above Top -> Trivially Rejected!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cohen-Sutherland Bitwise Tests',
  });

  add(SUB6, {
    questionText: 'For a clip window $[10, 50] \\times [10, 40]$, consider line segment $P_1(5, 45)$ to $P_2(30, 50)$ and line segment $Q_1(5, 25)$ to $Q_2(60, 25)$. How does Cohen-Sutherland classify them on the initial bitwise test?',
    correctText: '$P_1P_2$ is Trivially Rejected (`1001 & 1000 = 1000 ≠ 0`); $Q_1Q_2$ is a Clipping Candidate (`0001 & 0010 = 0000`, `0001 | 0010 = 0011 ≠ 0`).',
    distractors: [
      { text: 'Both $P_1P_2$ and $Q_1Q_2$ are Trivially Rejected.', whyWrong: '$Q_1Q_2$ passes horizontally right through the window at $y = 25$ (`0001 & 0010 = 0000`) and must be clipped to $(10,25)-(50,25)$.' },
      { text: '$P_1P_2$ is a Clipping Candidate; $Q_1Q_2$ is Trivially Accepted.', whyWrong: 'Both endpoints of $P_1P_2$ have $y > 40$ (Top bit = 1), so it is trivially rejected; neither endpoint of $Q_1Q_2$ is inside the window.' },
      { text: 'Both $P_1P_2$ and $Q_1Q_2$ are Clipping Candidates.', whyWrong: '$P_1P_2$ shares the Top bit (`1000`), so Cohen-Sutherland rejects it immediately without computing intersections.' },
    ],
    explanation: '$P_1(5,45) \\to 1001$ and $P_2(30,50) \\to 1000$. Their bitwise AND is $1000 \\neq 0$, so $P_1P_2$ is trivially rejected (entirely above $y = 40$). For $Q_1(5,25) \\to 0001$ and $Q_2(60,25) \\to 0010$, OR is $0011 \\neq 0$ and AND is $0000$, making it a candidate that clips to $(10, 25)-(50, 25)$.',
    conceptSummary: 'Shared outside bit (`AND != 0`) -> immediate trivial rejection; opposite sides (`AND == 0, OR != 0`) -> candidate for clipping.',
    example: 'Even when `AND == 0`, a diagonal line cutting across an outer corner (e.g., Left to Top) may still be rejected after one subdivision step!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cohen-Sutherland Classification Numerical',
  });

  add(SUB6, {
    questionText: 'In Cohen-Sutherland clipping, if a line segment has `(C1 | C2) != 0000` AND `(C1 & C2) == 0000`, does that guarantee the line segment is at least partially visible inside the clip window?',
    correctText: 'No — a diagonal line connecting, for example, Left (`0001`) to Top (`1000`) has `AND = 0000` yet can pass completely outside the top-left corner of the window.',
    distractors: [
      { text: 'Yes — `AND == 0000` mathematically guarantees the line intersects the interior of the window.', whyWrong: 'Counterexample: window $[10, 50] \\times [10, 40]$, line from $(5, 39)$ (`0001`) to $(11, 45)$ (`1000`) passes through $(10, 44)$ above the window and never enters it!' },
      { text: 'Yes — unless the line is horizontal or vertical.', whyWrong: 'Horizontal/vertical lines from opposite sides DO intersect; it is DIAGONAL lines across corners that can miss the window.' },
      { text: 'No — because `AND == 0000` always means the line is completely outside.', whyWrong: 'Lines like Left (`0001`) to Right (`0010`) also have `AND == 0000` and DO cross the window.' },
    ],
    explanation: '`AND == 0000` with `OR != 0000` only means the line is neither trivially accepted nor trivially rejected. For instance, a diagonal line from Left (`0001`) to Top (`1000`) can pass completely outside the top-left corner; Cohen-Sutherland discovers this after clipping against one boundary and re-testing the new outcode.',
    conceptSummary: '`AND == 0` and `OR != 0` means "undecided candidate" — it may intersect the window OR miss outside a corner.',
    example: 'For window $[0, 10] \\times [0, 10]$, line from $(-2, 9)$ (`0001`) to $(1, 12)$ (`1000`) clips at $x = 0$ to $(0, 11)$ (`1000`), and `1000 & 1000 ≠ 0` then rejects it.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cohen-Sutherland Corner Case',
  });

  add(SUB6, {
    questionText: 'Clip the line segment from $P_1(-4, 2)$ to $P_2(8, 8)$ against the clip window $[0, 10] \\times [0, 10]$. What are the exact endpoints of the visible clipped segment?',
    correctText: '$(0, 4)$ to $(8, 8)$',
    distractors: [
      { text: '$(0, 2)$ to $(8, 8)$', whyWrong: 'The line has slope $m = (8-2)/(8-(-4)) = 6/12 = 0.5$, so at $x = 0$, $y = 2 + 0.5(0 - (-4)) = 4$, not $2$.' },
      { text: '$(0, 4)$ to $(10, 9)$', whyWrong: 'Clipping never extends a line beyond its original endpoint $P_2(8, 8)$, which is already inside the window!' },
      { text: '$(0, 6)$ to $(8, 8)$', whyWrong: 'Slope is $6/12 = 0.5$, not $1$, so $y(0) = 2 + 0.5(4) = 4$, not $6$.' },
    ],
    explanation: '$P_2(8, 8)$ is inside (`0000`), while $P_1(-4, 2)$ is to the Left (`0001`). Slope $m = \\frac{8 - 2}{8 - (-4)} = \\frac{6}{12} = 0.5$. Intersecting with the left boundary $x = 0$: $y = y_1 + m(0 - x_1) = 2 + 0.5(4) = 4$. Clipped segment: $(0, 4)$ to $(8, 8)$.',
    conceptSummary: 'Left/Right boundary intersection: $y = y_1 + m(x_{edge} - x_1)$; Top/Bottom boundary intersection: $x = x_1 + (y_{edge} - y_1)/m$.',
    example: 'Verify $(0, 4)$ lies on $P_1P_2$: slope from $(-4,2)$ to $(0,4)$ is $2/4 = 0.5$, matching $(0,4)$ to $(8,8)$ ($4/8 = 0.5$).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Line Clipping Numerical',
  });

  add(SUB6, {
    questionText: 'In the Liang-Barsky parametric line clipping algorithm, a line is written as $x = x_1 + u\\Delta x$, $y = y_1 + u\\Delta y$ ($0 \\le u \\le 1$) and tested via four inequalities $u \\cdot p_k \\le q_k$. What does $p_k < 0$ vs $p_k > 0$ indicate?',
    correctText: '$p_k < 0$ means the line proceeds from OUTSIDE to INSIDE across boundary $k$ (updating lower bound $u_1 = \\max(u_1, q_k/p_k)$); $p_k > 0$ means INSIDE to OUTSIDE (updating upper bound $u_2 = \\min(u_2, q_k/p_k)$).',
    distractors: [
      { text: '$p_k < 0$ updates $u_2$ (minimum), and $p_k > 0$ updates $u_1$ (maximum).', whyWrong: 'Dividing $u p_k \\le q_k$ by negative $p_k$ REVERSES the inequality to $u \\ge q_k/p_k$ (a lower bound for $u_1$), while positive $p_k$ keeps $u \\le q_k/p_k$ (an upper bound for $u_2$).' },
      { text: '$p_k < 0$ always immediately rejects the line.', whyWrong: 'A line is rejected only if ($p_k = 0$ and $q_k < 0$) or if $u_1 > u_2$.' },
      { text: '$p_k = 0$ means the line passes directly through the center of the window.', whyWrong: '$p_k = 0$ simply means the line is PARALLEL to boundary $k$ (either vertical or horizontal).' },
    ],
    explanation: 'With $p_1=-\\Delta x, p_2=\\Delta x, p_3=-\\Delta y, p_4=\\Delta y$ and $q_1=x_1-x_{\\min}, q_2=x_{\\max}-x_1, q_3=y_1-y_{\\min}, q_4=y_{\\max}-y_1$: dividing $u p_k \\le q_k$ by $p_k < 0$ gives $u \\ge q_k/p_k$ (entering the window -> update $u_1 = \\max(0, q_k/p_k)$), and dividing by $p_k > 0$ gives $u \\le q_k/p_k$ (exiting the window -> update $u_2 = \\min(1, q_k/p_k)$).',
    conceptSummary: 'Liang-Barsky: $p_k < 0 \\implies u_1 = \\max(u_1, r_k)$; $p_k > 0 \\implies u_2 = \\min(u_2, r_k)$; reject if $u_1 > u_2$ or ($p_k=0 \\land q_k<0$).',
    example: 'If $u_1$ ends at $0.25$ and $u_2$ ends at $0.75$, the visible segment spans the middle 50% of the line.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Liang-Barsky Algorithm',
  });

  add(SUB6, {
    questionText: 'Apply the Liang-Barsky algorithm to clip the line from $(-2, 0)$ to $(14, 8)$ against the clip window $[0, 10] \\times [0, 10]$. What are the final parameters $(u_1, u_2)$ and clipped endpoints?',
    correctText: '$u_1 = 0.125, u_2 = 0.75$; clipped segment $(0, 1)$ to $(10, 6)$',
    distractors: [
      { text: '$u_1 = 0.25, u_2 = 0.75$; clipped segment $(2, 2)$ to $(10, 6)$', whyWrong: 'For Left boundary: $p_1 = -\\Delta x = -16$, $q_1 = x_1 - x_{\\min} = -2 - 0 = -2$, so $r_1 = (-2)/(-16) = 0.125$, not $0.25$.' },
      { text: '$u_1 = 0.125, u_2 = 1.0$; clipped segment $(0, 1)$ to $(14, 8)$', whyWrong: 'For Right boundary: $p_2 = 16, q_2 = 10 - (-2) = 12$, giving $r_2 = 12/16 = 0.75 < 1$, which clips at $x = 10$.' },
      { text: 'Line is completely rejected because $u_1 > u_2$.', whyWrong: '$u_1 = 0.125 < u_2 = 0.75$, so the line is clearly visible across the window.' },
    ],
    explanation: '$\\Delta x = 16, \\Delta y = 8$.\n• Left ($p_1 = -16 < 0, q_1 = -2$): $r_1 = 2/16 = 0.125 \\implies u_1 = \\max(0, 0.125) = 0.125$.\n• Right ($p_2 = 16 > 0, q_2 = 12$): $r_2 = 12/16 = 0.75 \\implies u_2 = \\min(1, 0.75) = 0.75$.\n• Bottom ($p_3 = -8 < 0, q_3 = 0$): $r_3 = 0 \\implies u_1 = \\max(0.125, 0) = 0.125$.\n• Top ($p_4 = 8 > 0, q_4 = 10$): $r_4 = 1.25 \\implies u_2 = \\min(0.75, 1.25) = 0.75$.\nStart at $u_1=0.125$: $(-2 + 2, 0 + 1) = (0, 1)$. End at $u_2=0.75$: $(-2 + 12, 0 + 6) = (10, 6)$.',
    conceptSummary: 'Liang-Barsky finds final $[u_1, u_2]$ directly in one pass and computes final coordinates only once at the end!',
    example: 'Compared to Cohen-Sutherland, Liang-Barsky computes clipped coordinates only after confirming $u_1 \\le u_2$.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Liang-Barsky Numerical',
  });

  add(SUB6, {
    questionText: 'Why is the Liang-Barsky line clipping algorithm generally more efficient than the Cohen-Sutherland algorithm?',
    correctText: 'It uses parametric line equations to compute at most four parameter ratios and calculates actual intersection $(x, y)$ coordinates ONLY ONCE at the end, avoiding repetitive intersection calculations and easy extension to 3D.',
    distractors: [
      { text: 'It uses no multiplication or division at all.', whyWrong: 'Liang-Barsky computes ratios $q_k / p_k$ (division) and final endpoints $x_1 + u\\Delta x$ (multiplication).' },
      { text: 'It works directly on concave polygons without modification.', whyWrong: 'Liang-Barsky is a line-segment clipping algorithm, not a concave polygon clipper.' },
      { text: 'Cohen-Sutherland cannot clip vertical lines, whereas Liang-Barsky can.', whyWrong: 'Both algorithms clip vertical lines properly (Cohen-Sutherland handles vertical lines when testing Top/Bottom directly).' },
    ],
    explanation: 'Cohen-Sutherland may iteratively compute intermediate intersection coordinates against up to 4 edges before rejecting or finishing a line. Liang-Barsky narrows `[u1, u2]` purely in 1D parameter space and computes final $(x, y)$ only if $u_1 \\le u_2$, and generalizes directly to 3D by adding $p_5, p_6$ for Z.',
    conceptSummary: 'Liang-Barsky beats Cohen-Sutherland by minimizing intersection evaluations and extending effortlessly to 3D.',
    example: 'For a line clipped against both Left and Top edges, Liang-Barsky computes the final $(x, y)$ once instead of twice.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Liang-Barsky vs Cohen-Sutherland',
  });

  add(SUB6, {
    questionText: 'How does the Midpoint Subdivision line clipping algorithm locate the exact boundary intersection point of a candidate line without using division or multiplication?',
    correctText: 'By repeatedly subdividing the line at its midpoint $((x_1+x_2)/2, (y_1+y_2)/2)$ via integer addition and right bit-shift (binary search) until the midpoint converges to the clip boundary within pixel resolution.',
    distractors: [
      { text: 'By solving a quadratic discriminant using square roots.', whyWrong: 'Midpoint subdivision uses purely binary bisection with addition and bit-shift by 1.' },
      { text: 'By scanning every pixel along the line with DDA until a pixel leaves the window.', whyWrong: 'Linear pixel stepping is $O(N)$, whereas binary midpoint subdivision converges in $O(\\log N)$ steps.' },
      { text: 'By transforming the clip window into polar coordinates.', whyWrong: 'It uses standard Cohen-Sutherland 4-bit outcodes on each halved sub-segment.' },
    ],
    explanation: 'Midpoint Subdivision combines Cohen-Sutherland trivial accept/reject outcode tests with binary search. For non-trivial segments, it splits at the midpoint (computed in hardware via add + right shift `>> 1`) and recursively discards trivially rejected halves until reaching pixel precision in at most $\\log_2(\\text{screen width})$ steps.',
    conceptSummary: 'Midpoint Subdivision = Outcodes + Binary Search using add and bit-shift (`>> 1`); ideal for hardware implementation.',
    example: 'On a 1024-pixel screen, midpoint subdivision finds any clip boundary intersection in at most $\\log_2(1024) = 10$ shifts.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Midpoint Subdivision Clipping',
  });

  add(SUB6, {
    questionText: 'In the Sutherland-Hodgman Polygon Clipping algorithm, when processing a directed polygon edge from vertex $V_1$ to $V_2$ against a single clip boundary, what are the 4 exact vertex output rules?',
    correctText: 'In->In: output $V_2$; In->Out: output intersection $I$; Out->Out: output nothing; Out->In: output intersection $I$ followed by $V_2$.',
    distractors: [
      { text: 'In->In: output $V_1$ and $V_2$; In->Out: output $V_1$; Out->In: output $V_2$; Out->Out: output $I$.', whyWrong: 'Outputting $V_1$ on In->In duplicates every interior vertex, and Out->Out has no valid intersection on the segment.' },
      { text: 'In->In: output nothing; In->Out: output $V_2$; Out->In: output $V_1$; Out->Out: output $V_2$.', whyWrong: 'This keeps exterior vertices and discards interior vertices!' },
      { text: 'In->In: output $V_2$; In->Out: output nothing; Out->In: output $I$ only; Out->Out: output $V_1$.', whyWrong: 'Omitting $I$ on In->Out and $V_2$ on Out->In destroys the clipped polygon boundary.' },
    ],
    explanation: 'Sutherland-Hodgman pipelines the polygon vertex list sequentially through 4 clippers (Left, Right, Bottom, Top). For each edge $V_1 \\to V_2$:\n1. Both Inside: save $V_2$.\n2. $V_1$ Inside, $V_2$ Outside: save intersection $I$.\n3. Both Outside: save nothing.\n4. $V_1$ Outside, $V_2$ Inside: save $I$, then $V_2$.',
    conceptSummary: 'Sutherland-Hodgman 4 cases: I->I ($V_2$), I->O ($I$), O->O (none), O->I ($I, V_2$).',
    example: 'Clipping a triangle with 1 vertex outside a boundary replaces that 1 vertex with 2 boundary intersections, producing a quadrilateral (4 vertices).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Sutherland-Hodgman Rules',
  });

  add(SUB6, {
    questionText: 'What is the well-known limitation of the Sutherland-Hodgman Polygon Clipping algorithm when clipping a CONCAVE polygon?',
    correctText: 'It outputs only a single vertex list, so if a concave polygon is split into two or more disconnected pieces by the clip boundary, extraneous overlapping edges appear along the clip boundary connecting the separate pieces.',
    distractors: [
      { text: 'It enters an infinite loop on any polygon with more than 4 vertices.', whyWrong: 'Sutherland-Hodgman always terminates in $O(V)$ time per boundary for any number of vertices.' },
      { text: 'It cannot clip convex polygons with more than 3 vertices.', whyWrong: 'Sutherland-Hodgman works flawlessly on ALL convex polygons of any vertex count.' },
      { text: 'It only clips against the Left and Bottom boundaries.', whyWrong: 'It clips sequentially against all 4 boundaries (Left, Right, Bottom, Top).' },
    ],
    explanation: 'Because Sutherland-Hodgman streams vertices into a single closed output list, when a C-shaped or U-shaped concave polygon exits and re-enters a clip boundary, the output list links the separated interior pieces with spurious degenerate edges along the clip window edge. Weiler-Atherton solves this by outputting separate polygons.',
    conceptSummary: 'Sutherland-Hodgman works cleanly for convex polygons; for concave polygons it can generate extraneous connecting edges along the clip border.',
    example: 'Clipping a U-shaped polygon so its bottom bridge lies outside leaves a spurious zero-width line joining the two prongs along the bottom window edge.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Sutherland-Hodgman Concave Limitation',
  });

  add(SUB6, {
    questionText: 'Which polygon clipping algorithm properly clips arbitrary CONCAVE polygons (including polygons with holes) against arbitrary clip polygons, producing multiple separate output polygons without extraneous connecting edges?',
    correctText: 'Weiler-Atherton Polygon Clipping algorithm',
    distractors: [
      { text: 'Cohen-Sutherland algorithm', whyWrong: 'Cohen-Sutherland clips line segments against axis-aligned rectangles, not concave polygons.' },
      { text: 'Midpoint Subdivision algorithm', whyWrong: 'Midpoint Subdivision is a line-segment clipping algorithm.' },
      { text: 'DDA algorithm', whyWrong: 'DDA is a line scan-conversion algorithm, not a clipping algorithm.' },
    ],
    explanation: 'The Weiler-Atherton algorithm traces both the subject polygon and the clip window polygon as linked vertex lists, marking entering and exiting intersections. When exiting the clip window (In->Out), instead of jumping directly to the next subject re-entry, it turns onto the clip boundary until reaching an intersection, cleanly separating disjoint output polygons.',
    conceptSummary: 'Weiler-Atherton handles concave polygons, holes, and non-rectangular clip windows by tracing along both polygon and clip boundaries.',
    example: 'Clipping a U-shaped concave polygon whose base lies outside outputs two completely separate, clean rectangles.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Weiler-Atherton Algorithm',
  });

  add(SUB6, {
    questionText: 'In Sutherland-Hodgman clipping, a convex triangle has two vertices inside the rectangular clip window and one vertex outside the top edge (with the two edges crossing the top edge). How many vertices will the resulting clipped polygon have?',
    correctText: '4 vertices (a quadrilateral)',
    distractors: [
      { text: '3 vertices (a smaller triangle)', whyWrong: 'Cutting off one corner of a triangle replaces 1 vertex with 2 intersection points on the top edge, yielding $2 + 2 = 4$ vertices.' },
      { text: '2 vertices (a single line segment)', whyWrong: 'Two interior vertices plus two distinct boundary intersections form a 4-sided polygon.' },
      { text: '5 vertices (a pentagon)', whyWrong: 'Only one corner is sliced off by one edge, adding $+1$ net vertex ($3 - 1 + 2 = 4$).' },
    ],
    explanation: 'Tracing the 3 edges against the Top boundary: Inside->Inside outputs 1 vertex; Inside->Outside outputs 1 intersection ($I_1$); Outside->Inside outputs intersection ($I_2$) + the inside vertex. Total output vertices = $1 + 1 + 2 = 4$ vertices.',
    conceptSummary: 'Each clip boundary that slices off one corner of a convex polygon replaces 1 exterior vertex with 2 edge intersections (net +1 vertex).',
    example: 'Slicing off all 3 corners of a large triangle against a window could produce up to a 6-sided hexagon.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Sutherland-Hodgman Vertex Count',
  });

  add(SUB6, {
    questionText: 'Which line clipping algorithm generalizes parametric clipping (similar to Liang-Barsky) to clip lines against ANY arbitrary CONVEX polygonal window (not just axis-aligned rectangles)?',
    correctText: 'Cyrus-Beck Line Clipping algorithm',
    distractors: [
      { text: 'Cohen-Sutherland algorithm', whyWrong: 'Cohen-Sutherland’s 4-bit TBRL outcodes strictly require an axis-aligned rectangular window.' },
      { text: 'Midpoint Circle algorithm', whyWrong: 'Midpoint Circle draws circles and does not perform polygon clipping.' },
      { text: 'Nicholl-Lee-Nicholl algorithm', whyWrong: 'Nicholl-Lee-Nicholl optimizes 2D rectangular clipping using region slopes, not arbitrary convex polygons.' },
    ],
    explanation: 'The Cyrus-Beck algorithm uses the dot product of the line direction vector $D = P_2 - P_1$ with the outward (or inward) normal $N_i$ of each edge of ANY convex clip polygon to classify entering/exiting intersections parametrically. Liang-Barsky is a fast specialization of Cyrus-Beck for axis-aligned rectangles!',
    conceptSummary: 'Cyrus-Beck clips lines against arbitrary convex polygons via edge-normal dot products; Liang-Barsky specializes it to rectangles.',
    example: 'Clipping a ray against a hexagonal or triangular viewport uses Cyrus-Beck with 6 or 3 edge normals.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'Cyrus-Beck Line Clipping',
  });

  add(SUB6, {
    questionText: 'In Text Clipping, which strategy is the fastest (simplest) and discards an entire text string if even a single pixel of its bounding box falls outside the clip window?',
    correctText: 'All-or-None String Clipping',
    distractors: [
      { text: 'All-or-None Character Clipping', whyWrong: 'Character clipping keeps characters inside the window and discards only those characters whose bounding boxes cross outside.' },
      { text: 'Individual Glyph / Component Clipping', whyWrong: 'Component clipping clips individual strokes/pixels of partially visible characters — the most accurate but slowest method.' },
      { text: 'Weiler-Atherton Text Clipping', whyWrong: 'Weiler-Atherton is a general concave polygon clipping algorithm.' },
    ],
    explanation: 'Hearn & Baker lists three text clipping methods in increasing order of precision (and cost): (1) All-or-none string clipping (checks the entire string’s bounding rectangle — fastest), (2) All-or-none character clipping (checks each character’s bounding box), and (3) Exact component/pixel clipping (slices partial letters cleanly at the clip edge).',
    conceptSummary: 'Text clipping tiers: All-or-none string (fastest) -> All-or-none character -> Exact glyph/component clipping (most accurate).',
    example: 'If "BIHAR" extends slightly past the right window edge, all-or-none string clipping hides the whole word "BIHAR", while character clipping shows "BIHA".',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Text Clipping Methods',
  });

  add(SUB6, {
    questionText: 'In Cohen-Sutherland clipping, why must the algorithm be careful to avoid division by zero when computing intersections with horizontal or vertical window boundaries?',
    correctText: 'Vertical lines have $\\Delta x = 0$ (undefined slope $m = \\infty$, so $1/m = 0$ must be used for Top/Bottom clips), and horizontal lines have $\\Delta y = 0$ ($m = 0$, so Left/Right clips never divide by $m$).',
    distractors: [
      { text: 'Because $x_{\\max} - x_{\\min}$ is always zero.', whyWrong: 'A valid clip window always has $x_{\\max} > x_{\\min}$ and $y_{\\max} > y_{\\min}$.' },
      { text: 'Because Cohen-Sutherland divides by $x_1 + y_1$ at every step.', whyWrong: 'The intersection formulas use $m = \\Delta y / \\Delta x$ (for Left/Right) and $1/m = \\Delta x / \\Delta y$ (for Top/Bottom), never $x_1 + y_1$.' },
      { text: 'Vertical lines are always trivially rejected regardless of position.', whyWrong: 'A vertical line through the center of the window is partially or wholly visible and must be clipped against Top/Bottom.' },
    ],
    explanation: 'A vertical line cannot cross a Left or Right boundary (if it lies between $x_{\\min}$ and $x_{\\max}$, its Left and Right outcode bits are 0), so it only intersects Top/Bottom using $x = x_1 + (\\Delta x/\\Delta y)(y_{edge} - y_1)$ where $\\Delta y \\neq 0$. Similarly, a horizontal line only intersects Left/Right using $y = y_1 + (\\Delta y/\\Delta x)(x_{edge} - x_1)$ where $\\Delta x \\neq 0$.',
    conceptSummary: 'Compute `x` using `dx/dy` ONLY on Top/Bottom clips (guaranteed `dy ≠ 0`) and `y` using `dy/dx` ONLY on Left/Right clips (guaranteed `dx ≠ 0`).',
    example: 'Clipping vertical line $x = 25$ from $y = -5$ to $y = 50$ against $y \\in [10, 40]$ safely gives $(25, 10)-(25, 40)$ without dividing by $\\Delta x = 0$.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Cohen-Sutherland Division by Zero',
  });

  add(SUB6, {
    questionText: 'What is the maximum number of clip boundaries a single straight line segment can intersect on a standard 2D rectangular clip window?',
    correctText: '2 boundaries',
    distractors: [
      { text: '4 boundaries', whyWrong: 'A straight line can intersect a convex polygon (like a rectangle) at most twice — once entering and once exiting (unless collinear with an edge).' },
      { text: '3 boundaries', whyWrong: 'A straight line cannot enter, exit, and re-enter a convex rectangle.' },
      { text: '1 boundary', whyWrong: 'A line with both endpoints outside the window that passes through the window intersects 2 boundaries (entry and exit).' },
    ],
    explanation: 'Because a rectangular clip window is convex, any straight line passing through its interior intersects the rectangle’s boundary at exactly 2 distinct points (one entry edge and one exit edge).',
    conceptSummary: 'A straight line intersects a convex 2D clip window at most twice (entry + exit).',
    example: 'A horizontal line from $(-5, 5)$ to $(15, 5)$ crosses $[0,10]\\times[0,10]$ at exactly 2 edges: Left $(0,5)$ and Right $(10,5)$.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Convex Clipping Geometry',
  });

  add(SUB6, {
    questionText: 'What is "Exterior Clipping" (as opposed to standard Interior Clipping) used for in graphics applications?',
    correctText: 'Saving the parts of objects that lie OUTSIDE a specified region and discarding the parts INSIDE it (e.g., overlapping GUI windows or inserting a picture-in-picture overlay).',
    distractors: [
      { text: 'Clipping objects located strictly outside the monitor bezel.', whyWrong: 'Keeping what lies inside the monitor screen is standard Interior Clipping.' },
      { text: 'Removing the outer 1-pixel border of every bitmap image.', whyWrong: 'Exterior clipping removes the interior of a mask/window region, not a 1-pixel border.' },
      { text: 'Clipping 3D objects exclusively against the far Z-plane.', whyWrong: 'Far-plane Z clipping is standard view-frustum interior clipping.' },
    ],
    explanation: 'Standard (interior) clipping retains geometry inside the clip window. Exterior clipping does the exact opposite: it discards everything inside the clip region and displays only what lies outside — essential when an upper overlapping GUI window hides parts of windows underneath it.',
    conceptSummary: 'Interior clipping keeps inside the window; Exterior clipping keeps outside the window (used for overlapping GUI windows).',
    example: 'When a modal dialog box opens over a document canvas, exterior clipping prevents the background document from drawing over the dialog.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Low',
    conceptTag: 'Exterior Clipping',
  });

  add(SUB6, {
    questionText: 'In 3D Cohen-Sutherland line clipping against a canonical viewing cube, how many bits are in the region outcode and how many total 3D spatial regions exist?',
    correctText: '6 bits (Front, Back, Top, Bottom, Right, Left) and 27 spatial regions ($3^3$)',
    distractors: [
      { text: '4 bits and 9 regions', whyWrong: '4 bits and 9 regions apply to 2D Cohen-Sutherland, omitting Front and Back Z-planes.' },
      { text: '8 bits and 64 regions', whyWrong: 'A 3D box has 6 bounding faces (2 per axis), giving 6 bits and $3 \\times 3 \\times 3 = 27$ regions.' },
      { text: '6 bits and 64 regions', whyWrong: 'Although $2^6 = 64$, opposing pairs (Left/Right, Top/Bottom, Front/Back) are mutually exclusive, leaving $3^3 = 27$ valid regions.' },
    ],
    explanation: 'Extending the 6 faces of a 3D clipping box divides 3D space into $3 \\times 3 \\times 3 = 27$ regions (like a Rubik’s cube, with the viewing volume `000000` in the center). Each endpoint receives a 6-bit outcode for Front, Back, Top, Bottom, Right, Left; trivial accept (`OR == 0`) and reject (`AND != 0`) work identically to 2D.',
    conceptSummary: '3D Cohen-Sutherland: 6-bit outcode (`FBTBRL` or `BTBRLF`) partitioning 3D space into $3^3 = 27$ regions.',
    example: 'Points behind the far clipping plane set the Back/Far bit; if both endpoints have it set, the line is trivially rejected.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Cohen-Sutherland Clipping',
  });

  // =========================================================================
  // SUBCHAPTER 7: Three Dimensional Graphics (22 Qs: Q155 - Q176)
  // =========================================================================
  const SUB7 = 'Three Dimensional Graphics';

  add(SUB7, {
    questionText: 'In a 3D Right-Handed Cartesian Coordinate System, if the positive X-axis points to the right and the positive Y-axis points upward, which direction does the positive Z-axis point?',
    correctText: 'Out of the screen toward the viewer',
    distractors: [
      { text: 'Into the screen away from the viewer', whyWrong: 'Positive Z pointing into the screen (with +X right and +Y up) defines a LEFT-HANDED coordinate system (used by DirectX).' },
      { text: 'Downward opposite to the Y-axis', whyWrong: 'The Z-axis is mutually perpendicular (orthogonal) to both the X and Y axes.' },
      { text: 'At a $45^\\circ$ angle between X and Y', whyWrong: 'Cartesian axes are strictly orthogonal ($90^\\circ$ apart).' },
    ],
    explanation: 'By the right-hand rule: curling the fingers of your right hand from +X (right) toward +Y (up) makes your thumb point out of the screen toward you (+Z). OpenGL and Hearn & Baker use right-handed world/eye coordinates.',
    conceptSummary: 'Right-handed system (+X right, +Y up): +Z points OUT of screen toward viewer. Left-handed: +Z points INTO screen.',
    example: 'In OpenGL camera space, objects visible in front of the camera sit along the negative Z-axis.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Right-Handed 3D Coordinates',
  });

  add(SUB7, {
    questionText: 'What is the size of a 3D homogeneous transformation matrix, and how is a 3D Cartesian point $(x, y, z)$ represented in homogeneous form?',
    correctText: '$4 \\times 4$ matrix; point represented as $(x, y, z, 1)^T$',
    distractors: [
      { text: '$3 \\times 3$ matrix; point represented as $(x, y, z)^T$', whyWrong: 'A $3 \\times 3$ matrix cannot represent 3D Translation or Perspective Projection as matrix multiplication.' },
      { text: '$4 \\times 4$ matrix; point represented as $(x, y, z, 0)^T$', whyWrong: '$(x, y, z, 0)^T$ represents a DIRECTION VECTOR (unaffected by translation), not a spatial point!' },
      { text: '$3 \\times 4$ matrix; point represented as $(x, y, 1, z)^T$', whyWrong: 'Matrix concatenation requires square $4 \\times 4$ matrices, with the homogeneous component $w = 1$ in the 4th position.' },
    ],
    explanation: '3D graphics uses $4 \\times 4$ homogeneous matrices acting on 4-vectors $(x, y, z, 1)^T$. This unifies 3D translation, rotation, scaling, reflection, shearing, and even perspective projection (which modifies the $w$ component!) into single $4 \\times 4$ matrix multiplications.',
    conceptSummary: '3D homogeneous coordinates: $4 \\times 4$ matrices, points = $(x, y, z, 1)^T$, direction vectors = $(dx, dy, dz, 0)^T$.',
    example: 'Notice that multiplying a direction vector $(dx, dy, dz, 0)^T$ by a translation matrix leaves it unchanged — exactly as vectors should behave!',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Homogeneous Matrices',
  });

  add(SUB7, {
    questionText: 'Which $4 \\times 4$ matrix represents a 3D positive (CCW looking from +X toward origin) Rotation by angle $\\theta$ about the X-axis?',
    correctText: '$\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta & 0 \\\\ 0 & \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$',
    distractors: [
      { text: '$\\begin{bmatrix} \\cos\\theta & -\\sin\\theta & 0 & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'That keeps $z$ unchanged and rotates $(x, y)$ — it is Rotation about the Z-axis, not the X-axis.' },
      { text: '$\\begin{bmatrix} \\cos\\theta & 0 & \\sin\\theta & 0 \\\\ 0 & 1 & 0 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'That keeps $y$ unchanged — it is Rotation about the Y-axis, not the X-axis.' },
      { text: '$\\begin{bmatrix} -1 & 0 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta & 0 \\\\ 0 & \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$', whyWrong: 'Entry $(1,1)$ must be $+1$ (leaving $x$ invariant), not $-1$ (which would also reflect across the YZ-plane).' },
    ],
    explanation: 'Rotating about the X-axis leaves $x\' = x$ unchanged and rotates $(y, z)$ cyclically ($y \\to z$): $y\' = y\\cos\\theta - z\\sin\\theta$, $z\' = y\\sin\\theta + z\\cos\\theta$.',
    conceptSummary: '3D X-axis rotation: $x\'=x$, $y\'=y\\cos\\theta - z\\sin\\theta$, $z\'=y\\sin\\theta + z\\cos\\theta$.',
    example: 'Rotating $(1, 2, 0)$ by $90^\\circ$ about the X-axis moves $+Y$ to $+Z$, giving $(1, 0, 2)$.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Rotation Matrices',
  });

  add(SUB7, {
    questionText: 'Watch the cyclic sign convention carefully! In a right-handed 3D system, what are the equations for a positive CCW Rotation by angle $\\theta$ about the Y-axis?',
    correctText: '$x\' = x\\cos\\theta + z\\sin\\theta, \\quad y\' = y, \\quad z\' = -x\\sin\\theta + z\\cos\\theta$',
    distractors: [
      { text: '$x\' = x\\cos\\theta - z\\sin\\theta, \\quad y\' = y, \\quad z\' = x\\sin\\theta + z\\cos\\theta$', whyWrong: 'In cyclic order $(X \\to Y \\to Z \\to X)$, around Y the positive right-hand curl goes from $+Z$ toward $+X$! Thus at $\\theta = 90^\\circ$, $(0,0,1)$ must map to $(+1,0,0)$, requiring $+z\\sin\\theta$ in $x\'$.' },
      { text: '$x\' = x, \\quad y\' = y\\cos\\theta - z\\sin\\theta, \\quad z\' = y\\sin\\theta + z\\cos\\theta$', whyWrong: 'That is Rotation about the X-axis.' },
      { text: '$x\' = x\\cos\\theta - y\\sin\\theta, \\quad y\' = x\\sin\\theta + y\\cos\\theta, \\quad z\' = z$', whyWrong: 'That is Rotation about the Z-axis.' },
    ],
    explanation: 'Using cyclic permutation $X \\to Y \\to Z \\to X$: Z-rotation curls $X \\to Y$, X-rotation curls $Y \\to Z$, and Y-rotation curls $Z \\to X$! Therefore $z\' = z\\cos\\theta - x\\sin\\theta$ and $x\' = z\\sin\\theta + x\\cos\\theta$. Notice the minus sign appears in the $z\'$ row (`row 3, col 1`), opposite to X and Z rotations!',
    conceptSummary: '3D Y-axis rotation (cyclic $Z \\to X$): $x\' = x\\cos\\theta + z\\sin\\theta$, $y\' = y$, $z\' = -x\\sin\\theta + z\\cos\\theta$.',
    example: 'Rotating $(0, 3, 5)$ by $+90^\\circ$ about the Y-axis sends $+Z$ onto $+X$, giving $(5, 3, 0)$.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Y-Axis Rotation Sign',
  });

  add(SUB7, {
    questionText: 'Point $P(0, 3, 5)$ is rotated by $+90^\\circ$ (CCW right-hand rule) about the Y-axis. What are its new coordinates?',
    correctText: '$(5, 3, 0)$',
    distractors: [
      { text: '$(-5, 3, 0)$', whyWrong: 'Using the wrong sign ($-z\\sin\\theta$) rotates clockwise by $-90^\\circ$ instead of $+90^\\circ$ CCW.' },
      { text: '$(0, -5, 3)$', whyWrong: 'Rotation about the Y-axis MUST leave $y = 3$ unchanged!' },
      { text: '$(3, 0, 5)$', whyWrong: 'That swaps $x$ and $y$, which is not a Y-axis rotation.' },
    ],
    explanation: 'For $+90^\\circ$ Y-axis rotation ($\cos 90^\\circ = 0, \sin 90^\\circ = 1$): $x\' = x(0) + z(1) = 5$, $y\' = y = 3$, $z\' = -x(1) + z(0) = 0$. Result: $(5, 3, 0)$.',
    conceptSummary: 'Verify $+90^\\circ$ Y-rotation by right-hand thumb along +Y: fingers curl from +Z toward +X, so $(0, 3, 5) \\to (5, 3, 0)$.',
    example: 'Similarly, rotating $(1, 2, 0)$ by $+90^\\circ$ about X-axis gives $(1, 0, 2)$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Rotation Numerical',
  });

  add(SUB7, {
    questionText: 'What is the $4 \\times 4$ matrix for 3D Reflection across the XY-plane ($z = 0$)?',
    correctText: '$\\text{diag}(1, 1, -1, 1)$ (maps $(x, y, z) \\to (x, y, -z)$)',
    distractors: [
      { text: '$\\text{diag}(-1, -1, 1, 1)$', whyWrong: 'Negating both $x$ and $y$ rotates by $180^\\circ$ about the Z-axis, rather than reflecting across the XY-plane.' },
      { text: '$\\text{diag}(-1, 1, 1, 1)$', whyWrong: 'Negating $x$ reflects across the YZ-plane ($x = 0$), not the XY-plane.' },
      { text: '$\\text{diag}(1, -1, 1, 1)$', whyWrong: 'Negating $y$ reflects across the XZ-plane ($y = 0$), not the XY-plane.' },
    ],
    explanation: 'Reflecting across the XY-plane preserves $x$ and $y$ while negating the perpendicular coordinate $z$: $(x, y, z) \\to (x, y, -z)$, corresponding to $\\text{diag}(1, 1, -1, 1)$ (determinant = $-1$).',
    conceptSummary: '3D plane reflections negate the missing axis: XY-plane -> $-z$; YZ-plane -> $-x$; XZ-plane -> $-y$.',
    example: 'Point $(2, 5, 7)$ reflected across the XY-plane becomes $(2, 5, -7)$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: '3D Reflection Matrix',
  });

  add(SUB7, {
    questionText: 'How many sequential basic $4 \\times 4$ matrices are multiplied in the standard procedure to rotate a 3D object by angle $\\theta$ about an arbitrary 3D axis passing through $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$?',
    correctText: '7 matrices: $T^{-1} \\cdot R_x^{-1} \\cdot R_y^{-1} \\cdot R_z(\\theta) \\cdot R_y \\cdot R_x \\cdot T$',
    distractors: [
      { text: '3 matrices: $T^{-1} \\cdot R_z(\\theta) \\cdot T$', whyWrong: 'Translating to the origin alone only aligns an axis that is ALREADY parallel to the Z-axis; a skewed 3D axis needs $R_x$ and $R_y$ alignments too.' },
      { text: '5 matrices: $T^{-1} \\cdot R_x^{-1} \\cdot R_z(\\theta) \\cdot R_x \\cdot T$', whyWrong: 'A single rotation $R_x$ brings the axis into the XZ-plane; a second rotation $R_y$ is required to align it onto the Z-axis.' },
      { text: '2 matrices: $R_z(\\theta) \\cdot T$', whyWrong: 'Two matrices neither align the arbitrary axis nor restore its position.' },
    ],
    explanation: 'Hearn & Baker’s 7-step arbitrary 3D axis rotation:\n1. Translate $P_1$ to origin ($T$).\n2. Rotate around X to put axis in XZ-plane ($R_x$).\n3. Rotate around Y to align axis with +Z ($R_y$).\n4. Rotate by desired $\\theta$ around Z ($R_z(\\theta)$).\n5–7. Apply inverses in reverse order ($R_y^{-1}, R_x^{-1}, T^{-1}$).',
    conceptSummary: '3D arbitrary-axis rotation = 7 matrices: $T^{-1} R_x^{-1} R_y^{-1} R_z(\\theta) R_y R_x T$ (or Rodrigues/Quaternion equivalent).',
    example: 'Quaternions perform arbitrary 3D axis rotation smoothly without Euler-angle gimbal lock.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Arbitrary Axis Rotation',
  });

  add(SUB7, {
    questionText: 'What is "Gimbal Lock" in 3D Euler-angle rotations, and which mathematical representation is widely used in 3D games and animation to avoid it?',
    correctText: 'The loss of one rotational degree of freedom when two Euler rotation axes align (e.g., pitch = $\\pm 90^\\circ$); avoided using Unit Quaternions.',
    distractors: [
      { text: 'A frame buffer memory overflow during 3D scaling; avoided using Z-buffering.', whyWrong: 'Gimbal lock is a rotational singularity of Euler angles, not a memory overflow.' },
      { text: 'Jagged edges on rotated 3D triangles; avoided using Gouraud shading.', whyWrong: 'Jagged edges are spatial aliasing, unrelated to gimbal lock.' },
      { text: 'Failure of perspective projection at $z = 0$; avoided using orthographic projection.', whyWrong: 'Division by zero at $z = 0$ is handled by near-plane clipping, not gimbal lock.' },
    ],
    explanation: 'When representing 3D orientation with sequential Euler angles (e.g., Yaw-Pitch-Roll), pitching by $\\pm 90^\\circ$ aligns the Roll axis with the Yaw axis, collapsing 3 degrees of freedom to 2 (gimbal lock). Unit Quaternions $(s, \\vec{v})$ represent 3D rotations smoothly without gimbal lock and allow clean spherical interpolation (SLERP).',
    conceptSummary: 'Euler angles suffer from Gimbal Lock when two axes align; Unit Quaternions avoid gimbal lock and enable smooth SLERP.',
    example: 'Spacecraft attitude computers and 3D engines (Unity, Unreal) store rotations internally as quaternions.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Gimbal Lock and Quaternions',
  });

  add(SUB7, {
    questionText: 'What is the fundamental geometric difference between Parallel Projection and Perspective Projection?',
    correctText: 'In Parallel Projection, the Center of Projection (COP) is at infinity and projectors are parallel to each other; in Perspective Projection, the COP is at a finite distance and projectors converge to the COP.',
    distractors: [
      { text: 'Parallel projection produces realistic depth foreshortening, whereas perspective projection preserves exact true measurements.', whyWrong: 'This reverses them: perspective gives realistic foreshortening (distant objects look smaller), while parallel preserves exact relative dimensions.' },
      { text: 'Perspective projection keeps all parallel 3D lines parallel in the 2D image, whereas parallel projection converges them to vanishing points.', whyWrong: 'Parallel projection preserves parallelism; perspective projection converges non-parallel-to-view-plane lines to vanishing points.' },
      { text: 'Parallel projection is used only in video games, whereas perspective projection is used only in architectural blueprints.', whyWrong: 'Engineering/CAD blueprints use parallel (orthographic) projection for accurate measurements, while games/realism use perspective.' },
    ],
    explanation: 'Parallel projection places the Center of Projection at $\\infty$, so parallel lines remain parallel and object size does not shrink with distance — ideal for engineering CAD drawings. Perspective projection places the COP at a finite eye point, creating realistic foreshortening and vanishing points.',
    conceptSummary: 'Parallel: COP at $\\infty$, parallel projectors, preserves relative size/parallelism (CAD). Perspective: finite COP, converging projectors, foreshortening (realism).',
    example: 'Railway tracks remain parallel in an orthographic top view, but converge to a horizon vanishing point in perspective view.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Parallel vs Perspective Projection',
  });

  add(SUB7, {
    questionText: 'Within Parallel Projections, how do Orthographic Projection and Oblique Projection differ?',
    correctText: 'In Orthographic projection, the direction of projection (projectors) is PERPENDICULAR to the projection plane; in Oblique projection, the projectors strike the projection plane at a NON-PERPENDICULAR (oblique) angle.',
    distractors: [
      { text: 'Orthographic projection has a finite Center of Projection, whereas Oblique projection has COP at infinity.', whyWrong: 'Both Orthographic and Oblique are types of Parallel projection, so BOTH have COP at infinity.' },
      { text: 'Oblique projection always shows only one face of a cube, whereas Orthographic always shows three faces.', whyWrong: 'Front/Top/Side multiview orthographic shows 1 face, while oblique (Cavalier/Cabinet) shows a front face plus receding depth faces.' },
      { text: 'Orthographic projection produces vanishing points, whereas Oblique projection does not.', whyWrong: 'Neither orthographic nor oblique parallel projections have vanishing points.' },
    ],
    explanation: 'Both are parallel projections (parallel rays). If the rays are perpendicular ($90^\\circ$) to the view plane, the projection is Orthographic (multiview or axonometric). If the rays meet the view plane at an angle other than $90^\\circ$, it is Oblique (e.g., Cavalier and Cabinet).',
    conceptSummary: 'Parallel -> Orthographic (projectors $\\perp$ view plane) vs Oblique (projectors NOT $\\perp$ view plane).',
    example: 'Front elevation blueprints are orthographic; textbook cube drawings with a true square front and slanted receding edges are oblique.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Orthographic vs Oblique Projection',
  });

  add(SUB7, {
    questionText: 'In Oblique Parallel Projections, what exact difference distinguishes a "Cavalier" projection from a "Cabinet" projection?',
    correctText: 'Cavalier uses angle $\\alpha = 45^\\circ$ ($L = 1$, receding lines drawn at FULL true length); Cabinet uses angle $\\alpha = \\arctan(2) \\approx 63.4^\\circ$ ($L = 1/2$, receding lines drawn at HALF length for more natural appearance).',
    distractors: [
      { text: 'Cavalier draws receding lines at HALF length ($L = 1/2$), and Cabinet draws them at FULL length ($L = 1$).', whyWrong: 'This reverses them! Remember: Cabinet furniture looks more natural at HALF depth ($1/2$), while Cavalier looks elongated at FULL depth ($1$).' },
      { text: 'Cavalier is a perspective projection, whereas Cabinet is an isometric projection.', whyWrong: 'Both Cavalier and Cabinet are OBLIQUE PARALLEL projections.' },
      { text: 'Cavalier uses $\\alpha = 30^\\circ$, and Cabinet uses $\\alpha = 90^\\circ$.', whyWrong: 'An angle of $90^\\circ$ gives orthographic projection ($L = 0$), not Cabinet projection.' },
    ],
    explanation: 'In oblique projection, a unit line perpendicular to the view plane projects to length $L = \\cot\\alpha$.\n• Cavalier: $\\alpha = 45^\\circ \\implies L = \\cot 45^\\circ = 1$ (full receding length — appears overly deep).\n• Cabinet: $\\alpha = \\arctan(2) \\approx 63.4^\\circ \\implies L = \\cot(63.4^\\circ) = 0.5$ (half receding length — looks visually realistic, originally used in furniture cabinet drawings).',
    conceptSummary: 'Cavalier: $\\alpha = 45^\\circ, L = 1$ (full depth). Cabinet: $\\alpha \\approx 63.4^\\circ, L = 1/2$ (half depth, realistic).',
    example: 'A cube of side 10 cm drawn in Cabinet projection has a 10×10 cm front face and 5 cm receding depth edges.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cavalier vs Cabinet Projection',
  });

  add(SUB7, {
    questionText: 'Among Axonometric Orthographic Projections, what defines an "Isometric Projection"?',
    correctText: 'The projection plane intersects all three principal coordinate axes at equal distances from the origin, so all three axes are foreshortened equally and appear separated by $120^\\circ$ in the projected view.',
    distractors: [
      { text: 'Only two principal axes are foreshortened equally while the third has a different scale factor.', whyWrong: 'Two equally foreshortened axes defines a DIMETRIC projection, not Isometric.' },
      { text: 'All three principal axes have three different foreshortening factors.', whyWrong: 'Three distinct foreshortening factors defines a TRIMETRIC projection.' },
      { text: 'The projection plane is parallel to the XY-plane, hiding the Z-axis completely.', whyWrong: 'That is a multiview front orthographic projection, not an isometric projection.' },
    ],
    explanation: 'Axonometric orthographic projections tilt the view plane to show three faces simultaneously:\n• Isometric: all 3 axes equally foreshortened ($\\approx 0.8165 = \\sqrt{2/3}$, $120^\\circ$ apart).\n• Dimetric: 2 axes equally foreshortened.\n• Trimetric: all 3 axes differently foreshortened.',
    conceptSummary: 'Axonometric types: Isometric (3 equal, $120^\\circ$ apart), Dimetric (2 equal), Trimetric (0 equal).',
    example: 'Classic strategy games like Age of Empires and technical assembly diagrams use isometric views.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Isometric Projection',
  });

  add(SUB7, {
    questionText: 'In Perspective Projection, what determines whether a view is classified as 1-point, 2-point, or 3-point perspective?',
    correctText: 'The number of principal coordinate axes (X, Y, or Z) intersected by the projection plane (i.e., the number of principal vanishing points).',
    distractors: [
      { text: 'The number of light sources illuminating the 3D scene.', whyWrong: 'Vanishing points are a purely geometric property of camera/projection-plane orientation, unrelated to lighting.' },
      { text: 'The number of polygons in the 3D object.', whyWrong: 'Even a single cube can be viewed in 1-point, 2-point, or 3-point perspective depending on camera orientation.' },
      { text: 'The number of Centers of Projection (cameras) used simultaneously.', whyWrong: 'Standard perspective projection always uses a single Center of Projection (COP).' },
    ],
    explanation: 'Each principal axis NOT parallel to the projection plane intersects the projection plane and produces a principal vanishing point:\n• 1-point: projection plane cuts 1 axis (e.g., Z-axis; parallel to X and Y).\n• 2-point: cuts 2 axes (e.g., X and Z; vertical lines stay parallel).\n• 3-point: cuts all 3 axes (looking up/down at a skyscraper corner).',
    conceptSummary: 'Principal vanishing points = number of principal axes (X, Y, Z) cut by the projection plane (1, 2, or 3).',
    example: 'Looking straight down a hallway gives 1-point perspective; viewing a building corner at eye level gives 2-point perspective; looking up from the street gives 3-point perspective.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Perspective Vanishing Points',
  });

  add(SUB7, {
    questionText: 'In a standard Perspective Projection with the Center of Projection at the origin $(0, 0, 0)$ and the projection plane at $z = d = 5$, where does the 3D point $P(8, 12, 20)$ project on the projection plane?',
    correctText: '$(2, 3, 5)$',
    distractors: [
      { text: '$(8, 12, 5)$', whyWrong: '$(8, 12, 5)$ is an ORTHOGRAPHIC projection onto $z = 5$ (ignoring perspective division by $z/d$).' },
      { text: '$(32, 48, 5)$', whyWrong: 'That multiplied by $z/d = 4$ instead of dividing by $z/d = 4$ ($x_p = x \\cdot d / z$).' },
      { text: '$(4, 6, 5)$', whyWrong: 'The foreshortening ratio is $d / z = 5 / 20 = 1/4$, giving $(8/4, 12/4, 5) = (2, 3, 5)$, not $(4, 6, 5)$.' },
    ],
    explanation: 'By similar triangles with COP at $(0, 0, 0)$ and view plane at $z = d$: $x_p = x \\cdot \\frac{d}{z}$ and $y_p = y \\cdot \\frac{d}{z}$. Substituting $d = 5$ and $(8, 12, 20)$: $x_p = 8 \\times \\frac{5}{20} = 2$, $y_p = 12 \\times \\frac{5}{20} = 3$, $z_p = 5$.',
    conceptSummary: 'Perspective projection (COP at origin, plane $z = d$): $(x_p, y_p, z_p) = (x \\cdot d/z, \\; y \\cdot d/z, \\; d)$.',
    example: 'Moving the same point twice as far away to $z = 40$ halves its projected size to $(1, 1.5, 5)$ — foreshortening!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Perspective Projection Numerical',
  });

  add(SUB7, {
    questionText: 'In a $4 \\times 4$ homogeneous Perspective Projection matrix (with COP at origin and projection plane at $z = d$), which row/column produces the perspective division by $z/d$?',
    correctText: 'The bottom row $[0, \\; 0, \\; 1/d, \\; 0]$, which sets $w_h = z/d$ so homogeneous normalization divides $(x, y, z)$ by $z/d$.',
    distractors: [
      { text: 'The rightmost translation column $[0, 0, d, 1]^T$.', whyWrong: 'The rightmost column only adds constant translations; it leaves $w_h = 1$ and cannot divide by $z$.' },
      { text: 'The top-left $2 \\times 2$ block.', whyWrong: 'The top-left block scales/rotates $(x, y)$ linearly, independent of $z$.' },
      { text: 'Perspective projection cannot be represented as a $4 \\times 4$ homogeneous matrix.', whyWrong: 'Representing non-linear perspective division via the 4th homogeneous coordinate $w_h$ is one of the greatest strengths of $4 \\times 4$ homogeneous matrices!' },
    ],
    explanation: 'Multiplying $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 1/d & 0 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ z \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} x \\\\ y \\\\ z \\\\ z/d \\end{bmatrix}$. Dividing by $w_h = z/d$ (perspective divide) yields $(x \\cdot d/z, y \\cdot d/z, d, 1)^T$.',
    conceptSummary: 'Perspective matrix sets $w_h = z/d$ in the 4th row; the subsequent perspective divide $(x_h/w_h, y_h/w_h)$ creates foreshortening.',
    example: 'In OpenGL/DirectX GPUs, the vertex shader outputs clip coordinates $(x_c, y_c, z_c, w_c)$ and fixed-function hardware divides by $w_c$.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Perspective Matrix Homogeneous Divide',
  });

  add(SUB7, {
    questionText: 'What is the geometric shape of the 3D viewing volume for (a) an Orthographic projection and (b) a Perspective projection?',
    correctText: '(a) Rectangular Parallelepiped (box); (b) Truncated Pyramid (View Frustum)',
    distractors: [
      { text: '(a) Truncated Pyramid (Frustum); (b) Rectangular Box', whyWrong: 'This reverses the two shapes: parallel projectors form a rectangular box, while diverging perspective rays from the eye form a truncated pyramid (frustum).' },
      { text: '(a) Sphere; (b) Cylinder', whyWrong: '3D viewing volumes are bounded by 6 flat clipping planes (Left, Right, Top, Bottom, Near, Far), not curved surfaces.' },
      { text: '(a) Cone; (b) Cube', whyWrong: 'Standard viewing windows are rectangular, yielding a box (orthographic) or truncated 4-sided pyramid (perspective).' },
    ],
    explanation: 'In orthographic viewing, parallel projectors through the rectangular view window between the Near and Far planes form a rectangular parallelepiped (box). In perspective viewing, rays diverging from the COP through the window between Near and Far planes form a 6-sided truncated pyramid called a View Frustum.',
    conceptSummary: 'Orthographic view volume = Rectangular Box; Perspective view volume = Truncated Pyramid (View Frustum, 6 clipping planes).',
    example: 'Frustum culling quickly skips entire 3D models whose bounding spheres lie outside any of the 6 frustum planes.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'View Volume and Frustum',
  });

  add(SUB7, {
    questionText: 'Why does a 3D perspective camera define a "Near Clipping Plane" ($z_{near} > 0$) instead of setting $z_{near} = 0$ right at the Center of Projection?',
    correctText: 'Objects at or behind $z = 0$ cause division by zero (infinite projected size) or upside-down behind-the-eye artifacts, and a positive $z_{near}$ is essential for Z-buffer depth precision.',
    distractors: [
      { text: 'Because monitors cannot display colors closer than 1 meter.', whyWrong: 'Monitors display pixels regardless of virtual depth; $z_{near}$ is a mathematical projection/clipping requirement.' },
      { text: 'Because $z_{near}$ determines the horizontal aspect ratio of the monitor.', whyWrong: 'Aspect ratio is determined by Left/Right vs Top/Bottom window dimensions, not $z_{near}$.' },
      { text: 'Setting $z_{near} > 0$ converts perspective projection into orthographic projection.', whyWrong: 'Perspective remains perspective for any $z_{near} > 0$.' },
    ],
    explanation: 'At the eye ($z = 0$), perspective projection $x_p = x \\cdot d / z$ divides by zero, and points behind the eye ($z < 0$) invert upside-down onto the view plane. Placing a positive Near clipping plane clips away everything behind or too close to the camera and maintains numeric precision in the Z-buffer.',
    conceptSummary: 'Near clipping plane prevents division-by-zero at the eye, removes behind-camera geometry, and preserves Z-buffer precision.',
    example: 'Setting `zNear = 0.0001` instead of `0.1` wastes most depth-buffer bits near the camera, causing Z-fighting on distant surfaces.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'Near Clipping Plane',
  });

  add(SUB7, {
    questionText: 'In 3D graphics modeling, what is the "Boundary Representation (B-Rep)" of a 3D solid object?',
    correctText: 'Representing a 3D object by describing the set of surfaces (typically polygon meshes of vertices, edges, and faces) that enclose and separate its interior from the exterior.',
    distractors: [
      { text: 'Dividing 3D space into a uniform 3D grid of tiny solid cubes (voxels).', whyWrong: 'That describes Spatial-Partitioning / Voxel (or Octree) representation, not B-Rep.' },
      { text: 'Combining primitive solids like spheres and cylinders solely with Boolean set operations (Union, Intersection, Difference).', whyWrong: 'That describes Constructive Solid Geometry (CSG), not B-Rep.' },
      { text: 'Drawing only a 2D silhouette outline of the object.', whyWrong: 'B-Rep explicitly models full 3D enclosing surfaces, vertices, edges, and topological adjacency.' },
    ],
    explanation: '3D solid representations fall into two broad classes: Boundary Representations (B-Reps — polygon meshes, spline patches enclosing the volume) and Space-Partitioning Representations (voxels, octrees, BSP trees). Constructive Solid Geometry (CSG) builds solids via Boolean tree operations on primitives.',
    conceptSummary: 'B-Rep = enclosing surfaces/polygon meshes; CSG = Boolean ops on solid primitives; Octree/Voxel = 3D space partitioning.',
    example: 'OBJ, STL, and glTF 3D triangle mesh files are Boundary Representations.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: '3D Solid Representations (B-Rep/CSG)',
  });

  add(SUB7, {
    questionText: 'In Constructive Solid Geometry (CSG), how are complex 3D mechanical parts constructed?',
    correctText: 'By applying regularized Boolean set operations — Union ($\\cup$), Intersection ($\\cap$), and Difference ($-$) — to simple 3D solid primitives (cubes, spheres, cylinders, cones) organized in a binary tree.',
    distractors: [
      { text: 'By applying 2D Flood-Fill repeatedly across 2D slices.', whyWrong: 'Flood-fill is a 2D raster seed-fill algorithm, not 3D CSG.' },
      { text: 'By connecting random 3D point clouds with Bresenham lines.', whyWrong: 'CSG operates on volumetric solid primitives using Boolean algebra.' },
      { text: 'By shading flat triangles with Gouraud interpolation.', whyWrong: 'Shading determines pixel colors during rendering, not solid modeling via CSG.' },
    ],
    explanation: 'CSG models complex 3D solids as a binary tree whose leaves are primitive volumes (boxes, cylinders, spheres, tori) and whose internal nodes are regularized Boolean set operations (Union, Intersection, Difference) plus rigid transformations.',
    conceptSummary: 'CSG = Binary tree of 3D primitives combined via Boolean Union, Intersection, and Difference.',
    example: 'Drilling a circular hole through a metal block in CAD is modeled in CSG as `Block − Cylinder`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Constructive Solid Geometry (CSG)',
  });

  add(SUB7, {
    questionText: 'In 3D polygon mesh modeling, what is the plane equation of a flat surface passing through vertices $(x_1, y_1, z_1), (x_2, y_2, z_2), (x_3, y_3, z_3)$, and what does the vector $(A, B, C)$ represent?',
    correctText: '$Ax + By + Cz + D = 0$, where $\\vec{N} = (A, B, C)$ is the surface normal vector perpendicular to the polygon plane.',
    distractors: [
      { text: '$Ax + By + Cz + D = 0$, where $(A, B, C)$ is the centroid (center of mass) of the triangle.', whyWrong: 'The coefficients $(A, B, C)$ give the normal vector perpendicular to the plane, computed via the cross product $(P_2 - P_1) \\times (P_3 - P_1)$, not the centroid.' },
      { text: '$Ax^2 + By^2 + Cz^2 = D$, where $(A, B, C)$ are vertex colors.', whyWrong: 'A quadratic equation describes an ellipsoid/quadric surface, not a flat polygon plane.' },
      { text: '$Ax + By = Cz$, where $(A, B, C)$ are the 3D translation offsets.', whyWrong: 'A plane equation includes the constant offset $D$ and coefficients $(A, B, C)$ represent the normal.' },
    ],
    explanation: 'Every planar polygon lies on a plane $Ax + By + Cz + D = 0$. The vector $\\vec{N} = (A, B, C)$ is perpendicular (normal) to the plane and is found via the cross product of two non-collinear edge vectors. Plugging any point $(x, y, z)$ into $Ax + By + Cz + D$ tells whether it lies in front ($>0$), on ($=0$), or behind ($<0$) the plane.',
    conceptSummary: 'Plane $Ax + By + Cz + D = 0$ has normal $\\vec{N} = (A, B, C)$; sign of $Ax+By+Cz+D$ classifies front vs back half-space.',
    example: 'For the XY-plane $z = 0$ ($0x + 0y + 1z + 0 = 0$), the normal vector is $(0, 0, 1)$.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '3D Plane Equation and Normal',
  });

  add(SUB7, {
    questionText: 'In an Octree spatial-partitioning structure for 3D solids, how many equal child octants is each non-homogeneous cubic region subdivided into?',
    correctText: '8 octants ($2 \\times 2 \\times 2$)',
    distractors: [
      { text: '4 quadrants ($2 \\times 2$)', whyWrong: '4 children defines a 2D Quadtree, not a 3D Octree.' },
      { text: '2 halves', whyWrong: '2 children defines a Binary Tree or BSP/k-d tree, not an Octree.' },
      { text: '16 sub-cubes', whyWrong: 'Bisecting each of the 3 axes (X, Y, Z) yields $2^3 = 8$ octants, not 16.' },
    ],
    explanation: 'An Octree is the 3D generalization of a 2D Quadtree. Whenever a cubic region is partially full (neither completely solid nor completely empty), it is bisected along X, Y, and Z into $2^3 = 8$ equal sub-cubes (octants), recursively down to desired resolution.',
    conceptSummary: 'Quadtree (2D) = 4 children per node; Octree (3D) = 8 children ($2^3$) per node.',
    example: 'Medical CT volume viewers and Minecraft-style voxel engines use Octrees to compress empty 3D space efficiently.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Octrees in 3D Graphics',
  });

  add(SUB7, {
    questionText: 'In the standard 3D Graphics Pipeline, what is the role of the "Model-View-Projection (MVP)" composite matrix?',
    correctText: 'It transforms vertices from local Modeling space -> World space (Model) -> Camera/Eye space (View) -> Clip space (Projection) in a single $4 \\times 4$ matrix multiply.',
    distractors: [
      { text: 'It directly paints anti-aliased pixels into the frame buffer without clipping.', whyWrong: 'MVP transforms vertex positions into clip space; clipping and rasterization happen afterward.' },
      { text: 'It compresses textures into PNG format before sending them to VRAM.', whyWrong: 'MVP is a geometric $4 \\times 4$ vertex transformation matrix, unrelated to image file compression.' },
      { text: 'It converts RGB colors into CMYK printer inks.', whyWrong: 'MVP transforms spatial coordinates $(x, y, z, 1)^T$, not color spaces.' },
    ],
    explanation: 'Pre-multiplying $MVP = M_{proj} \\cdot M_{view} \\cdot M_{model}$ combines object placement (Model), camera positioning (View), and orthographic/perspective projection (Projection) into one $4 \\times 4$ matrix evaluated per vertex in a vertex shader.',
    conceptSummary: '$v_{clip} = M_{Projection} \\cdot M_{View} \\cdot M_{Model} \\cdot v_{local}$ (applied right-to-left).',
    example: 'In OpenGL/GLSL vertex shaders: `gl_Position = uProjection * uView * uModel * vec4(aPos, 1.0);`.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: '3D MVP Pipeline Matrix',
  });

  // =========================================================================
  // SUBCHAPTER 8: Curves, Surfaces, Illumination & Hidden Surface Removal (24 Qs: Q177 - Q200)
  // =========================================================================
  const SUB8 = 'Curves and Surfaces, Hidden Lines and Surfaces';

  add(SUB8, {
    questionText: 'In a Bezier curve defined by $(n + 1)$ control points $P_0, P_1, \\dots, P_n$, what is the degree of the resulting polynomial curve and what blending functions are used?',
    correctText: 'Degree $n$, using Bernstein polynomials $B_{k,n}(u) = \\binom{n}{k} u^k (1 - u)^{n-k}$ for $0 \\le u \\le 1$',
    distractors: [
      { text: 'Degree $n + 1$, using Lagrange interpolating polynomials', whyWrong: '4 control points ($n = 3$) define a CUBIC (degree 3) Bezier curve, not degree 4, and Bezier uses Bernstein basis functions.' },
      { text: 'Always degree 3 regardless of how many control points are given', whyWrong: 'Having degree independent of the number of control points is a property of B-Splines, NOT single Bezier curves!' },
      { text: 'Degree $n - 1$, using Fourier sine/cosine series', whyWrong: 'Bezier curves use algebraic Bernstein polynomials of degree $n$ for $n + 1$ points.' },
    ],
    explanation: 'A Bezier curve with $n + 1$ control points $P_0, \\dots, P_n$ is $P(u) = \\sum_{k=0}^{n} P_k B_{k,n}(u)$ of degree $n$, where $B_{k,n}(u) = \\binom{n}{k} u^k (1-u)^{n-k}$ are Bernstein polynomials over $u \\in [0, 1]$. Thus 3 points give a quadratic (degree 2) and 4 points give a cubic (degree 3) Bezier curve.',
    conceptSummary: 'Bezier curve: $n + 1$ control points -> degree $n$ polynomial blended by Bernstein polynomials $B_{k,n}(u)$.',
    example: 'Cubic Bezier (4 control points $P_0..P_3$) has blending weights $(1-u)^3, 3u(1-u)^2, 3u^2(1-u), u^3$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bezier Curves and Bernstein Basis',
  });

  add(SUB8, {
    questionText: 'Which of the following is NOT a property of a standard Bezier curve?',
    correctText: 'Local control — moving one intermediate control point alters only a small nearby portion of the curve while leaving the rest strictly unchanged.',
    distractors: [
      { text: 'Endpoint interpolation — the curve always starts at $P_0$ ($u=0$) and ends at $P_n$ ($u=1$).', whyWrong: 'Bezier curves DO always pass through $P_0$ and $P_n$ (while generally approximating intermediate points).' },
      { text: 'Convex hull property — the entire curve lies inside the convex hull of its control points.', whyWrong: 'Because $B_{k,n}(u) \\ge 0$ and $\\sum B_{k,n}(u) = 1$, every Bezier point is a convex combination inside the convex hull.' },
      { text: 'Endpoint tangency — the tangent at $P_0$ is along $P_1 - P_0$ and at $P_n$ is along $P_n - P_{n-1}$.', whyWrong: 'Bezier curves DO satisfy endpoint tangency along the first and last polygon legs.' },
    ],
    explanation: 'Because every Bernstein polynomial $B_{k,n}(u)$ is strictly non-zero across the entire open interval $(0, 1)$, moving ANY single control point modifies the ENTIRE Bezier curve (GLOBAL control, NOT local control). B-Splines were introduced specifically to provide local control!',
    conceptSummary: 'Bezier properties: passes through $P_0, P_n$, convex hull, partition of unity, affine invariant, GLOBAL control (drawback).',
    example: 'In Adobe Illustrator or SVG, complex paths stitch multiple cubic Bezier segments together rather than using one 20-point Bezier curve.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bezier Curve Properties',
  });

  add(SUB8, {
    questionText: 'A Quadratic Bezier curve is defined by the 3 control points $P_0(0, 0)$, $P_1(2, 4)$, and $P_2(4, 0)$. What is the exact point $P(0.5)$ on the curve at $u = 0.5$?',
    correctText: '$(2, 2)$',
    distractors: [
      { text: '$(2, 4)$', whyWrong: '$(2, 4)$ is control point $P_1$ itself; Bezier curves do NOT pass through intermediate control points (except degenerate collinear ones).' },
      { text: '$(2, 3)$', whyWrong: 'At $u = 0.5$, the quadratic weights are $0.25, 0.50, 0.25$, giving $y = 0.25(0) + 0.50(4) + 0.25(0) = 2$, not $3$.' },
      { text: '$(2, 1)$', whyWrong: 'The weight on $P_1$ is $2u(1-u) = 2(0.5)(0.5) = 0.5$, so $y = 0.5 \\times 4 = 2$, not $1$.' },
    ],
    explanation: 'For a quadratic Bezier: $P(u) = (1-u)^2 P_0 + 2u(1-u) P_1 + u^2 P_2$.\nAt $u = 0.5$: weights are $0.25, 0.5, 0.25$.\n$x(0.5) = 0.25(0) + 0.5(2) + 0.25(4) = 0 + 1 + 1 = 2$.\n$y(0.5) = 0.25(0) + 0.5(4) + 0.25(0) = 2$. Thus $P(0.5) = (2, 2)$.',
    conceptSummary: 'Quadratic Bezier at $u = 0.5$: $P(0.5) = 0.25 P_0 + 0.5 P_1 + 0.25 P_2$.',
    example: 'Notice $(2, 2)$ lies cleanly inside the triangle convex hull of $(0,0), (2,4), (4,0)$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Quadratic Bezier Numerical',
  });

  add(SUB8, {
    questionText: 'A Cubic Bezier curve has 4 control points $P_0(0, 0)$, $P_1(0, 4)$, $P_2(4, 4)$, and $P_3(4, 0)$. What is the exact point $P(0.5)$ on the curve at $u = 0.5$?',
    correctText: '$(2, 3)$',
    distractors: [
      { text: '$(2, 4)$', whyWrong: 'At $u = 0.5$, the weights are $(1/8, 3/8, 3/8, 1/8)$, giving $y = (3/8)(4) + (3/8)(4) = 3$, not $4$.' },
      { text: '$(2, 2)$', whyWrong: 'Equal average $(1/4, 1/4, 1/4, 1/4)$ would give $(2, 2)$, but cubic Bernstein weights at $u=0.5$ are $(1/8, 3/8, 3/8, 1/8)$!' },
      { text: '$(2, 2.5)$', whyWrong: '$3/8 + 3/8 = 6/8 = 3/4$, and $(3/4) \\times 4 = 3$, not $2.5$.' },
    ],
    explanation: 'Cubic Bezier at $u = 0.5$: $B_{0,3} = 1/8$, $B_{1,3} = 3/8$, $B_{2,3} = 3/8$, $B_{3,3} = 1/8$.\n$x(0.5) = \\frac{1}{8}(0) + \\frac{3}{8}(0) + \\frac{3}{8}(4) + \\frac{1}{8}(4) = \\frac{16}{8} = 2$.\n$y(0.5) = \\frac{1}{8}(0) + \\frac{3}{8}(4) + \\frac{3}{8}(4) + \\frac{1}{8}(0) = \\frac{24}{8} = 3$.\nResult: $(2, 3)$.',
    conceptSummary: 'Cubic Bezier at $u = 0.5$: $P(0.5) = \\frac{1}{8}P_0 + \\frac{3}{8}P_1 + \\frac{3}{8}P_2 + \\frac{1}{8}P_3$.',
    example: 'Sum of weights check: $1/8 + 3/8 + 3/8 + 1/8 = 1$ (partition of unity).',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Cubic Bezier Numerical',
  });

  add(SUB8, {
    questionText: 'What are the two major advantages of B-Spline curves over single-segment Bezier curves?',
    correctText: '(1) The polynomial degree is independent of the number of control points, and (2) B-Splines provide LOCAL control over the curve shape.',
    distractors: [
      { text: '(1) B-Splines require no control points, and (2) B-Splines always pass through every single control point.', whyWrong: 'B-Splines DO use control points and generally approximate (rather than interpolate) interior control points.' },
      { text: '(1) B-Splines are always straight line segments, and (2) they violate the convex hull property.', whyWrong: 'B-Splines produce smooth curves of any chosen degree $d$ and satisfy an even tighter local convex hull property.' },
      { text: '(1) B-Splines cannot represent 3D curves, and (2) they require fewer floating-point operations than lines.', whyWrong: 'B-Splines work seamlessly in 2D and 3D.' },
    ],
    explanation: 'In a Bezier curve, adding 20 control points forces a high degree-19 polynomial with global control. In a B-Spline of order $k$ (degree $k-1$), you can add arbitrarily many control points while keeping the degree fixed (e.g., cubic $k=4$), and moving any control point affects at most $k$ local curve segments.',
    conceptSummary: 'B-Splines decouple curve degree from control-point count AND provide local control via a knot vector.',
    example: 'NURBS (Non-Uniform Rational B-Splines) extend B-Splines with weights so CAD tools can represent exact circles and spheres.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'B-Spline vs Bezier',
  });

  add(SUB8, {
    questionText: 'What geometric inputs specify a single Cubic Hermite curve segment?',
    correctText: 'Two endpoints ($P_0, P_1$) and the two tangent (first-derivative) vectors ($R_0, R_1$) at those endpoints',
    distractors: [
      { text: 'Four spatial control points with no tangent vectors', whyWrong: 'Four spatial control points define a Cubic Bezier curve (whose tangents are derived implicitly as $3(P_1-P_0)$ and $3(P_3-P_2)$).' },
      { text: 'A single center point and radius', whyWrong: 'Center and radius define a circle, not a Hermite spline.' },
      { text: 'Three endpoints and one knot vector', whyWrong: 'Knot vectors belong to B-Splines, not Hermite curves.' },
    ],
    explanation: 'A Cubic Hermite spline segment $P(u)$ ($0 \\le u \\le 1$) is completely defined by 4 boundary conditions: its start position $P(0) = P_0$, end position $P(1) = P_1$, start tangent $P\'(0) = R_0$, and end tangent $P\'(1) = R_1$. Matching endpoints and tangents between adjacent segments easily ensures $C^1$ continuity.',
    conceptSummary: 'Cubic Hermite curve = 2 endpoints ($P_0, P_1$) + 2 endpoint tangent vectors ($R_0, R_1$).',
    example: 'Animation keyframe curves often specify key positions and entry/exit velocities using Hermite interpolation.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Hermite Curves',
  });

  add(SUB8, {
    questionText: 'When joining two parametric curve segments $Q(u)$ and $R(u)$ at a joint, what is the difference between Parametric Continuity $C^1$ and Geometric Continuity $G^1$?',
    correctText: '$C^1$ requires the tangent vectors at the joint to have the EXACT same direction AND magnitude ($Q\'(1) = R\'(0)$), whereas $G^1$ only requires them to have the same direction (proportional magnitudes: $Q\'(1) = k \\cdot R\'(0), k > 0$).',
    distractors: [
      { text: '$G^1$ is strictly stronger than $C^1$ and requires equal second derivatives.', whyWrong: '$C^1$ is strictly stronger than $G^1$: every $C^1$ curve is automatically $G^1$, but a $G^1$ curve need not be $C^1$.' },
      { text: '$C^1$ means the curves do not even touch, whereas $G^1$ means they meet at a point.', whyWrong: 'Meeting at a shared endpoint is $C^0 / G^0$ positional continuity; both $C^1$ and $G^1$ require positional contact plus tangent continuity.' },
      { text: '$C^1$ applies only to straight lines, whereas $G^1$ applies only to circles.', whyWrong: 'Both apply to arbitrary parametric curves and spline patches.' },
    ],
    explanation: 'Positional continuity ($C^0 = G^0$) ensures no gap. $G^1$ ensures a visually smooth join with no sharp corner (parallel tangent vectors). $C^1$ additionally requires identical parametric speed/magnitude at the join (important in animation so a moving object does not suddenly jerk in speed!).',
    conceptSummary: '$C^0/G^0$: joined endpoints. $G^1$: same tangent direction. $C^1$: identical tangent vector (direction + magnitude). $C^2$: identical curvature/acceleration.',
    example: 'A camera path with $G^1$ but not $C^1$ looks smooth spatially but suffers a sudden velocity jump at the splice point.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Parametric vs Geometric Continuity',
  });

  add(SUB8, {
    questionText: 'Why are Fractals (such as the Koch Snowflake, Sierpinski Gasket, and Mandelbrot Set) widely used in computer graphics for modeling mountains, clouds, coastlines, and ferns?',
    correctText: 'They exhibit recursive self-similarity across scales and infinite procedural detail with fractional (non-integer) Hausdorff dimension, capturing natural roughness that smooth Euclidean primitives cannot.',
    distractors: [
      { text: 'Because every fractal can be drawn with exactly 4 straight Euclidean line segments.', whyWrong: 'Fractals are generated recursively with infinitely increasing detail, never just 4 line segments.' },
      { text: 'Because fractals always have integer topological dimension 1 or 2.', whyWrong: 'A defining hallmark of fractals is a non-integer fractal dimension $D = \\frac{\\ln N}{\\ln s}$ exceeding their topological dimension.' },
      { text: 'Because fractals eliminate the need for a raster display.', whyWrong: 'Fractals are rendered onto standard raster frame buffers like any other graphics.' },
    ],
    explanation: 'Natural phenomena (trees, lightning, coastlines, terrain) display statistical self-similarity at many magnifications. Fractal geometry generates rich, realistic organic detail procedurally from compact recursive rules. For a deterministic self-similar fractal split into $N$ copies scaled by $1/s$, its fractal dimension is $D = \\frac{\\ln N}{\\ln s}$.',
    conceptSummary: 'Fractals model natural terrain/foliage via recursive self-similarity and fractional dimension $D = \\ln N / \\ln s$.',
    example: 'For the Koch curve, each segment becomes $N = 4$ sub-segments scaled by $1/s = 1/3$, giving $D = \\ln 4 / \\ln 3 \\approx 1.2619$.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Fractals and Fractal Dimension',
  });

  add(SUB8, {
    questionText: 'In Visible Surface Determination (Hidden Surface Removal), what is the key difference between Object-Space algorithms and Image-Space algorithms?',
    correctText: 'Object-Space algorithms determine visibility by comparing 3D geometric objects/polygons mathematically in continuous 3D world space (independent of screen resolution), whereas Image-Space algorithms determine visibility pixel-by-pixel at discrete screen resolution.',
    distractors: [
      { text: 'Object-Space algorithms work only on 2D bitmaps, whereas Image-Space algorithms work only on 3D CAD models.', whyWrong: 'Both solve 3D visibility; Object-Space works on continuous 3D geometry while Image-Space works at screen pixels.' },
      { text: 'Z-Buffer is an Object-Space algorithm, whereas Back-Face Culling is an Image-Space algorithm.', whyWrong: 'This reverses them! Back-Face Culling is Object-Space, whereas Z-Buffer (Depth-Buffer) is the classic Image-Space algorithm.' },
      { text: 'Image-Space algorithms always have $O(n^2)$ complexity in the number of objects, whereas Object-Space algorithms are always $O(1)$.', whyWrong: 'Object-Space pairwise comparisons are typically $O(n^2)$ in object count, whereas Image-Space Z-Buffer scales linearly with pixel coverage ($O(n \\cdot \\text{pixels})$).' },
    ],
    explanation: 'Object-Space methods (e.g., Back-Face Culling, BSP Trees, Appel’s algorithm) operate at geometric precision ($O(n^2)$ object comparisons, resolution-independent). Image-Space methods (e.g., Z-Buffer, Scan-Line HSR, Ray Casting, Area Subdivision) evaluate visibility at each pixel of the display grid.',
    conceptSummary: 'Object-Space = continuous 3D geometry tests (Back-Face Culling); Image-Space = per-pixel visibility tests (Z-Buffer, Scan-Line).',
    example: 'GPUs combine both: Back-Face Culling (object/triangle stage) followed by Z-Buffer (per-pixel fragment stage).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Object-Space vs Image-Space HSR',
  });

  add(SUB8, {
    questionText: 'In Back-Face Culling (Back-Face Detection), let $\\vec{N}$ be the outward-pointing surface normal of a polygon and $\\vec{V}_{view}$ be the vector pointing FROM the viewer/eye TOWARD the polygon (along the viewing direction). When is the polygon a hidden BACK FACE?',
    correctText: 'When $\\vec{V}_{view} \\cdot \\vec{N} > 0$ (the outward normal points in the same general direction as the viewing ray, away from the viewer)',
    distractors: [
      { text: 'When $\\vec{V}_{view} \\cdot \\vec{N} < 0$', whyWrong: 'If $\\vec{V}_{view}$ points FROM viewer TO surface, a visible FRONT face has its outward normal pointing back toward the viewer (opposite to $\\vec{V}_{view}$), giving $\\vec{V}_{view} \\cdot \\vec{N} < 0$.' },
      { text: 'When $\\vec{V}_{view} \\times \\vec{N} = \\vec{0}$', whyWrong: 'Zero cross product means $\\vec{N}$ and $\\vec{V}_{view}$ are collinear (either facing straight at OR straight away from the viewer).' },
      { text: 'When the polygon area is less than 10 pixels', whyWrong: 'Back-face culling depends strictly on surface orientation relative to the camera, not polygon size.' },
    ],
    explanation: 'In Hearn & Baker’s convention, $\\vec{V}_{view}$ points along the line of sight from the eye into the scene (e.g., $(0, 0, -1)$ in right-handed viewing space). If $\\vec{V}_{view} \\cdot \\vec{N} > 0$, the angle between the viewing direction and outward normal is $< 90^\\circ$, meaning the surface faces AWAY from the viewer (back face -> cull!). (Note: if $\\vec{V}$ is instead defined from surface to eye, back face is $\\vec{V} \\cdot \\vec{N} < 0$.)',
    conceptSummary: 'Back-Face Culling rejects faces pointing away from camera: with $\\vec{V}_{eye\\to obj}$, cull if $\\vec{V} \\cdot \\vec{N} > 0$ (removes ~50% of closed solid faces).',
    example: 'For a closed convex cube, back-face culling immediately eliminates the 3 hidden faces facing away from the camera.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Back-Face Culling Dot Product',
  });

  add(SUB8, {
    questionText: 'Why is Back-Face Culling alone NOT sufficient for complete hidden surface removal in a general 3D scene?',
    correctText: 'It eliminates faces turned away from the viewer, but cannot resolve overlap between multiple front-facing surfaces (such as one object standing in front of another or concave self-occlusion).',
    distractors: [
      { text: 'Because Back-Face Culling works only on wireframe lines, not polygons.', whyWrong: 'Back-Face Culling explicitly works on oriented polygons with outward normals.' },
      { text: 'Because Back-Face Culling requires a Z-Buffer to compute surface normals.', whyWrong: 'Surface normals are computed directly from polygon vertex coordinates via cross product, independent of a Z-buffer.' },
      { text: 'Because Back-Face Culling removes front faces as well as back faces.', whyWrong: 'It removes only back faces; its limitation is that front faces can still occlude other front faces.' },
    ],
    explanation: 'For a single convex closed polyhedron (like one cube or sphere), back-face culling alone produces a completely correct visible image. However, whenever multiple objects exist or an object is concave, one front-facing polygon can still block another front-facing polygon behind it, requiring Z-Buffer, Painter’s, or BSP sorting.',
    conceptSummary: 'Back-Face Culling is a fast ~50% pre-filter, sufficient only for a single convex solid; Z-Buffer/sorting handles front-face occlusions.',
    example: 'If a front-facing red wall stands in front of a front-facing blue table, back-face culling keeps both, so Z-Buffer is needed to hide the table.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Back-Face Culling Limitations',
  });

  add(SUB8, {
    questionText: 'How does the Z-Buffer (Depth-Buffer) hidden surface removal algorithm work?',
    correctText: 'It maintains two screen-sized buffers (a Depth Buffer initialized to farthest depth and a Color Frame Buffer); for each rasterized pixel $(x, y)$, if the new surface’s depth is closer than `depthBuffer[x][y]`, it updates BOTH the depth buffer and color buffer.',
    distractors: [
      { text: 'It pre-sorts all 3D polygons from farthest to nearest before drawing any pixels.', whyWrong: 'Pre-sorting polygons back-to-front is Painter’s Algorithm; Z-Buffer handles polygons in ANY arbitrary order!' },
      { text: 'It builds a binary space partitioning tree of splitting planes.', whyWrong: 'That describes the BSP Tree algorithm, not the Z-Buffer.' },
      { text: 'It recursively divides the screen into 4 quadrants until each quadrant is simple.', whyWrong: 'That describes Warnock’s Area Subdivision algorithm.' },
    ],
    explanation: 'The Z-Buffer (Catmull, 1974) stores the closest Z-depth seen so far at every pixel $(x, y)$. As polygons are rasterized in ANY order (even intersecting polygons!), each fragment compares its depth $z$ against `ZBuffer[x][y]`. If closer, it overwrites both `ZBuffer[x][y]` and `FrameBuffer[x][y]`.',
    conceptSummary: 'Z-Buffer: image-space per-pixel depth test; handles arbitrary/intersecting polygons in any order; needs extra depth-buffer RAM.',
    example: 'A 1920×1080 display with a 24-bit Z-buffer requires $1920 \\times 1080 \\times 3 = 6,220,800$ bytes (~5.93 MB) of extra depth memory.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Z-Buffer Algorithm',
  });

  add(SUB8, {
    questionText: 'What is a major limitation of the standard Z-Buffer algorithm when rendering semi-transparent (translucent) surfaces?',
    correctText: 'Because the Z-Buffer stores only the single closest opaque depth per pixel and processes polygons in arbitrary order, semi-transparent polygons cannot be blended accurately without sorting them back-to-front.',
    distractors: [
      { text: 'The Z-Buffer cannot handle two opaque polygons that intersect each other.', whyWrong: 'Handling intersecting opaque polygons automatically pixel-by-pixel is actually one of the Z-Buffer’s biggest strengths!' },
      { text: 'The Z-Buffer requires $O(N^2)$ sorting time for $N$ triangles.', whyWrong: 'The Z-Buffer performs zero sorting and runs in linear time per covered pixel.' },
      { text: 'The Z-Buffer only works with orthographic projection and fails with perspective projection.', whyWrong: 'Z-Buffers work routinely with both orthographic and perspective projections in every modern GPU.' },
    ],
    explanation: 'Alpha blending ($C = \\alpha C_{src} + (1 - \\alpha) C_{dst}$) is order-dependent! If a nearer semi-transparent glass window is drawn first into the Z-Buffer, it writes its near Z-value and blocks an opaque chair drawn afterward from even appearing behind the glass. Thus games draw opaque objects first (with Z-write on), then sort transparent objects back-to-front (with Z-write off).',
    conceptSummary: 'Z-Buffer excels at intersecting opaque solids in any order, but struggles with transparency unless transparent surfaces are sorted back-to-front.',
    example: 'Rendering a stained-glass window in front of a room requires drawing the opaque room first, then blending the glass on top.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Z-Buffer Transparency Limitation',
  });

  add(SUB8, {
    questionText: 'What is the core idea of the Painter’s Algorithm (Depth-Sorting Method), and what geometric configuration causes it to fail unless polygons are split?',
    correctText: 'Sort all polygons from farthest to nearest by depth and paint them in order so nearer ones overwrite farther ones; it fails on cyclically overlapping polygons (A overlaps B, B overlaps C, C overlaps A) or mutually piercing/intersecting polygons.',
    distractors: [
      { text: 'Paint polygons from nearest to farthest; fails on flat horizontal planes.', whyWrong: 'Painting nearest-to-farthest would let distant background polygons overwrite foreground objects!' },
      { text: 'Sort pixels alphabetically by color name; fails on black-and-white scenes.', whyWrong: 'Painter’s algorithm sorts polygons by Z-depth, not by color.' },
      { text: 'Test every pixel against a hardware depth buffer; fails on curved Bezier patches.', whyWrong: 'That describes the Z-Buffer, not Painter’s Algorithm.' },
    ],
    explanation: 'Like an oil painter painting the sky first, mountains second, and trees last, the Painter’s Algorithm sorts surfaces in decreasing depth order (`z_max`) and resolves ambiguous Z-overlaps using 5 overlap tests (Newell-Newell-Sancha). However, cyclic overlaps (3 triangles overlapping cyclically) or interpenetrating planes have no valid global back-to-front order without splitting at least one polygon.',
    conceptSummary: 'Painter’s Algorithm = back-to-front polygon depth sort; must split polygons on cyclic overlaps or intersections.',
    example: 'Three elongated cards arranged like overlapping blades of a pinwheel form a cyclic overlap that Painter’s Algorithm cannot sort without cutting one card.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Painter’s Algorithm and Cyclic Overlap',
  });

  add(SUB8, {
    questionText: 'Which hidden surface removal algorithm pre-computes a binary tree by recursively partitioning 3D space with polygon planes, allowing exact back-to-front traversal for ANY moving camera position in a static environment?',
    correctText: 'Binary Space Partitioning (BSP) Tree algorithm',
    distractors: [
      { text: 'Warnock’s Area Subdivision algorithm', whyWrong: 'Warnock’s algorithm recursively subdivides the 2D screen viewport (image-space) from scratch whenever the camera moves.' },
      { text: 'Scan-Line Z-Buffer algorithm', whyWrong: 'Scan-Line algorithms resolve depth row-by-row on screen for each frame rather than building a view-independent 3D plane tree.' },
      { text: 'Midpoint Subdivision algorithm', whyWrong: 'Midpoint Subdivision is a 2D line clipping algorithm.' },
    ],
    explanation: 'A BSP Tree recursively chooses a polygon plane to divide all remaining polygons into Front and Back subtrees (splitting any polygon straddling the plane). Once built for a static level, an in-order traversal relative to any camera location visits all polygons in exact back-to-front (or front-to-back) visibility order without re-sorting!',
    conceptSummary: 'BSP Tree pre-partitions static 3D scenes so any camera viewpoint gets exact visibility ordering via fast tree traversal.',
    example: 'Classic 3D game engines like Doom and Quake famously used BSP trees for real-time indoor rendering.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'BSP Tree Hidden Surface Removal',
  });

  add(SUB8, {
    questionText: 'Warnock’s Area Subdivision algorithm is a classic divide-and-conquer hidden surface method. When does it STOP subdividing a rectangular screen area into 4 smaller quadrants?',
    correctText: 'When all surfaces are outside the area, at most one surface overlaps it, one surrounding surface completely hides all others in the area, OR the area shrinks down to a single pixel.',
    distractors: [
      { text: 'As soon as at least 2 polygons intersect inside the quadrant.', whyWrong: 'Intersecting polygons inside a quadrant represent a complex case that REQUIRES further subdivision.' },
      { text: 'After exactly 2 levels of recursion regardless of scene complexity.', whyWrong: 'Subdivision continues recursively down to single-pixel resolution if needed.' },
      { text: 'Only when the entire frame buffer is completely filled with white pixels.', whyWrong: 'Termination depends on surface simplicity (surrounding/contained/disjoint) or pixel size.' },
    ],
    explanation: 'Warnock’s Area Subdivision exploits area coherence by classifying each polygon relative to a viewport region as Surrounding, Overlapping, Inside, or Disjoint. If the region is empty, has 1 simple surface, has a single closest Surrounding surface obscuring everything else, or reaches 1×1 pixel size, it renders immediately; otherwise it splits into 4 quadrants.',
    conceptSummary: 'Warnock’s algorithm (divide-and-conquer quadtree) stops when a region has 0/1 visible surface, 1 closest surrounding occluder, or reaches 1 pixel.',
    example: 'A large flat sky or wall polygon covering half the screen is rendered in one step without testing every pixel individually.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Warnock Area Subdivision',
  });

  add(SUB8, {
    questionText: 'In the Phong Illumination (Reflection) Model, what are the three additive light reflection components combined to compute surface intensity $I$?',
    correctText: 'Ambient reflection, Diffuse (Lambertian) reflection, and Specular reflection',
    distractors: [
      { text: 'Red reflection, Green reflection, and Blue reflection', whyWrong: 'R, G, B are color channels evaluated separately, whereas Ambient, Diffuse, and Specular are the physical light interaction components.' },
      { text: 'Refractive reflection, Diffractive reflection, and Polarized reflection', whyWrong: 'Standard local Phong lighting omits wave diffraction and polarization.' },
      { text: 'Flat reflection, Gouraud reflection, and Z-Buffer reflection', whyWrong: 'Flat and Gouraud are polygon SHADING interpolation methods, not illumination components.' },
    ],
    explanation: 'The Phong local illumination equation is $I = I_a k_a + I_l k_d (\\vec{N} \\cdot \\vec{L}) + I_l k_s (\\vec{R} \\cdot \\vec{V})^{n_s}$, combining: (1) Ambient background light, (2) Diffuse (matte/Lambertian, view-independent) light, and (3) Specular (shiny mirror-like highlight, view-dependent) light.',
    conceptSummary: 'Phong Illumination = Ambient ($I_a k_a$) + Diffuse ($I_l k_d (\\vec{N}\\cdot\\vec{L})$) + Specular ($I_l k_s (\\vec{R}\\cdot\\vec{V})^{n_s}$).',
    example: 'Matte chalk has high $k_d$ and near-zero $k_s$; polished chrome has high $k_s$ and a large shininess exponent $n_s$.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Phong Illumination Model',
  });

  add(SUB8, {
    questionText: 'In the Phong specular reflection term $I_l k_s (\\vec{R} \\cdot \\vec{V})^{n_s}$, what is the visual effect of INCREASING the specular reflection exponent (shininess) $n_s$ from 5 to 200?',
    correctText: 'The specular highlight becomes much smaller, sharper, and more concentrated (like polished metal or glass instead of dull plastic).',
    distractors: [
      { text: 'The specular highlight spreads out wider across the entire surface (becoming matte).', whyWrong: 'Because $0 \\le \\cos\\phi \\le 1$, raising a fraction $< 1$ to a HIGHER power $n_s = 200$ makes it drop off toward 0 much faster, shrinking the highlight!' },
      { text: 'The ambient brightness of the entire room increases 40-fold.', whyWrong: '$n_s$ affects only the specular highlight falloff, never ambient light.' },
      { text: 'The surface becomes completely transparent.', whyWrong: '$n_s$ models micro-surface smoothness/glossiness, not opacity.' },
    ],
    explanation: 'Since $\\vec{R} \\cdot \\vec{V} = \\cos\\phi \\in [0, 1]$, a small exponent (e.g., $n_s = 5$) produces a broad soft sheen (dull plastic/wood), whereas a large exponent (e.g., $n_s = 200$) falls off rapidly whenever $\\phi > 0$, creating a tight, crisp glossy highlight (polished steel or ceramic).',
    conceptSummary: 'Larger shininess exponent $n_s$ -> tighter, sharper specular highlight (glossier surface); smaller $n_s$ -> broader dull sheen.',
    example: 'For $\\cos 15^\\circ \\approx 0.966$: $0.966^5 \\approx 0.84$ (broad) vs $0.966^{100} \\approx 0.03$ (tiny pinpoint highlight).',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Specular Shininess Exponent',
  });

  add(SUB8, {
    questionText: 'Compare Flat Shading, Gouraud Shading, and Phong Shading for rendering curved polygon meshes: which statement accurately distinguishes Gouraud Shading from Phong Shading?',
    correctText: 'Gouraud Shading computes illumination ONLY at polygon vertices and linearly interpolates vertex INTENSITIES (colors) across the polygon, whereas Phong Shading interpolates SURFACE NORMAL VECTORS across the polygon and evaluates illumination at EVERY pixel.',
    distractors: [
      { text: 'Gouraud Shading interpolates surface normals per pixel, whereas Phong Shading interpolates vertex colors.', whyWrong: 'This completely swaps Gouraud (intensity interpolation) and Phong (normal-vector interpolation)!' },
      { text: 'Gouraud Shading computes a single constant color for the entire triangle, whereas Phong Shading computes colors only at vertices.', whyWrong: 'Computing one constant color per triangle is FLAT shading, not Gouraud shading.' },
      { text: 'Phong Shading is faster than Gouraud Shading because it skips specular calculations.', whyWrong: 'Phong Shading is MORE computationally expensive than Gouraud precisely because it evaluates the full lighting equation per pixel to render crisp specular highlights!' },
    ],
    explanation: '• Flat (Constant) Shading: 1 normal & 1 color per polygon -> visible faceted edges.\n• Gouraud Shading (Intensity Interpolation): evaluates lighting at vertices using averaged vertex normals, then bilinearly interpolates colors along edges and scan lines -> fast, smooth diffuse shading, but misses specular highlights inside large triangles and can show Mach bands.\n• Phong Shading (Normal-Vector Interpolation): interpolates vertex normals across scan lines and evaluates the lighting equation at every pixel -> slower, but captures accurate interior specular highlights and eliminates most Mach banding.',
    conceptSummary: 'Flat = 1 color/polygon; Gouraud = interpolate vertex COLORS (fast, misses interior speculars); Phong = interpolate NORMALS per pixel (best speculars, costlier).',
    example: 'A spotlight shining on the center of a large flat-shaded or Gouraud-shaded wall triangle can completely vanish, whereas Phong shading renders the bright circular hotspot accurately.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Flat vs Gouraud vs Phong Shading',
  });

  add(SUB8, {
    questionText: 'What is the "Mach Band Effect" often visible in Flat Shading and occasionally in Gouraud Shading?',
    correctText: 'A human visual perceptual illusion that exaggerates brightness contrast (making bright strips look brighter and dark strips look darker) along boundaries where the intensity or its first derivative changes abruptly.',
    distractors: [
      { text: 'A hardware defect caused by CRT horizontal retrace running faster than the speed of sound.', whyWrong: 'Mach bands are named after physicist Ernst Mach for a psychophysical human visual effect (lateral inhibition in the retina), unrelated to sound speed.' },
      { text: 'Color bleeding between adjacent red and blue pixels in a JPEG file.', whyWrong: 'That is chroma subsampling artifact, not Mach banding.' },
      { text: 'A memory leak in scan-line polygon filling.', whyWrong: 'Mach bands are a perceptual shading artifact, not a memory leak.' },
    ],
    explanation: 'Human retinal lateral inhibition accentuates discontinuities in luminance or luminance slope (derivative). Flat shading has discontinuous intensity across polygon edges, and Gouraud shading has discontinuous intensity slope across edges, making polygon creases visibly stand out as bright/dark Mach bands. Phong shading greatly reduces this.',
    conceptSummary: 'Mach bands = visual exaggeration of intensity/slope discontinuities along polygon edges (prominent in Flat, reduced in Gouraud, minimized in Phong).',
    example: 'Adjacent uniformly shaded gray bands look lighter near their dark edge and darker near their light edge even though each band has constant pixel intensity.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Mach Band Effect',
  });

  add(SUB8, {
    questionText: 'How are the CMY (Cyan, Magenta, Yellow) subtractive color components converted from normalized RGB values $(R, G, B) \\in [0, 1]^3$?',
    correctText: '$C = 1 - R, \\quad M = 1 - G, \\quad Y = 1 - B$',
    distractors: [
      { text: '$C = R + G, \\quad M = G + B, \\quad Y = R + B$', whyWrong: 'In normalized units, Cyan absorbs Red ($1 - R$), Magenta absorbs Green ($1 - G$), and Yellow absorbs Blue ($1 - B$).' },
      { text: '$C = 1 - B, \\quad M = 1 - R, \\quad Y = 1 - G$', whyWrong: 'Cyan is the complement of Red (not Blue), Magenta of Green, and Yellow of Blue!' },
      { text: '$C = R/2, \\quad M = G/2, \\quad Y = B/2$', whyWrong: 'Halving RGB darkens colors rather than converting from additive light to subtractive ink.' },
    ],
    explanation: 'RGB is an additive color model for light-emitting devices (black = $(0,0,0)$, white = $(1,1,1)$). CMY is its subtractive complement for printing inks on white paper (white paper = $(0,0,0)$, ideal black = $(1,1,1)$): $[C, M, Y]^T = [1, 1, 1]^T - [R, G, B]^T$. Printers add a separate Black ink channel $K = \\min(C, M, Y)$ (CMYK) for deeper blacks and ink economy.',
    conceptSummary: 'RGB (additive, monitors) vs CMY/CMYK (subtractive, printers): $C = 1-R$, $M = 1-G$, $Y = 1-B$.',
    example: 'Pure Red $(1, 0, 0)$ in RGB converts to $(C, M, Y) = (0, 1, 1)$ — mixing Magenta and Yellow inks on paper yields Red!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'RGB and CMY Color Conversion',
  });

  add(SUB8, {
    questionText: 'In the HSV (Hue, Saturation, Value) color model (visualized as a hexcone), what do the three parameters H, S, and V respectively control?',
    correctText: 'Hue ($0^\\circ$–$360^\\circ$) selects the pure spectral color; Saturation ($0$–$1$) controls color purity (mixing with white); Value ($0$–$1$) controls brightness (mixing with black).',
    distractors: [
      { text: 'Hue controls transparency, Saturation controls resolution, and Value controls refresh rate.', whyWrong: 'All three HSV coordinates describe color appearance, unrelated to transparency, resolution, or refresh rate.' },
      { text: 'Hue selects brightness, Saturation selects the color wheel angle, and Value selects ink density.', whyWrong: 'Hue is the angle around the color wheel ($0^\\circ$=Red, $120^\\circ$=Green, $240^\\circ$=Blue), while Value is brightness.' },
      { text: 'HSV is a hardware CRT electron-gun control model identical to CMYK.', whyWrong: 'HSV is a user-oriented perceptual model designed for artists/color pickers, not a hardware CRT or ink model.' },
    ],
    explanation: 'Developed by Alvy Ray Smith for intuitive color selection, HSV arranges colors in a hexcone: Hue $H \\in [0^\\circ, 360^\\circ)$ is the base pigment angle, Saturation $S \\in [0, 1]$ moves from neutral gray ($S=0$) to vivid pure hue ($S=1$), and Value $V \\in [0, 1]$ moves from black ($V=0$) to maximum brightness ($V=1$).',
    conceptSummary: 'HSV hexcone: Hue = base color angle ($0^\\circ$–$360^\\circ$), Saturation = purity (0=gray, 1=vivid), Value = brightness (0=black).',
    example: 'Adding white to pure red lowers Saturation (making pink); adding black lowers Value (making maroon).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'HSV Color Model',
  });

  add(SUB8, {
    questionText: 'Why is the "Ray Tracing" rendering technique able to produce highly realistic mirror reflections, sharp shadows, and glass refraction that local Phong shading cannot?',
    correctText: 'It traces light rays backward from the viewer through every pixel into the 3D scene and recursively spawns shadow, reflection, and refraction (transmitted) rays at each surface intersection.',
    distractors: [
      { text: 'Because Ray Tracing skips visibility testing and draws every polygon in random order.', whyWrong: 'Finding the closest ray-object intersection automatically solves hidden surface removal accurately!' },
      { text: 'Because Ray Tracing uses only 2D raster Flood-Fill without 3D coordinates.', whyWrong: 'Ray Tracing operates in full 3D space computing ray-primitive intersections.' },
      { text: 'Because Ray Tracing replaces all 3D meshes with 8-bit GIF sprites.', whyWrong: 'Ray Tracing computes global illumination optics over full 3D geometry.' },
    ],
    explanation: 'Whitted (recursive) Ray Tracing is a global illumination method: from the eye through each pixel, a primary ray finds the closest hit point, then casts: (1) shadow feeler rays toward light sources, (2) reflected rays (Law of Reflection), and (3) refracted rays (Snell’s Law) recursively, yielding photorealistic shadows, reflections, and glass.',
    conceptSummary: 'Ray Tracing = global illumination via backward camera rays + recursive shadow, reflection, and refraction rays.',
    example: 'A glass sphere resting on a glossy checkerboard table displays both crisp refracted distortion and mirror reflection under Ray Tracing.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Ray Tracing Global Illumination',
  });

  add(SUB8, {
    questionText: 'What is "Bump Mapping" in 3D surface rendering, and how does it differ from adding thousands of real geometric triangles?',
    correctText: 'Bump mapping perturbs the surface normal vector per pixel using a height/normal texture map during shading to create the visual illusion of surface wrinkles or dents WITHOUT actually altering the underlying polygon geometry.',
    distractors: [
      { text: 'Bump mapping physically displaces and subdivides every vertex into millions of real micro-triangles.', whyWrong: 'Physically displacing real geometry is called DISPLACEMENT MAPPING, not Bump Mapping.' },
      { text: 'Bump mapping blurs the entire image to hide jagged polygon edges.', whyWrong: 'Blurring edges is anti-aliasing; bump mapping adds fine surface lighting detail.' },
      { text: 'Bump mapping removes hidden back faces from a 3D mesh.', whyWrong: 'Hidden back-face removal is Back-Face Culling.' },
    ],
    explanation: 'Introduced by Jim Blinn, Bump Mapping (and modern Normal Mapping) modifies the surface normal $\\vec{N}$ at each pixel before Phong/PBR lighting calculation. This produces convincing embossed bricks, leather grain, or craters at tiny geometry cost — though silhouettes of the object still remain flat/smooth.',
    conceptSummary: 'Bump/Normal Mapping perturbs pixel normals for fake surface relief without adding geometry (unlike Displacement Mapping).',
    example: 'A low-poly 2-triangle brick wall looks richly sculpted with mortar grooves once a brick bump/normal map is applied.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'Bump Mapping vs Displacement Mapping',
  });

  assert.equal(qs.length, 100, `Expected 100 questions in ch13-part2, got ${qs.length}`);
  return qs;
}
