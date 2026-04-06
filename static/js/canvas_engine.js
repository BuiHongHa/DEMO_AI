const canvas = document.getElementById('simulationCanvas');
const ctx = canvas.getContext('2d');

let graphData = { nodes: [], edges: [] };
let currentMode = 'view';
let firstNodeForEdge = null;
let simulationInterval; // Biến lưu vòng lặp hoạt ảnh

function drawMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 

    // Vẽ các đoạn đường
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 2;
    graphData.edges.forEach(edge => {
        const nodeA = graphData.nodes.find(n => n.id === edge[0]);
        const nodeB = graphData.nodes.find(n => n.id === edge[1]);
        if(nodeA && nodeB) {
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
        }
    });

    // Vẽ các điểm
    graphData.nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 12, 0, Math.PI * 2);
        
        ctx.fillStyle = (node.id === firstNodeForEdge) ? '#f39c12' : '#e74c3c';
        ctx.fill();
        ctx.strokeStyle = '#c0392b';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#2c3e50';
        ctx.font = '14px Arial';
        ctx.fillText(node.name, node.x - 15, node.y - 20);
    });
}

// Bắt sự kiện click chuột vẽ bản đồ
canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (currentMode === 'add_node') {
        const newId = graphData.nodes.length;
        graphData.nodes.push({ 
            id: newId, 
            name: "Điểm " + newId, 
            x: mouseX, 
            y: mouseY 
        });
        updateSelectDropdowns();
        drawMap();
    } 
    else if (currentMode === 'add_edge') {
        const clickedNode = graphData.nodes.find(n => Math.hypot(n.x - mouseX, n.y - mouseY) < 15);
        if (clickedNode) {
            if (firstNodeForEdge === null) {
                firstNodeForEdge = clickedNode.id;
            } else {
                if (firstNodeForEdge !== clickedNode.id) {
                    const edgeExists = graphData.edges.some(e => 
                        (e[0] === firstNodeForEdge && e[1] === clickedNode.id) || 
                        (e[1] === firstNodeForEdge && e[0] === clickedNode.id)
                    );
                    if (!edgeExists) {
                        graphData.edges.push([firstNodeForEdge, clickedNode.id]);
                    }
                }
                firstNodeForEdge = null;
            }
            drawMap();
        }
    }
});

function updateSelectDropdowns() {
    const startSelect = document.getElementById('startNode');
    const endSelect = document.getElementById('endNode');
    
    const currentStart = startSelect.value;
    const currentEnd = endSelect.value;

    startSelect.innerHTML = '';
    endSelect.innerHTML = '';

    graphData.nodes.forEach(node => {
        const option = `<option value="${node.id}">${node.name}</option>`;
        startSelect.innerHTML += option;
        endSelect.innerHTML += option;
    });

    if (currentStart) startSelect.value = currentStart;
    if (currentEnd) endSelect.value = currentEnd;
}

function animateGenerations(historyData) {
    clearInterval(simulationInterval);
    let currentGen = 0;

    simulationInterval = setInterval(() => {
        if (currentGen >= historyData.length) {
            clearInterval(simulationInterval);
            console.log("Hoàn tất mô phỏng!");
            return;
        }
        const genData = historyData[currentGen];
        drawMap(); 
        drawFireflyPaths(genData.fireflies);
        currentGen++;
    }, 500); 
}

function drawFireflyPaths(fireflies) {
    const sortedFireflies = [...fireflies].sort((a, b) => a.intensity - b.intensity);

    sortedFireflies.forEach((firefly, index) => {
        const path = firefly.path;
        if (path.length < 2) return;

        ctx.beginPath();
        // Kiểm tra xem node có tồn tại không trước khi vẽ để tránh lỗi
        const startNode = graphData.nodes.find(n => n.id === path[0]);
        if (!startNode) return;
        
        ctx.moveTo(startNode.x, startNode.y);
        for (let i = 1; i < path.length; i++) {
            const nextNode = graphData.nodes.find(n => n.id === path[i]);
            if(nextNode) ctx.lineTo(nextNode.x, nextNode.y);
        }

        const isBest = index === sortedFireflies.length - 1; 
        if (isBest) {
            ctx.shadowBlur = 15; 
            ctx.shadowColor = '#f1c40f';
            ctx.strokeStyle = 'rgba(241, 196, 15, 1.0)';
            ctx.lineWidth = 4;
        } else {
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(241, 196, 15, 0.2)'; 
            ctx.lineWidth = 1.5;
        }
        ctx.stroke();
        ctx.shadowBlur = 0; 
    });
}