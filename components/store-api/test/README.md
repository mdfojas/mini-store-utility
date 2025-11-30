# Test Directory

Contains integration and unit tests for the store-api component.

## Structure

```
test/
├── fixture/          # Test data fixtures
│   └── index.ts
├── end-to-end/       # Integration tests (*.int.spec.ts)
└── utils.ts          # Test utilities
```

## Running Tests

```bash
# All tests
npm test

# Unit tests only
npm run jest:unit

# Integration tests only
npm run jest:int

# Watch mode (for local development)
npm run test:local
```

## Writing Tests

### Unit Tests
File pattern: `*.spec.ts`
```typescript
describe('SomeService', () => {
  it('should do something', () => {
    expect(true).toBe(true);
  });
});
```

### Integration Tests
File pattern: `*.int.spec.ts`
```typescript
import { suiteName } from '#test/utils';

describe(suiteName('API Endpoint'), () => {
  it('should return 200', async () => {
    // test implementation
  });
});
```
