

### II.1 - Giới hạn bộ nhớ trong mảng

Cẩn thận nếu khai báo mảng quá lớn trong một hàm, nếu không sẽ bị lỗi.

### II.2 - `return` ở mọi hàm

Nếu là thủ tục (hàm void) thì không cần, nhưng còn lại nên có return.
Mặc dù không cần thiết, nhưng có thể return trong hàm `main()` để tránh một số lỗi vớ vẩn.
Do một số trình chấm bật flag coi gắt thì cho bài nộp bay màu luôn (Run Time Error).
Đôi khi mình dùng if-else để cắn test với code trâu, nhưng lại bỏ sót return có thể lỗi.

### II.3 - Truyền mảng vào hàm

Nếu muốn vứt mảng vô hàm nào đó để tính toán, để chạy dijkstra chẳng hạn

```cpp
void dijstra(int d[LIM][LIM])
{
    ....
}

int d[LIM][LIM];
void solve()
{
    dijkstra(d);
    ...
}
```

Ta cần sửa lại thành truyền tham trị để có thể sử dụng `d[][]` tiếp tục từ đoạn `...` trong `solve()`

```cpp
void dijstra(int (&d)[LIM][LIM])
```

### II.4 - Cập nhật kết quả trước khi trả về

Đệ quy có nhớ, khi return, nhớ cẩn thận là phải cập nhật dp trước khi trả về kết quả.

Nếu không sẽ bỏ sót trường hợp khi dùng lại (Wrong Answer) và chạy chậm hơn cả trâu (Time Limit Exceed)

```cpp
type dp[...];
type function(params) {
    if (calculated) return dp[params]...;
    if (x < 0) return g(x);
}
```

sửa lại thành

```cpp
type function(params) {
    if (x < 0) return dp[params] = g(x);
}
```



