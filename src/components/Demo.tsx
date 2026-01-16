'use client';

import React from 'react';
import { Button } from './Button';
import { Nav } from './Nav';
import { McdMenu } from './McdMenu';
import { AdvancedMenu } from './AdvancedMenu';

export default function UIPlaygroundDemo() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-4">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button>Primary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger">Danger Button</Button>
          <Button size="sm">Small Button</Button>
          <Button size="lg">Large Button</Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Navigation</h2>
        <Nav />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">McdMenu</h2>
        <McdMenu />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">AdvancedMenu</h2>
        <AdvancedMenu />
      </section>
    </div>
  );
}