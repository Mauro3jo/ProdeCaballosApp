/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { WebView } from 'react-native-webview';

// The real WebView requires native Android/iOS modules unavailable in Jest.
jest.mock('react-native-webview', () => ({ WebView: 'WebView' }));

test('renders the existing WebView destination', async () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  expect(renderer.root.findByType(WebView).props.source).toEqual({
    uri: 'https://elprodedelturf.com/',
  });
  await ReactTestRenderer.act(() => renderer.unmount());
});
