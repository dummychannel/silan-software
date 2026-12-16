"use client";

import { motion } from "framer-motion";
import type { VisualSceneKind } from "@/data/dsa-lessons";

interface Dsa2DStageProps {
  scene: VisualSceneKind;
  stepIndex: number;
}

const TRANSITION = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

function ArrayTwoSumScene({ stepIndex }: { stepIndex: number }) {
  const nums = [2, 7, 11, 15];
  const mapItems =
    stepIndex === 0
      ? ["map = {}"]
      : ["2 -> idx 0"];

  return (
    <g>
      <text x={32} y={34} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        nums = [2, 7, 11, 15]   target = 9
      </text>

      {nums.map((val, idx) => {
        const x = 44 + idx * 122;
        const isCurrent =
          (stepIndex === 0 && idx === 0) ||
          (stepIndex >= 1 && idx === 1);
        const isMatched = stepIndex === 2 && (idx === 0 || idx === 1);

        const stroke = isMatched
          ? "#34D399"
          : isCurrent
          ? "#F59E0B"
          : "#334155";
        const fill = isMatched
          ? "rgba(52, 211, 153, 0.14)"
          : isCurrent
          ? "rgba(245, 158, 11, 0.14)"
          : "rgba(15, 23, 42, 0.85)";

        return (
          <g key={val}>
            <motion.rect
              x={x}
              y={66}
              width={96}
              height={64}
              rx={12}
              animate={{ fill, stroke }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={x + 48}
              y={104}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={20}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val}
            </text>
            <text
              x={x + 48}
              y={148}
              textAnchor="middle"
              fill="#64748B"
              fontSize={11}
              fontFamily="monospace"
            >
              idx {idx}
            </text>
          </g>
        );
      })}

      {/* Pointer i */}
      <motion.g
        animate={{ x: stepIndex === 0 ? 92 : 214 }}
        transition={TRANSITION}
      >
        <path d="M 0 58 L -6 46 L 6 46 Z" fill="#F59E0B" />
        <text
          x={0}
          y={40}
          textAnchor="middle"
          fill="#FBBF24"
          fontSize={12}
          fontWeight={700}
          fontFamily="monospace"
        >
          i
        </text>
      </motion.g>

      {/* Hash Map Panel */}
      <rect
        x={44}
        y={176}
        width={462}
        height={56}
        rx={12}
        fill="rgba(15, 23, 42, 0.9)"
        stroke={stepIndex === 2 ? "#34D399" : "#3B82F6"}
        strokeOpacity={0.55}
        strokeWidth={1.25}
      />
      <text x={62} y={200} fill="#60A5FA" fontSize={12} fontFamily="monospace">
        HashMap seen:
      </text>
      <text x={176} y={200} fill="#E2E8F0" fontSize={12} fontFamily="monospace">
        {mapItems.join(", ")}
      </text>
      <text x={62} y={220} fill={stepIndex === 2 ? "#34D399" : "#94A3B8"} fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "need = 9 - 2 = 7 (miss -> store 2:0)"}
        {stepIndex === 1 && "need = 9 - 7 = 2 -> found in HashMap!"}
        {stepIndex === 2 && "return [0, 1]   (2 + 7 = 9 in O(n))"}
      </text>
    </g>
  );
}

function LinkedListReverseScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { val: "1", x: 96 },
    { val: "2", x: 236 },
    { val: "3", x: 376 },
  ];

  return (
    <g>
      <text x={32} y={34} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        In-Place Pointer Reversal   (prev, curr, next)
      </text>

      {/* NULL boxes */}
      <rect x={16} y={96} width={44} height={36} rx={8} fill="rgba(15,23,42,0.8)" stroke="#334155" />
      <text x={38} y={118} textAnchor="middle" fill="#64748B" fontSize={11} fontFamily="monospace">
        null
      </text>
      <rect x={492} y={96} width={44} height={36} rx={8} fill="rgba(15,23,42,0.8)" stroke="#334155" />
      <text x={514} y={118} textAnchor="middle" fill="#64748B" fontSize={11} fontFamily="monospace">
        null
      </text>

      {/* Edges */}
      {/* 1 <- null or 1 -> 2 */}
      <motion.line
        x1={stepIndex === 0 ? 156 : 96}
        y1={114}
        x2={stepIndex === 0 ? 226 : 62}
        y2={114}
        stroke={stepIndex >= 1 ? "#34D399" : "#60A5FA"}
        strokeWidth={2.5}
        animate={{ opacity: 1 }}
        transition={TRANSITION}
      />
      {/* 2 -> 3 or 2 <- 1 */}
      <motion.line
        x1={stepIndex < 2 ? 296 : 236}
        y1={114}
        x2={stepIndex < 2 ? 366 : 164}
        y2={114}
        stroke={stepIndex === 2 ? "#34D399" : "#60A5FA"}
        strokeWidth={2.5}
        transition={TRANSITION}
      />
      {/* 3 -> null or 3 <- 2 */}
      <motion.line
        x1={stepIndex < 2 ? 436 : 376}
        y1={114}
        x2={stepIndex < 2 ? 486 : 304}
        y2={114}
        stroke={stepIndex === 2 ? "#34D399" : "#60A5FA"}
        strokeWidth={2.5}
        transition={TRANSITION}
      />

      {nodes.map((node, idx) => {
        const reversed =
          (stepIndex === 1 && idx === 0) ||
          (stepIndex === 2);
        return (
          <g key={node.val}>
            <motion.rect
              x={node.x}
              y={86}
              width={64}
              height={56}
              rx={12}
              animate={{
                fill: reversed
                  ? "rgba(52, 211, 153, 0.14)"
                  : "rgba(59, 130, 246, 0.14)",
                stroke: reversed ? "#34D399" : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={node.x + 32}
              y={121}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={20}
              fontWeight={700}
              fontFamily="monospace"
            >
              {node.val}
            </text>
          </g>
        );
      })}

      {/* Pointer Badges */}
      <motion.g
        animate={{
          x: stepIndex === 0 ? 38 : stepIndex === 1 ? 128 : 408,
        }}
        transition={TRANSITION}
      >
        <rect x={-26} y={168} width={52} height={24} rx={6} fill="rgba(52,211,153,0.18)" stroke="#34D399" />
        <text x={0} y={184} textAnchor="middle" fill="#34D399" fontSize={11} fontWeight={700} fontFamily="monospace">
          prev
        </text>
      </motion.g>

      <motion.g
        animate={{
          x: stepIndex === 0 ? 128 : stepIndex === 1 ? 268 : 514,
        }}
        transition={TRANSITION}
      >
        <rect x={-26} y={54} width={52} height={24} rx={6} fill="rgba(245,158,11,0.18)" stroke="#F59E0B" />
        <text x={0} y={70} textAnchor="middle" fill="#FBBF24" fontSize={11} fontWeight={700} fontFamily="monospace">
          curr
        </text>
      </motion.g>

      <text x={32} y={228} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Step 1: save next = curr.next before flipping link"}
        {stepIndex === 1 && "Step 2: curr.next = prev; advance prev and curr"}
        {stepIndex === 2 && "Step 3: curr == null -> new head is prev (3 -> 2 -> 1 -> null)"}
      </text>
    </g>
  );
}

function StackParensScene({ stepIndex }: { stepIndex: number }) {
  const inputChars = ["(", "[", "]", ")"];
  const stackItems =
    stepIndex === 0 ? ["(", "["] : stepIndex === 1 ? ["("] : [];

  return (
    <g>
      <text x={32} y={34} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        s = &quot;([])&quot;   LIFO Stack Matching
      </text>

      {/* Input Stream */}
      {inputChars.map((ch, idx) => {
        const active =
          (stepIndex === 0 && idx <= 1) ||
          (stepIndex === 1 && idx === 2) ||
          (stepIndex === 2 && idx === 3);
        return (
          <g key={`${ch}-${idx}`}>
            <rect
              x={36 + idx * 54}
              y={70}
              width={44}
              height={44}
              rx={10}
              fill={active ? "rgba(245,158,11,0.16)" : "rgba(15,23,42,0.85)"}
              stroke={active ? "#F59E0B" : "#334155"}
              strokeWidth={1.5}
            />
            <text
              x={58 + idx * 54}
              y={98}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={18}
              fontWeight={700}
              fontFamily="monospace"
            >
              {ch}
            </text>
          </g>
        );
      })}

      {/* Stack Container */}
      <path
        d="M 330 62 L 330 206 L 474 206 L 474 62"
        fill="none"
        stroke="#3B82F6"
        strokeWidth={2}
      />
      <text x={402} y={224} textAnchor="middle" fill="#60A5FA" fontSize={11} fontFamily="monospace">
        LIFO STACK
      </text>

      {stackItems.map((item, idx) => {
        const y = 160 - idx * 46;
        const isTop = idx === stackItems.length - 1;
        return (
          <motion.g
            key={`${item}-${idx}`}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={TRANSITION}
          >
            <rect
              x={344}
              y={y}
              width={116}
              height={38}
              rx={8}
              fill={isTop ? "rgba(34,211,238,0.18)" : "rgba(59,130,246,0.16)"}
              stroke={isTop ? "#22D3EE" : "#3B82F6"}
              strokeWidth={1.5}
            />
            <text
              x={402}
              y={y + 25}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={18}
              fontWeight={700}
              fontFamily="monospace"
            >
              {item}
            </text>
          </motion.g>
        );
      })}

      {stackItems.length === 0 && (
        <text x={402} y={145} textAnchor="middle" fill="#34D399" fontSize={13} fontWeight={700} fontFamily="monospace">
          EMPTY -&gt; VALID
        </text>
      )}

      <text x={36} y={168} fill={stepIndex === 2 ? "#34D399" : "#CBD5E1"} fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Push opening brackets '(' then '['"}
        {stepIndex === 1 && "See ']' -> matches top '[' -> pop()"}
        {stepIndex === 2 && "See ')' -> matches '(' -> stack empty: true"}
      </text>
    </g>
  );
}

function QueueCircularScene({ stepIndex }: { stepIndex: number }) {
  const slots =
    stepIndex === 0
      ? ["A", "B", "C", "", ""]
      : stepIndex === 1
      ? ["", "B", "C", "D", ""]
      : ["E", "B", "C", "D", ""];

  const headIdx = stepIndex === 0 ? 0 : 1;
  const tailIdx = stepIndex === 0 ? 2 : stepIndex === 1 ? 3 : 0;

  return (
    <g>
      <text x={32} y={34} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Circular Ring Buffer (cap = 5, idx = (ptr + 1) % 5)
      </text>

      {slots.map((val, idx) => {
        const x = 40 + idx * 98;
        const occupied = val !== "";
        const isWrap = stepIndex === 2 && idx === 0;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={88}
              width={84}
              height={62}
              rx={12}
              fill={
                isWrap
                  ? "rgba(245,158,11,0.18)"
                  : occupied
                  ? "rgba(34,211,238,0.14)"
                  : "rgba(15,23,42,0.8)"
              }
              stroke={isWrap ? "#F59E0B" : occupied ? "#22D3EE" : "#334155"}
              strokeWidth={1.6}
            />
            <text
              x={x + 42}
              y={125}
              textAnchor="middle"
              fill={occupied ? "#F8FAFC" : "#475569"}
              fontSize={18}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val || "_"}
            </text>
            <text x={x + 42} y={168} textAnchor="middle" fill="#64748B" fontSize={11} fontFamily="monospace">
              slot {idx}
            </text>
          </g>
        );
      })}

      {/* Head pointer */}
      <motion.g animate={{ x: 82 + headIdx * 98 }} transition={TRANSITION}>
        <text x={0} y={76} textAnchor="middle" fill="#34D399" fontSize={11} fontWeight={700} fontFamily="monospace">
          HEAD
        </text>
      </motion.g>

      {/* Tail pointer */}
      <motion.g animate={{ x: 82 + tailIdx * 98 }} transition={TRANSITION}>
        <text x={0} y={194} textAnchor="middle" fill="#FBBF24" fontSize={11} fontWeight={700} fontFamily="monospace">
          TAIL
        </text>
      </motion.g>

      <text x={32} y={228} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Enqueue A, B, C -> head=0, tail=2 in O(1)"}
        {stepIndex === 1 && "Dequeue A -> head advances to 1 without shifting elements"}
        {stepIndex === 2 && "Enqueue D then E -> tail wraps (4 + 1) % 5 = slot 0"}
      </text>
    </g>
  );
}

function TreeBfsScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { val: "3", x: 280, y: 58, level: 0 },
    { val: "9", x: 170, y: 128, level: 1 },
    { val: "20", x: 390, y: 128, level: 1 },
    { val: "15", x: 325, y: 198, level: 2 },
    { val: "7", x: 455, y: 198, level: 2 },
  ];

  const edges = [
    [280, 58, 170, 128],
    [280, 58, 390, 128],
    [390, 128, 325, 198],
    [390, 128, 455, 198],
  ];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Level-Order BFS Traversal
      </text>

      {edges.map(([x1, y1, x2, y2], idx) => (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#334155"
          strokeWidth={2}
        />
      ))}

      {nodes.map((node) => {
        const active = node.level === stepIndex;
        const done = node.level < stepIndex;
        return (
          <g key={node.val}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={22}
              animate={{
                fill: active
                  ? "rgba(245, 158, 11, 0.24)"
                  : done
                  ? "rgba(52, 211, 153, 0.16)"
                  : "rgba(15, 23, 42, 0.95)",
                stroke: active ? "#F59E0B" : done ? "#34D399" : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={2}
            />
            <text
              x={node.x}
              y={node.y + 6}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={15}
              fontWeight={700}
              fontFamily="monospace"
            >
              {node.val}
            </text>
          </g>
        );
      })}

      <rect x={24} y={176} width={220} height={54} rx={10} fill="rgba(15,23,42,0.88)" stroke="#334155" />
      <text x={38} y={198} fill="#60A5FA" fontSize={11} fontFamily="monospace">
        Output Levels:
      </text>
      <text x={38} y={218} fill="#E2E8F0" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "[[3]]"}
        {stepIndex === 1 && "[[3], [9, 20]]"}
        {stepIndex === 2 && "[[3], [9, 20], [15, 7]]"}
      </text>
    </g>
  );
}

function GraphBfsScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { id: "A", x: 92, y: 124, dist: 0 },
    { id: "B", x: 224, y: 66, dist: 1 },
    { id: "C", x: 224, y: 182, dist: 1 },
    { id: "D", x: 376, y: 66, dist: 2 },
    { id: "E", x: 376, y: 182, dist: 2 },
    { id: "F", x: 492, y: 124, dist: 2 },
  ];

  const edges = [
    [92, 124, 224, 66],
    [92, 124, 224, 182],
    [224, 66, 376, 66],
    [224, 182, 376, 182],
    [376, 66, 492, 124],
    [376, 182, 492, 124],
  ];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Unweighted Shortest Path via BFS Wavefront
      </text>

      {edges.map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth={2} />
      ))}

      {nodes.map((n) => {
        const visited = n.dist <= stepIndex;
        const frontier = n.dist === stepIndex;
        return (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={23}
              animate={{
                fill: frontier
                  ? "rgba(245, 158, 11, 0.24)"
                  : visited
                  ? "rgba(52, 211, 153, 0.16)"
                  : "rgba(15, 23, 42, 0.92)",
                stroke: frontier ? "#F59E0B" : visited ? "#34D399" : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={2}
            />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#F8FAFC" fontSize={15} fontWeight={700} fontFamily="monospace">
              {n.id}
            </text>
          </g>
        );
      })}

      <text x={24} y={232} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Queue: [A]   visited = {A} (distance 0)"}
        {stepIndex === 1 && "Expand wave 1: Queue = [B, C], visited = {A, B, C}"}
        {stepIndex === 2 && "Expand wave 2: Queue = [D, E, F], shortest distances locked"}
      </text>
    </g>
  );
}

