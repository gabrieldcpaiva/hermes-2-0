import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent'
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { UseCaseExplorer } = await server.ssrLoadModule('/src/components/UseCaseExplorer.tsx');
  const { InteractiveChecklist } = await server.ssrLoadModule('/src/components/InteractiveChecklist.tsx');
  const { INTERACTIVE_CHECKLISTS } = await server.ssrLoadModule('/src/data/resources.ts');

  const appHtml = renderToString(React.createElement(App));
  if (!appHtml.includes('Hermes Agent Free-First Learning Hub')) {
    throw new Error('App root title missing in SSR output');
  }
  if (!appHtml.includes('Skip to main content')) {
    throw new Error('Skip link missing');
  }
  if (!appHtml.includes('No Local LLMs (8 GB MacBook Air)')) {
    throw new Error('8 GB MacBook Air boundary missing');
  }

  const ucHtml = renderToString(
    React.createElement(UseCaseExplorer, {
      globalQuery: '',
      selectedCaseId: 'uc-02-video-editing-workflow',
      onSelectCase: () => {},
      onSelectCitation: () => {}
    })
  );
  if (!ucHtml.includes('2. Video-Editing Workflow Support &amp; Handoff Orchestration')) {
    throw new Error('Video case detail failed to render');
  }

  const chkHtml = renderToString(
    React.createElement(InteractiveChecklist, {
      group: INTERACTIVE_CHECKLISTS[0],
      checkedIds: { 'fd-1': true },
      onToggle: () => {},
      onResetGroup: () => {}
    })
  );
  const cleanChkHtml = chkHtml.replace(/<!--[\s\S]*?-->/g, '');
  if (!cleanChkHtml.includes('1 / 6 (17%)')) {
    throw new Error('Checklist progress counter failed');
  }

  console.log('SSR RENDER TEST PASSED: App, UseCaseExplorer, and InteractiveChecklist rendered cleanly with 0 exceptions.');
} finally {
  await server.close();
}
