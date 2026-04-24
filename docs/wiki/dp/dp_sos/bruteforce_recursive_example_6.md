
???+ input
    ```inp title=""
    31
    ```

???+ output
    ```out title=""
    ```

???+ error
    ```err title=""
    terminate called after throwing an instance of 'std::bad_alloc'
        what():  std::bad_alloc
    ```

???+ validator
    ```txt title=""
    Error: Array size is wrongly formatted !
    Expected: k <= 30
    ```

    ??? logger
        ```log title=""
        Integer: k = 31
        Array a[] failed to allocate
        ```

    ??? debugger
        ```debug title="Suggestion"
        int main()
        {
            cin >> k;
            if (k > 30) {
                cerr << "Array size is too large, expected k <= 30" << endl;
                return -1;
            }
            ...
        }
        ```