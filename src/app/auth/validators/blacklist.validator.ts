import { SchemaPath, validate } from '@angular/forms/signals';

/** Liste des emails blacklistés */
export const BLACKLISTED_EMAILS = ['spam@gmail.com', 'test@test.com', 'hacker@yahoo.fr'];

/**
 * Validateur personnalisé : refuse un email présent dans la liste des emails blacklistés.
 * S'utilise comme les validateurs intégrés : blacklist(form.email, { message: '...' })
 */
export function blacklist(
  field: SchemaPath<string>,
  options: { emails?: string[]; message?: string } = {},
) {
  const emails = (options.emails ?? BLACKLISTED_EMAILS).map((e) => e.toLowerCase());
  validate(field, ({ value }) => {
    const email = value().trim().toLowerCase();
    return emails.includes(email)
      ? { kind: 'blacklist', message: options.message ?? `L'email ${email} est blacklisté` }
      : null;
  });
}
