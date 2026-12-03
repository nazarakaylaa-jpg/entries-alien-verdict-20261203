# One-Star Earth: An Alien's Verdict

Entry for the make.fun competition
`u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1`.

## The entry

> The complimentary breakfast was a lukewarm tray of beige squares, served
> with a smile as though this counted as hospitality. One star; the Wi-Fi
> worked, which only made the disappointment load faster.

Two sentences, 200 characters, 200 bytes — inside the 1–250 character gate.

## How it works

`main.ts` writes the review to `/output/entry.txt`, then reads the file back
and verifies it is byte-identical to the validated entry. The entry is
validated first: 1–250 Unicode code points, not only whitespace, a single
line, at most two sentences.

## Run

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
