
# Neoteroi

::gantt::

- title: Definition Phase
  activities:
  - title: Creative Brief
    start: 2022-03-03
    lasts: 1 day
  - title: Graphic Design Research
    start: 2022-03-02
    end: 2022-03-10
    lasts: 2 weeks
  - title: Brainstorming / Mood Boarding
    start: 2022-03-11
    end: 2022-03-20

- title: Creation Phase
  activities:
  - title: Sketching
    start: 2022-03-21
    end: 2022-04-01
  - title: Design Building
    start: 2022-04-02
    end: 2022-04-20
  - title: Refining
    start: 2022-04-21
    end: 2022-04-30

- title: Feedback Phase
  activities:
  - title: Presenting
    start: 2022-04-22
    end: 2022-05-01
  - title: Revisions
    start: 2022-05-02
    end: 2022-05-10

- title: Delivery Phase
  activities:
  - title: Final delivery
    start: 2022-05-11
    end: 2022-05-12

::/gantt::


::timeline::

- content: First implementation.
  icon: ':material-rocket-launch-outline:'
  sub_title: 2022-Q1
  title: Launch
- content: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  icon: ':fontawesome-solid-gem:'
  sub_title: 2022-Q2
  title: New features
- content: Lorem ipsum dolor sit amet.
  icon: ':material-gauge-empty:'
  sub_title: 2022-Q3
  title: More features!
- content: Lorem ipsum dolor sit amet.
  icon: ':material-bug:'
  sub_title: 2022-Q4
  title: Bugs!

::/timeline::




::cards::

- title: Zeus
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/001-zeus.png

- title: Athena
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/003-athena.png

- title: Poseidon
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/007-poseidon.png

- title: Artemis
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/021-artemis.png

- title: Ares
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/006-ares.png

- title: Nike
  content: Lorem ipsum dolor sit amet.
  image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/027-nike.png

::/cards::

::spantable:: caption="Life Expectancy By Current Age" class="foo"

| Italy @span   |       | 40 @span      |       | 20 @span      |       |
| ------------- | ----- | ------------- | ----- | ------------- | ----- |
|               |       | Men           | Women | Men           | Women |
|               |       | 78            | 82    | 77            | 81    |
| Poland @span  |       | 40 @span      |       | 20 @span      |       |
| ------------- | ----- | ------------- | ----- | ------------- | ----- |
|               |       | Men           | Women | Men           | Women |
|               |       | 78            | 82    | 77            | 81    |

::end-spantable::


??? comparify "Test"

    === "Part 1"

        ```markmap
        # Root

        ## Branch 1

        * Branchlet 1a
        * Branchlet 1b

        ## Branch 2

        * Branchlet 2a
        * Branchlet 2b
        ```

    ===+ "Part 2"

        ::gantt::

        - title: Definition Phase
        activities:
        - title: Creative Brief
            start: 2022-03-03
            lasts: 1 day
        - title: Graphic Design Research
            start: 2022-03-02
            end: 2022-03-10
            lasts: 2 weeks
        - title: Brainstorming / Mood Boarding
            start: 2022-03-11
            end: 2022-03-20

        - title: Creation Phase
        activities:
        - title: Sketching
            start: 2022-03-21
            end: 2022-04-01
        - title: Design Building
            start: 2022-04-02
            end: 2022-04-20
        - title: Refining
            start: 2022-04-21
            end: 2022-04-30

        - title: Feedback Phase
        activities:
        - title: Presenting
            start: 2022-04-22
            end: 2022-05-01
        - title: Revisions
            start: 2022-05-02
            end: 2022-05-10

        - title: Delivery Phase
        activities:
        - title: Final delivery
            start: 2022-05-11
            end: 2022-05-12

        ::/gantt::


??? comparify "Test"

    === "Part 1"


        ::timeline::

        - content: First implementation.
        icon: ':material-rocket-launch-outline:'
        sub_title: 2022-Q1
        title: Launch
        - content: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        icon: ':fontawesome-solid-gem:'
        sub_title: 2022-Q2
        title: New features
        - content: Lorem ipsum dolor sit amet.
        icon: ':material-gauge-empty:'
        sub_title: 2022-Q3
        title: More features!
        - content: Lorem ipsum dolor sit amet.
        icon: ':material-bug:'
        sub_title: 2022-Q4
        title: Bugs!

        ::/timeline::



    ===+ "Part 2"



        ::cards::

        - title: Zeus
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/001-zeus.png

        - title: Athena
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/003-athena.png

        - title: Poseidon
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/007-poseidon.png

        - title: Artemis
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/021-artemis.png

        - title: Ares
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/006-ares.png

        - title: Nike
        content: Lorem ipsum dolor sit amet.
        image: https://www.neoteroi.dev/mkdocs-plugins/img/icons/027-nike.png

        ::/cards::


??? comparify "Test"

    === "Part 1"

        ::spantable:: caption="Life Expectancy By Current Age" class="foo"

        | Italy @span   |       | 40 @span      |       | 20 @span      |       |
        | ------------- | ----- | ------------- | ----- | ------------- | ----- |
        |               |       | Men           | Women | Men           | Women |
        |               |       | 78            | 82    | 77            | 81    |
        | Poland @span  |       | 40 @span      |       | 20 @span      |       |
        | ------------- | ----- | ------------- | ----- | ------------- | ----- |
        |               |       | Men           | Women | Men           | Women |
        |               |       | 78            | 82    | 77            | 81    |

        ::end-spantable::

    ===+ "Part 2"

        | Italy         |       | 40            |       | 20            |       |
        | ------------- | ----- | ------------- | ----- | ------------- | ----- |
        |               |       | Men           | Women | Men           | Women |
        |               |       | 78            | 82    | 77            | 81    |
        | Poland        |       | 40            |       | 20            |       |
        | ------------- | ----- | ------------- | ----- | ------------- | ----- |
        |               |       | Men           | Women | Men           | Women |
        |               |       | 78            | 82    | 77            | 81    |
