# Comparify



<!-- !!! comparify "Test-1"

    === "Part 1"

        Alpha

    === "Part 2"

        Beta

!!! comparify "Test-2"

    ===+ "Part 1"

        Alpha

    ===+ "Part 2"

        Beta

!!! comparify "Test-3"

    ===+ "Part 1"

        Alpha

    === "Part 2"

        Beta

!!! comparify "Test-4"

    === "Part 1"

        Alpha

    ===+ "Part 2"

        Beta -->


???+ comparify "Test-5"

    === "Part 1"

        Alpha

    === "Part 2"

        Beta

???+ comparify "Test-6"

    ===+ "Part 1"

        Alpha

    ===+ "Part 2"

        Beta

???+ comparify "Test-7"

    ===+ "Part 1"

        Alpha

    === "Part 2"

        Beta

???+ comparify "Test-8"

    === "Part 1"

        Alpha

    ===+ "Part 2"

        Beta


??? comparify "Test-9"

    === "Part 1"

        Alpha

    === "Part 2"

        Beta

??? comparify "Test-10"

    ===+ "Part 1"

        Alpha

    ===+ "Part 2"

        Beta

??? comparify "Test-11"

    ===+ "Part 1"

        Alpha

    === "Part 2"

        Beta

??? comparify "Test-12"

    === "Part 1"

        Alpha

    ===+ "Part 2"

        Beta


!!! comparify "Test-13"

    === "Part 1"

        ```python exec="on"
        print("Hello Markdown!")
        ```

    ===+ "Part 2"


        ```kroki-blockdiag no-transparency=false
        blockdiag {
        blockdiag -> generates -> "block-diagrams";
        blockdiag -> is -> "very easy!";

        blockdiag [color = "greenyellow"];
        "block-diagrams" [color = "pink"];
        "very easy!" [color = "orange"];
        }
        ```   


??? comparify "Test-14a"

    Hello

    === "Part 1"

        Hello 1

        ??? comparify "Left"

            Hello A

            === "Part A"

                Alpha

            === "Part B"

                Beta

            Goodbye B

        Goodbye 1

    === "Part 2"

        Hello 2

        ??? comparify "Right"

            Hello C

            === "Part C"

                Charlie

            === "Part D"

                Delta

            Goodbye D
        
        Goodbye 2

    Goodbye

??? comparify "Test-14b"

    Hello

    === "Part 1"

        Hello

        ??? comparify "Continue"

            Hello

            === "Part 1"

                Hello
            
                ??? comparify "Continue"

                    Hello
                    
                    === "Part 1"

                        Hello

                    === "Part 2"

                        Goodbye
                    
                    Goodbye

            === "Part 2"

                Goodbye
        
            Goodbye

    === "Part 2"

        Goodbye

    Goodbye


    

??? comparify "Test-14b"

    Hello

    === "Part 2"

        Goodbye

    === "Part 1"

        Hello

        ??? comparify "Continue"

            Hello

            === "Part 2"

                Goodbye

            === "Part 1"

                Hello
            
                ??? comparify "Continue"

                    Hello

                    === "Part 2"

                        Goodbye
                    
                    === "Part 1"

                        Hello
                    
                    Goodbye
        
            Goodbye

    Goodbye



??? comparify "Test-14"

    Hello

    === "Part 1"

        Hello 1

        ??? comparify "Left"

            Hello A

            === "Part A"

                Alpha

            ===+ "Part B"

                Beta

            Goodbye B

        Goodbye 1

    ===+ "Part 2"

        Hello 2

        ??? comparify "Right"

            Hello C

            === "Part C"

                Charlie

            ===+ "Part D"

                Delta

            Goodbye D
        
        Goodbye 2

    Goodbye

??? comparify "Test-15"

    === "Part 1"

        Hello World <br>
        Hello World <br>
        Hello World <br>
        #### <p hidden class="fake-toc"> Inside-1 </p>
        Hello World <br>
        Hello World <br>
        Hello World <br>
        Hello World <br>
        Hello World <br>
        Hello World <br>
    
    ===+ "Part 2"

        Hello World <br>
        Hello World <br>
        #### <p hidden class="fake-toc"> Inside-2 </p>
        Hello World <br>


??? comparify "Test-16"

    === "Part 1"

        Alpha

    ===+ "Part 2"

        Beta



