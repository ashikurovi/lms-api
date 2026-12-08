import { sortByOrderAsc, sortCourseCurriculum } from './sort-curriculum';

describe('sort-curriculum utils', () => {
  it('sorts 21 modules numerically by order even when updated rows arrive out of order', () => {
    const modules = [
      { id: '1', order: 1, created_at: '2026-01-01T00:00:00Z' },
      { id: '2', order: 2, created_at: '2026-01-02T00:00:00Z' },
      { id: '15', order: 15, created_at: '2026-01-15T00:00:00Z' },
      { id: '4', order: 4, created_at: '2026-01-04T00:00:00Z' },
      { id: '21', order: 21, created_at: '2026-01-21T00:00:00Z' },
      { id: '3', order: 3, created_at: '2026-01-03T00:00:00Z' },
    ];

    const sorted = sortByOrderAsc(modules);
    expect(sorted.map((m) => m.order)).toEqual([1, 2, 3, 4, 15, 21]);
  });

  it('breaks equal-order ties by newest created_at descending', () => {
    const modules = [
      { id: 'old', order: 3, created_at: '2026-01-01T00:00:00Z' },
      { id: 'new', order: 3, created_at: '2026-01-10T00:00:00Z' },
    ];

    const sorted = sortByOrderAsc(modules);
    expect(sorted.map((m) => m.id)).toEqual(['new', 'old']);
  });

  it('sorts both modules and nested lessons on a course', () => {
    const course = {
      modules: [
        {
          id: 'm20',
          order: 20,
          lessons: [
            { id: 'l2', order: 2 },
            { id: 'l1', order: 1 },
          ],
        },
        {
          id: 'm3',
          order: 3,
          lessons: [
            { id: 'l3', order: 3 },
            { id: 'l1', order: 1 },
          ],
        },
      ],
    };

    sortCourseCurriculum(course);
    expect(course.modules.map((m) => m.id)).toEqual(['m3', 'm20']);
    expect(course.modules[0].lessons.map((l) => l.id)).toEqual(['l1', 'l3']);
    expect(course.modules[1].lessons.map((l) => l.id)).toEqual(['l1', 'l2']);
  });
});
