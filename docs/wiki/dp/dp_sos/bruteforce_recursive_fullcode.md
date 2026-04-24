
??? cpp
    ```cpp hl_lines="17-36 47-48" title=""
    #include <iostream>
    #include <vector>

    using namespace std;

    #define getBit(mask, bit) (mask >> bit & 1)

    int k; /// max_bit
    vector<long long> sos; /// sos[0..2^k-1] sum over subset

    int n; /// a.size() <= 2^k
    vector<int> a; /// a[0..n-1]


    /// Hàm trâu tính tổng tập con: f[mask] = Σ(a[submask] | submask ⊆ mask)
    /// Trong đó mask và submask gồm các bit thuộc {0, 1, …, k-1}
    void brute(int bit, int mask = 0, int submask = 0)
    {
        if (bit < 0) { // Đã duyệt hết các bit {0, 1, …, k-1}
            for (int p = 0; p < 32; ++p) /// Duyệt các bit bật: p ∈ mask ⟺ setBit(mask, p) = 1
                if (!getBit(mask, p) && getBit(submask, p)) /// Nếu ∃p∈{0..k-1} → p∉S
                    return ; /// Điều kiện trên đúng ⇒ T⊈S nên không tính vô tổng

            sos[mask] += a[submask]; /// T ⊆ S nên cộng tổng f[S] += a[T]
            return ;
        }

        int mask_set    = mask    | (1 << bit); ///    mask_set =    mask ∪ {bit}
        int submask_set = submask | (1 << bit); /// submask_set = submask ∪ {bit}

        /// Mỗi hàm brute(bit) xét 4 trường hợp brute(bit-1), và chạy k bit nên O(4^k)
        brute(bit - 1, mask,     submask);     /// Trường hợp 1: bit ∉ mask, bit ∉ submask
        brute(bit - 1, mask,     submask_set); /// Trường hợp 2: bit ∉ mask, bit ∈ submask
        brute(bit - 1, mask_set, submask);     /// Trường hợp 3: bit ∈ mask, bit ∉ submask
        brute(bit - 1, mask_set, submask_set); /// Trường hợp 4: bit ∈ mask, bit ∈ submask
    }

    int main()
    {
        /// Input
        cin >> k;
        n = 1 << k;
        a.assign(n, 0);
        for (int &x : a) cin >> x;

        /// Solve
        sos.assign(n, 0LL);
        brute(k - 1);

        /// Output
        for (long long x : sos) cout << x << endl;
        return 0;
    }
    ```
