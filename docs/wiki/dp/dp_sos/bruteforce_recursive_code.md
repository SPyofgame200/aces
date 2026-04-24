
!!! init inline end "Chú ý"

    Điều kiện kết thúc đệ quy khi $k < 0$ là số âm có thể ảnh hưởng tới các phép thao tác bit.
    Đoạn truy hồi gồm các biểu thức toán tử thao tác bit, nên cẩn thận đóng ngoặc tránh sai sót.

```cpp hl_lines="5"
void brute(int bit = k - 1, int mask = 0, int submask = 0)
{
    if (bit < 0) { /// Nếu như submask ⊆ mask (1) thì F[mask] += a[submask]
        if ((mask & submask) == submask) {
            sos[mask] += a[submask];
        }
        return ;
    }

    brute(bit - 1, mask             , submask             ); // Case: bit ∉ mask, bit ∉ submask
    brute(bit - 1, mask             , submask | (1 << bit)); // Case: bit ∉ mask, bit ∈ submask
    brute(bit - 1, mask | (1 << bit),                     ); // Case: bit ∈ mask, bit ∉ submask
    brute(bit - 1, mask | (1 << bit), submask | (1 << bit)); // Case: bit ∈ mask, bit ∈ submask
}
```

1. Sẽ được thêm vào sau khi có bài viết về bitmask

| Vai trò       | Biến số       | Khoảng giá trị    | Khởi tạo   |            Mô tả               |
| :------------ | :-----------: | :---------------: | :--------: | :------------------------------: |
| Bit Iteration | ++"k"++       | $\mathbb{N}: 0\ldots 30$      |  $\geq \left \lceil \log_2(a.size)\right \rceil$ | Giảm xuống nếu muốn xét phạm vi nhỏ hơn. Không thể khai vector quá lớn |
| Bitmask       | ++"mask"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu bật vài bit thành $1$ thì tổng sẽ xét thêm các trường hợp `submask` chứa nó |
| Bitmask       | ++"submask"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu tổng không bao gồm tập rỗng thì bỏ trường hợp `submask = 0` |
| Sum           | ++"sos[x]"++   | $O(2^k \times max\_val)$ |  $=0$  | Cẩn thận tràn số khi tổng lớn. Nếu phép toán modulo thì cẩn thận kết quả âm. |
| Variable      | ++"a[i]"++     | $O(max\_val)$          |  $=0$  | Nếu mảng không nhận đủ $2^k$ phần tử, thì phần thừa nên được khỏi tạo $0$. |
| Array size      | ++"a.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |
| Array size      | ++"sos.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |