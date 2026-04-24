---
tags:
  - DP
  - Bitmask
  - Tutorial
title: DP Bitmask
license: Public domain
---

# Quy hoạch động bitmask

---
## Giới thiệu về toán tử bit

Các số nguyên được lưu trữ trên máy tính dưới dạng nhị phân. Để thuận tiện, người ta đánh số các bit của một số nguyên *từ $0$ trở đi*, và *từ phải sang trái*. Như vậy bit thứ $i$ của một số nguyên sẽ biểu hiện cho việc nếu tách số nguyên đó thành các số mũ riêng biệt của 2 thì có xuất hiện số $2^i$ không.

Chẳng hạn, số $5 = 2^2 + 2^0$ nếu được lưu trong 16 bit sẽ có dạng `0000 0000 0000 0101`, có hai bit có giá trị $1$ là các bit thứ $0$ và thứ $2$.

Một số ngôn ngữ lập trình (chẳng hạn C++) có các toán tử cho phép chúng ta toán tử lên từng bit của các số nguyên. Chẳng hạn, với 2 số nguyên 16 bit `a` và `b`:

```cpp
int16_t a = 5;                  // 0000 0000 0000 0101
int16_t b = 9;                  // 0000 0000 0000 1001
```

Chúng ta có các toán tử thông dụng sau:

{{{!include-markdown './bit_operators.md'!}}}

Sử dụng các toán tử này, chúng ta có thể điều chỉnh từng bit một của các số nguyên:

{{{!include-markdown './bit_manipulators.md'!}}}

---
## Bài toán thứ nhất

=== "Phát biểu"

    > Cho một đồ thị có $n$ đỉnh (đánh số từ $0$ đến $n-1$) với độ dài cạnh nối hai đỉnh $u$ và $v$ là $C_{u,v}$, hãy tìm một đường đi bắt đầu từ đỉnh $0$, đi qua tất cả các đỉnh của đồ thị *đúng một lần*, sao cho tổng trọng số của các cạnh nhỏ nhất.

=== "Giới hạn"
    
    - $n \le 15$
    - $0 \le C_{u,v} \le 10^6$ (nếu giữa $u$ và $v$ không có cạnh nối thì $C_{u,v}=-1$)

Đây là một biến thể của [bài toán người bán hàng](https://en.wikipedia.org/wiki/Travelling_salesman_problem) rất kinh điển. Một phương pháp phổ biến để giải quyết bài toán này là phương pháp quay lui, trong đó, ở mỗi bước đệ quy:

- Ta lưu một danh sách các đỉnh đã đi qua $P$, đỉnh $u$ nơi ta đang dừng chân và tổng trọng số của các cạnh $S$.
- Ta xét xem có đỉnh $v$ nào kề $u$ mà hiện đang không thuộc $P$ hay không; nếu có, ta thu nạp $v$ vào $P$ và di chuyển tới đỉnh đó, đồng thời cập nhật $S$.
- Nếu tại một thời điểm nào đấy $P$ chứa tất cả các đỉnh của đồ thị (hay $|P| = n$) thì ta đã tìm được một đường đi thỏa mãn; ta cập nhật kết quả của bài toán bằng $S$.

Bây giờ, chúng ta sẽ thử tiếp cận bài toán này bằng phương pháp quy hoạch động. Một trạng thái QHĐ rất tự nhiên sẽ là $dp(P,u)=S$ với $S$ là tổng trọng số nhỏ nhất trong tất cả các đường đi đi qua các đỉnh thuộc $P$ và hiện đang ở đỉnh $u$.

Một câu hỏi được đặt ra là ta sẽ biểu diễn tập $P$ như thế nào. Rõ ràng miêu tả $P$ bằng một tập số nguyên là cực kỳ lãng phí; thay vào đó, ta có thể sử dụng một số nguyên $mask$ mà bit thứ $i$ của số này thể hiện cho việc đỉnh thứ $i$ của đồ thị có thuộc tập $P$ hay không. Như vậy:

- Trạng thái QHĐ bây giờ sẽ là $dp(mask,u)$. $mask$ thường được gọi là một *bitmask*.
- Cách cập nhật trạng thái: duyệt mọi đỉnh $v$ chưa thuộc $P$ (hay bit thứ $v$ của $mask$ bằng $0$); cập nhật $dp(mask ~|~ 2^v, v)$ bằng $dp(mask,u)+C_{u,v}$
- Khởi tạo: $dp(2^0,0)=0$, các giá trị $dp()$ khác bằng ${\small+}\infty$.
- Kết quả: $\displaystyle \min_{v=1}^{n-1} dp(2^n-1,v)$ (vì $mask = 2^n-1$ có toàn bộ các bit từ $0$ đến $n-1$ bằng $1$; thể hiện việc $P$ chứa tất cả các đỉnh của đồ thị).

{{{!include-markdown './prob1_core.md'!}}}

{{{!include-markdown './prob1_code.md'!}}}

{{{!include-markdown './prob1_analysis.md'!}}}
