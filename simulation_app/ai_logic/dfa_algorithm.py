import random
from .graph_models import Graph

class Firefly:
    def __init__(self, path, distance):
        self.path = path
        self.distance = distance
        self.intensity = 1 / (1 + distance) # Quãng đường càng ngắn, độ sáng càng cao

class DiscreteFireflyAlgorithm:
    # Tìm dòng def __init__(...) và sửa thành:
    def __init__(self, start_node=0, end_node=4, pop_size=10, max_gen=20, custom_graph=None):
        self.graph = Graph(custom_data=custom_graph) # Truyền custom_graph vào
        self.start_node = start_node
        self.end_node = end_node
        self.pop_size = pop_size
        self.max_gen = max_gen
        self.fireflies = []
        self.history = []

    def generate_random_path(self):
        """Sử dụng DFS ngẫu nhiên để tìm một đường đi từ Start đến End"""
        path = [self.start_node]
        current = self.start_node
        visited = {self.start_node}

        while current != self.end_node:
            neighbors = [n for n in self.graph.get_neighbors(current) if n not in visited]
            if not neighbors: # Bị cụt đường, thử lại từ đầu
                return self.generate_random_path()
            
            current = random.choice(neighbors)
            path.append(current)
            visited.add(current)
        return path

    def run_simulation(self):
        # 1. Khởi tạo quần thể đom đóm
        for _ in range(self.pop_size):
            p = self.generate_random_path()
            dist = self.graph.get_path_distance(p)
            self.fireflies.append(Firefly(p, dist))

        # 2. Vòng lặp tiến hóa qua từng thế hệ
        for gen in range(self.max_gen):
            # Lưu lại dữ liệu thế hệ hiện tại để gửi về Frontend
            current_gen_data = {
                "generation": gen,
                "fireflies": [
                    {
                        "path": f.path, 
                        "intensity": round(f.intensity, 5),
                        "distance": round(f.distance, 2)
                    } for f in self.fireflies
                ]
            }
            self.history.append(current_gen_data)

            # --- Logic di chuyển của Đom đóm (Sẽ tối ưu ở bước tiếp theo) ---
            # Tạm thời: Mỗi thế hệ, đom đóm sẽ "đột biến" thử một đường đi mới 
            # để tìm kiếm không gian tốt hơn.
            for i in range(len(self.fireflies)):
                new_path = self.generate_random_path()
                new_dist = self.graph.get_path_distance(new_path)
                if new_dist < self.fireflies[i].distance:
                    self.fireflies[i] = Firefly(new_path, new_dist)

        return self.history