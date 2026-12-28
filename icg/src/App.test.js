import { fireEvent, render, screen } from '@testing-library/react';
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

test('advisors and alumni appear only on their own Team tabs', () => {
  const advisors = ['Khang Nguyen', 'Mohan Krishnan', 'Kim Vuong', 'Edward Li'];
  const alumni = ['Michelle Choy', 'Zaid Baghdadi', 'Parav Salaniwal', 'Ian Su'];
  render(<Team />);
  for (const tab of ['Advisors', 'Alumni', 'All Members', 'Executive Board', 'Directors', 'Members']) {
    fireEvent.click(screen.getByRole('button', { name: tab }));
    const expected = tab === 'Advisors' ? advisors : tab === 'Alumni' ? alumni : [];
    for (const name of [...advisors, ...alumni]) {
      expect(screen.queryAllByText(name)).toHaveLength(expected.includes(name) ? 1 : 0);
    }
    expect(screen.queryAllByText('Advisor', { selector: 'p' })).toHaveLength(tab === 'Advisors' ? 4 : 0);
    expect(screen.queryAllByText('Alumni', { selector: 'p' })).toHaveLength(tab === 'Alumni' ? 4 : 0);
  }
});
