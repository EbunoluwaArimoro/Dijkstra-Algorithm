// ==========================================
// DIJKSTRA'S ALGORITHM IMPLEMENTATION
// ==========================================

function dijkstra(graph, start) {
    // 1. INITIALIZATION
    // We need to track the shortest distance to every node.
    let distances = {};
    
    // We need to keep track of which nodes we have already "visited" (processed).
    let visited = new Set();
    
    // Get all the nodes (keys) from the graph
    let nodes = Object.keys(graph);

    // Initially, set all distances to Infinity, except the start node (0).
    for (let node of nodes) {
        distances[node] = Infinity;
    }
    distances[start] = 0;

    // 2. THE MAIN LOOP
    // We loop until we have visited every node
    while (visited.size < nodes.length) {
        
        // Step A: Find the unvisited node with the smallest distance
        let currentNode = getLowestDistanceNode(distances, visited);

        // If we can't find a reachable node, we are done/stuck
        if (currentNode === null) break;

        // Step B: Look at all neighbors of the current node
        let neighbors = graph[currentNode]; // e.g., { 'B': 4, 'C': 2 }
        
        for (let neighbor in neighbors) {
            let weight = neighbors[neighbor];
            
            // Calculate new distance: (Distance to Current) + (Distance to Neighbor)
            let newDistance = distances[currentNode] + weight;
            
            // Step C: If this new path is shorter than the old known path, update it!
            if (newDistance < distances[neighbor]) {
                distances[neighbor] = newDistance;
            }
        }

        // Step D: Mark the current node as visited so we don't check it again
        visited.add(currentNode);
    }

    // 3. RETURN RESULT
    return distances;
}

// HELPER FUNCTION: Finds the unvisited node with the smallest known distance
function getLowestDistanceNode(distances, visited) {
    let lowestDistance = Infinity;
    let lowestNode = null;

    for (let node in distances) {
        let distance = distances[node];
        // If we haven't visited this node AND it's the closest one we've seen so far...
        if (!visited.has(node) && distance < lowestDistance) {
            lowestDistance = distance;
            lowestNode = node;
        }
    }
    return lowestNode;
}

// ==========================================
// TESTING THE CODE
// ==========================================

// Define the graph from the instructions
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

console.log("--- Dijkstra's Shortest Path ---");
console.log("Graph:", graph);
console.log("\nCalculating shortest paths from 'A'...");

const result = dijkstra(graph, 'A');

console.log("\nFinal Distances:");
console.log(result);

// Expected Output:
// {
//    'A': 0,
//    'B': 4,
//    'C': 2,
//    'D': 5
// }