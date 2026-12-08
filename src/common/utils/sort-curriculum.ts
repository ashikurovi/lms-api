interface OrderableItem {
  order?: number | null;
  created_at?: Date | string | null;
}

/**
 * Sorts modules or lessons by `order` ascending, breaking ties by newest `created_at`
 * to match ModuleService.findAll and LessonService.findAll.
 */
export function sortByOrderAsc<T extends OrderableItem>(items?: T[] | null): T[] {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const orderDiff = Number(a?.order ?? 0) - Number(b?.order ?? 0);
    if (orderDiff !== 0) return orderDiff;
    const timeA = a?.created_at ? new Date(a.created_at).getTime() : 0;
    const timeB = b?.created_at ? new Date(b.created_at).getTime() : 0;
    return timeB - timeA;
  });
}

/**
 * Sorts a course's nested `modules` and each module's `lessons` in place by sequence order.
 */
export function sortCourseCurriculum<
  T extends { modules?: Array<OrderableItem & { lessons?: OrderableItem[] }> },
>(course?: T | null): void {
  if (!course?.modules) return;
  course.modules = sortByOrderAsc(course.modules);
  for (const mod of course.modules) {
    if (mod.lessons) {
      mod.lessons = sortByOrderAsc(mod.lessons);
    }
  }
}
