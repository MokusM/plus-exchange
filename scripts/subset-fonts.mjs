import subsetFont from 'subset-font'
import { readFileSync, writeFileSync } from 'node:fs'

const [from, to = 'app/assets/fonts'] = process.argv.slice(2)

const ranges = [
	[0x20, 0x7e],
	[0xa0, 0xff],
	[0x104, 0x107],
	[0x118, 0x119],
	[0x141, 0x144],
	[0x15a, 0x15b],
	[0x179, 0x17c],
	[0x400, 0x45f],
	[0x490, 0x491],
	[0x2010, 0x2027],
	[0x2030, 0x203a],
	[0x20ac, 0x20ac],
	[0x20b4, 0x20b4],
	[0x2116, 0x2116],
	[0x2122, 0x2122],
]

const text = ranges
	.flatMap(([start, end]) => Array.from({ length: end - start + 1 }, (_, i) => String.fromCodePoint(start + i)))
	.join('')

const files = ['Light', 'Regular', 'Medium', 'SemiBold', 'Bold'].map((weight) => `Montserrat-${weight}.woff2`)

for (const file of files) {
	const source = readFileSync(`${from}/${file}`)
	const result = await subsetFont(source, text, { targetFormat: 'woff2' })
	writeFileSync(`${to}/${file}`, result)
	console.log(file, Math.round(source.length / 1024), '->', Math.round(result.length / 1024), 'KB')
}
