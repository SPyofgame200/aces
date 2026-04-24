
=== "Giới thiệu"

    Quy hoạch động tổng tập con, là một chủ đề khá mới nhưng đang dần phổ biến ở Việt Nam trong kỳ thi học sinh giỏi quốc gia môn tin học (VOI) khi lần đầu được xuất hiện ở [bài 3][VOI2020_3] VOI 2020. Tất nhiên nó cũng đã xuất hiện trước đó nhiều năm trước như kì thi ICPC Amritapuri Regionals 2014.

    [VOI2020_3]: https://oj.vnoi.info/problem/voi20stars "CÁC CHÒM SAO (6 điểm)"

=== "Định nghĩa"

    Cho một mảng $a[n]${ title="a[0..n-1]" } với độ dài cố định [$n \leq 2^k$][ref], mỗi phần tử là một số nguyên.

    [ref]: #định-nghĩa "Thường nên khai báo thừa để dấu bằng xảy ra và khởi tạo các giá trị đó với 0 để tính toán tiện với bớt xét trường hợp phụ."

    Ta cần tính các giá trị $F[${ title="Tổng của các số nguyên, ban đầu khởi tạo là <code>0</code>" }$mask]${ title="Là tập cha, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" } là tổng của các $a[${ title="Giá trị của mảng tại tập con này" }$submask]${ title="Là tập con, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" } mà $submask${ title="Là tập con, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" } là tập con của $mask${ title="Là tập cha, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" }.  (1)  
    { .annotate }

    1. ==Tập con==: ở đây được hiểu là biểu diễn dưới dạng bit, để kiểm tra $submask$ có phải là tập con hay không thì có thể dùng phép <br>`if ((submask AND mask) == submask) then (submask ⊆ mask)`

    Hay nói cách khác là $F[${ title="Tổng của các số nguyên, ban đầu khởi tạo là <code>0</code>" }$mask]${ title="Là tập cha, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" } $= \underset{submask\ \subseteq\ mask}{\LARGE \Sigma}${ title="Tổng mọi tập con của <code>mask</code>" } $\ \ \ a[${ title="Giá trị của mảng tại tập con này" }$submask]${ title="Là tập con, gồm <code>k</code> bit đầu tiên, giá trị từ 0 tới 2<sup>k</sup>-1" } với mỗi $mask \in \{0, 1, \ldots, 2^k-1\}${ title="Duyệt toàn bộ các tập trạng thái gồm <code>k</code> bit" }

=== "Đối tượng độc giả"

    Những kiến thức cơ bản bạn nên biết qua để có thể hiểu được bài học này:  
    - [DP][DP]: Quy hoạch động. (1)  
    - [Bitmask][Bitmask]: Biểu diễn trạng thái tập hợp bằng bit. (2)
    { .annotate }

    1. ==Quy hoạch động==: Là một kỹ thuật giúp đơn giản hóa hiệu quả việc chia bài toán lớn thành các bài toán con chồng chéo nhau hay có công thức truy hồi, mà ở đó không cần tính lại nhiều lần cho cùng một bài toán.
    2. ==Biểu diễn trạng thái tập hợp bằng bit==: Là số nguyên biểu diễn một tập số bằng các bit {0,1} của nó, mà ở đó bit thứ $p$ là $1$ khi và chỉ khi tập hợp chứa phần tử $p$.


    Khuyến khích với các bạn đủ chuyên sâu để làm được các bài tập vận dụng nâng cao quy hoạch động trạng thái ([dp bitmask](https://codeforces.com/blog/entry/81516)).

    [DP]: https://en.wikipedia.org/wiki/Dynamic_programming "Là viết tắt của Dynamic Programming, hay còn gọi là quy hoạch động."

    [Bitmask]: https://cp4cpp.com/bitmask "Là kĩ thuật biểu diễn tập hợp bằng các bit của số nguyên"

=== "Tác giả bài viết"

    ✍🏻 Tác giả: [@SPyofgame](https://hackmd.io/@SPyofgame)  
    🔎 Biên tập viên: [@tuandebu](https://hackmd.io/@tuandebu)   
    👀 Người đóng góp: [@ngpin04](https://hackmd.io/@ngpin04)  
    📋 Công sức: 127 tiếng.
