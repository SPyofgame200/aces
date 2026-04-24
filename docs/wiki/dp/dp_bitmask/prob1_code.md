=== ":fontawesome-solid-code: Code mẫu"

    ??? cpp
        ``` cpp
        #include <bits/stdc++.h>
        using namespace std;

        const int inf = 0x3f3f3f3f;

        const int mn = 15;
        int c[mn][mn];
        int dp[1 << mn][mn];

        bool get(int s, int i) {
            return s & (1 << i);
        }

        int main() {
            int n;
            cin >> n;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    cin >> c[i][j];

            memset(dp, 0x3f, sizeof(dp));
            dp[1][0] = 0;
            for (int mask = 1; mask < (1 << n); mask++)
                for (int u = 0; u < n; u++)
                    if (dp[mask][u] != inf) {
                        for (int v = 0; v < n; v++)
                            if (!get(mask, v) && c[u][v] != -1)
                                dp[mask | (1 << v)][v] =
                                    min(dp[mask | (1 << v)][v], dp[mask][u] + c[u][v]);
                    }

            cout << *min_element(dp[(1 << n) - 1], dp[(1 << n) - 1] + n);
            return 0;
        }
        ```
