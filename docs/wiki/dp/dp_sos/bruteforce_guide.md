Ban đầu mình khởi tạo các giá trị của mảng $sos[]${ title="Cả <code>2<sup>k</sup></code> biến" } thành $0${ title="Để tính tổng" }.

Gọi tập trạng thái mà mình cần xét là $V = \{0..2^k-1\}${ title="Các tập trạng thái gồm <code>k</code> bit" }

Thế thì ta chỉ cần duyệt qua các $mask \subseteq V${ title="Duyệt theo thứ tự nào cũng được" } và $submask \subseteq V${ title="Duyệt theo thứ tự nào cũng được" } (1)
{ .annotate }

1. Về bản chất của bitmask thì mỗi biến như một tập các giá trị nên mình dùng $\subseteq$ thay vì $\in$

Sau đó kiểm tra xem nếu $submask \subseteq mask${ title="Khi lấy phép AND trên 2 giá trị này, nếu kết quả trả về là <code>submask</code> thì <code>submask</code> là tập con của <code>mask</code>" } thì mình sẽ cộng vào $sos[mask]${ title="Vì tính tổng nên khởi tạo <code>0</code>" } một lượng $a[submask]${ title="Lưu ý là khi <code>n < submask < 2<sup>k</sup></code> thì coi giá trị này là <code>0</code>" }
