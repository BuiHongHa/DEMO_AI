async function fetchSimulationData(startNode, endNode, popSize, currentGraphData) {
    try {
        const response = await fetch('/api/run-simulation/', {
            method: 'POST', // Chuyển sang POST để gửi data lớn
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                start: parseInt(startNode),
                end: parseInt(endNode),
                pop: parseInt(popSize),
                graph: currentGraphData // Đóng gói bản đồ vừa vẽ gửi lên luôn
            })
        });
        const result = await response.json();
        
        if (result.status === "success") {
            return result.data; 
        } else {
            console.error("Lỗi từ server:", result.message);
            return null;
        }
    } catch (error) {
        console.error("Lỗi khi kết nối đến API:", error);
        return null;
    }
}