function BinarySearchScene({ stepIndex }: { stepIndex: number }) {
  const arr = [2, 5, 8, 12, 16, 23, 38, 56];
  const low = stepIndex === 0 ? 0 : 4;
  const high = stepIndex === 2 ? 5 : 7;
  const mid = stepIndex === 0 ? 3 : stepIndex === 1 ? 5 : 4;

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Sorted Array   target = 16   (O(log n) search window)
      </text>

      {arr.map((val, idx) => {
        const inRange = idx >= low && idx <= high;
        const isMid = idx === mid;
        const found = stepIndex === 2 && idx === 4;
        return (
          <g key={val}>
            <motion.rect
              x={28 + idx * 64}
              y={76}
              width={54}
              height={58}
              rx={10}
              animate={{
                fill: found
                  ? "rgba(52, 211, 153, 0.2)"
                  : isMid
                  ? "rgba(245, 158, 11, 0.2)"
                  : inRange
                  ? "rgba(59, 130, 246, 0.14)"
                  : "rgba(15, 23, 42, 0.45)",
                stroke: found
                  ? "#34D399"
                  : isMid
                  ? "#F59E0B"
                  : inRange
                  ? "#3B82F6"
                  : "#1E293B",
                opacity: inRange ? 1 : 0.38,
              }}
              transition={TRANSITION}
              strokeWidth={1.6}
            />
            <text x={55 + idx * 64} y={110} textAnchor="middle" fill="#F8FAFC" fontSize={17} fontWeight={700} fontFamily="monospace">
              {val}
            </text>
            <text x={55 + idx * 64} y={150} textAnchor="middle" fill="#64748B" fontSize={10} fontFamily="monospace">
              [{idx}]
            </text>
          </g>
        );
      })}

      {/* low / mid / high markers */}
      <motion.g animate={{ x: 55 + low * 64 }} transition={TRANSITION}>
        <text x={0} y={182} textAnchor="middle" fill="#60A5FA" fontSize={11} fontWeight={700} fontFamily="monospace">
          L={low}
        </text>
      </motion.g>
      <motion.g animate={{ x: 55 + mid * 64 }} transition={TRANSITION}>
        <text x={0} y={64} textAnchor="middle" fill={stepIndex === 2 ? "#34D399" : "#FBBF24"} fontSize={11} fontWeight={700} fontFamily="monospace">
          MID={mid}
        </text>
      </motion.g>
      <motion.g animate={{ x: 55 + high * 64 }} transition={TRANSITION}>
        <text x={0} y={198} textAnchor="middle" fill="#22D3EE" fontSize={11} fontWeight={700} fontFamily="monospace">
          H={high}
        </text>
      </motion.g>

      <text x={24} y={230} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "mid = 3 (12 < 16) -> discard left half, set low = 4"}
        {stepIndex === 1 && "mid = 5 (23 > 16) -> discard right half, set high = 4"}
        {stepIndex === 2 && "mid = 4 (arr[4] == 16) -> match found in 3 checks!"}
      </text>
    </g>
  );
}

function BubbleSortScene({ stepIndex }: { stepIndex: number }) {
  const bars =
    stepIndex === 0
      ? [5, 1, 4, 2, 8]
      : stepIndex === 1
      ? [1, 4, 2, 5, 8]
      : [1, 2, 4, 5, 8];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Bubble Sort   Adjacent Swap Pass
      </text>

      {bars.map((val, idx) => {
        const height = val * 16;
        const y = 186 - height;
        const isSorted =
          (stepIndex === 1 && idx >= 3) || stepIndex === 2;
        const isComparing = stepIndex === 0 && (idx === 0 || idx === 1);
        return (
          <g key={`${idx}-${val}`}>
            <motion.rect
              x={64 + idx * 92}
              width={64}
              rx={10}
              animate={{
                y,
                height,
                fill: isSorted
                  ? "rgba(52, 211, 153, 0.22)"
                  : isComparing
                  ? "rgba(245, 158, 11, 0.24)"
                  : "rgba(59, 130, 246, 0.2)",
                stroke: isSorted
                  ? "#34D399"
                  : isComparing
                  ? "#F59E0B"
                  : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={96 + idx * 92}
              y={208}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={16}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val}
            </text>
          </g>
        );
      })}

      <text x={24} y={236} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Compare adjacent pair (5 > 1) -> swap them"}
        {stepIndex === 1 && "Largest element bubbles right; boundary shrinks"}
        {stepIndex === 2 && "No swaps in pass -> array [1, 2, 4, 5, 8] sorted!"}
      </text>
    </g>
  );
}

function RecursionStackScene({ stepIndex }: { stepIndex: number }) {
  const frames =
    stepIndex === 0
      ? ["fact(3)", "fact(2)"]
      : stepIndex === 1
      ? ["fact(3)", "fact(2)", "fact(1) -> 1"]
      : ["fact(3) -> 6"];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Recursion Call Stack   factorial(3)
      </text>

      {frames.map((label, idx) => {
        const y = 152 - idx * 48;
        const isTop = idx === frames.length - 1;
        const isBase = stepIndex >= 1 && isTop;
        return (
          <motion.g
            key={label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={TRANSITION}
          >
            <rect
              x={56}
              y={y}
              width={250}
              height={38}
              rx={9}
              fill={
                stepIndex === 2
                  ? "rgba(52, 211, 153, 0.2)"
                  : isBase
                  ? "rgba(245, 158, 11, 0.22)"
                  : "rgba(59, 130, 246, 0.16)"
              }
              stroke={
                stepIndex === 2 ? "#34D399" : isBase ? "#F59E0B" : "#3B82F6"
              }
              strokeWidth={1.6}
            />
            <text x={181} y={y + 24} textAnchor="middle" fill="#F8FAFC" fontSize={14} fontWeight={700} fontFamily="monospace">
              {label}
            </text>
          </motion.g>
        );
      })}

      <rect x={338} y={70} width={194} height={122} rx={12} fill="rgba(15,23,42,0.88)" stroke="#334155" />
      <text x={354} y={96} fill="#60A5FA" fontSize={12} fontFamily="monospace">
        Execution Phase
      </text>
      <text x={354} y={124} fill="#E2E8F0" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Push frames downward"}
        {stepIndex === 1 && "Base case n == 1 reached"}
        {stepIndex === 2 && "Unwind: 3 * 2 * 1 = 6"}
      </text>
      <text x={354} y={148} fill="#94A3B8" fontSize={11} fontFamily="monospace">
        Space = O(n) stack depth
      </text>
    </g>
  );
}

