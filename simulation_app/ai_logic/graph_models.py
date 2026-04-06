import math

class Graph:
    def __init__(self, custom_data=None):
        # Nếu có bản đồ do người dùng vẽ gửi lên thì dùng cái đó
        if custom_data and 'nodes' in custom_data and 'edges' in custom_data:
            self.nodes = {n['id']: {'x': n['x'], 'y': n['y']} for n in custom_data['nodes']}
            self.edges = [(e[0], e[1]) for e in custom_data['edges']]
        else:
            # Fallback dự phòng bản đồ mặc định
            self.nodes = {
                0: {'x': 50, 'y': 250}, 1: {'x': 250, 'y': 100},
                2: {'x': 450, 'y': 100}, 3: {'x': 350, 'y': 300},
                4: {'x': 650, 'y': 200}, 5: {'x': 550, 'y': 400}
            }
            self.edges = [(0, 1), (0, 3), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
            
        self.adj_list = self._build_adjacency_list()

    def _build_adjacency_list(self):
        adj = {node_id: [] for node_id in self.nodes}
        for u, v in self.edges:
            adj[u].append(v)
            adj[v].append(u)
        return adj

    def get_neighbors(self, node_id):
        return self.adj_list.get(node_id, [])

    def calculate_distance(self, n1_id, n2_id):
        n1, n2 = self.nodes[n1_id], self.nodes[n2_id]
        return math.sqrt((n1['x'] - n2['x'])**2 + (n1['y'] - n2['y'])**2)

    def get_path_distance(self, path):
        total = 0
        for i in range(len(path) - 1):
            total += self.calculate_distance(path[i], path[i+1])
        return total