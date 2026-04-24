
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