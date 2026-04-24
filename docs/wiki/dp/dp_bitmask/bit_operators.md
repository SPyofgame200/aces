=== "Toán tử AND"

    Toán tử này sẽ trả về một số nguyên mà bit thứ $i$ của số đấy bằng $1$ khi và chỉ khi **cả hai** bit thứ $i$ của `a` và `b` bằng $1$:

    ```cpp
    int16_t c = (a & b);            // 0000 0000 0000 0001
    std::cout << c;                 // 1 
    ```

=== "Toán tử OR"

    Toán tử này sẽ trả về một số nguyên mà bit thứ $i$ của số đấy sẽ bằng $1$ khi và chỉ khi **một trong hai** bit thứ $i$ của `a` và `b` bằng 1:

    ```cpp
    int16_t c = (a | b);            // 0000 0000 0000 1101
    std::cout << c;                 // 13 
    ```

=== "Toán tử XOR"

    Toán tử này sẽ trả về một số nguyên mà bit thứ $i$ của số đấy sẽ bằng $1$ khi và chỉ khi bit thứ $i$ của `a` và `b` **khác nhau**:

    ```cpp
    int16_t c = (a ^ b);            // 0000 0000 0000 1100
    std::cout << c;                 // 12
    ```

=== "Toán tử NOT"

    Toán tử này sẽ lật ngược tất cả các bit của một số nguyên (tức là từ $0$ sẽ chuyển sang $1$ và ngược lại). Chú ý rằng, các số nguyên âm được lưu trữ bằng phương pháp [bù 2](https://en.wikipedia.org/wiki/Two%27s_complement), do đó khi lật ngược một số nguyên $a$ ta sẽ nhận được đúng $-(a+1)$:

    ```cpp
    int16_t c = ~a;                 // 1111 1111 1111 1010
    std::cout << c;                 // -6
    ```