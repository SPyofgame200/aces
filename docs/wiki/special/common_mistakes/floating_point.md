

### III.1 - So sánh số thực

Khi so sánh số thực, phải dùng `EPSILON` với thằng bằng để so sánh
Còn thằng hơn thì chỉ thêm khi em chắc chắn được tính đúng đắn 

-> Thêm sai, thì mỗi lần tính, `EPSILON` tăng gấp đôi (worstcase)

### III.2 - Số thực âm

`double(+0)` có thể không bằng `double(-0)`

Nên cẩn thận với những hàm yêu cầu giá trị phải không âm như $sqrt()$