function DpStairsScene({ stepIndex }: { stepIndex: number }) {
  const dp = [1, 1, 2, 3, 5];
  const unlocked = stepIndex === 0 ? 1 : stepIndex === 1 ? 3 : 4;

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Dynamic Programming   dp[i] = dp[i-1] + dp[i-2]
      </text>

      {dp.map((val, idx) => {
        const x = 36 + idx * 100;
        const active = idx === unlocked;
        const ready = idx <= unlocked;
        return (
          <g key={idx}>
            <motion.rect
              x={x}
              y={78}
              width={84}
              height={64}
              rx={12}
              animate={{
                fill: active
                  ? "rgba(245, 158, 11, 0.2)"
                  : ready
                  ? "rgba(52, 211, 153, 0.14)"
                  : "rgba(15, 23, 42, 0.55)",
                stroke: active ? "#F59E0B" : ready ? "#34D399" : "#334155",
              }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text x={x + 42} y={116} textAnchor="middle" fill={ready ? "#F8FAFC" : "#475569"} fontSize={20} fontWeight={700} fontFamily="monospace">
              {ready ? val : "?"}
            </text>
            <text x={x + 42} y={160} textAnchor="middle" fill="#64748B" fontSize={11} fontFamily="monospace">
              dp[{idx}]
            </text>
          </g>
        );
      })}

      {/* Addition arc */}
      {stepIndex >= 1 && (
        <motion.path
          d={
            stepIndex === 1
              ? "M 178 74 Q 278 42 378 74"
              : "M 278 74 Q 378 42 478 74"
          }
          fill="none"
          stroke="#22D3EE"
          strokeWidth={2}
          strokeDasharray="4 4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={TRANSITION}
        />
      )}

      <text x={24} y={208} fill={stepIndex === 2 ? "#34D399" : "#CBD5E1"} fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Base cases: dp[0] = 1 way, dp[1] = 1 way"}
        {stepIndex === 1 && "Reuse subproblems: dp[2] = 2, dp[3] = dp[2] + dp[1] = 3"}
        {stepIndex === 2 && "dp[4] = dp[3] + dp[2] = 3 + 2 = 5 distinct ways in O(n)"}
      </text>
    </g>
  );
}

export function Dsa2DStage({ scene, stepIndex }: Dsa2DStageProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#07090E] p-3">
      <svg
        viewBox="0 0 560 255"
        className="h-auto w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="dsa-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(148, 163, 184, 0.07)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="560" height="255" fill="url(#dsa-grid)" />

        {scene === "array-two-sum" && <ArrayTwoSumScene stepIndex={stepIndex} />}
        {scene === "linked-list-reverse" && <LinkedListReverseScene stepIndex={stepIndex} />}
        {scene === "stack-parens" && <StackParensScene stepIndex={stepIndex} />}
        {scene === "queue-circular" && <QueueCircularScene stepIndex={stepIndex} />}
        {scene === "tree-bfs" && <TreeBfsScene stepIndex={stepIndex} />}
        {scene === "graph-bfs" && <GraphBfsScene stepIndex={stepIndex} />}
        {scene === "binary-search" && <BinarySearchScene stepIndex={stepIndex} />}
        {scene === "bubble-sort" && <BubbleSortScene stepIndex={stepIndex} />}
        {scene === "recursion-stack" && <RecursionStackScene stepIndex={stepIndex} />}
        {scene === "dp-stairs" && <DpStairsScene stepIndex={stepIndex} />}
      </svg>
    </div>
  );
}
