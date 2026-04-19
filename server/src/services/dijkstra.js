class PriorityQueue {
  constructor() {
    this.values = [];
  }
  enqueue(val, priority) {
    this.values.push({ val, priority });
    this.sort();
  }
  dequeue() {
    return this.values.shift();
  }
  sort() {
    this.values.sort((a, b) => a.priority - b.priority);
  }
}

async function computeDijkstra(startNode, finishNode, edges) {
  const nodes = new PriorityQueue();
  const distances = {};
  const previous = {};
  const adjacencyList = {};

  edges.forEach(edge => {
    if (!adjacencyList[edge.from]) adjacencyList[edge.from] = [];
    if (!adjacencyList[edge.to]) adjacencyList[edge.to] = [];
    adjacencyList[edge.from].push({ node: edge.to, weight: edge.distance });
    adjacencyList[edge.to].push({ node: edge.from, weight: edge.distance });
  });

  for (let vertex in adjacencyList) {
    if (vertex === startNode) {
      distances[vertex] = 0;
      nodes.enqueue(vertex, 0);
    } else {
      distances[vertex] = Infinity;
      nodes.enqueue(vertex, Infinity);
    }
    previous[vertex] = null;
  }

  let path = [];
  let smallest;

  while (nodes.values.length) {
    smallest = nodes.dequeue().val;
    if (smallest === finishNode) {
      let current = smallest;
      while (previous[current]) {
        path.push(current);
        current = previous[current];
      }
      break;
    }
    if (smallest || distances[smallest] !== Infinity) {
      for (let neighborIndex in adjacencyList[smallest]) {
        let nextNode = adjacencyList[smallest][neighborIndex];
        let candidate = distances[smallest] + nextNode.weight;
        if (candidate < distances[nextNode.node]) {
          distances[nextNode.node] = candidate;
          previous[nextNode.node] = smallest;
          nodes.enqueue(nextNode.node, candidate);
        }
      }
    }
  }
  return { path: path.concat(startNode).reverse(), distance: distances[finishNode] };
}

module.exports = { computeDijkstra };
