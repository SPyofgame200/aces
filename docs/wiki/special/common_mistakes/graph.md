
### VI.1 - Kiểm tra dạng đồ thị

Khi code mấy bài đồ thị về khớp cầu, nhớ cẩn thận khi mà gặp:

- Đa đồ thị (multigraph - có khuyên, có nhiều cạnh nối 2 đỉnh)

- Đồ thị hỗn hợp (mixedgraph - cạnh có trọng số hoặc ko)

- Đồ thị có thể ko liên thông hoàn toàn (nhiều connected components)

### VI.2 - Bug do đệ quy trên đồ thị

Nếu dfs, bfs, tarjan các thứ mà bị Run Time Error, thì có thể là do tràn stack (`stackoverflow`)

-> Bật `-Wall` để xem các thông báo cảnh báo trước khi nộp

### VI.3 - Đồ thị có thể có nhiều root

Nếu chỉ chạy tính toán trên mỗi đỉnh root (thương là 1) có thể sai

Vì với mấy bài có nhiều connected component, hoặc như DAG có thể có nhiều root.

Nên khi em muốn chạy tính toán, nhớ tính toán trên tất cả các root.

Hoặc tạo đỉnh ảo làm cha của các root hiện tại và tính dựa trên đỉnh ảo đó.
