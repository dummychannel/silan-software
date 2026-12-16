"use client";

import { motion } from "framer-motion";
import type { VisualSceneKind } from "@/data/dsa-lessons";

interface Dsa2DStageProps {
  scene: VisualSceneKind;
  stepIndex: number;
}

const TRANSITION = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

function ArrayTwoSumScene({ stepIndex }: { stepIndex: number }) {
  const nums = [2, 7, 11, 15, 21];
  const left = stepIndex === 2 ? 1 : 0;
  const right = stepIndex === 0 ? 4 : stepIndex === 1 ? 3 : 2;
  const currentSum = nums[left] + nums[right];

  return (
    <g>
      <text x={28} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        arr = [2, 7, 11, 15, 21]   target = 18
      </text>

      {nums.map((val, idx) => {
        const x = 34 + idx * 102;
        const isLeft = idx === left;
        const isRight = idx === right;
        const matched = stepIndex === 2 && (isLeft || isRight);
        const eliminated = idx < left || idx > right;

        const stroke = matched
          ? "#34D399"
          : isLeft
          ? "#F59E0B"
          : isRight
          ? "#22D3EE"
          : "#334155";
        const fill = matched
          ? "rgba(52, 211, 153, 0.18)"
          : isLeft
          ? "rgba(245, 158, 11, 0.16)"
          : isRight
          ? "rgba(34, 211, 238, 0.16)"
          : "rgba(15, 23, 42, 0.7)";

        return (
          <g key={val}>
            <motion.rect
              x={x}
              y={74}
              width={86}
              height={62}
              rx={12}
              animate={{ fill, stroke, opacity: eliminated ? 0.35 : 1 }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={x + 43}
              y={111}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={20}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val}
            </text>
            <text
              x={x + 43}
              y={154}
              textAnchor="middle"
              fill="#64748B"
              fontSize={11}
              fontFamily="monospace"
            >
              [{idx}]
            </text>
          </g>
        );
      })}

      {/* L Pointer */}
      <motion.g animate={{ x: 77 + left * 102 }} transition={TRANSITION}>
        <path d="M 0 68 L -6 56 L 6 56 Z" fill="#F59E0B" />
        <text
          x={0}
          y={50}
          textAnchor="middle"
          fill="#FBBF24"
          fontSize={12}
          fontWeight={700}
          fontFamily="monospace"
        >
          L={left}
        </text>
      </motion.g>

      {/* R Pointer */}
      <motion.g animate={{ x: 77 + right * 102 }} transition={TRANSITION}>
        <path d="M 0 68 L -6 56 L 6 56 Z" fill="#22D3EE" />
        <text
          x={0}
          y={50}
          textAnchor="middle"
          fill="#22D3EE"
          fontSize={12}
          fontWeight={700}
          fontFamily="monospace"
        >
          R={right}
        </text>
      </motion.g>

      {/* Sum Readout */}
      <rect
        x={34}
        y={176}
        width={492}
        height={56}
        rx={12}
        fill="rgba(15, 23, 42, 0.9)"
        stroke={stepIndex === 2 ? "#34D399" : "#3B82F6"}
        strokeOpacity={0.55}
        strokeWidth={1.25}
      />
      <text x={52} y={200} fill="#60A5FA" fontSize={12} fontFamily="monospace">
        arr[{left}] + arr[{right}] = {nums[left]} + {nums[right]} = {currentSum}
      </text>
      <text
        x={52}
        y={220}
        fill={stepIndex === 2 ? "#34D399" : "#CBD5E1"}
        fontSize={12}
        fontFamily="monospace"
      >
        {stepIndex === 0 && "23 > 18 -> decrement R (shift right pointer left)"}
        {stepIndex === 1 && "17 < 18 -> increment L (shift left pointer right)"}
        {stepIndex === 2 && "18 == 18 -> Match! Return indices [1, 2] in O(n)"}
      </text>
    </g>
  );
}

function LinkedListReverseScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { val: "10", x: 96 },
    { val: "20", x: 236 },
    { val: "30", x: 376 },
  ];

  return (
    <g>
      <text x={32} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        In-Place Pointer Reversal   10 -&gt; 20 -&gt; 30 -&gt; NULL
      </text>

      {/* NULL boxes */}
      <rect
        x={14}
        y={96}
        width={46}
        height={36}
        rx={8}
        fill="rgba(15,23,42,0.8)"
        stroke="#334155"
      />
      <text
        x={37}
        y={118}
        textAnchor="middle"
        fill="#64748B"
        fontSize={11}
        fontFamily="monospace"
      >
        NULL
      </text>
      <rect
        x={492}
        y={96}
        width={46}
        height={36}
        rx={8}
        fill="rgba(15,23,42,0.8)"
        stroke="#334155"
      />
      <text
        x={515}
        y={118}
        textAnchor="middle"
        fill="#64748B"
        fontSize={11}
        fontFamily="monospace"
      >
        NULL
      </text>

      {/* Link 10 */}
      <motion.line
        x1={stepIndex === 0 ? 96 : 96}
        y1={114}
        x2={62}
        y2={114}
        stroke="#34D399"
        strokeWidth={2.5}
        animate={{ opacity: 1 }}
        transition={TRANSITION}
      />
      {/* Link 20 */}
      <motion.line
        x1={stepIndex === 0 ? 160 : 236}
        y1={114}
        x2={stepIndex === 0 ? 236 : 162}
        y2={114}
        stroke={stepIndex >= 1 ? "#34D399" : "#60A5FA"}
        strokeWidth={2.5}
        transition={TRANSITION}
      />
      {/* Link 30 */}
      <motion.line
        x1={stepIndex < 2 ? 300 : 376}
        y1={114}
        x2={stepIndex < 2 ? 376 : 302}
        y2={114}
        stroke={stepIndex === 2 ? "#34D399" : "#60A5FA"}
        strokeWidth={2.5}
        transition={TRANSITION}
      />
      {/* 30 -> NULL before step 2 */}
      <motion.line
        x1={440}
        y1={114}
        x2={490}
        y2={114}
        stroke="#60A5FA"
        strokeWidth={2.5}
        animate={{ opacity: stepIndex < 2 ? 1 : 0.18 }}
        transition={TRANSITION}
      />

      {nodes.map((node, idx) => {
        const reversed =
          (stepIndex === 0 && idx === 0) ||
          (stepIndex === 1 && idx <= 1) ||
          stepIndex === 2;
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
                  ? "rgba(52, 211, 153, 0.16)"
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
          x: stepIndex === 0 ? 128 : stepIndex === 1 ? 268 : 408,
        }}
        transition={TRANSITION}
      >
        <rect
          x={-26}
          y={164}
          width={52}
          height={24}
          rx={6}
          fill="rgba(52,211,153,0.18)"
          stroke="#34D399"
        />
        <text
          x={0}
          y={180}
          textAnchor="middle"
          fill="#34D399"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          prev
        </text>
      </motion.g>

      <motion.g
        animate={{
          x: stepIndex === 0 ? 268 : stepIndex === 1 ? 408 : 515,
        }}
        transition={TRANSITION}
      >
        <rect
          x={-26}
          y={52}
          width={52}
          height={24}
          rx={6}
          fill="rgba(245,158,11,0.18)"
          stroke="#F59E0B"
        />
        <text
          x={0}
          y={68}
          textAnchor="middle"
          fill="#FBBF24"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          curr
        </text>
      </motion.g>

      <text x={32} y={226} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Flipped 10.next -> NULL, saved next=20"}
        {stepIndex === 1 && "Flipped 20.next -> 10, advancing curr to 30"}
        {stepIndex === 2 && "New Head = 30:  30 -> 20 -> 10 -> NULL (O(1) space)"}
      </text>
    </g>
  );
}

