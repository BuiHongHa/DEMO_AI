import json
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .ai_logic.dfa_algorithm import DiscreteFireflyAlgorithm

def index(request):
    return render(request, 'index.html')

@csrf_exempt # Tạm thời tắt bảo mật CSRF để API nhận POST request dễ dàng hơn
def run_simulation_api(request):
    if request.method == 'POST':
        try:
            # Đọc dữ liệu JSON do Javascript ném lên
            body = json.loads(request.body)
            start = int(body.get('start', 0))
            end = int(body.get('end', 4))
            pop = int(body.get('pop', 20))
            graph_data = body.get('graph', None) # Lấy cục bản đồ

            # Nạp dữ liệu vào AI
            algo = DiscreteFireflyAlgorithm(
                start_node=start, end_node=end, 
                pop_size=pop, max_gen=30, custom_graph=graph_data
            )
            result_data = algo.run_simulation()
            
            return JsonResponse({"status": "success", "data": result_data})
        except Exception as e:
            # In lỗi ra nếu có để dễ fix
            return JsonResponse({"status": "error", "message": str(e)})
            
    return JsonResponse({"status": "error", "message": "Method not allowed"})