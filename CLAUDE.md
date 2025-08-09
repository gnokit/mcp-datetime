# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**mcp-datetime** is a TypeScript project built with Bun runtime. This is a minimal starter project created with `bun init` that serves as a foundation for MCP (Model Context Protocol) datetime functionality.

## Development Commands

### Core Commands
- `bun install` - Install dependencies
- `bun run index.ts` - Run the main application
- `bun test` - Run test suite (when tests are added)
- `bun build <file>` - Build/bundle files

### Development Workflow
- `bun --hot index.ts` - Run with hot reload during development
- `bun run <script>` - Execute package.json scripts

## Architecture

### Technology Stack
- **Runtime**: Bun (all-in-one JavaScript runtime)
- **Language**: TypeScript with ESNext features
- **Module System**: ESM with TypeScript extensions
- **Bundler**: Built-in Bun bundler

### File Structure
```
├── index.ts          # Main entry point
├── package.json      # Bun package configuration
├── tsconfig.json     # TypeScript configuration (Bun-optimized)
├── bun.lock          # Bun lockfile
└── README.md         # Project documentation
```

### Key Configuration Details

#### TypeScript Configuration (tsconfig.json)
- **Target**: ESNext with latest JavaScript features
- **Module**: Preserve (for Bun's bundler)
- **JSX**: React JSX transform enabled
- **Strict Mode**: Enabled with comprehensive type checking
- **Bundler Mode**: Uses Bun's bundler for module resolution

#### Package Configuration (package.json)
- **Type**: ES Module (`"type": "module"`)
- **Entry**: `index.ts` (TypeScript entry point)
- **Dependencies**: Bun runtime (peer dependency), TypeScript
- **Dev Dependencies**: `@types/bun` for type definitions

## Development Notes

- Bun automatically loads `.env` files - no need for dotenv
- TypeScript files can be run directly with `bun run file.ts`
- Hot reload is available with `bun --hot`
- Built-in WebSocket, HTTP server, and bundling capabilities
- CSS and HTML imports are supported natively

## Extension Points

This is a minimal starter project ready for:
- Adding MCP server functionality for datetime operations
- Implementing datetime-related APIs
- Adding test files in standard Bun test format
- Building frontend components with React/TypeScript
- Adding additional TypeScript modules and utilities