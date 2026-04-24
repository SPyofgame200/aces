=== ":material-checkbox-marked-circle-outline: Trọng tâm"

    ``` cpp
    for (int mask = 1; mask < (1 << n); mask++)
        for (int u = 0; u < n; u++)
            if (dp[mask][u] != inf) {
                for (int v = 0; v < n; v++)
                    if (!get(mask, v) && c[u][v] != -1)
                        dp[mask | (1 << v)][v] =
                            min(dp[mask | (1 << v)][v], dp[mask][u] + c[u][v]);
            }
    ```


    | Vai trò  | Biến số  |             Khoảng giá trị              |              Khởi tạo              |                                Mô tả                                 |
    | :------- | :------: | :-------------------------------------: | :--------------------------------: | :------------------------------------------------------------------: |
    | Bitmask  |  `mask`  |       $\mathbb{N}: [0, 2^n - 1]$        |                $1$                 |                           Thể hiện tập $P$                           |
    | $u$      |   `u`    |        $\mathbb{N}: [0, n - 1]$         |                $0$                 |  Thể hiện đỉnh cuổi cùng nằm trên đường đi chứa các đỉnh thuộc $P$   |
    | $v$      |   `v`    |        $\mathbb{N}: [0, n - 1]$         |                $0$                 |              Cần khác $u$ và cần có cạnh nối từ $u$ đến              |
    | Mảng QHĐ | `dp[][]` | $\displaystyle O(n \cdot \max C_{u,v})$ | $\small+ \infty$, trừ `dp[1][0]=0` | Cần chú ý nếu $n \cdot \max C_{u,v}$ đủ lớn để phải dùng `long long` |