function StackParensScene({ stepIndex }: { stepIndex: number }) {
  const inputChars = ["(", "{", "[", "]", "}", ")"];
  const stackItems =
    stepIndex === 0 ? ["(", "{", "["] : stepIndex === 1 ? ["("] : [];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        s = &quot;(&#123;[]&#125;)&quot;   LIFO Stack Validation
      </text>

      {/* Input Stream */}
      {inputChars.map((ch, idx) => {
        const active =
          (stepIndex === 0 && idx <= 2) ||
          (stepIndex === 1 && (idx === 3 || idx === 4)) ||
          (stepIndex === 2 && idx === 5);
        return (
          <g key={`${ch}-${idx}`}>
            <rect
              x={24 + idx * 46}
              y={70}
              width={40}
              height={44}
              rx={9}
              fill={active ? "rgba(245,158,11,0.16)" : "rgba(15,23,42,0.85)"}
              stroke={active ? "#F59E0B" : "#334155"}
              strokeWidth={1.5}
            />
            <text
              x={44 + idx * 46}
              y={98}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={17}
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
        d="M 350 48 L 350 208 L 504 208 L 504 48"
        fill="none"
        stroke="#3B82F6"
        strokeWidth={2}
      />
      <text
        x={427}
        y={228}
        textAnchor="middle"
        fill="#60A5FA"
        fontSize={11}
        fontFamily="monospace"
      >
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
              x={364}
              y={y}
              width={126}
              height={38}
              rx={8}
              fill={isTop ? "rgba(34,211,238,0.18)" : "rgba(59,130,246,0.16)"}
              stroke={isTop ? "#22D3EE" : "#3B82F6"}
              strokeWidth={1.5}
            />
            <text
              x={427}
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
        <text
          x={427}
          y={142}
          textAnchor="middle"
          fill="#34D399"
          fontSize={13}
          fontWeight={700}
          fontFamily="monospace"
        >
          EMPTY -&gt; VALID
        </text>
      )}

      <text
        x={24}
        y={166}
        fill={stepIndex === 2 ? "#34D399" : "#CBD5E1"}
        fontSize={12}
        fontFamily="monospace"
      >
        {stepIndex === 0 && "Push '(', '{', '[' onto stack (top = '[')"}
        {stepIndex === 1 && "Pop '[' for ']' and '{' for '}' in LIFO order"}
        {stepIndex === 2 && "Pop '(' for ')' -> stack.isEmpty() === true"}
      </text>
    </g>
  );
}

function QueueCircularScene({ stepIndex }: { stepIndex: number }) {
  const slots =
    stepIndex === 0
      ? ["10", "20", "30", ""]
      : stepIndex === 1
      ? ["", "20", "30", ""]
      : ["50", "20", "30", "40"];

  const frontIdx = stepIndex === 0 ? 0 : 1;
  const rearIdx = stepIndex === 0 ? 2 : stepIndex === 1 ? 2 : 0;

  return (
    <g>
      <text x={32} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Circular Queue (cap = 4, idx = (ptr + 1) % 4)
      </text>

      {slots.map((val, idx) => {
        const x = 44 + idx * 122;
        const occupied = val !== "";
        const isWrap = stepIndex === 2 && idx === 0;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={88}
              width={102}
              height={64}
              rx={12}
              fill={
                isWrap
                  ? "rgba(245,158,11,0.2)"
                  : occupied
                  ? "rgba(34,211,238,0.14)"
                  : "rgba(15,23,42,0.8)"
              }
              stroke={isWrap ? "#F59E0B" : occupied ? "#22D3EE" : "#334155"}
              strokeWidth={1.6}
            />
            <text
              x={x + 51}
              y={126}
              textAnchor="middle"
              fill={occupied ? "#F8FAFC" : "#475569"}
              fontSize={19}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val || "_"}
            </text>
            <text
              x={x + 51}
              y={170}
              textAnchor="middle"
              fill="#64748B"
              fontSize={11}
              fontFamily="monospace"
            >
              slot [{idx}]
            </text>
          </g>
        );
      })}

      {/* Front pointer */}
      <motion.g animate={{ x: 95 + frontIdx * 122 }} transition={TRANSITION}>
        <text
          x={0}
          y={74}
          textAnchor="middle"
          fill="#34D399"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          FRONT={frontIdx}
        </text>
      </motion.g>

      {/* Rear pointer */}
      <motion.g animate={{ x: 95 + rearIdx * 122 }} transition={TRANSITION}>
        <text
          x={0}
          y={196}
          textAnchor="middle"
          fill="#FBBF24"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          REAR={rearIdx}
        </text>
      </motion.g>

      <text x={32} y={230} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Enqueue 10, 20, 30 -> front=0, rear=2 in O(1)"}
        {stepIndex === 1 && "Dequeue 10 -> front advances to 1; slot 0 is free"}
        {stepIndex === 2 && "Enqueue 40 & 50 -> rear=(3 + 1) % 4 wraps to slot 0!"}
      </text>
    </g>
  );
}

function TreeBfsScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { val: "10", x: 280, y: 58, level: 0 },
    { val: "5", x: 170, y: 126, level: 1 },
    { val: "15", x: 390, y: 126, level: 1 },
    { val: "2", x: 112, y: 196, level: 2 },
    { val: "8", x: 228, y: 196, level: 2 },
    { val: "20", x: 448, y: 196, level: 2 },
  ];

  const edges = [
    [280, 58, 170, 126],
    [280, 58, 390, 126],
    [170, 126, 112, 196],
    [170, 126, 228, 196],
    [390, 126, 448, 196],
  ];

  return (
    <g>
      <text x={24} y={30} fill="#94A3B8" fontSize={12} fontFamily="monospace">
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
              r={21}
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
              fontSize={14}
              fontWeight={700}
              fontFamily="monospace"
            >
              {node.val}
            </text>
          </g>
        );
      })}

      <rect
        x={24}
        y={52}
        width={195}
        height={52}
        rx={10}
        fill="rgba(15,23,42,0.88)"
        stroke="#334155"
      />
      <text x={36} y={73} fill="#60A5FA" fontSize={11} fontFamily="monospace">
        Levels Output:
      </text>
      <text x={36} y={92} fill="#E2E8F0" fontSize={11} fontFamily="monospace">
        {stepIndex === 0 && "[[10]]"}
        {stepIndex === 1 && "[[10], [5, 15]]"}
        {stepIndex === 2 && "[[10],[5,15],[2,8,20]]"}
      </text>
    </g>
  );
}

function GraphBfsScene({ stepIndex }: { stepIndex: number }) {
  const nodes = [
    { id: "A", x: 96, y: 124, dist: 0 },
    { id: "B", x: 244, y: 66, dist: 1 },
    { id: "C", x: 244, y: 182, dist: 1 },
    { id: "D", x: 420, y: 66, dist: 2 },
    { id: "E", x: 420, y: 182, dist: 2 },
  ];

  const edges = [
    { x1: 96, y1: 124, x2: 244, y2: 66, shortest: false },
    { x1: 96, y1: 124, x2: 244, y2: 182, shortest: true },
    { x1: 244, y1: 66, x2: 420, y2: 66, shortest: false },
    { x1: 244, y1: 182, x2: 420, y2: 182, shortest: true },
    { x1: 244, y1: 66, x2: 420, y2: 182, shortest: false },
  ];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Shortest Unweighted Path: A -&gt; C -&gt; E (2 Hops)
      </text>

      {edges.map((e, idx) => (
        <motion.line
          key={idx}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          animate={{
            stroke:
              stepIndex === 2 && e.shortest ? "#34D399" : "#334155",
            strokeWidth: stepIndex === 2 && e.shortest ? 3 : 2,
          }}
          transition={TRANSITION}
        />
      ))}

      {nodes.map((n) => {
        const visited = n.dist <= stepIndex;
        const frontier = n.dist === stepIndex;
        const isTarget = stepIndex === 2 && n.id === "E";
        return (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={24}
              animate={{
                fill: isTarget
                  ? "rgba(52, 211, 153, 0.25)"
                  : frontier
                  ? "rgba(245, 158, 11, 0.24)"
                  : visited
                  ? "rgba(52, 211, 153, 0.16)"
                  : "rgba(15, 23, 42, 0.92)",
                stroke:
                  isTarget || (visited && !frontier)
                    ? "#34D399"
                    : frontier
                    ? "#F59E0B"
                    : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={2}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={16}
              fontWeight={700}
              fontFamily="monospace"
            >
              {n.id}
            </text>
          </g>
        );
      })}

      <text x={24} y={232} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Hop 0: Queue=[A], visited={A}"}
        {stepIndex === 1 && "Hop 1: Expand [B, C], enqueue neighbors [D, E]"}
        {stepIndex === 2 && "Hop 2: Reached E via shortest path A -> C -> E"}
      </text>
    </g>
  );
}

function BinarySearchScene({ stepIndex }: { stepIndex: number }) {
  const arr = [4, 11, 16, 23, 42];
  const low = stepIndex === 0 ? 0 : 3;
  const high = 4;
  const mid = stepIndex === 0 ? 2 : 3;

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        arr = [4, 11, 16, 23, 42]   target = 23   O(log n)
      </text>

      {arr.map((val, idx) => {
        const inRange = idx >= low && idx <= high;
        const isMid = idx === mid;
        const found = stepIndex === 2 && idx === 3;
        return (
          <g key={val}>
            <motion.rect
              x={38 + idx * 100}
              y={76}
              width={84}
              height={60}
              rx={12}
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
                opacity: inRange ? 1 : 0.35,
              }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={80 + idx * 100}
              y={112}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={19}
              fontWeight={700}
              fontFamily="monospace"
            >
              {val}
            </text>
            <text
              x={80 + idx * 100}
              y={152}
              textAnchor="middle"
              fill="#64748B"
              fontSize={11}
              fontFamily="monospace"
            >
              [{idx}]
            </text>
          </g>
        );
      })}

      {/* low / mid / high markers */}
      <motion.g animate={{ x: 80 + low * 100 }} transition={TRANSITION}>
        <text
          x={0}
          y={184}
          textAnchor="middle"
          fill="#60A5FA"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          low={low}
        </text>
      </motion.g>
      <motion.g animate={{ x: 80 + mid * 100 }} transition={TRANSITION}>
        <text
          x={0}
          y={62}
          textAnchor="middle"
          fill={stepIndex === 2 ? "#34D399" : "#FBBF24"}
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          mid={mid}
        </text>
      </motion.g>
      <motion.g animate={{ x: 80 + high * 100 }} transition={TRANSITION}>
        <text
          x={0}
          y={200}
          textAnchor="middle"
          fill="#22D3EE"
          fontSize={11}
          fontWeight={700}
          fontFamily="monospace"
        >
          high={high}
        </text>
      </motion.g>

      <text x={24} y={230} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "arr[mid=2] = 16 < 23 -> discard left half"}
        {stepIndex === 1 && "low = mid + 1 = 3 -> mid moves to index 3"}
        {stepIndex === 2 && "arr[3] == 23 found at 0x10C in 2 comparisons!"}
      </text>
    </g>
  );
}

