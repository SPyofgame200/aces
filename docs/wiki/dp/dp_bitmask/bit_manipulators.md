=== "Bật một bit"

    Để bật bit thứ $i$ của một số nguyên, ta chỉ việc OR số nguyên đấy với số $2^i$:

    ```cpp
    int turn_on (int s, int i) {
        return s | (1 << i);
    }
    ```

=== "Tắt một bit"

    Để tắt bit thứ $i$ của một số nguyên, ta chỉ việc AND số nguyên đấy với một số có tất cả các bit bằng $1$ trừ bit thứ $i$. Số này có thể được tạo ra bằng cách lật tất cả các bit của số $2^i$:

    ```cpp
    int turn_off (int s, int i) {
        return s & ~(1 << i);
    }
    ```

=== "Lật một bit"

    Để lật bit thứ $i$ của một số nguyên, ta chỉ việc XOR số nguyên đấy với số $2^i$:

    ```cpp
    int toggle (int s, int i) {
        return s ^ (1 << i);
    }
    ```

=== "Lấy giá trị một bit"

    Để lấy bit thứ $i$ của một số nguyên, ta chỉ việc AND số nguyên đấy với số $2^i$. Chú ý rằng vì kết quả của phép tính trên sẽ là $0$ hoặc $2^i$ nên ta cần ép kết quả thành dạng `bool` để được kết quả dưới dạng $0$/$1$:

    ```cpp
    bool turn_on (int s, int i) {
        return s & (1 << i);
    }
    ```