??? comparify "Test-17"

    === "Part 1"

        !!! time "Timer"
            !!! time "Timer"
                !!! time "Timer"
                    !!! time "Timer"
                        !!! time "Timer"
                            !!! time "Timer"
                                !!! time "Timer"
                                    !!! time "Timer"
                                        !!! time "Timer"
                                            !!! time "Timer"
                                                !!! time "Timer"
                                                    !!! time "Timer"
                                                        !!! time "Timer"

                                                            Hello

    ===+ "Part 2"

        ???+ time "Timer"
            ???+ time "Timer"
                ???+ time "Timer"
                    ???+ time "Timer"
                        ???+ time "Timer"
                            ???+ time "Timer"
                                ???+ time "Timer"
                                    ???+ time "Timer"
                                        ???+ time "Timer"
                                            ???+ time "Timer"
                                                ???+ time "Timer"
                                                    ???+ time "Timer"
                                                        ???+ time "Timer"

                                                            Hello
??? comparify "Test-18"

    === "Part 1"

        ??? time "Timer"
            ??? time "Timer"
                ??? time "Timer"
                    ??? time "Timer"
                        ??? time "Timer"
                            ??? time "Timer"
                                ??? time "Timer"
                                    ??? time "Timer"
                                        ??? time "Timer"
                                            ??? time "Timer"
                                                ??? time "Timer"
                                                    ??? time "Timer"
                                                        ??? time "Timer"

                                                            Hello

    ===+ "Part 2"

        ??? space "Time"
            !!! space "Time" 
                ???+ space "Time" 
                    ??? space "Time" 
                        !!! space "Time" 
                            ???+ space "Time" 
                                ??? space "Time" 
                                    !!! space "Time" 
                                        ???+ space "Time" 
                                            ??? space "Time" 
                                                !!! space "Time" 
                                                    ???+ space "Time" 
                                                        ??? space "Time" 
                                                        
                                                            Hello



??? comparify "Test-19"

    === "Part 1"

        | Vai trò       | Biến số       | Khoảng giá trị    | Khởi tạo   |            Mô tả               |
        | :------------ | :-----------: | :---------------: | :--------: | :------------------------------: |
        | Bit Iteration | ++"k"++       | $\mathbb{N}: 0\ldots 30$      |  $\geq \left \lceil \log_2(a.size)\right \rceil$ | Giảm xuống nếu muốn xét phạm vi nhỏ hơn. Không thể khai vector quá lớn |
        | Bitmask       | ++"setS"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu bật vài bit thành $1$ thì tổng sẽ xét thêm các trường hợp `setT` chứa nó |
        | Bitmask       | ++"setT"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu tổng không bao gồm tập rỗng thì bỏ trường hợp `setT = 0` |
        | Sum           | ++"sos[x]"++   | $O(2^k \times max\_val)$ |  $=0$  | Cẩn thận tràn số khi tổng lớn. Nếu phép toán modulo thì cẩn thận kết quả âm. |
        | Variable      | ++"a[i]"++     | $O(max\_val)$          |  $=0$  | Nếu mảng không nhận đủ $2^k$ phần tử, thì phần thừa nên được khỏi tạo $0$. |
        | Array size      | ++"a.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |
        | Array size      | ++"sos.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |

        ```css
        | Vai trò       | Biến số       | Khoảng giá trị    | Khởi tạo   |            Mô tả               |
        | :------------ | :-----------: | :---------------: | :--------: | :------------------------------: |
        | Bit Iteration | ++"k"++       | $\mathbb{N}: 0\ldots 30$      |  $\geq \left \lceil \log_2(a.size)\right \rceil$ | Giảm xuống nếu muốn xét phạm vi nhỏ hơn. Không thể khai vector quá lớn |
        | Bitmask       | ++"setS"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu bật vài bit thành $1$ thì tổng sẽ xét thêm các trường hợp `setT` chứa nó |
        | Bitmask       | ++"setT"++    | $\mathbb{N}: 0\ldots 2^k - 1$ |  $=0$       | Nếu tổng không bao gồm tập rỗng thì bỏ trường hợp `setT = 0` |
        | Sum           | ++"sos[x]"++   | $O(2^k \times max\_val)$ |  $=0$  | Cẩn thận tràn số khi tổng lớn. Nếu phép toán modulo thì cẩn thận kết quả âm. |
        | Variable      | ++"a[i]"++     | $O(max\_val)$          |  $=0$  | Nếu mảng không nhận đủ $2^k$ phần tử, thì phần thừa nên được khỏi tạo $0$. |
        | Array size      | ++"a.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |
        | Array size      | ++"sos.size"++     | $O(2^k)$          |  $\geq 2^k$  |  Nếu độ dài mảng nhỏ hơn thì cẩn thận khi truy cập ngoài vùng |
        ```

    ===+ "Part 2"



        ```cpp hl_lines="11-32" title=""
            #include <iostream>
            #include <vector>
            
            using namespace std;
            
            #define getBit(mask, bit) (mask >> bit & 1)

            vector<int> a;
            vector<long long> sos;
            
            /// Hàm trâu tính tổng tập con: f[S] = Σ(a[T] | T ⊆ S)
            /// Trong đó set<S> và set<T> gồm các phần tử {0, 1, …, k-1}
            void brute(int k, int setS = 0, int setT = 0)
            {
                if (k < 0) { // Đã duyệt hết các phần tử {0, 1, …, k-1}
                    for (int p = 0; p < 32; ++p) /// Duyệt các p: p ∈ S ⟺ setBit(S, p) = 1
                        if (!getBit(setS, p) && getBit(setT, p)) /// Nếu ∃p∈{0..k-1} → p∉S
                            return ; /// Điều kiện trên đúng ⇒ T⊈S nên không tính vô tổng
                    
                    sos[setS] += a[setT]; /// T ⊆ S nên cộng tổng f[S] += a[T]
                    return ;
                }
                
                int setS_k = setS | (1 << k); /// set<S_k> = set<S> ∪ {k}
                int setT_k = setT | (1 << k); /// set<T_k> = set<T> ∪ {k}

                /// Với mỗi hàm brute(k), xét 4 trường hợp brute(k-1) → O(4^k)
                brute(k - 1, setS,   setT);    /// Trường hợp 1: k ∉ S, k ∉ T
                brute(k - 1, setS,   setT_k);  /// Trường hợp 2: k ∉ S, k ∈ T
                brute(k - 1, setS_k, setT);    /// Trường hợp 3: k ∈ S, k ∉ T
                brute(k - 1, setS_k, setT_k);  /// Trường hợp 4: k ∈ S, k ∈ T
            }
            
            int main()
            {
                int k;
                cin >> k;
                int n = 1 << k;
                
                a.assign(n, 0);
                for (int &x : a) cin >> x;
                
                sos.assign(n, 0LL);
                brute(k - 1);
                
                for (long long x : sos) cout << x << endl;
                return 0;
            }
        ```

