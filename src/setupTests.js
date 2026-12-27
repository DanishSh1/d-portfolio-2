import '@testing-library/jest-dom/vitest';

// jsdom has no canvas; Aurora skips drawing when there is no context.
HTMLCanvasElement.prototype.getContext = () => null;
