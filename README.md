# Systems Design Interview Flash Cards

A CLI flash card app for studying systems design topics, built with Ink, React, and Vite.

## Setup

```sh
npm install
```

## Usage

```sh
# Random card
npm run dev

# Specific card
npm run dev -- kafka
npm run dev -- cap-theorem

# Fuzzy match (suggests corrections)
npm run dev -- kafk
```

**Controls:**
- **Enter** - reveal card back / next random card
- **q** - quit

## Install to PATH

```sh
npm run link
```

Now you can run `flash` from anywhere:

```sh
flash
flash kafka
flash cap-theorem
```

## Uninstall from PATH

```sh
npm run unlink
```
