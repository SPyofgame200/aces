

### IV.1 - Không có phép chia modulo

Trong phép toán đồng dư, không có phép chia $(a \div b \% p)$.
Nhưng với một số cặp số $(a, p)$ nhất định, tồn tại giá trị $x \equiv a^{-1} \equiv \frac{1}{a} \pmod p$ để khi nhân cho $x$ ta được kết quả tương đương với chia cho $a$

### IV.2 - Dùng hằng số khi mod

Khi ta dùng các giá trị cần mod như hằng số `const`, thì máy tính sẽ tối ưu phép mod về các phép cộng trừ nhân mà nhanh với đơn giản hơn giúp tăng tốc code lên (đôi khi x2 x3 lần).

### IV.3 - `#define` khác `const`

Việc dùng `#define` chưa chắc được compiler hỗ trợ và có thể bỏ qua mất việc tối ưu phép mod.

### IV.4 - Hạn chế mod nếu có thể

Nhớ cẩn thận giảm số lượng modulo càng nhiều càng tốt
Một trong những mẹo là:
- Thay vì ta cứ tính toán cộng trừ rồi lọc về (-MOD, MOD)
- Ta có thể lọc phần $MOD^2$ trước để ta có thể tính toán cộng trừ trong đoạn giá trị $(-MOD^2, MOD^2)$. 
- Sau đó ta mới lấy phần dư cho $MOD$.
