import React from 'react';

export const DesignSystemTest = () => {
  return (
    <div className="p-8 space-y-8">
      <section>
        <h1 className="text-4xl font-heading text-text">Heading 1 - Playfair Display</h1>
        <p className="text-lg font-body text-text">Body text - Inter</p>
      </section>
      
      <section className="flex gap-4">
        <div className="p-4 bg-primary text-background rounded-md">Primary Color (Sage)</div>
        <div className="p-4 bg-secondary text-text rounded-md">Secondary Color (Peach)</div>
        <div className="p-4 bg-accent text-background rounded-md">Accent Color (Rose)</div>
        <div className="p-4 bg-background text-text border border-primary rounded-md">Background (Cream)</div>
      </section>
    </div>
  );
};
