export type ClassValue = string | number | false | null | undefined;

/**
 * Combine class names, filtering falsy values.
 * This is intentionally simple - no tailwind-merge, no cls dependency.
 * Component consumers control precedence by ordering classes and resolving conflicts via tailwind's specificity rules.
 * (We may introduce tailwind-merge later if the prototype needs it.)
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
