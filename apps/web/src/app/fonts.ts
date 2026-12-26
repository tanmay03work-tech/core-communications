import {Merriweather, Open_Sans, Poppins} from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--ff-poppins',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--ff-open-sans',
  display: 'swap',
});

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '700'],
  style: ['normal', 'italic'],
  variable: '--ff-merriweather',
  display: 'swap',
  preload: false,
});

export const fontVariables = [poppins, openSans, merriweather].map((font) => font.variable).join(' ');
