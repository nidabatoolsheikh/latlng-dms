![latlng-dms](https://raw.githubusercontent.com/nidabatoolsheikh/latlng-dms/main/banner.svg)

Convert decimal degrees to degrees-minutes-seconds and back. One file, no dependencies.

```sh
npm install github:nidabatoolsheikh/latlng-dms
```

```js
const { toDMS, fromDMS } = require('latlng-dms');

toDMS(31.5204, 74.3587);
// 31°31'13.4"N 74°21'31.3"E

fromDMS(`31°31'13.4"N 74°21'31.3"E`);
// { lat: 31.520389, lng: 74.358694 }
```

`toDMS` takes an optional third argument: decimals for the seconds (default 1).

MIT
