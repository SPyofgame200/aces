
### <p hidden class="fake-toc"> Cày trâu bằng vòng lặp </p>

=== ":octicons-info-24: Thông tin"

    <div class="grid cards grid-info" markdown>
        
    ??? containify "👤 Tác giả"
            
        [@SPyofgame](https://www.facebook.com/SPectiar2k/)

    ??? containify "👥 Cộng tác viên"

        NULL

    ??? containify "🏷️ Thuật toán"

        Brute-forces

    ??? containify "🗃️ Cấu trúc dữ liệu"

        NULL

    </div>

    <div class="grid cards grid-info" markdown>

    ??? containify "📝 Ghi chú"

        NULL

    ??? containify "📚 Tham khảo"

        NULL

    ??? containify "💯 Kiểm tra"

        NULL

    </div>

===+ ":material-wallpaper: Sơ đồ"
    ```markmap
    # <b>brute_sos(</b>a[] = {1,2,3,4},k = 2<b>)</b>
    ## <b>mask</b> = 0
    ### <b>submask</b> = 0
    #### <b>a[0]</b> = 1
    #### <b>sos[0]</b> += 1
    ##### <b>sos[0]</b> = 1
    ### <b>submask</b> = 1
    ### <b>submask</b> = 2
    ### <b>submask</b> = 3
    ## <b>mask</b> = 1
    ### <b>submask</b> = 0
    #### <b>a[0]</b> = 1
    #### <b>sos[1]</b> += 1
    ##### <b>sos[1]</b> = 1
    ### <b>submask</b> = 1
    #### <b>a[1]</b> = 2
    #### <b>sos[1]</b> += 2
    ##### <b>sos[1]</b> = 3
    ### <b>submask</b> = 2
    ### <b>submask</b> = 3
    ## <b>mask</b> = 2
    ### <b>submask</b> = 0
    #### <b>a[0]</b> = 1
    #### <b>sos[2]</b> += 1
    ##### <b>sos[2]</b> = 1
    ### <b>submask</b> = 1
    ### <b>submask</b> = 2
    #### <b>a[2]</b> = 3
    #### <b>sos[2]</b> += 3
    ##### <b>sos[2]</b> = 4
    ### <b>submask</b> = 3
    ## <b>mask</b> = 3
    ### <b>submask</b> = 0
    #### <b>a[0]</b> = 1
    #### <b>sos[3]</b> += 1
    ##### <b>sos[3]</b> = 1
    ### <b>submask</b> = 1
    #### <b>a[1]</b> = 2
    #### <b>sos[3]</b> += 2
    ##### <b>sos[3]</b> = 3
    ### <b>submask</b> = 2
    #### <b>a[2]</b> = 3
    #### <b>sos[3]</b> += 3
    ##### <b>sos[3]</b> = 6
    ### <b>submask</b> = 3
    #### <b>a[3]</b> = 4
    #### <b>sos[3]</b> += 4
    ##### <b>sos[3]</b> = 10
    ```

#### <p hidden class="fake-toc"> Code </p>


=== ":material-reiterate: Vòng lặp"

    !!! init inline end "Chú ý"

        Nếu mảng $a[n]$ có độ dài nhỏ hơn $2^k$ thì cẩn thận phần bên ngoài để tránh bị lỗi (thường là khởi tạo $0$).

    ```cpp hl_lines="7"
    for (int mask = 0; mask < (1 << k); ++mask) /// O(2^k)
    {
        for (int submask = 0; submask < (1 << k); ++submask) /// O(2^k)
        {
            if ((mask & submask) == submask) /*(1)*/
            {
                sos[mask] += a[submask];
            }
        }
    }
    ```

    1. Sẽ được thêm vào sau khi có bài viết về bitmask


    | Vai trò       | Biến số       | Khoảng giá trị    | Khởi tạo   |             Mô tả                |
    | :------------ | :-----------: | :---------------: | :--------: | :------------------------------: |
    | Bit Iteration | ++"k"++       | $\mathbb{N}: 0\ldots 30$      |  $\geq \left \lceil \log_2(a.size)\right \rceil$ | Giảm xuống nếu muốn xét phạm vi nhỏ hơn. Không thể khai vector quá lớn |
    | Bitmask       | ++"mask"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu bật vài bit thành $1$ thì tổng sẽ xét thêm các trường hợp `submask` chứa nó |
    | Bitmask       | ++"submask"++ | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu tổng không gồm tập rỗng, thì loại số $0$ ra: `for (int submask = 1; ...)` |
    | Sum           | ++"sos[]"++   | $O(k \times max\_val)$ |  $=0$  | Cẩn thận tràn số khi tổng lớn. Nếu phép toán modulo thì cẩn thận kết quả âm. |
    | Variable      | ++"a[]"++     | $O(max\_val)$          |  $=0$  | Nếu mảng không đủ $2^k$ phần tử, thì nên được khỏi tạo với $0$ để tránh tính sai $sos[]$ |
    | Array size      | ++"a.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |
    | Array size      | ++"sos.size"++     | $O(2^k)$          |  $\geq 2^k$  | Nếu cài bằng map |

=== ":fontawesome-solid-code: Code mẫu"

    ??? cpp
        ```cpp hl_lines="8-39" title=""
        #include <iostream>
        #include <vector>

        using namespace std;

        #define getBit(mask, bit) (mask >> bit & 1)

        /// Hàm trâu tính tổng tập con: f[S] = Σ(a[T] | T ⊆ S)
        /// Trong đó set<S> và set<T> gồm các phần tử {0, 1, ..., k-1}
        vector<long long> brute_sos(const vector<int> &a, const int k)
        {
            /// Khởi tạo mảng tính tổng tập con
            vector<long long> sos(1 << k, 0LL);

            /// Duyệt qua các tập S: p ∈ S ⟺ setBit(S, p) = 1
            for (int mask = 0; mask < (1 << k); ++mask) /// O(2^k)
            {
                /// Note: Bài toán không yêu cầu xét T = ∅ thì đặt submask = 1;
                for (int submask = 0; submask < (1 << k); ++submask) /// O(2^k)
                {
                    bool isSubsetEq = true;
                    for (int p = 0; p < k; ++p) /// Duyệt các p ∈ {0, 1, ..., k-1}
                    {
                        if (!getBit(mask, p) && getBit(submask, p)) /// Nếu ∃p∈{0..k-1} → p∉S
                        {
                            isSubsetEq = false; /// ⇒ T⊈S, đánh dấu bằng [isSubsetEq]
                            break;
                        }
                    }

                    if (isSubsetEq == true) /// Nếu như T ⊆ S
                    {
                        sos[mask] += a[submask]; /// Cộng vô tổng: f[S] += a[T]
                    }
                }
            }

            return sos;
        }

        int main()
        {
            int k;
            cin >> k;
            int n = 1 << k;

            vector<int> a(n, 0);
            for (int &x : a) cin >> x;

            vector<long long> sos = brute_sos(a, k);
            for (long long x : sos) cout << x << endl;

            return 0;
        }
        ```

    ???+ example "Ví dụ"

        === "Ví dụ 1"

            ???+ input
                ```txt title=""
                2
                27 2 2004 0
                ```

            ???+ output
                ```txt title=""
                27
                29
                2031
                2033
                ```

            ???+ error
                ```txt title=""
                ```


            ???+ validator
                ```txt title=""
                ```
                ??? logger
                    ```txt title=""
                    Integer: k = 2 and n = 4 = 2^2
                    Array a[4]: 27 2 2004 0
                    sos[0] =   27 =   27
                    sos[1] =   29 =   27 +    2
                    sos[2] = 2031 =   27 + 2004
                    sos[3] = 2033 =   27 +    2 + 2004 +    0
                    ```

                ??? debugger
                    ```txt title=""
                    You can relax, there's no cause for concern.
                    ```

        === "Ví dụ 2"

            ???+ input
                ```txt title=""
                2
                1 2 3 4 5
                ```

            ???+ output
                ```txt title=""
                1
                3
                4
                10
                ```

            ???+ error
                ```txt title=""
                ```

            ???+ validator
                ```txt title=""
                Abundant input: "5"
                ```

                ??? logger
                    ```txt title=""
                    Integer: k = 2 and n = 4 = 2^2
                    Array a[4]: 1 2 3 4
                    sos[0] =  1 = 1
                    sos[1] =  3 = 1 + 2
                    sos[2] =  4 = 1 + 3
                    sos[3] = 10 = 1 + 2 + 3 + 4
                    ```

                ??? debugger
                    ```txt title=""
                    It's all good, there's nothing to be worried about.
                    ```

        === "Ví dụ 3"


            ???+ input
                ```inp title=""
                3
                27 2 2004
                ```

            ???+ output
                ```out title=""
                27
                29
                2031
                2033
                27
                29
                2031
                2033
                ```

            ???+ error
                ```err title=""
                ```

            ???+ validator
                ```txt title=""
                Missing input for a[]
                ```

                ??? logger
                    ```log title=""
                    Integer: k = 3 and n = 8 = 2^3
                    Array a[8]: 27 2 2004 0 0 0 0 0
                    sos[0] =   27 =   27
                    sos[1] =   29 =   27 +    2
                    sos[2] = 2031 =   27 + 2004
                    sos[3] = 2033 =   27 +    2 + 2004 +    0
                    sos[4] =   27 =   27 +    0
                    sos[5] =   29 =   27 +    2 +    0 +    0
                    sos[6] = 2031 =   27 + 2004 +    0 +    0
                    sos[7] = 2033 =   27 +    2 + 2004 +    0 +    0 +    0 +    0 +    0
                    ```

                ??? debugger
                    ```debug title=""
                    All systems are functioning properly, no need to investigate further.
                    ```

        === "Ví dụ 4"


            ???+ input
                ```inp title=""
                0
                ```

            ???+ output
                ```out title=""
                0
                ```

            ???+ error
                ```err title=""
                ```

            ???+ validator
                ```txt title=""
                Array a[] received no input
                ```

                ??? logger
                    ```log title=""
                    Integer: k = 0 and n = 1 = 2^0
                    Array a[1]: 0
                    sos[0] = 0 = 0
                    ```

                ??? debugger
                    ```debug title=""
                    No errors detected, you're straight-up protected!
                    ```

        === "Ví dụ 5"


            ???+ input
                ```inp title=""
                -1
                ```

            ???+ output
                ```out title=""
                ```

            ???+ error
                ```err title=""
                terminate called after throwing an instance of 'std::length_error'
                    what():  cannot create std::vector larger than max_size()
                Aborted (core dumped)
                ```

            ???+ validator
                ```txt title=""
                Error: Array size is wrongly formatted !
                Expected: k >= 0
                ```

                ??? logger
                    ```log title=""
                    Integer: k = -1
                    Array a[] failed to create
                    ```

                ??? debugger
                    ```debug title="Suggestion"
                    int main()
                    {
                        cin >> k;
                        if (k < 0) {
                            cerr << "Array size needs to be non-negative, expected k >= 0" << endl;
                            return -1;
                        }
                        ...
                    }
                    ```

        === "Ví dụ 6"


            ???+ input
                ```inp title=""
                31
                ```

            ???+ output
                ```out title=""
                ```

            ???+ error
                ```err title=""
                terminate called after throwing an instance of 'std::bad_alloc'
                    what():  std::bad_alloc
                ```

            ???+ validator
                ```txt title=""
                Error: Array size is wrongly formatted !
                Expected: k <= 30
                ```

                ??? logger
                    ```log title=""
                    Integer: k = 31
                    Array a[] failed to allocate
                    ```

                ??? debugger
                    ```debug title="Suggestion"
                    int main()
                    {
                        cin >> k;
                        if (k > 30) {
                            cerr << "Array size is too large, expected k <= 30" << endl;
                            return -1;
                        }
                        ...
                    }
                    ```

