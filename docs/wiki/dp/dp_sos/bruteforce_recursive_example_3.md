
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
