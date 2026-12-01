import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  NotFound,
  ServerError,
  Forbidden,
  Offline,
  Maintenance,
  NoResults,
  Success,
  Welcome,
  notFoundIllustration,
  noResultsIllustration,
} from '../illustrated-states';
import { Illustration } from '../illustration';

describe('Illustration', () => {
  it('renders a decorative image on a plate by default', () => {
    const { container } = render(<Illustration src="/art.webp" />);

    const plate = container.firstElementChild as HTMLElement;
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/art.webp');
    expect(img).toHaveAttribute('alt', '');
    expect(plate).toHaveAttribute('aria-hidden', 'true');
    expect(plate.className).toContain('bg-[#F5F5FA]');
  });

  it('exposes the image when alt text is given', () => {
    render(<Illustration src="/art.webp" alt="Broken ribbon" />);

    expect(screen.getByRole('img', { name: 'Broken ribbon' })).toBeInTheDocument();
  });

  it('renders without a plate', () => {
    const { container } = render(<Illustration src="/art.webp" plate={false} />);

    expect((container.firstElementChild as HTMLElement).className).not.toContain('bg-[#F5F5FA]');
  });
});

describe('Illustrated state presets', () => {
  it.each([
    [NotFound, 'Page not found'],
    [ServerError, 'Something went wrong'],
    [Forbidden, 'Access denied'],
    [Offline, "You're offline"],
    [Maintenance, 'Down for maintenance'],
    [NoResults, 'No results found'],
    [Success, 'All done!'],
    [Welcome, 'Welcome aboard'],
  ])('renders default copy and its own illustration (%#)', (Preset, title) => {
    const { container } = render(<Preset />);

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(container.querySelector('img')?.getAttribute('src')).toBeTruthy();
  });

  it('uses the matching bundled image', () => {
    const { container } = render(<NotFound />);

    expect(container.querySelector('img')).toHaveAttribute('src', notFoundIllustration);
  });

  it('lets callers override copy, actions and image', () => {
    render(
      <NotFound
        title="Project not found"
        subtitle="It may have been archived."
        extra={<button>Back to projects</button>}
      />,
    );

    expect(screen.getByText('Project not found')).toBeInTheDocument();
    expect(screen.getByText('It may have been archived.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back to projects' })).toBeInTheDocument();
  });

  it('passes EmptyState props through NoResults', () => {
    const { container } = render(
      <NoResults description='Nothing matches "zzz".' illustration="/custom.webp" />,
    );

    expect(screen.getByText('Nothing matches "zzz".')).toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute('src', '/custom.webp');
    expect(noResultsIllustration).not.toBe('/custom.webp');
  });
});
