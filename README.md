# YouTube Filter

A Firefox extension for filtering out unwanted videos from your YouTube feed.

## Features

- **Blacklist Management**: Add keywords to filter out videos you don't want to see
- **Easy Configuration**: Simple popup interface to manage your blacklist
- **Dark Mode Support**: Automatically adapts to your system's dark mode preference
- **Persistent Storage**: Your blacklist is saved and persists between sessions
- **Real-time Filtering**: Videos matching your blacklist keywords are automatically hidden

## Installation

1. Clone this repository
2. Install dependencies with `bun install`
3. Run the extension with `bun run web-ext run`

## Usage

1. Click the YouTube Filter icon in your Firefox toolbar
2. Type a keyword in the input field
3. Click "Add" to add it to your blacklist
4. Videos with titles containing any of your blacklisted keywords will be automatically hidden from your YouTube feed
5. To remove a keyword, click the × button next to it in the list

## Development

This is a Firefox WebExtension built with:
- Manifest V3
- Firefox WebExtension APIs
- Vanilla JavaScript
- CSS with dark mode support

## Author

Created by [Andre Löwen](https://github.com/john-kick)