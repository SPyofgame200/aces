

### V.1 - Hạn chế dùng `cout` tìm lỗi

Không nhất thiết là phải bật debugger với các cờ hiệu để tìm lỗi, vì bạn có thể dùng luồng `cerr` hoặc `clog` để xuất. Nhưng mà nó đa số trình chấm sẽ chỉ kiểm tra luồng xuất chuẩn (`stdout` hoặc `FILENAME.OUT`) nên bạn sẽ tránh việc bị bug.

Bạn có thể sử dụng đoạn code sau cho những bài yêu cầu mở tệp để nhập xuất.

```cpp
if (fopen("FILENAME.INP", "r")) {
    freopen("FILENAME.INP", "r", stdin);  // Nhập dữ liệu cin >> từ tệp đuôi .INP
    freopen("FILENAME.OUT", "w", stdout); // Xuất kết quả cout << ra tệp đuôi .OUT
    freopen("FILENAME.ERR", "w", stderr); // Xuất báo lỗi cerr << ra tệp đuôi .ERR
}
```

### V.2 - Comment debug sai cách

Nhiều khi các bạn dùng các tiện ích để thay thế một đoạn từ để có `//` hoặc `/* */` để biến các đoạn debug thành comment.

Nhưng chú ý đoạn code sau

```cpp
for (int i = 1; i <= n; ++i) cerr << a[i] << " "; cerr << endl;
for (int j = 1; j <= n; ++j) cout << res[a[j]] << '\n';
```

Ta muốn xoá phần debug thành

```cpp
for (int j = 1; j <= n; ++j) {
    cout << res[a[j]] << '\n';
}
```


Nhưng nếu không cẩn thận nó sẽ biến thành

```cpp
for (int i = 1; i <= n; ++i) //cerr << a[i] << " "; //cerr << endl;
for (int j = 1; j <= n; ++j) cout << res[a[j]] << '\n';
```

Máy tính sẽ đọc thành

```cpp
for (int i = 1; i <= n; ++i) {
    for (int j = 1; j <= n; ++j) {
        cout << res[a[j]] << '\n';
    }
}
```