??? comparify "Test-20"

    === "Part 1"

        === "Alpha"

        === "Beta"

        ===! "Charlie"

        ===+ "Delta"

    ===+ "Part 2"

        === "Alpha"

        === "Beta"

        ===! "Charlie"

        ===+ "Delta"

??? comparify "Test-21"

    === "Part 1"


        === "Alpha"
        
            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        === "Beta"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        ===! "Charlie"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        ===+ "Delta"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


    ===+ "Part 2"


        === "Alpha"
        
            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        === "Beta"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        ===! "Charlie"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


        ===+ "Delta"

            === "Alpha"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            === "Beta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===! "Charlie"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"


            ===+ "Delta"
                        
                === "Alpha"
                
                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                === "Beta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===! "Charlie"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"

                ===+ "Delta"

                    === "Alpha"

                    === "Beta"

                    ===! "Charlie"

                    ===+ "Delta"



??? comparify "Test-22"

    === "Part 1"


        First text goes here.

        $x^1$
        $y^2$
        $z^3$
        $n_2$
        $O(\frac{n^2}{n_2})$

        ??? time "Timer"

            ```cpp
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            Hello World !
            ```

            !!! time "Độ phức tạp bộ nhớ"

                #### <p hidden class="fake-toc"> Độ phức tạp bộ nhớ </p>

                ===+ ":material-repeat: Đệ quy"

                === ":material-reiterate: Khử đệ quy"

    ===+ "Part 2"

        First text goes here.

        $a$
        $b$
        $c$
        $n^2$
        $O(\frac{n^2}{n_2})$

        ??? space "Space" 

            ```cpp
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            Goodbye World !
            ```

            !!! space "Độ phức tạp bộ nhớ"

                #### <p hidden class="fake-toc"> Độ phức tạp bộ nhớ </p>

                ===+ ":material-repeat: Đệ quy"

                === ":material-reiterate: Khử đệ quy"


