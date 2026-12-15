import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApartmentSlideshow } from '@/components/apartment-slideshow';

afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Apartment slideshow', () => {
  it('changes photo after exactly four seconds', () => {
    vi.useFakeTimers();
    const view = render(<ApartmentSlideshow />);
    const first = view.container.querySelectorAll('img')[0]!;
    act(() => vi.advanceTimersByTime(3999));
    expect(first.getAttribute('aria-hidden')).toBe('false');
    act(() => vi.advanceTimersByTime(1));
    expect(first.getAttribute('aria-hidden')).toBe('true');
    expect(view.container.querySelectorAll('img')[1]!.getAttribute('aria-hidden')).toBe('false');
  });

  it('arrows change immediately, wrap, and give the new photo four seconds', () => {
    vi.useFakeTimers();
    const view = render(<ApartmentSlideshow />);
    act(() => vi.advanceTimersByTime(3000));
    fireEvent.click(view.getByRole('button', { name: 'Previous photo' }));
    expect(view.container.querySelectorAll('img')[29]!.getAttribute('aria-hidden')).toBe('false');
    act(() => vi.advanceTimersByTime(3999));
    expect(view.container.querySelectorAll('img')[29]!.getAttribute('aria-hidden')).toBe('false');
    fireEvent.click(view.getByRole('button', { name: 'Next photo' }));
    expect(view.container.querySelectorAll('img')[0]!.getAttribute('aria-hidden')).toBe('false');
  });

  it('stops advancing while paused and resumes on request', () => {
    vi.useFakeTimers();
    const view = render(<ApartmentSlideshow />);
    fireEvent.click(view.getByRole('button', { name: 'Pause slideshow' }));
    act(() => vi.advanceTimersByTime(12000));
    expect(view.container.querySelectorAll('img')[0]!.getAttribute('aria-hidden')).toBe('false');
    fireEvent.click(view.getByRole('button', { name: 'Resume slideshow' }));
    act(() => vi.advanceTimersByTime(4000));
    expect(view.container.querySelectorAll('img')[1]!.getAttribute('aria-hidden')).toBe('false');
  });
});