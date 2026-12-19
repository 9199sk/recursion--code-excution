import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { GitFork, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

const NODE_STYLES = {
  unvisited: {
    fill: '#0f172a',
    stroke: '#334155',
    text: '#64748b',
    dot: 'bg-slate-500',
    label: 'Unvisited',
  },
  active: {
    fill: '#312e81',
    stroke: '#818cf8',
    text: '#ffffff',
    dot: 'bg-indigo-400',
    label: 'Active',
  },
  waiting: {
    fill: '#451a03',
    stroke: '#f59e0b',
    text: '#fde68a',
    dot: 'bg-amber-400',
    label: 'Waiting',
  },
  base_case: {
    fill: '#4c0519',
    stroke: '#fb7185',
    text: '#ffe4e6',
    dot: 'bg-rose-400',
    label: 'Base Case',
  },
  completed: {
    fill: '#064e3b',
    stroke: '#10b981',
    text: '#d1fae5',
    dot: 'bg-emerald-400',
    label: 'Completed',
  },
};

function getEdgeStyle(childStatus) {
  switch (childStatus) {
    case 'active':
      return { stroke: '#818cf8', strokeWidth: 2.6, dash: 'none', opacity: 1 };
    case 'waiting':
      return { stroke: '#f59e0b', strokeWidth: 2.2, dash: 'none', opacity: 0.9 };
    case 'base_case':
      return { stroke: '#fb7185', strokeWidth: 2, dash: 'none', opacity: 0.85 };
    case 'completed':
      return { stroke: '#10b981', strokeWidth: 2, dash: 'none', opacity: 0.85 };
    default:
      return { stroke: '#334155', strokeWidth: 1.5, dash: '5 4', opacity: 0.65 };
  }
}

function getBranchTag(branch) {
  if (branch === 'left') return 'L';
  if (branch === 'right') return 'R';
  if (typeof branch === 'string' && branch.startsWith('child-')) {
    return `#${branch.slice(6)}`;
  }
  return '';
}

export default function RecursionTreePanel({ tree, treeState, activeNodeId }) {
  const [zoom, setZoom] = useState(1);
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const selectedNode = useMemo(() => {
    const id = selectedNodeId && tree.nodes[selectedNodeId] ? selectedNodeId : activeNodeId;
    return id ? tree.nodes[id] : null;
  }, [selectedNodeId, activeNodeId, tree.nodes]);

  const nodeWidth = tree.pillWidth || 50;
  const nodeHeight = 30;

  return (
    <section className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-sm overflow-hidden shadow-lg shadow-black/20 h-full min-h-[420px]">
      {/* Header + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800/80 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-500/15 text-sky-400">
            <GitFork className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100 tracking-tight">
              Recursion Tree
            </h2>
          </div>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium">
          {Object.entries(NODE_STYLES).map(([key, style]) => (
            <div
              key={key}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300"
            >
              <span className={`w-2 h-2 rounded-full ${style.dot}`} />
              <span>{style.label}</span>
            </div>
          ))}
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-lg border border-slate-700/70">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
            title="Zoom out"
            className="p-1 rounded hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-slate-300 w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
            title="Zoom in"
            className="p-1 rounded hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setSelectedNodeId(null);
            }}
            title="Reset zoom & selection"
            className="p-1 rounded hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tree Canvas */}
      <div className="relative flex-1 overflow-auto bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] bg-slate-950/60 flex items-center justify-center p-2">
        <div
          style={{
            width: `${zoom * 100}%`,
            minWidth: zoom > 1 ? `${tree.svgWidth * zoom * 0.75}px` : '100%',
          }}
          className="transition-[width] duration-200 flex items-center justify-center"
        >
          <svg
            viewBox={`0 0 ${tree.svgWidth} ${tree.svgHeight}`}
            className="w-full h-auto max-h-[540px] select-none overflow-visible"
            role="img"
            aria-label="Recursion call tree"
          >
            <defs>
              <filter id="activeGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#818cf8" floodOpacity="0.65" />
              </filter>
              <filter id="baseGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#fb7185" floodOpacity="0.5" />
              </filter>
            </defs>

            {/* Edges */}
            <g>
              {tree.edges.map((edge) => {
                const parent = tree.nodes[edge.from];
                const child = tree.nodes[edge.to];
                const childStatus = treeState[child.id] || 'unvisited';
                const edgeStyle = getEdgeStyle(childStatus);

                const x1 = parent.x;
                const y1 = parent.y + nodeHeight / 2;
                const x2 = child.x;
                const y2 = child.y - nodeHeight / 2;
                const midY = (y1 + y2) / 2;

                const d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;

                return (
                  <g key={edge.id}>
                    <motion.path
                      d={d}
                      fill="none"
                      initial={false}
                      animate={{
                        stroke: edgeStyle.stroke,
                        strokeWidth: edgeStyle.strokeWidth,
                        opacity: edgeStyle.opacity,
                      }}
                      transition={{ duration: 0.22 }}
                      strokeDasharray={edgeStyle.dash}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>

            {/* Nodes */}
            <g>
              {tree.nodeList.map((node) => {
                const status = treeState[node.id] || 'unvisited';
                const style = NODE_STYLES[status] || NODE_STYLES.unvisited;
                const isActive = status === 'active';
                const isBaseActive = status === 'base_case' && activeNodeId === node.id;
                const isSelected = selectedNodeId === node.id;
                const isFinished = status === 'completed' || status === 'base_case';
                const nodeLabel = node.label || `fun(${node.n})`;
                const branchTag = getBranchTag(node.branch);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() =>
                      setSelectedNodeId((prev) => (prev === node.id ? null : node.id))
                    }
                    className="cursor-pointer group"
                  >
                    {/* Pulse ring on active node */}
                    {(isActive || isBaseActive) && (
                      <motion.rect
                        x={-nodeWidth / 2 - 5}
                        y={-nodeHeight / 2 - 5}
                        width={nodeWidth + 10}
                        height={nodeHeight + 10}
                        rx={19}
                        fill="none"
                        stroke={isBaseActive ? '#fb7185' : '#818cf8'}
                        strokeWidth={2}
                        initial={{ opacity: 0.85, scale: 0.94 }}
                        animate={{ opacity: [0.85, 0.2, 0.85], scale: [0.97, 1.06, 0.97] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}

                    {/* Node Pill */}
                    <motion.rect
                      x={-nodeWidth / 2}
                      y={-nodeHeight / 2}
                      width={nodeWidth}
                      height={nodeHeight}
                      rx={15}
                      initial={false}
                      animate={{
                        fill: style.fill,
                        stroke: isSelected ? '#e2e8f0' : style.stroke,
                        strokeWidth: isSelected || isActive ? 2.5 : 1.75,
                        scale: isActive ? 1.08 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                      filter={
                        isActive
                          ? 'url(#activeGlow)'
                          : isBaseActive
                          ? 'url(#baseGlow)'
                          : undefined
                      }
                    />

                    <text
                      x={0}
                      y={1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={style.text}
                      className="font-mono text-[11px] font-semibold pointer-events-none"
                    >
                      {nodeLabel}
                    </text>

                    {/* Branch badge */}
                    {branchTag && (
                      <text
                        x={0}
                        y={-nodeHeight / 2 - 6}
                        textAnchor="middle"
                        fill="#64748b"
                        className="font-mono text-[9px] font-semibold uppercase pointer-events-none"
                      >
                        {branchTag}
                      </text>
                    )}

                    {/* Return value badge for value-returning functions */}
                    {isFinished && node.returnValue !== undefined && (() => {
                      const retText = `→ ${String(node.returnValue)}`;
                      const badgeW = Math.max(28, retText.length * 6.5 + 10);
                      return (
                        <g transform={`translate(0, ${nodeHeight / 2 + 11})`}>
                          <rect
                            x={-badgeW / 2}
                            y={-7.5}
                            width={badgeW}
                            height={15}
                            rx={7.5}
                            fill="#020617"
                            stroke={status === 'base_case' ? '#be123c' : '#059669'}
                            strokeWidth={1}
                          />
                          <text
                            x={0}
                            y={0.5}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={status === 'base_case' ? '#fda4af' : '#6ee7b7'}
                            className="font-mono text-[9.5px] font-bold pointer-events-none"
                          >
                            {retText}
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Floating node inspector pill */}
        {selectedNode && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto pointer-events-none flex justify-start">
            <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-slate-700/80 shadow-lg text-xs">
              <span className="font-mono font-bold text-indigo-300">
                {selectedNode.label || `fun(${selectedNode.n})`}
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">Depth {selectedNode.depth}</span>
              <span className="text-slate-500">·</span>
              <span className="font-medium text-slate-200">
                {NODE_STYLES[treeState[selectedNode.id] || 'unvisited']?.label}
              </span>
              {selectedNode.returnValue !== undefined && (
                <>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-emerald-300">
                    returns {String(selectedNode.returnValue)}
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