??? comparify "Test-23"

    === "Part 1"

                The standard Lorem Ipsum passage, used since the 1500s
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

        Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"

        1914 translation by H. Rackham
        "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"

        Section 1.10.33 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat."

        1914 translation by H. Rackham
        "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled and when nothing prevents our being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains."
                
    ===+ "Part 2"

        Superscripts:
        $x^{x^{x^{\frac{x}{x_x} \pm \sqrt{x-x}}}}$
        $a^{b^{c^{d^{e}}}}$
        $a^{b+c-\frac{1}{\sqrt[3]{x^3+y^3}}} + \frac{\sqrt{x^2+y^2+z^2}}{2}$
        $2^{-n+\frac{1}{\sqrt[4]{x^4+y^4+z^4}}}$
        $\theta^{\prime\prime\prime\prime\prime\prime\prime\prime\prime\prime\prime}$

        Subscripts:
        $x_{i+j+\frac{1}{\sqrt[5]{x^5+y^5+z^5}}}^{n^3}$
        $a_{i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z}^{a^{b^{c^{d^{e^{f^{g^{h^{i^{j^{k^{l^{m^{n}}}}}}}}}}}}}}$ 
        $a_{i+1+\frac{1}{\sqrt[6]{x^6+y^6+z^6}}}$
        $v_{0+\frac{1}{\sqrt[7]{x^7+y^7+z^7}}}$

        Square Roots:
        $\sqrt{\frac{\sqrt[3]{x^3+y^3}+\sqrt[3]{x^3-y^3}}{2}}$
        $\sqrt[5]{x^5+y^5+z^5}$
        $\sqrt{\frac{1}{2}(x^2+y^2)+\sqrt{\frac{1}{4}(x^2-y^2)^2+z^2}}$

        Integrals:
        $\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}$
        $\int \frac{\sin x}{x} dx = \operatorname{Si}(x)$
        $\iint_{x^2+y^2\leq 1} e^{-(x^2+y^2)} dA = \pi$
        $\oint_{|z|=1} \frac{1}{z} dz = 2\pi i$
        $\iiint_{x^2+y^2+z^2\leq R^2} \frac{1}{(x^2+y^2+z^2)^{\frac{3}{2}}} dV = \frac{4}{3}\pi R^3$

        Arrays:
        $\begin{array}{ccc} 
        \int_{-\infty}^{\infty} e^{-x^2} dx &=& \sqrt{\pi} \\ 
        \int \frac{\sin x}{x} dx &=& \operatorname{Si}(x) \\ 
        \iint_{x^2+y^2\leq 1} e^{-(x^2+y^2)} dA &=& \pi \\ 
        \oint_{|z|=1} \frac{1}{z} dz &=& 2\pi i \\ 
        \iiint_{x^2+y^2+z^2\leq R^2} \frac{1}{(x^2+y^2+z^2)^{\frac{3}{2}}} dV &=& \frac{4}{3}\pi R^3

        % Matrices:
        $A = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} & b_{1} \\ a_{21} & a_{22} & \cdots & a_{2n} & b_{2} \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} & b_{m} \\ c_{1} & c_{2} & \cdots & c_{n} & d_{n} \end{pmatrix}$  % complex matrix

        % Bold, Italic, Underline, Overline Text:
        $\mathbf{Bold\;and\;Beautiful\;Text}$  % bold text
        $\mathit{Italics\;are\;so\;cool}$  % italic text
        $\underline{Underline\;this,\;why\;not}$  % underline text
        $\overline{Overline\;Text\;is\;unique}$  % overline text
        $\overline{\underline{\mathbf{\mathit{Combination\;of\;all\;three}}}}$  % overline + underline + bold + italic text

        % Accents:
        $\hat{x}^{a+b}$  % hat accent with superscript
        $\check{x}_{i}^{j}$  % check accent with subscript and superscript
        $\tilde{x}^{2}_{i}$  % tilde accent with superscript and subscript
        $\dot{x}^{a}_{b}$  % dot accent with superscript and subscript
        $\ddot{x}_{i+j}^{a-b}$  % double dot accent with superscript and subscript

        % Fractions:
        $\frac{1+\sqrt{2}+\sqrt[3]{3}}{1+\frac{1}{\frac{1}{1+\frac{1}{1+\frac{1}{1+\frac{1}{x}}}}}}$  % complex nested fraction
        $\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\cdots+\frac{1}{100}$  % sum of fractions
        $\frac{\sqrt{3}}{3}$  % simple fraction
        $\frac{\sqrt{a+\sqrt{b}}}{\sqrt{a-\sqrt{b}}}$  % complex fraction
        $\frac{\frac{x^{2}+\sqrt{2}}{x^{2}+\sqrt{2}+1}}{1+\frac{1}{1+\frac{1}{1+\frac{1}{1+\frac{1}{x}}}}}$  % another nested fraction

        % Binomials:
        $(a+b+c+d)^{n} = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^{k}c^{n-k}d^{k}$  % complex binomial theorem
        $\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$  % Pascal's identity
        $\binom{n}{k}=\frac{n^{\underline{k}}}{k!}$  % falling factorial and binomial coefficient
        $\binom{n}{k}=\binom{n}{n-k}$  % symmetry of binomial coefficient
        $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$  % recurrence relation of binomial coefficient

        % Radicals:
        $\sqrt{2}



<div class="comparify">
    <div class="comparify-container">
        <div class="comparify-content">
            Alpha
        </div>
        <div class="comparify-overlay">
        <div class="comparify-compare">
            Beta
        </div>
        </div>
        <div class="comparify-slider" id="slider">
            <div class="comparify-thumb"> </div>
        </div>
    </div>
</div>
