export function filterProjects<T extends { stack: string[]; scope: string; maturity: string }>(items: T[], stack = '', scope = '', maturity = ''): T[] {
  return items.filter(item => (!stack || item.stack.includes(stack)) && (!scope || item.scope === scope) && (!maturity || item.maturity === maturity));
}
