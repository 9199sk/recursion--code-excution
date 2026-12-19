import {
  getPresetById,
  buildPresetCodeLines,
  getPresetPopLine,
  getPresetPrintSyntax,
} from './presets.js';
import { generateCustomExecutionTrace } from './customCodeInterpreter.js';

/**
 * Computes clean non-overlapping coordinates for an arbitrary rooted tree
 * (supports 0, 1, 2, or N children per node).
 */
export function layoutTree(nodes, rootId, edges) {
  let maxDepth = 0;
  Object.values(nodes).forEach((node) => {
    maxDepth = Math.max(maxDepth, node.depth);
  });

  let leafIndex = 0;
  function assignPositions(nodeId) {
    const node = nodes[nodeId];
    const children =
      node.childrenIds && node.childrenIds.length > 0
        ? node.childrenIds
        : [node.leftId, node.rightId].filter(Boolean);

    if (children.length === 0) {
      node.slot = leafIndex;
      leafIndex += 1;
      return node.slot;
    }

    const childSlots = children.map((cid) => assignPositions(cid));
    node.slot = (childSlots[0] + childSlots[childSlots.length - 1]) / 2;
    return node.slot;
  }

  assignPositions(rootId);

  const nodeList = Object.values(nodes);
  const maxLabelLen = nodeList.reduce(
    (max, node) => Math.max(max, (node.label || `fun(${node.n})`).length),
    6
  );
  const pillWidth = Math.min(96, Math.max(50, maxLabelLen * 7.4 + 14));
  const leafSpacing = Math.max(68, pillWidth + 18);

  const totalLeaves = Math.max(1, leafIndex);
  const svgWidth = Math.max(760, totalLeaves * leafSpacing + 80);
  const topPadding = 54;
  const levelHeight = maxDepth <= 2 ? 105 : maxDepth === 3 ? 90 : 78;
  const svgHeight = topPadding + maxDepth * levelHeight + 64;
  const usableWidth = svgWidth - 80;

  nodeList.forEach((node) => {
    node.x =
      totalLeaves === 1
        ? svgWidth / 2
        : 40 + ((node.slot + 0.5) / totalLeaves) * usableWidth;
    node.y = topPadding + node.depth * levelHeight;
  });

  return {
    rootId,
    nodes,
    edges,
    maxDepth,
    pillWidth,
    svgWidth,
    svgHeight,
    nodeList,
  };
}

/**
 * Builds the full static binary recursion tree for built-in presets.
 */
function buildRecursionTree(initialN, preset) {
  const nodes = {};
  const edges = [];
  const call1Op = preset.operations.find((op) => op.type === 'call1');
  const call2Op = preset.operations.find((op) => op.type === 'call2');

  function createNode(id, n, depth, parentId, branch) {
    const isBaseCase = n <= 1;

    const node = {
      id,
      fnName: 'fun',
      n,
      label: `fun(${n})`,
      depth,
      parentId,
      branch,
      isBaseCase,
      leftId: null,
      rightId: null,
      childrenIds: [],
      x: 0,
      y: 0,
    };

    nodes[id] = node;

    if (parentId !== null) {
      nodes[parentId].childrenIds.push(id);
      edges.push({
        id: `${parentId}->${id}`,
        from: parentId,
        to: id,
        branch,
      });
    }

    if (!isBaseCase) {
      const leftId = `${id}L`;
      const rightId = `${id}R`;
      node.leftId = leftId;
      node.rightId = rightId;

      createNode(leftId, n + call1Op.argDelta, depth + 1, id, 'left');
      createNode(rightId, n + call2Op.argDelta, depth + 1, id, 'right');
    }

    return node;
  }

  const root = createNode('0', initialN, 0, null, 'root');
  return layoutTree(nodes, root.id, edges);
}

function buildPopExplanation(node, preset) {
  if (node.isBaseCase) {
    return `fun(${node.n}) returned from the base case and popped off the stack.`;
  }

  if (preset.id === 'post-order' || preset.id === 'fibonacci-shape') {
    return `fun(${node.n}) finished both recursive calls, printed ${node.n}, and popped off the stack.`;
  }
  if (preset.id === 'pre-order') {
    return `fun(${node.n}) finished printing ${node.n} and both recursive calls, then popped off the stack.`;
  }
  return `fun(${node.n}) finished its 2nd recursive call and popped off the stack.`;
}

/**
 * Pre-computes a complete, deterministic array of execution steps for a given n, preset, and language.
 */
