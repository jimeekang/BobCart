import { DomainError } from './domain-error';

export class MoneyAud {
  private constructor(readonly cents: number) {}

  static fromCents(cents: number): MoneyAud {
    if (!Number.isInteger(cents) || cents < 0) {
      throw new DomainError(
        'invalid_money_aud',
        'MoneyAud must be a non-negative cent integer.',
        { cents },
      );
    }

    return new MoneyAud(cents);
  }

  static fromDollars(dollars: number): MoneyAud {
    return MoneyAud.fromCents(Math.round(dollars * 100));
  }

  add(other: MoneyAud): MoneyAud {
    return MoneyAud.fromCents(this.cents + other.cents);
  }

  subtract(other: MoneyAud): MoneyAud {
    return MoneyAud.fromCents(this.cents - other.cents);
  }

  format(): string {
    return new Intl.NumberFormat('en-AU', {
      currency: 'AUD',
      minimumFractionDigits: 2,
      style: 'currency',
    })
      .format(this.cents / 100)
      .replace('$', 'A$');
  }
}
