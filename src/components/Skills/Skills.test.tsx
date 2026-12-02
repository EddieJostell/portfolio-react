import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skills } from './Skills';
import { SiteDataProvider } from '../../utils/SiteDataContext';
import { initialSiteData } from '../../utils/siteData';

describe('Skills', () => {
  it('renders provider skills with the expected layout styles', () => {
    const { container } = render(
      <SiteDataProvider>
        <Skills />
      </SiteDataProvider>,
    );

    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'SKILLS',
      }),
    ).toBeInTheDocument();

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    const list = screen.getByRole('list');
    const listItems = screen.getAllByRole('listitem');
    initialSiteData.skillsItem.forEach(({ skill }) => {
      expect(listItems.map((item) => item.textContent)).toContain(skill);
    });

    const root = container.firstElementChild as HTMLElement;
    expect(getComputedStyle(root)).toMatchObject({
      paddingTop: '20px',
      width: '100%',
    });
    expect(getComputedStyle(list)).toMatchObject({
      display: 'flex',
      flexWrap: 'wrap',
      padding: '0px',
      listStyle: 'none',
    });

    expect(
      getComputedStyle(list.firstElementChild as HTMLElement),
    ).toMatchObject({
      display: 'flex',
      width: '150px',
      height: '150px',
      fontSize: '14px',
      color: 'rgb(255, 255, 255)',
      borderRadius: '50%',
    });
  });
});
