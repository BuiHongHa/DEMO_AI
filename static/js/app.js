document.addEventListener('DOMContentLoaded', () => {
    drawMap();

    const btnStart = document.getElementById('btnStart');
    const btnReset = document.getElementById('btnReset');
    const popSizeInput = document.getElementById('popSize');
    const valPopDisplay = document.getElementById('valPop');
    // Xử lý nút chọn chế độ vẽ
    const radioModes = document.querySelectorAll('input[name="mode"]');
    radioModes.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentMode = e.target.value;
            firstNodeForEdge = null; // Hủy chọn điểm đang dang dở
            drawMap();
        });
    });

    // Nút Xóa sạch bản đồ
    document.getElementById('btnClearMap').addEventListener('click', () => {
        if(confirm("Bạn có chắc chắn muốn xóa toàn bộ bản đồ không?")) {
            graphData = { nodes: [], edges: [] };
            firstNodeForEdge = null;
            updateSelectDropdowns();
            drawMap();
        }
    });

    // 1. Lắng nghe thanh trượt (Cập nhật số đom đóm hiển thị)
    popSizeInput.addEventListener('input', (e) => {
        valPopDisplay.innerText = e.target.value;
    });

    // 2. Lắng nghe nút Khởi tạo lại
    btnReset.addEventListener('click', () => {
        // Dừng vòng lặp hoạt ảnh nếu đang chạy
        if (typeof simulationInterval !== 'undefined') {
            clearInterval(simulationInterval); 
        }
        drawMap(); // Xóa bảng và vẽ lại bản đồ gốc
        console.log("Đã reset bản đồ!");
    });

    // 3. Lắng nghe nút Bắt đầu
    btnStart.addEventListener('click', async () => {
        // Lấy giá trị người dùng chọn
        const startNode = document.getElementById('startNode').value;
        const endNode = document.getElementById('endNode').value;
        const numFireflies = popSizeInput.value;

        // Kiểm tra xem Điểm xuất phát và Điểm đích có trùng nhau không
        if (startNode === endNode) {
            alert("Vui lòng chọn Điểm xuất phát và Điểm đích khác nhau!");
            return; // Ngừng chạy tiếp
        }

        btnStart.innerText = "Đang tính toán...";
        btnStart.disabled = true;

        try {
            console.log(`Chạy từ ${startNode} đến ${endNode} với ${numFireflies} đom đóm...`);

            // Sửa lại dòng này để truyền thêm graphData (bản đồ hiện tại)
            const data = await fetchSimulationData(startNode, endNode, numFireflies, graphData);
            
            if (data) {
                animateGenerations(data);
            } else {
                alert("API bị lỗi, không lấy được dữ liệu!");
            }
        } catch (error) {
            console.error("Lỗi:", error);
        } finally {
            btnStart.innerText = "Bắt đầu mô phỏng";
            btnStart.disabled = false;
        }
    });
});