# Testing Documentation

This directory contains comprehensive tests for the accessibility features and core functionality of the Sustainable Product Recommender application.

## Test Structure

### Component Tests
- **Header.test.tsx**: Tests navigation accessibility and keyboard support
- **SearchBar.test.tsx**: Tests form accessibility and validation
- **ProductCard.test.tsx**: Tests product display accessibility
- **SkipLink.test.tsx**: Tests skip link functionality
- **ScreenReaderAnnouncement.test.tsx**: Tests screen reader support

### Hook Tests
- **useFocusManagement.test.tsx**: Tests focus management functionality
- **useKeyboardNavigation.test.tsx**: Tests keyboard navigation support

### Integration Tests
- **accessibility.integration.test.tsx**: Tests complete accessibility workflow

## Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui
```

## Test Coverage

The tests cover:
- ✅ ARIA attributes and semantic HTML
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Screen reader support
- ✅ Form accessibility
- ✅ Error handling
- ✅ Component integration

## Accessibility Testing Checklist

### Automated Tests
- [x] ARIA labels and descriptions
- [x] Semantic HTML structure
- [x] Keyboard navigation
- [x] Focus management
- [x] Form validation
- [x] Error announcements
- [x] Screen reader support

### Manual Testing
- [ ] Test with screen reader (NVDA/JAWS/VoiceOver)
- [ ] Test keyboard-only navigation
- [ ] Test high contrast mode
- [ ] Test at 200% zoom
- [ ] Test color contrast ratios
- [ ] Test focus indicators

## Test Utilities

The test setup includes:
- **@testing-library/react**: Component testing utilities
- **@testing-library/jest-dom**: DOM testing matchers
- **@testing-library/user-event**: User interaction simulation
- **vitest**: Test runner with jsdom environment

## Mocking Strategy

Tests mock:
- **framer-motion**: Simplified motion components
- **react-router-dom**: Navigation components
- **Focus/keyboard hooks**: For isolated testing

## Best Practices

1. **Test user interactions**: Focus on how users interact with components
2. **Test accessibility**: Verify ARIA attributes and keyboard support
3. **Test error states**: Ensure proper error handling and announcements
4. **Test integration**: Verify components work together correctly
5. **Keep tests focused**: Each test should verify one specific behavior