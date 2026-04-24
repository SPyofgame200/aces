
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
