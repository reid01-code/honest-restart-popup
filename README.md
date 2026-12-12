# honest-restart-popup

An honest restart popup in a single line: the update is ready, your 40 unsaved tabs are not, and only one of those counts as the vendor's problem. Running the program validates the line's shape, writes it to `entry.txt` inside the output directory, reads it back to confirm it matches byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
