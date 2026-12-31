// Allowed next states. "monitoring -> identified" covers a fix that did not hold.
export const TRANSITIONS = {
  investigating: ['identified'],
  identified: ['monitoring'],
  monitoring: ['resolved', 'identified'],
  resolved: ['investigating'], // only with reopen: true
};

export function transitionError(from, to, reopen = false) {
  if (!TRANSITIONS[from].includes(to)) return `Cannot move an incident from ${from} to ${to}`;
  if (from === 'resolved' && !reopen) return 'Resolved incidents must be explicitly reopened';
  return null;
}