function BubbleSortScene({ stepIndex }: { stepIndex: number }) {
  const bars =
    stepIndex === 0
      ? [12, 34, 28, 9]
      : stepIndex === 1
      ? [12, 28, 9, 34]
      : [9, 12, 28, 34];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Bubble Sort   [34, 12, 28, 9] -&gt; [9, 12, 28, 34]
      </text>

      {bars.map((val, idx) => {
        const height = Math.round(val * 3.4);
        const y = 186 - height;
        const isSorted = (stepIndex === 1 && idx === 3) || stepIndex === 2;
        const isSwapped = stepIndex === 0 && (idx === 0 || idx === 1);
        return (
          <g key={`${idx}-${val}`}>
            <motion.rect
              x={84 + idx * 106}
              width={74}
              rx={10}
              animate={{
                y,
                height,
                fill: isSorted
                  ? "rgba(52, 211, 153, 0.22)"
                  : isSwapped
                  ? "rgba(245, 158, 11, 0.24)"
                  : "rgba(59, 130, 246, 0.2)",
                stroke: isSorted
                  ? "#34D399"
                  : isSwapped
                  ? "#F59E0B"
                  : "#3B82F6",
              }}
              transition={TRANSITION}
              strokeWidth={1.75}
            />
            <text
              x={121 + idx * 106}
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
        {stepIndex === 0 && "Swapped (34, 12) -> [12, 34, 28, 9]"}
        {stepIndex === 1 && "34 bubbles to final sorted slot -> [12, 28, 9, 34]"}
        {stepIndex === 2 && "All passes complete -> [9, 12, 28, 34] sorted!"}
      </text>
    </g>
  );
}

function RecursionStackScene({ stepIndex }: { stepIndex: number }) {
  const frames =
    stepIndex === 0
      ? ["factorial(3) @ 0x7FF0", "factorial(2) @ 0x7FE0"]
      : stepIndex === 1
      ? [
          "factorial(3) @ 0x7FF0",
          "factorial(2) @ 0x7FE0",
          "factorial(1) -> 1 @ 0x7FD0",
        ]
      : ["factorial(3) -> 3 x 2 x 1 = 6"];

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        Call Stack Frames   factorial(3)
      </text>

      {frames.map((label, idx) => {
        const y = 152 - idx * 48;
        const isTop = idx === frames.length - 1;
        const isBase = stepIndex === 1 && isTop;
        return (
          <motion.g
            key={label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={TRANSITION}
          >
            <rect
              x={36}
              y={y}
              width={284}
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
            <text
              x={178}
              y={y + 24}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize={13}
              fontWeight={700}
              fontFamily="monospace"
            >
              {label}
            </text>
          </motion.g>
        );
      })}

      <rect
        x={344}
        y={68}
        width={192}
        height={124}
        rx={12}
        fill="rgba(15,23,42,0.88)"
        stroke="#334155"
      />
      <text x={360} y={94} fill="#60A5FA" fontSize={12} fontFamily="monospace">
        Stack State
      </text>
      <text x={360} y={122} fill="#E2E8F0" fontSize={12} fontFamily="monospace">
        {stepIndex === 0 && "Push frames downward"}
        {stepIndex === 1 && "Base case n <= 1 -> 1"}
        {stepIndex === 2 && "Unwind: 3 x 2 x 1 = 6"}
      </text>
      <text x={360} y={148} fill="#94A3B8" fontSize={11} fontFamily="monospace">
        Stack Space: O(n)
      </text>
    </g>
  );
}

function DpStairsScene({ stepIndex }: { stepIndex: number }) {
  const dp = [1, 1, 2, 3, 5, 8];
  const unlocked = stepIndex === 0 ? 1 : stepIndex === 1 ? 4 : 5;

  return (
    <g>
      <text x={24} y={32} fill="#94A3B8" fontSize={12} fontFamily="monospace">
        1D DP Table   dp[i] = dp[i-1] + dp[i-2]   (n = 5)
      </text>

      {dp.map((val, idx) => {
        const x = 32 + idx * 84;
        const active = idx === unlocked;
        const ready = idx <= unlocked;
        return (
          <g key={idx}>
            <motion.rect
              x={x}
              y={78}
              width={72}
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
            <text
              x={x + 36}
              y={116}
              textAnchor="middle"
              fill={ready ? "#F8FAFC" : "#475569"}
              fontSize={20}
              fontWeight={700}
              fontFamily="monospace"
            >
              {ready ? val : "?"}
            </text>
            <text
              x={x + 36}
              y={160}
              textAnchor="middle"
              fill="#64748B"
              fontSize={11}
              fontFamily="monospace"
            >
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
              ? "M 236 74 Q 320 42 404 74"
              : "M 320 74 Q 404 42 488 74"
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

      <text
        x={24}
        y={208}
        fill={stepIndex === 2 ? "#34D399" : "#CBD5E1"}
        fontSize={12}
        fontFamily="monospace"
      >
        {stepIndex === 0 && "Base cases initialized: dp[0]=1, dp[1]=1"}
        {stepIndex === 1 && "dp[2]=2, dp[3]=3, dp[4] = dp[3] + dp[2] = 5"}
        {stepIndex === 2 && "dp[5] = dp[4] + dp[3] = 5 + 3 = 8 distinct ways!"}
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

        {scene === "array-two-sum" && (
          <ArrayTwoSumScene stepIndex={stepIndex} />
        )}
        {scene === "linked-list-reverse" && (
          <LinkedListReverseScene stepIndex={stepIndex} />
        )}
        {scene === "stack-parens" && <StackParensScene stepIndex={stepIndex} />}
        {scene === "queue-circular" && (
          <QueueCircularScene stepIndex={stepIndex} />
        )}
        {scene === "tree-bfs" && <TreeBfsScene stepIndex={stepIndex} />}
        {scene === "graph-bfs" && <GraphBfsScene stepIndex={stepIndex} />}
        {scene === "binary-search" && (
          <BinarySearchScene stepIndex={stepIndex} />
        )}
        {scene === "bubble-sort" && <BubbleSortScene stepIndex={stepIndex} />}
        {scene === "recursion-stack" && (
          <RecursionStackScene stepIndex={stepIndex} />
        )}
        {scene === "dp-stairs" && <DpStairsScene stepIndex={stepIndex} />}
      </svg>
    </div>
  );
}
