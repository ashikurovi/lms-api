"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortByOrderAsc = sortByOrderAsc;
exports.sortCourseCurriculum = sortCourseCurriculum;
function sortByOrderAsc(items) {
    if (!Array.isArray(items))
        return [];
    return [...items].sort((a, b) => {
        const orderDiff = Number(a?.order ?? 0) - Number(b?.order ?? 0);
        if (orderDiff !== 0)
            return orderDiff;
        const timeA = a?.created_at ? new Date(a.created_at).getTime() : 0;
        const timeB = b?.created_at ? new Date(b.created_at).getTime() : 0;
        return timeB - timeA;
    });
}
function sortCourseCurriculum(course) {
    if (!course?.modules)
        return;
    course.modules = sortByOrderAsc(course.modules);
    for (const mod of course.modules) {
        if (mod.lessons) {
            mod.lessons = sortByOrderAsc(mod.lessons);
        }
    }
}
//# sourceMappingURL=sort-curriculum.js.map