
### I.1 - Tràn số khi gán số

Nếu ta có phép tính

```cpp
int a = ...;
int b = ...;
long long product0 = a * b;
long long product1 = (long long)(a * b);
long long product2 = a * b * (long long)(1);
```

Thì việc tính `(a * b)` sẽ bị tràn số 
- trước khi gán vào giá trị `product1`
- trước khi chuyển thành `long long` và gán lại vào `product2`
- trước khi nhân với `(long long)(1)` để biến thành kiểu `long long`

Tất nhiên nó chỉ tràn số nếu `int` là `32bit` hoặc thấp hơn (trong một số trường hợp, `int <=> 64bit`).

Ta có thể sửa thành một trong 10 cách sau, các cách thường được áp dụng trong lập trình thi đấu là `prod0`, `prod4`, `prod7`

```cpp
long long prod0 = 1LL * a * b;
long long prod1 = a * 1LL * b;
long long prod2 = (long long)(1) * a * b;
long long prod3 = a * (long long)(1) * b;
long long prod4 = (long long)(a) * b;
long long prod5 = a * (long long)(b);
long long prod6 = (long long)(a) * (long long)(b);
long long prod7 = static_cast<long long>(a) * b;
long long prod8 = a * static_cast<long long>(b);
long long prod9 = static_cast<long long>(a) * static_cát<long long>(b);
```


### I.2 - Chuyển đổi số sang xâu

`to_string()` ko chạy được themis và một số trình chấm
nên cần được code lại khi sử dụng

```cpp
string int2str(long long x)
{
    string res;
    if (x < 0) { x = -x; res += '-'; }
    do res += '0' + x%10; while (x /= 10);
    return reverse(all(res)), res;
}
```

### I.3 - So sánh số nguyên lớn.

So sánh bignum, hay là hai tập theo thứ tự từ điển.
Thì ưu tiên xét dấu trước (nếu có).
Rồi sau đó so sánh từ phần có giá trị mũ cao nhất về thấp nhất.
Nếu xét theo độ dài thì cẩn thận trường hợp có dấu kẻo sai độ dài.
Chứ ko phải cứ for qua phần tử hay xét độ dài trước là đúng, cẩn thân với cấu trúc mình cài.

### I.4 - Cê In Chấm Tai Phôn

Đôi khi mấy cái trình của mình nó tự chuyển đổi các giá trị sang kiểu khác cho phù hợp với hàm được gọi từ thư viện
Nhưng đôi khi có mấy trình chấm nó làm gắn, nên là nếu thư viện ko chấp nhận ép kiểu, thì em bay
Ví dụ như này là bay
cin.tie(false);