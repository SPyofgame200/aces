
???+ input
    ```inp title=""
    -1
    ```

???+ output
    ```out title=""
    ```

???+ error
    ```err title=""
    terminate called after throwing an instance of 'std::length_error'
        what():  cannot create std::vector larger than max_size()
    Aborted (core dumped)
    ```

???+ validator
    ```txt title=""
    Error: Array size is wrongly formatted !
    Expected: k >= 0
    ```

    ??? logger
        ```log title=""
        Integer: k = -1
        Array a[] failed to create
        ```

    ??? debugger
        ```debug title="Suggestion"
        int main()
        {
            cin >> k;
            if (k < 0) {
                cerr << "Array size needs to be non-negative, expected k >= 0" << endl;
                return -1;
            }
            ...
        }
        ```