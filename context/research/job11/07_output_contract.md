# Output Contract

## Every Later Marker Audit Should Report

- measurement date
- command list used
- canonical HTML count
- content-page count
- asset-side HTML count if non-zero
- marker counts by exact signature
- global asset counts
- external-domain counts
- top large HTML files
- source-map count
- historical drift notes

## Every Later Marker Audit Should Avoid

- treating a broad substring as proof of feature usage
- reusing old counts without a current-state recheck
- mixing content pages with generated asset HTML unless the job is explicitly about asset folders
- claiming runtime correctness from generated HTML alone
