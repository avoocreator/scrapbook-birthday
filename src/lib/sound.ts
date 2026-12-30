import { Howl, Howler } from 'howler'
const names = ['click', 'pop', 'page', 'shutter', 'printer', 'meow', 'sip', 'sparkle', 'win', 'wrong'] as const
export type Sfx = (typeof names)[number]
const bank = Object.fromEntries(names.map((n) => [n, new Howl({ src: [`sounds/${n}.wav`], volume: 0.55 })])) as Record<Sfx, Howl>
export const music = new Howl({ src: ['sounds/musicbox.wav'], loop: true, volume: 0.5 })
export const sfx = (n: Sfx) => { bank[n].play() }
export const setMuted = (m: boolean) => Howler.mute(m)
