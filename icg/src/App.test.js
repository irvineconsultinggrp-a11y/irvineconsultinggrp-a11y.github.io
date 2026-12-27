import { render, screen } from '@testing-library/react';
import Team from './pages/Team';
import { getAllMembers } from './data/teamMembers';

// jsdom doesn't implement the viewport observer used by the entrance animations.
beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterAll(() => {
  delete window.IntersectionObserver;
});

test('each current team member has a distinct LinkedIn profile on their card', () => {
  const members = getAllMembers().filter(member =>
    member.categories.some(category => ['executives', 'directors', 'associates'].includes(category))
  );
  render(<Team />);
  const urls = new Set();
  for (const { name, linkedinUrl } of members) {
    const link = screen.getByLabelText(name + ' LinkedIn');
    expect(link).toHaveAttribute('href', linkedinUrl);
    expect(link.href).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[\w-]+\/?$/);
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    urls.add(link.href.replace(/\/$/, ''));
  }
  expect(urls.size).toBe(members.length);
});
