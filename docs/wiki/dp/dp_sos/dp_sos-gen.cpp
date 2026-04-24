// #include <iostream>
// #include <vector>
// #include <bitset>

// using namespace std;

// #define getBit(mask, bit) (mask >> bit & 1)

// vector<int> a;
// vector<long long> sos;

// /// Hàm trâu tính tổng tập con: f[S] = Σ(a[T] | T ⊆ S)
// /// Trong đó set<S> và set<T> gồm các phần tử {0, 1, …, k-1}

// const int SPACING = 12;
// bool output = false;
// const int TOP = 2;
// void brute(int bit, int setS = 0, int setT = 0)
// {
//     if (!output) {
//         cout << string(SPACING, ' ') << string(TOP - bit, '#') << " ";
//         cout << "<b>brute(</b>bit = " << bit << "<b>,</b> S = " << setS << "<b>,</b> T = " << setT << "<b>)</b>" << endl;
//         // cout << "brute(";
//         // cout << "**S**=<code>";
//         // for (int i = TOP - 1; i > bit; --i) cout << (setS >> i & 1); for (int i = bit; i >= 0; --i) cout << '?';
//         // cout << "</code>, **T**=<code>";
//         // for (int i = TOP - 1; i > bit; --i) cout << (setT >> i & 1); for (int i = bit; i >= 0; --i) cout << '?';
//         // cout << "</code>) = " << sos[setS] << "\n";
//     }

//     if (bit < 0) { // Đã duyệt hết các phần tử {0, 1, …, k-1}
//         for (int p = 0; p < 32; ++p) /// Duyệt các p: p ∈ S ⟺ setBit(S, p) = 1
//             if (!getBit(setS, p) && getBit(setT, p)) /// Nếu ∃p∈{0..k-1} → p∉S
//                 return ; /// Điều kiện trên đúng ⇒ T⊈S nên không tính vô tổng

//         if (!output) {
//             sos[setS] += a[setT]; /// T ⊆ S nên cộng tổng f[S] += a[T]

//             cout << string(SPACING, ' ') << string(TOP - bit + 1, '#') << " ";
//             cout << "<b>a[" << setT << "]</b> = " << a[setT] << "" << endl;
//             cout << string(SPACING, ' ') << string(TOP - bit + 1, '#') << " ";
//             cout << "<b>sos[" << setS << "]</b> += a[" << setT << "]" << endl;
//             cout << string(SPACING, ' ') << string(TOP - bit + 2, '#') << " ";
//             cout << "<b>sos[" << setS << "]</b> = " << sos[setS] << endl;
//         }
//         return ;
//     }

//     int setS_k = setS | (1 << bit); /// set<S_k> = set<S> ∪ {bit}
//     int setT_k = setT | (1 << bit); /// set<T_k> = set<T> ∪ {bit}

//     /// Với mỗi hàm brute(bit), xét 4 trường hợp brute(bit-1) → O(4^k)
//     brute(bit - 1, setS,   setT);    /// Trường hợp 1: k ∉ S, k ∉ T
//     brute(bit - 1, setS,   setT_k);  /// Trường hợp 2: k ∉ S, k ∈ T
//     brute(bit - 1, setS_k, setT);    /// Trường hợp 3: k ∈ S, k ∉ T
//     brute(bit - 1, setS_k, setT_k);  /// Trường hợp 4: k ∈ S, k ∈ T
// }

// int main()
// {
//     int k;
//     cin >> k;
//     int n = 1 << k;

//     a.assign(n, 0);
//     for (int &x : a) cin >> x;

//     sos.assign(n, 0LL);
//     brute(k - 1);
//     output = true;
//     brute(k - 1);

//     for (long long x : sos) cout << x << endl;
//     return 0;
// }
