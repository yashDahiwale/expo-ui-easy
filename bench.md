### switch@1000  (frame ms, median; ratio vs `rn-flatlist`, lower is better)

| strategy | mount | flip all | change 1 row | unmount | burst fps |
| --- | --- | --- | --- | --- | --- |
| rn-flatlist | 59 (x1.00) | 54 (x1.00) | 44 (x1.00) | 33 (x1.00) | - |
| rn-scrollview | 830 (x14.02) | 518 (x9.53) | 119 (x2.72) | 66 (x1.97) | - |
| native-auto-flatlist | 167 (x2.82) | 58 (x1.06) | 45 (x1.02) | 31 (x0.92) | - |
| native-row-host-flatlist | 67 (x1.13) | 99 (x1.83) | 83 (x1.90) | 67 (x2.01) | - |
| native-single-host-column | 2113 (x35.70) | 792 (x14.56) | 313 (x7.18) | 337 (x10.11) | - |
| native-single-host-lazy | 85 (x1.43) | 82 (x1.51) | 83 (x1.90) | 83 (x2.50) | - |
| native-list | 116 (x1.96) | 83 (x1.52) | 84 (x1.92) | 84 (x2.51) | - |

_Dev build detected: compare against a release build before trusting absolute numbers._