export function generateExecutionTrace(n, presetId, language = 'java') {
  const preset = getPresetById(presetId);
  const codeLines = buildPresetCodeLines(preset, language);
  const popLine = getPresetPopLine(preset, language);
  const clampedN = Math.max(preset.minN, Math.min(preset.maxN, n));
  const tree = buildRecursionTree(clampedN, preset);

  const steps = [];
  const currentStack = [];
  const currentTreeState = {};
  Object.keys(tree.nodes).forEach((id) => {
    currentTreeState[id] = 'unvisited';
  });
  const currentConsole = [];
  const currentConsoleMeta = [];

  function snapshot(action, activeLine, explanation, activeNodeId = null) {
    steps.push({
      stepIndex: steps.length,
      action,
      activeLine,
      activeNodeId,
      stack: currentStack.map((frame) => ({ ...frame })),
      treeState: { ...currentTreeState },
      consoleOutput: [...currentConsole],
      consoleMeta: currentConsoleMeta.map((item) => ({ ...item })),
      explanation,
    });
  }

  function updateTopFrameLabel(label) {
    if (currentStack.length > 0) {
      currentStack[currentStack.length - 1] = {
        ...currentStack[currentStack.length - 1],
        statusLabel: label,
      };
    }
  }

  function executeNode(nodeId, callOrdinalLabel = null) {
    const node = tree.nodes[nodeId];

    currentTreeState[nodeId] = 'active';
    currentStack.push({
      id: node.id,
      fnName: 'fun',
      n: node.n,
      label: `fun(${node.n})`,
      branch: node.branch,
      statusLabel: `Entered fun(${node.n})`,
    });

    const pushExplanation =
      node.parentId === null
        ? `Initial call fun(${node.n}) is pushed onto the call stack.`
        : `fun(${node.n}) (${callOrdinalLabel}) is pushed onto the call stack.`;

    snapshot('push', 1, pushExplanation, nodeId);

    if (node.isBaseCase) {
      currentTreeState[nodeId] = 'base_case';
      updateTopFrameLabel(`Base case (n <= 1) — returning`);
      snapshot(
        'base_case',
        preset.baseCaseLine,
        `n is ${node.n} (<= 1), hitting the base case and returning immediately.`,
        nodeId
      );

      currentStack.pop();
      const isRootDone = currentStack.length === 0;
      snapshot(
        'pop',
        preset.baseCaseLine,
        `${buildPopExplanation(node, preset)}${isRootDone ? ' Execution complete!' : ''}`,
        null
      );
      return;
    }

    for (const op of preset.operations) {
      if (op.type === 'call1') {
        const child = tree.nodes[node.leftId];
        currentTreeState[nodeId] = 'active';
        updateTopFrameLabel(`Calling 1st fun(${child.n})`);
        snapshot(
          'call1',
          op.line,
          `fun(${node.n}) executes its 1st recursive call: fun(${child.n}).`,
          nodeId
        );

        currentTreeState[nodeId] = 'waiting';
        updateTopFrameLabel(`Waiting on 1st fun(${child.n})`);
        executeNode(child.id, '1st call');
      } else if (op.type === 'call2') {
        const child = tree.nodes[node.rightId];
        currentTreeState[nodeId] = 'active';
        updateTopFrameLabel(`Calling 2nd fun(${child.n})`);
        snapshot(
          'call2',
          op.line,
          `fun(${node.n}) resumes and executes its 2nd recursive call: fun(${child.n}).`,
          nodeId
        );

        currentTreeState[nodeId] = 'waiting';
        updateTopFrameLabel(`Waiting on 2nd fun(${child.n})`);
        executeNode(child.id, '2nd call');
      } else if (op.type === 'print') {
        currentTreeState[nodeId] = 'active';
        updateTopFrameLabel(`Printing ${node.n}`);
        currentConsole.push(node.n);
        currentConsoleMeta.push({
          value: node.n,
          nodeId: node.id,
          stepIndex: steps.length,
        });
        snapshot(
          'print',
          op.line,
          `fun(${node.n}) runs ${getPresetPrintSyntax(language, node.n)}, printing ${node.n} to the console.`,
          nodeId
        );
      }
    }

    currentStack.pop();
    currentTreeState[nodeId] = 'completed';
    const isRootDone = currentStack.length === 0;
    snapshot(
      'pop',
      popLine,
      `${buildPopExplanation(node, preset)}${isRootDone ? ' Execution complete!' : ''}`,
      null
    );
  }

  executeNode(tree.rootId);

  return {
    preset: {
      ...preset,
      codeLines,
    },
    language,
    isCustom: false,
    n: clampedN,
    tree,
    steps,
  };
}

export function generateCustomTrace(sourceCode, argsInput, language = 'auto') {
  return generateCustomExecutionTrace(sourceCode, argsInput, layoutTree, language);
}
